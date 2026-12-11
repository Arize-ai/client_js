import { Project } from "../types";
import { RawProject } from "../types/internal";

export function transformProject(project: RawProject): Project {
  const { space_id, created_at, project_type, ...rest } = project;
  return {
    ...rest,
    spaceId: space_id,
    projectType: project_type,
    createdAt: new Date(created_at),
  };
}
