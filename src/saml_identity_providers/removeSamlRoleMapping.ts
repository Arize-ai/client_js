import { createClient } from "../client";
import { handleApiError } from "../errors";
import type { WithClient } from "../types";
import { warnPreRelease } from "../utils/warning";

export type RemoveSamlRoleMappingParams = WithClient<{
  idpId: string;
  mappingId: string;
}>;
/**
 * Remove SAML role mapping for an identity provider.
 * @param idpId - Identity provider ID.
 * @throws Error if the request fails.
 */
export async function removeSamlRoleMapping({
  client: clientInstance,
  idpId,
  mappingId,
}: RemoveSamlRoleMappingParams): Promise<void> {
  warnPreRelease({ functionName: "removeSamlRoleMapping", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.DELETE(
    "/v2/saml-identity-providers/{idp_id}/role-mappings/{mapping_id}",
    { params: { path: { idp_id: idpId, mapping_id: mappingId } } },
  );
  if (response.error) return handleApiError(response);
}
