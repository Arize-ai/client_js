import { createClient } from "../client";
import { AlignmentFunction, AlignmentTask, WithClient } from "../types";
import { handleApiError } from "../errors";
import { warnPreRelease } from "../utils/warning";
import { transformAlignmentTask } from "./utils";

export type CreateAlignmentTaskParams = WithClient<{
  /** The ID of the dataset that contains the labels and annotations. */
  datasetId: string;
  /** The name of the alignment task (1-255 characters). Used only when a new task is created. */
  name: string;
  /**
   * The dataset column holding the evaluator's labels, e.g.
   * `eval.hallucination.label` for labels already on the dataset, or
   * `output.label` for labels an experiment produces.
   */
  judgeLabelColumn: string;
  /** The dataset column holding the human annotations to compare against. */
  annotationColumn: string;
  /** How labels are compared. When omitted, the server uses `EXACT_MATCH`. */
  alignmentFunction?: AlignmentFunction;
}>;

/**
 * Create an alignment task, or return the existing one for the same columns.
 *
 * Creating a task is an upsert on the (dataset, judge label column,
 * annotation column, alignment function) tuple; the name does not affect
 * identity. Passing a new name for an existing tuple returns the existing
 * task with its original name rather than renaming it.
 *
 * Columns are checked when a run is scored, not when the task is created, so
 * a column can be populated after task creation.
 *
 * This endpoint is alpha and may change without notice.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param datasetId - The ID of the dataset that contains the labels and annotations.
 * @param name - The name of the alignment task. Used only when a new task is created.
 * @param judgeLabelColumn - The dataset column holding the evaluator's labels.
 * @param annotationColumn - The dataset column holding the human annotations.
 * @param alignmentFunction - An optional comparison function. Defaults to `EXACT_MATCH` on the server.
 * @returns The created {@link AlignmentTask}, or the existing task for the same tuple.
 * @throws Error if the request fails (e.g. 400/401/403/404/422/429).
 * @example
 * ```typescript
 * import { createAlignmentTask } from "@arizeai/ax-client"
 *
 * const task = await createAlignmentTask({
 *   datasetId: "your_dataset_id",
 *   name: "Hallucination judge alignment",
 *   judgeLabelColumn: "eval.hallucination.label",
 *   annotationColumn: "annotation.hallucination.label",
 * });
 * ```
 */
export async function createAlignmentTask({
  client: clientInstance,
  datasetId,
  name,
  judgeLabelColumn,
  annotationColumn,
  alignmentFunction,
}: CreateAlignmentTaskParams): Promise<AlignmentTask> {
  warnPreRelease({ functionName: "createAlignmentTask", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.POST("/v2/alignment-tasks", {
    body: {
      dataset_id: datasetId,
      name,
      judge_label_column: judgeLabelColumn,
      annotation_column: annotationColumn,
      alignment_function: alignmentFunction,
    },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return transformAlignmentTask(response.data);
}
