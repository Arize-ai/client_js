import { createClient } from "../client";
import {
  AlignmentTask,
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
import { transformAlignmentTask } from "./utils";

export type ListAlignmentTasksParams = WithClient<
  PaginationParams & {
    /** The ID of the dataset whose alignment tasks to list. */
    datasetId: string;
  }
>;

/**
 * List the alignment tasks defined on one dataset, most recently created
 * first. A dataset with no alignment tasks returns an empty list.
 *
 * This endpoint is alpha and may change without notice.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param datasetId - The ID of the dataset whose alignment tasks to list.
 * @param limit - An optional maximum number of tasks to return. Defaults to 50; the server enforces an upper bound of 100.
 * @param cursor - An optional opaque pagination cursor returned from a previous response.
 * @returns A page of {@link AlignmentTask} objects.
 * @throws Error if the request fails. A 404 means the dataset does not exist or is not visible to the caller.
 * @example
 * ```typescript
 * import { listAlignmentTasks } from "@arizeai/ax-client"
 *
 * const { data: tasks } = await listAlignmentTasks({ datasetId: "your_dataset_id" });
 * ```
 */
export async function listAlignmentTasks({
  client: clientInstance,
  datasetId,
  limit = DEFAULT_LIST_LIMIT,
  cursor,
}: ListAlignmentTasksParams): Promise<PaginatedResponse<AlignmentTask>> {
  warnPreRelease({ functionName: "listAlignmentTasks", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.GET("/v2/alignment-tasks", {
    params: {
      query: {
        dataset_id: datasetId,
        limit,
        cursor,
      },
    },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return {
    data: response.data.alignment_tasks.map(transformAlignmentTask),
    pagination: transformPaginationMetadata(response.data.pagination),
  };
}
