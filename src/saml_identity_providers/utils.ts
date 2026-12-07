import type { components } from "../__generated__/api/v2";
import type {
  CreateSamlIdentityProviderInput,
  UpdateSamlIdentityProviderInput,
  SamlIdentityProvider,
  SamlIdentityProviderSummary,
  SamlRoleMappingInput,
  SamlRoleMapping,
} from "../types";

type RawIdp = components["schemas"]["SamlIdentityProvider"];
type RawCreate = components["schemas"]["CreateSamlIdentityProviderRequest"];
type RawUpdate = components["schemas"]["UpdateSamlIdentityProviderRequest"];

export function transformSamlIdentityProviderSummary(
  raw: components["schemas"]["SamlIdentityProviderSummary"],
): SamlIdentityProviderSummary {
  return {
    id: raw.id,
    emailDomains: raw.email_domains,
    domainVerification: raw.domain_verification,
    enforceSaml: raw.enforce_saml,
    syncUserRoles: raw.sync_user_roles,
    signAuthn: raw.sign_authn,
    allowLoginWithDefaults: raw.allow_login_with_defaults,
    isManagedByFile: raw.is_managed_by_file,
    createdAt:
      raw.created_at == null ? raw.created_at : new Date(raw.created_at),
    updatedAt:
      raw.updated_at == null ? raw.updated_at : new Date(raw.updated_at),
  };
}
export function transformSamlIdentityProvider(
  raw: RawIdp,
): SamlIdentityProvider {
  return {
    ...transformSamlIdentityProviderSummary(raw),
    metadataUrl: raw.metadata_url,
    metadataXml: raw.metadata_xml,
    defaultOrganizationId: raw.default_organization_id,
    defaultSpaceId: raw.default_space_id,
    defaultOrganizationRoleId: raw.default_organization_role_id,
    defaultSpaceRoleId: raw.default_space_role_id,
    roleMappings: raw.role_mappings.map(transformSamlRoleMapping),
  };
}
export function toSamlMappingUpdate(
  mapping: Partial<SamlRoleMappingInput>,
): components["schemas"]["UpdateSamlRoleMappingRequest"] {
  return {
    attributes: mapping.attributes,
    is_account_admin: mapping.isAccountAdmin,
    organization:
      mapping.organization == null
        ? mapping.organization
        : {
            organization_id: mapping.organization.organizationId,
            role_id: mapping.organization.roleId,
          },
    space_roles: mapping.spaceRoles?.map((role) => ({
      space_id: role.spaceId,
      role_id: role.roleId,
    })),
    project_roles:
      mapping.projectRoles == null
        ? mapping.projectRoles
        : mapping.projectRoles.map((role) => ({
            project_id: role.projectId,
            role_id: role.roleId,
          })),
  };
}
export function toSamlUpdate(
  input: UpdateSamlIdentityProviderInput,
): RawUpdate {
  return {
    email_domains: input.emailDomains,
    metadata_url: input.metadataUrl,
    metadata_xml: input.metadataXml,
    default_organization_id: input.defaultOrganizationId,
    default_space_id: input.defaultSpaceId,
    default_organization_role_id: input.defaultOrganizationRoleId,
    default_space_role_id: input.defaultSpaceRoleId,
    enforce_saml: input.enforceSaml,
    sync_user_roles: input.syncUserRoles,
    sign_authn: input.signAuthn,
    allow_login_with_defaults: input.allowLoginWithDefaults,
  };
}
export function toSamlCreate(
  input: CreateSamlIdentityProviderInput,
): RawCreate {
  return {
    ...toSamlUpdate(input),
    email_domains: input.emailDomains,
    enforce_saml: input.enforceSaml,
    sync_user_roles: input.syncUserRoles,
    sign_authn: input.signAuthn,
    allow_login_with_defaults: input.allowLoginWithDefaults,
    role_mappings: input.roleMappings?.map(transformMappingInput),
  };
}

export function transformSamlRoleMapping(
  mapping: components["schemas"]["SamlRoleMapping"],
): SamlRoleMapping {
  return {
    id: mapping.id,
    attributes: mapping.attributes,
    isAccountAdmin: mapping.is_account_admin,
    organization:
      mapping.organization == null
        ? mapping.organization
        : {
            organizationId: mapping.organization.organization_id,
            roleId: mapping.organization.role_id,
          },
    spaceRoles: mapping.space_roles.map((role) => ({
      spaceId: role.space_id,
      roleId: role.role_id,
    })),
    projectRoles:
      mapping.project_roles == null
        ? null
        : mapping.project_roles.map((role) => ({
            projectId: role.project_id,
            roleId: role.role_id,
          })),
  };
}

export function transformMappingInput(
  mapping: SamlRoleMappingInput,
): components["schemas"]["CreateSamlRoleMappingRequest"] {
  return {
    ...toSamlMappingUpdate(mapping),
    attributes: mapping.attributes,
    is_account_admin: mapping.isAccountAdmin,
  };
}
