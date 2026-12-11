import { createClient } from "../client";
import {
  PaginatedResponse,
  PaginationParams,
  SpaceUser,
  WithClient,
  UserType,
} from "../types";
import {
  DEFAULT_LIST_LIMIT,
  transformPaginationMetadata,
} from "../utils/pagination";
import { warnPreRelease } from "../utils/warning";
import { handleApiError } from "../errors";
import { transformSpaceUser } from "./utils";

export type ListSpaceUsersParams = WithClient<
  PaginationParams & {
    /** The unique identifier of the space. */
    spaceId: string;
    userType?: UserType;
  }
>;

/**
 * List all users of a space.
 *
 * Includes direct and inherited roles that grant access to the space.
 * Results are ordered by creation time, oldest first, with user ID as a
 * tiebreaker.
 * A page may contain fewer users than the limit even when more pages remain;
 * follow `pagination.hasMore` and `pagination.nextCursor` to fetch every page.
 *
 * Requires space read access and permission to read users (`USER_READ`).
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param spaceId - The unique identifier of the space.
 * @param limit - An optional maximum number of users to return (max 100).
 * @param cursor - An optional pagination cursor from a previous response.
 * @returns A paginated list of {@link SpaceUser} objects.
 * @throws Error if the users cannot be listed or the response is invalid.
 * @example
 * ```typescript
 * import { listSpaceUsers } from "@arizeai/ax-client"
 *
 * const page = await listSpaceUsers({
 *   spaceId: "U3BhY2U6YWJjMTIz",
 * });
 * console.log(page.data);
 * if (page.pagination.hasMore) {
 *   const next = await listSpaceUsers({
 *     spaceId: "U3BhY2U6YWJjMTIz",
 *     cursor: page.pagination.nextCursor,
 *   });
 * }
 * ```
 */
export async function listSpaceUsers({
  client: clientInstance,
  spaceId,
  limit = DEFAULT_LIST_LIMIT,
  cursor,
  userType,
}: ListSpaceUsersParams): Promise<PaginatedResponse<SpaceUser>> {
  warnPreRelease({ functionName: "listSpaceUsers", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.GET("/v2/spaces/{space_id}/users", {
    params: {
      path: { space_id: spaceId },
      query: {
        limit,
        cursor,
        ...(userType != null && { user_type: userType }),
      },
    },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return {
    data: response.data.users.map(transformSpaceUser),
    pagination: transformPaginationMetadata(response.data.pagination),
  };
}
