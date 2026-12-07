import { createClient } from "../client";
import { handleApiError } from "../errors";
import type {
  WithClient,
  SamlIdentityProvider,
  CreateSamlIdentityProviderInput,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import { toSamlCreate, transformSamlIdentityProvider } from "./utils";

export type CreateSamlIdentityProviderParams =
  WithClient<CreateSamlIdentityProviderInput>;
/**
 * Create a SAML identity provider.
 *
 * @param client - Optional client instance.
 * @param emailDomains - Email domains served by the provider.
 * @param roleMappings - Optional initial role mappings.
 * @remarks Supply either metadataUrl or metadataXml.
 * @returns The identity provider.
 * @throws Error if the request fails.
 * @example
 * ```typescript
 * const idp = await createSamlIdentityProvider({ emailDomains: ["example.com"], metadataXml: "<metadata XML>", enforceSaml: false, syncUserRoles: false, signAuthn: false, allowLoginWithDefaults: false });
 * ```
 */
export async function createSamlIdentityProvider({
  client: clientInstance,
  ...input
}: CreateSamlIdentityProviderParams): Promise<SamlIdentityProvider> {
  warnPreRelease({
    functionName: "createSamlIdentityProvider",
    stage: "alpha",
  });
  const client = clientInstance ?? createClient();
  const response = await client.POST("/v2/saml-identity-providers", {
    body: toSamlCreate(input),
  });
  if (response.error) return handleApiError(response);
  return transformSamlIdentityProvider(response.data);
}
