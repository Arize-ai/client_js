import { components } from "../__generated__/api/v2";

export type ProjectType = components["schemas"]["ProjectType"];

export type Project = {
  id: string;
  name: string;
  spaceId: string;
  createdAt: Date;
  projectType?: ProjectType | null;
};
