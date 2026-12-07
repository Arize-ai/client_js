export type SamlOrganizationAssignment = {
  organizationId: string;
  roleId: string;
};
export type SamlSpaceAssignment = { spaceId: string; roleId: string };
export type SamlProjectAssignment = { projectId: string; roleId: string };

export type SamlRoleMappingInput = {
  attributes: Record<string, string>;
  isAccountAdmin: boolean;
  organization?: SamlOrganizationAssignment | null;
  spaceRoles?: SamlSpaceAssignment[];
  projectRoles?: SamlProjectAssignment[] | null;
};
export type SamlRoleMapping = SamlRoleMappingInput & {
  id: string | null;
  spaceRoles: SamlSpaceAssignment[];
  projectRoles: SamlProjectAssignment[] | null;
};
export type SamlIdentityProvider = {
  id: string;
  emailDomains: string[];
  domainVerification: { domain: string; validated: boolean }[];
  metadataUrl?: string | null;
  metadataXml?: string | null;
  defaultOrganizationId?: string | null;
  defaultSpaceId?: string | null;
  defaultOrganizationRoleId?: string | null;
  defaultSpaceRoleId?: string | null;
  enforceSaml: boolean;
  syncUserRoles: boolean;
  signAuthn: boolean;
  allowLoginWithDefaults: boolean;
  isManagedByFile: boolean;
  createdAt?: Date | null;
  updatedAt?: Date | null;
  roleMappings: SamlRoleMapping[];
};
export type SamlIdentityProviderConfiguration = {
  emailDomains: string[];
  metadataUrl?: string;
  metadataXml?: string;
  defaultOrganizationId?: string | null;
  defaultSpaceId?: string | null;
  defaultOrganizationRoleId?: string | null;
  defaultSpaceRoleId?: string | null;
  enforceSaml: boolean;
  syncUserRoles: boolean;
  signAuthn: boolean;
  allowLoginWithDefaults: boolean;
};
export type CreateSamlIdentityProviderInput =
  SamlIdentityProviderConfiguration & { roleMappings?: SamlRoleMappingInput[] };
export type UpdateSamlIdentityProviderInput =
  Partial<SamlIdentityProviderConfiguration>;

export type SamlIdentityProviderSummary = Pick<
  SamlIdentityProvider,
  | "id"
  | "emailDomains"
  | "domainVerification"
  | "enforceSaml"
  | "syncUserRoles"
  | "signAuthn"
  | "allowLoginWithDefaults"
  | "isManagedByFile"
  | "createdAt"
  | "updatedAt"
>;
