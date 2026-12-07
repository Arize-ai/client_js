import { afterEach, describe, expect, it } from "vitest";
import nock from "nock";
import { createClient } from "../../client";
import type { SamlRoleMappingInput } from "../../types";
import { updateSamlRoleMapping } from "../updateSamlRoleMapping";

afterEach(() => nock.cleanAll());

describe("updateSamlRoleMapping", () => {
  const cases: {
    name: string;
    input: Partial<SamlRoleMappingInput>;
    body: nock.RequestBodyMatcher;
  }[] = [
    {
      name: "omits fields that are not supplied",
      input: { attributes: { groups: "admins" } },
      body: { attributes: { groups: "admins" } },
    },
    {
      name: "sends false, null organization, and empty assignment lists",
      input: {
        isAccountAdmin: false,
        organization: null,
        spaceRoles: [],
        projectRoles: [],
      },
      body: {
        is_account_admin: false,
        organization: null,
        space_roles: [],
        project_roles: [],
      },
    },
    {
      name: "sends null project roles to disable management",
      input: { projectRoles: null },
      body: { project_roles: null },
    },
  ];

  it.each(cases)("$name", async ({ input, body }) => {
    const baseUrl = "https://saml-test.example.com";
    const scope = nock(baseUrl)
      .patch("/v2/saml-identity-providers/idp/role-mappings/mapping", body)
      .reply(200, {
        id: "mapping",
        attributes: { groups: "admins" },
        is_account_admin: false,
        organization: null,
        space_roles: [],
        project_roles: [],
      });
    const result = await updateSamlRoleMapping({
      client: createClient({ apiKey: "test-key", baseUrl }),
      idpId: "idp",
      mappingId: "mapping",
      ...input,
    });
    expect(result).toEqual({
      id: "mapping",
      attributes: { groups: "admins" },
      isAccountAdmin: false,
      organization: null,
      spaceRoles: [],
      projectRoles: [],
    });
    expect(scope.isDone()).toBe(true);
  });
});
