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
