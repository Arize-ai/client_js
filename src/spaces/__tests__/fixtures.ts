import {
  RawSpace,
  RawSpaceMembership,
  RawSpaceUser,
} from "../../types/internal";

const mockDateString = "2021-01-01T00:00:00.000Z";
const mockSpaceId = "test-space-id";
const mockSpaceName = "test-space";
const mockDescription = "A test space";

export const mockSpace: RawSpace = {
  id: mockSpaceId,
  organization_id: "QWNjb3VudE9yZ2FuaXphdGlvbjox",
  name: mockSpaceName,
  description: mockDescription,
  created_at: mockDateString,
  is_private: false,
};

export const mockRawSpaceMembership: RawSpaceMembership = {
  id: "spm_001",
  user_id: "VXNlcjoxMjM0NQ==",
  space_id: "U3BhY2U6YWJjMTIz",
  role: { type: "PREDEFINED", name: "MEMBER" },
};

export const mockRawSpaceUser: RawSpaceUser = {
  id: "VXNlcjoxMjM0NQ==",
  name: "Alice Smith",
  email: "alice@example.com",
  created_at: "2024-01-01T12:00:00.000Z",
  roles: [{ type: "PREDEFINED", name: "MEMBER", resource_type: "SPACE" }],
  user_type: "HUMAN",
  status: "ACTIVE",
};
