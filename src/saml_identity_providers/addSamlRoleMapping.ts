import { createClient } from "../client";
import { handleApiError } from "../errors";
import type {
  WithClient,
  SamlRoleMapping,
  SamlRoleMappingInput,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import { transformSamlRoleMapping, transformMappingInput } from "./utils";

export type AddSamlRoleMappingParams = WithClient<
  { idpId: string } & SamlRoleMappingInput
>;
/**
 * Add SAML role mapping for an identity provider.
 * @param idpId - Identity provider ID.
 * @throws Error if the request fails.
 */
export async function addSamlRoleMapping({
  client: clientInstance,
  idpId,
  ...input
}: AddSamlRoleMappingParams): Promise<SamlRoleMapping> {
  warnPreRelease({ functionName: "addSamlRoleMapping", stage: "alpha" });
  const client = clientInstance ?? createClient();
  const response = await client.POST(
    "/v2/saml-identity-providers/{idp_id}/role-mappings",
    { params: { path: { idp_id: idpId } }, body: transformMappingInput(input) },
  );
  if (response.error) return handleApiError(response);
  return transformSamlRoleMapping(response.data);
}
