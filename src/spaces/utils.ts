import {
  RoleLineageEntry,
  Space,
  SpaceMembership,
  SpaceRoleAssignment,
  SpaceUser,
} from "../types";
import { RawSpace, RawSpaceMembership, RawSpaceUser } from "../types/internal";
import { components } from "../__generated__/api/v2";

export function transformSpace(space: RawSpace): Space {
  const {
    created_at,
    is_private,
    organization_id,
    default_llm_integration,
    ml_models_enabled,
    gradient_start_color,
    gradient_end_color,
    default_agent_runtime,
    ...rest
  } = space;
  return {
    ...rest,
    organizationId: organization_id,
    isPrivate: is_private,
    createdAt: new Date(created_at),
    defaultLlmIntegration: default_llm_integration
      ? {
          integrationId: default_llm_integration.integration_id,
          modelName: default_llm_integration.model_name,
        }
      : default_llm_integration,
    mlModelsEnabled: ml_models_enabled,
    gradientStartColor: gradient_start_color,
    gradientEndColor: gradient_end_color,
    defaultAgentRuntime: default_agent_runtime
      ? { integrationId: default_agent_runtime.integration_id }
      : default_agent_runtime,
  };
}

function transformRoleLineageEntry(
  raw: components["schemas"]["RoleLineageEntry"],
): RoleLineageEntry {
  if (raw.type === "PREDEFINED") {
    return {
      type: "PREDEFINED",
      name: raw.name,
      resourceType: raw.resource_type,
    };
  }
  return {
    type: "CUSTOM",
    id: raw.id,
    name: raw.name,
    resourceType: raw.resource_type,
  };
}

function transformSpaceRoleAssignment(
  raw: components["schemas"]["SpaceRoleAssignment"],
): SpaceRoleAssignment {
  if (raw.type === "PREDEFINED") {
    return { type: "PREDEFINED", name: raw.name };
  }
  return { type: "CUSTOM", id: raw.id, name: raw.name };
}

export function transformSpaceMembership(
  membership: RawSpaceMembership,
): SpaceMembership {
  return {
    id: membership.id,
    userId: membership.user_id,
    spaceId: membership.space_id,
    role: transformSpaceRoleAssignment(membership.role),
  };
}

export function transformSpaceUser(user: RawSpaceUser): SpaceUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: new Date(user.created_at),
    roles: user.roles.map(transformRoleLineageEntry),
    userType: user.user_type,
    status: user.status,
  };
}
