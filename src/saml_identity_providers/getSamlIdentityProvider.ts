import { createClient } from "../client";
import { handleApiError } from "../errors";
import type { WithClient, SamlIdentityProvider } from "../types";
import { warnPreRelease } from "../utils/warning";
import { transformSamlIdentityProvider } from "./utils";

export type GetSamlIdentityProviderParams = WithClient<{ idpId: string }>;
/**
 * Get a SAML identity provider.
 *
 * @param client - Optional client instance.
 * @param idpId - Identity provider ID.
 * @returns The identity provider.
 * @throws Error if the request fails.
 * @example
 * ```typescript
 * const idp = await getSamlIdentityProvider({ idpId: "idp-id" });
 * ```
 */
export async function getSamlIdentityProvider({
  client: clientInstance,
  idpId,
}: GetSamlIdentityProviderParams): Promise<SamlIdentityProvider> {
  warnPreRelease({ functionName: "getSamlIdentityProvider", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.GET("/v2/saml-identity-providers/{idp_id}", {
    params: { path: { idp_id: idpId } },
  });
  if (response.error) return handleApiError(response);
  return transformSamlIdentityProvider(response.data);
}
