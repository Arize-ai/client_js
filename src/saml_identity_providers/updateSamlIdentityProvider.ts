import { createClient } from "../client";
import { handleApiError } from "../errors";
import type {
  WithClient,
  SamlIdentityProvider,
  UpdateSamlIdentityProviderInput,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import { toSamlUpdate, transformSamlIdentityProvider } from "./utils";

export type UpdateSamlIdentityProviderParams = WithClient<
  { idpId: string } & UpdateSamlIdentityProviderInput
>;
/**
 * Update a SAML identity provider.
 *
 * @param client - Optional client instance.
 * @param idpId - Identity provider ID.
 * @remarks Omitted fields remain unchanged. Explicit false and null are preserved.
 * @returns The identity provider.
 * @throws Error if the request fails.
 * @example
 * ```typescript
 * const idp = await updateSamlIdentityProvider({ idpId: "idp-id", syncUserRoles: false });
 * ```
 */
export async function updateSamlIdentityProvider({
  client: clientInstance,
  idpId,
  ...input
}: UpdateSamlIdentityProviderParams): Promise<SamlIdentityProvider> {
  warnPreRelease({
    functionName: "updateSamlIdentityProvider",
    stage: "alpha",
  });
  const client = clientInstance ?? createClient();
  const response = await client.PATCH("/v2/saml-identity-providers/{idp_id}", {
    params: { path: { idp_id: idpId } },
    body: toSamlUpdate(input),
  });
  if (response.error) return handleApiError(response);
  return transformSamlIdentityProvider(response.data);
}
