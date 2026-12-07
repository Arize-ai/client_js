import { createClient } from "../client";
import { AlignmentTask, WithClient } from "../types";
import { handleApiError } from "../errors";
import { warnPreRelease } from "../utils/warning";
import { transformAlignmentTask } from "./utils";

export type GetAlignmentTaskParams = WithClient<{
  /** The ID of the alignment task. */
  alignmentTaskId: string;
}>;

/**
 * Get an alignment task by ID, including the column pair and alignment
 * function it compares with.
 *
 * This endpoint is alpha and may change without notice.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param alignmentTaskId - The ID of the alignment task.
 * @returns An {@link AlignmentTask}.
 * @throws Error if the request fails (e.g. 400/401/404/429).
 * @example
 * ```typescript
 * import { getAlignmentTask } from "@arizeai/ax-client"
 *
 * const task = await getAlignmentTask({ alignmentTaskId: "your_task_id" });
 * ```
 */
export async function getAlignmentTask({
  client: clientInstance,
  alignmentTaskId,
}: GetAlignmentTaskParams): Promise<AlignmentTask> {
  warnPreRelease({ functionName: "getAlignmentTask", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.GET("/v2/alignment-tasks/{alignment_task_id}", {
    params: {
      path: {
        alignment_task_id: alignmentTaskId,
      },
    },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return transformAlignmentTask(response.data);
}
