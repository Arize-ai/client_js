import { describe, expect, it } from "vitest";
import type { SamlRoleMappingInput } from "../../types";
import {
  toSamlCreate,
  toSamlUpdate,
  toSamlMappingUpdate,
  transformSamlIdentityProvider,
  transformSamlIdentityProviderSummary,
} from "../utils";

describe("SAML role mapping updates", () => {
  const cases: {
    name: string;
    input: Partial<SamlRoleMappingInput>;
    expected: Record<string, unknown>;
  }[] = [
    {
      name: "omits fields that are not supplied",
      input: { attributes: { groups: "admins" } },
      expected: { attributes: { groups: "admins" } },
    },
    {
      name: "preserves false, null organization, and empty lists",
      input: {
        isAccountAdmin: false,
        organization: null,
        spaceRoles: [],
        projectRoles: [],
      },
      expected: {
        is_account_admin: false,
        organization: null,
        space_roles: [],
        project_roles: [],
      },
    },
    {
      name: "preserves null project roles to disable management",
      input: { projectRoles: null },
      expected: { project_roles: null },
    },
    {
      name: "converts assignment IDs",
      input: {
        organization: { organizationId: "org", roleId: "org-role" },
        spaceRoles: [{ spaceId: "space", roleId: "space-role" }],
        projectRoles: [{ projectId: "project", roleId: "project-role" }],
      },
      expected: {
        organization: { organization_id: "org", role_id: "org-role" },
        space_roles: [{ space_id: "space", role_id: "space-role" }],
        project_roles: [{ project_id: "project", role_id: "project-role" }],
      },
    },
  ];

  it.each(cases)("$name", ({ input, expected }) => {
    expect(JSON.parse(JSON.stringify(toSamlMappingUpdate(input)))).toEqual(
      expected,
    );
  });
});

describe("SAML identity provider conversions", () => {
  it("preserves omitted, null, false, and empty fields on update", () => {
    const body = toSamlUpdate({
      syncUserRoles: false,
      defaultSpaceId: null,
      emailDomains: [],
    });
    expect(JSON.parse(JSON.stringify(body))).toEqual({
      sync_user_roles: false,
      default_space_id: null,
      email_domains: [],
    });
  });

  it("converts nested role mappings on create", () => {
    const body = toSamlCreate({
      emailDomains: ["example.com"],
      metadataXml: "xml",
      enforceSaml: false,
      syncUserRoles: true,
      signAuthn: false,
      allowLoginWithDefaults: false,
      roleMappings: [
        {
          attributes: { group: "admin" },
          isAccountAdmin: true,
          organization: { organizationId: "org", roleId: "role" },
          spaceRoles: [{ spaceId: "space", roleId: "role" }],
          projectRoles: null,
        },
      ],
    });
    expect(body.role_mappings?.[0]).toMatchObject({
      is_account_admin: true,
      organization: { organization_id: "org", role_id: "role" },
      space_roles: [{ space_id: "space", role_id: "role" }],
      project_roles: null,
    });
  });

  it("converts response fields, nullable IDs, and timestamps", () => {
    const result = transformSamlIdentityProvider({
      id: "idp",
      email_domains: ["example.com"],
      domain_verification: [{ domain: "example.com", validated: true }],
      metadata_url: null,
      metadata_xml: "xml",
      enforce_saml: false,
      sync_user_roles: true,
      sign_authn: false,
      allow_login_with_defaults: false,
      is_managed_by_file: false,
      created_at: "2026-01-01T00:00:00Z",
      updated_at: null,
      role_mappings: [
        {
          id: null,
          attributes: { group: "admin" },
          is_account_admin: true,
          space_roles: [],
          project_roles: null,
        },
      ],
    });
    expect(result.createdAt).toEqual(new Date("2026-01-01T00:00:00Z"));
    expect(result.updatedAt).toBeNull();
    expect(result.roleMappings[0]).toMatchObject({
      id: null,
      isAccountAdmin: true,
      projectRoles: null,
    });
    expect(result.domainVerification).toEqual([
      { domain: "example.com", validated: true },
    ]);
  });
});

it("converts summary fields without requiring metadata or mappings", () => {
  const result = transformSamlIdentityProviderSummary({
    id: "idp",
    email_domains: ["example.com"],
    domain_verification: [],
    enforce_saml: false,
    sync_user_roles: true,
    sign_authn: false,
    allow_login_with_defaults: false,
    is_managed_by_file: false,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: null,
  });
  expect(result.id).toBe("idp");
  expect(result.createdAt).toEqual(new Date("2026-01-01T00:00:00Z"));
  expect(result).not.toHaveProperty("roleMappings");
  expect(result).not.toHaveProperty("metadataXml");
});

it.each([null, []])(
  "preserves project role state %s through a read and create conversion",
  (projectRoles) => {
    const read = transformSamlIdentityProvider({
      id: "idp",
      email_domains: ["example.com"],
      domain_verification: [],
      enforce_saml: false,
      sync_user_roles: true,
      sign_authn: false,
      allow_login_with_defaults: false,
      is_managed_by_file: false,
      role_mappings: [
        {
          id: "mapping",
          attributes: { groups: "admins" },
          is_account_admin: true,
          space_roles: [],
          project_roles: projectRoles,
        },
      ],
    });
    const write = toSamlCreate({
      emailDomains: read.emailDomains,
      enforceSaml: read.enforceSaml,
      syncUserRoles: read.syncUserRoles,
      signAuthn: read.signAuthn,
      allowLoginWithDefaults: read.allowLoginWithDefaults,
      metadataXml: "xml",
      roleMappings: read.roleMappings,
    });
    expect(write.role_mappings?.[0]?.project_roles).toEqual(projectRoles);
  },
);
