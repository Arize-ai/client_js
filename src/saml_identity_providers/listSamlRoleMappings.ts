import { createClient } from "../client";
import { handleApiError } from "../errors";
import type {
  WithClient,
  PaginationParams,
  PaginatedResponse,
  SamlRoleMapping,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import {
  DEFAULT_LIST_LIMIT,
  transformPaginationMetadata,
} from "../utils/pagination";
import { transformSamlRoleMapping } from "./utils";

export type ListSamlRoleMappingsParams = WithClient<
  { idpId: string } & PaginationParams
>;
/**
 * List SAML role mappings for an identity provider.
 * @param idpId - Identity provider ID.
 * @throws Error if the request fails.
 */
export async function listSamlRoleMappings({
  client: clientInstance,
  idpId,
  limit = DEFAULT_LIST_LIMIT,
  cursor,
}: ListSamlRoleMappingsParams): Promise<PaginatedResponse<SamlRoleMapping>> {
  warnPreRelease({ functionName: "listSamlRoleMappings", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.GET(
    "/v2/saml-identity-providers/{idp_id}/role-mappings",
    { params: { path: { idp_id: idpId }, query: { limit, cursor } } },
  );
  if (response.error) return handleApiError(response);
  return {
    data: response.data.data.map(transformSamlRoleMapping),
    pagination: transformPaginationMetadata(response.data.pagination),
  };
}
