import { createClient } from "../client";
import { AlignmentPredictedEntity, AlignmentRun, WithClient } from "../types";
import { handleApiError } from "../errors";
import { warnPreRelease } from "../utils/warning";
import { transformAlignmentRun } from "./utils";

export type CreateAlignmentRunParams = WithClient<{
  /** The ID of the alignment task that defines the column pair and alignment function. */
  alignmentTaskId: string;
  /** The ID of the evaluator version to score. The caller needs update access to the evaluator that owns it. */
  evaluatorVersionId: string;
  /** The ID of the dataset version to score over. Must belong to the alignment task's dataset. */
  datasetVersionId: string;
  /** The experiment or dataset version that produced the judge labels. */
  predictedEntity: AlignmentPredictedEntity;
}>;

/**
 * Score one evaluator version against the human annotations. Scoring is
 * synchronous: the returned run already carries its `score` and
 * `comparableRowCount`. See {@link AlignmentRun} for how to read them.
 *
 * A `FAILED` run always has a null `score`, a null `comparableRowCount` and a
 * `failedReason`. It is still a successfully created run, not a request
 * error, so this function resolves with it; check `status` on every returned
 * run.
 *
 * This endpoint is alpha and may change without notice.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param alignmentTaskId - The ID of the alignment task.
 * @param evaluatorVersionId - The ID of the evaluator version to score.
 * @param datasetVersionId - The ID of the dataset version to score over.
 * @param predictedEntity - The experiment or dataset version that produced the judge labels.
 * @returns The created {@link AlignmentRun}.
 * @throws Error if the request fails (e.g. 400/401/403/404/422/429). A run that could not be scored resolves with `status: "FAILED"` instead of throwing.
 * @example
 * ```typescript
 * import { createAlignmentRun } from "@arizeai/ax-client"
 *
 * const run = await createAlignmentRun({
 *   alignmentTaskId: "your_task_id",
 *   evaluatorVersionId: "your_evaluator_version_id",
 *   datasetVersionId: "your_dataset_version_id",
 *   predictedEntity: { id: "your_dataset_version_id", entityType: "DATASET_VERSION" },
 * });
 * if (run.status === "FAILED") {
 *   console.error(run.failedReason);
 * } else if (run.score === null) {
 *   console.log("Nothing to compare");
 * } else {
 *   console.log(`${run.score} over ${run.comparableRowCount} rows`);
 * }
 * ```
 */
export async function createAlignmentRun({
  client: clientInstance,
  alignmentTaskId,
  evaluatorVersionId,
  datasetVersionId,
  predictedEntity,
}: CreateAlignmentRunParams): Promise<AlignmentRun> {
  warnPreRelease({ functionName: "createAlignmentRun", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.POST(
    "/v2/alignment-tasks/{alignment_task_id}/runs",
    {
      params: {
        path: {
          alignment_task_id: alignmentTaskId,
        },
      },
      body: {
        evaluator_version_id: evaluatorVersionId,
        dataset_version_id: datasetVersionId,
        predicted_entity: {
          id: predictedEntity.id,
          entity_type: predictedEntity.entityType,
        },
      },
    },
  );
  if (response.error) {
    return handleApiError(response);
  }
  return transformAlignmentRun(response.data);
}
