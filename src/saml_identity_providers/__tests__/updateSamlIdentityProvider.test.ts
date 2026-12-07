import { afterEach, describe, expect, it } from "vitest";
import nock from "nock";
import { createClient } from "../../client";
import { updateSamlIdentityProvider } from "../updateSamlIdentityProvider";

afterEach(() => nock.cleanAll());

describe("updateSamlIdentityProvider", () => {
  it("sends explicit false and null and returns user-facing fields", async () => {
    const baseUrl = "https://saml-test.example.com";
    const scope = nock(baseUrl)
      .patch("/v2/saml-identity-providers/idp", {
        sync_user_roles: false,
        default_space_id: null,
      })
      .reply(200, {
        id: "idp",
        email_domains: ["example.com"],
        domain_verification: [],
        enforce_saml: false,
        sync_user_roles: false,
        sign_authn: false,
        allow_login_with_defaults: false,
        is_managed_by_file: false,
        role_mappings: [],
      });
    const result = await updateSamlIdentityProvider({
      client: createClient({ apiKey: "test-key", baseUrl }),
      idpId: "idp",
      syncUserRoles: false,
      defaultSpaceId: null,
    });
    expect(result.syncUserRoles).toBe(false);
    expect(result.emailDomains).toEqual(["example.com"]);
    expect(scope.isDone()).toBe(true);
  });
});
