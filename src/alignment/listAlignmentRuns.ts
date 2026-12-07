import { createClient } from "../client";
import {
  AlignmentRun,
  PaginatedResponse,
  PaginationParams,
  WithClient,
} from "../types";
import {
  DEFAULT_LIST_LIMIT,
  transformPaginationMetadata,
} from "../utils/pagination";
import { handleApiError } from "../errors";
import { warnPreRelease } from "../utils/warning";
import { transformAlignmentRun } from "./utils";

export type ListAlignmentRunsParams = WithClient<
  PaginationParams & {
    /** The ID of the alignment task whose runs to list. */
    alignmentTaskId: string;
    /**
     * Optional filter to runs that scored a version of this evaluator. Keep
     * `evaluatorId` identical across a pagination sequence: a cursor records
     * only a position, so changing the filter mid-sequence silently returns
     * the new filter's results.
     */
    evaluatorId?: string;
  }
>;

/**
 * List the alignment runs recorded against one alignment task, most recently
 * created first. A task with no runs returns an empty list. See
 * {@link AlignmentRun} for how to read `score` and `comparableRowCount`.
 *
 * This endpoint is alpha and may change without notice.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param alignmentTaskId - The ID of the alignment task whose runs to list.
 * @param evaluatorId - An optional filter to runs that scored a version of this evaluator.
 * @param limit - An optional maximum number of runs to return. Defaults to 50; the server enforces an upper bound of 100.
 * @param cursor - An optional opaque pagination cursor returned from a previous response.
 * @returns A page of {@link AlignmentRun} objects.
 * @throws Error if the request fails. A 404 means the task does not exist or is not visible to the caller.
 * @example
 * ```typescript
 * import { listAlignmentRuns } from "@arizeai/ax-client"
 *
 * const { data: runs } = await listAlignmentRuns({
 *   alignmentTaskId: "your_task_id",
 *   evaluatorId: "your_evaluator_id",
 * });
 * ```
 */
export async function listAlignmentRuns({
  client: clientInstance,
  alignmentTaskId,
  evaluatorId,
  limit = DEFAULT_LIST_LIMIT,
  cursor,
}: ListAlignmentRunsParams): Promise<PaginatedResponse<AlignmentRun>> {
  warnPreRelease({ functionName: "listAlignmentRuns", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.GET(
    "/v2/alignment-tasks/{alignment_task_id}/runs",
    {
      params: {
        path: {
          alignment_task_id: alignmentTaskId,
        },
        query: {
          evaluator_id: evaluatorId,
          limit,
          cursor,
        },
      },
    },
  );
  if (response.error) {
    return handleApiError(response);
  }
  return {
    data: response.data.alignment_runs.map(transformAlignmentRun),
    pagination: transformPaginationMetadata(response.data.pagination),
  };
}
