import { createClient } from "../client";
import { handleApiError } from "../errors";
import type { WithClient } from "../types";
import { warnPreRelease } from "../utils/warning";

export type DeleteSamlIdentityProviderParams = WithClient<{ idpId: string }>;
/**
 * Delete a SAML identity provider.
 *
 * @param client - Optional client instance.
 * @param idpId - Identity provider ID.
 * @throws Error if the request fails.
 * @example
 * ```typescript
 * await deleteSamlIdentityProvider({ idpId: "idp-id" });
 * ```
 */
export async function deleteSamlIdentityProvider({
  client: clientInstance,
  idpId,
}: DeleteSamlIdentityProviderParams): Promise<void> {
  warnPreRelease({
    functionName: "deleteSamlIdentityProvider",
    stage: "alpha",
  });
  const client = clientInstance ?? createClient();
  const response = await client.DELETE("/v2/saml-identity-providers/{idp_id}", {
    params: { path: { idp_id: idpId } },
  });
  if (response.error) return handleApiError(response);
}
