import { components } from "../__generated__/api/v2";

export type Space = {
  id: string;
  organizationId?: string;
  name: string;
  description: string;
  isPrivate: boolean;
  createdAt: Date;
  defaultLlmIntegration?: DefaultLlmIntegration | null;
  mlModelsEnabled?: boolean;
  gradientStartColor?: string;
  gradientEndColor?: string;
  defaultAgentRuntime?: DefaultAgentRuntime | null;
};

export type DefaultLlmIntegration = {
  integrationId: string;
  modelName: string;
};

export type DefaultAgentRuntime = {
  integrationId: string;
};

export type UserSpaceRole = components["schemas"]["UserSpaceRole"];

export type PredefinedSpaceRole = {
  type: "PREDEFINED";
  name: UserSpaceRole;
};

export type CustomSpaceRole = {
  type: "CUSTOM";
  id: string;
  name?: string;
};

/** Space-level role assignment — either a predefined role or a custom RBAC role. */
export type SpaceRoleAssignment = PredefinedSpaceRole | CustomSpaceRole;

export type SpaceMembership = {
  id: string;
  userId: string;
  spaceId: string;
  role: SpaceRoleAssignment;
};

export type RoleResourceType = components["schemas"]["RoleResourceType"];
export type UserType = components["schemas"]["UserType"];

export type PredefinedRoleLineageEntry = {
  type: "PREDEFINED";
  name: components["schemas"]["PredefinedRoleLineageEntry"]["name"];
  resourceType: RoleResourceType;
};

export type CustomRoleLineageEntry = {
  type: "CUSTOM";
  id: string;
  name: string;
  resourceType: RoleResourceType;
};

/** A role in the hierarchy lineage chain (space → organization → account). */
export type RoleLineageEntry =
  | PredefinedRoleLineageEntry
  | CustomRoleLineageEntry;

export type SpaceUser = {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  roles: RoleLineageEntry[];
  userType: UserType;
  status: components["schemas"]["UserStatus"];
};
