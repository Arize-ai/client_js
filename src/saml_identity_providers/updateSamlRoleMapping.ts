import { createClient } from "../client";
import { handleApiError } from "../errors";
import type {
  WithClient,
  SamlRoleMapping,
  SamlRoleMappingInput,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import { transformSamlRoleMapping, toSamlMappingUpdate } from "./utils";

export type UpdateSamlRoleMappingParams = WithClient<
  { idpId: string; mappingId: string } & Partial<SamlRoleMappingInput>
>;
/**
 * Update SAML role mapping for an identity provider.
 * @param idpId - Identity provider ID.
 * @throws Error if the request fails.
 */
export async function updateSamlRoleMapping({
  client: clientInstance,
  idpId,
  mappingId,
  ...input
}: UpdateSamlRoleMappingParams): Promise<SamlRoleMapping> {
  warnPreRelease({ functionName: "updateSamlRoleMapping", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.PATCH(
    "/v2/saml-identity-providers/{idp_id}/role-mappings/{mapping_id}",
    {
      params: { path: { idp_id: idpId, mapping_id: mappingId } },
      body: toSamlMappingUpdate(input),
    },
  );
  if (response.error) return handleApiError(response);
  return transformSamlRoleMapping(response.data);
}
