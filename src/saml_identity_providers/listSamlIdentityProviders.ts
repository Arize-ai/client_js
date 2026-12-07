import { createClient } from "../client";
import { handleApiError } from "../errors";
import type {
  WithClient,
  PaginationParams,
  PaginatedResponse,
  SamlIdentityProviderSummary,
} from "../types";
import {
  DEFAULT_LIST_LIMIT,
  transformPaginationMetadata,
} from "../utils/pagination";
import { warnPreRelease } from "../utils/warning";
import { transformSamlIdentityProviderSummary } from "./utils";

export type ListSamlIdentityProvidersParams = WithClient<PaginationParams>;
/**
 * List SAML identity providers in the authenticated account.
 *
 * @param client - Optional client instance.
 * @param limit - Maximum number of providers to return.
 * @param cursor - Cursor returned by a previous list request.
 * @returns A page of identity providers.
 * @throws Error if the request fails.
 * @example
 * ```typescript
 * const page = await listSamlIdentityProviders({ limit: 50 });
 * ```
 */
export async function listSamlIdentityProviders({
  client: clientInstance,
  limit = DEFAULT_LIST_LIMIT,
  cursor,
}: ListSamlIdentityProvidersParams = {}): Promise<
  PaginatedResponse<SamlIdentityProviderSummary>
> {
  warnPreRelease({ functionName: "listSamlIdentityProviders", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.GET("/v2/saml-identity-providers", {
    params: { query: { limit, cursor } },
  });
  if (response.error) return handleApiError(response);
  return {
    data: response.data.data.map(transformSamlIdentityProviderSummary),
    pagination: transformPaginationMetadata(response.data.pagination),
  };
}
