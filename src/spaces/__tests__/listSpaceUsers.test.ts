import { beforeEach, describe, expect, it, vi } from "vitest";
import { listSpaceUsers } from "../listSpaceUsers";
import { mockRawSpaceUser } from "./fixtures";

describe("listSpaceUsers", () => {
  const getFn = vi.fn();

  const mockClient = {
    GET: getFn,
  } as never;

  beforeEach(() => {
    vi.restoreAllMocks();
    getFn.mockReset();
    getFn.mockResolvedValue({
      error: undefined,
      data: {
        users: [mockRawSpaceUser],
        pagination: { has_more: false },
      },
    });
  });

  it("calls GET /v2/spaces/{space_id}/users with correct params", async () => {
    await listSpaceUsers({
      client: mockClient,
      spaceId: "U3BhY2U6YWJjMTIz",
    });

    expect(getFn).toHaveBeenCalledTimes(1);
    expect(getFn).toHaveBeenCalledWith("/v2/spaces/{space_id}/users", {
      params: {
        path: { space_id: "U3BhY2U6YWJjMTIz" },
        query: { limit: 50, cursor: undefined },
      },
    });
  });

  it("passes limit query param when provided", async () => {
    await listSpaceUsers({
      client: mockClient,
      spaceId: "U3BhY2U6YWJjMTIz",
      limit: 10,
    });

    expect(getFn).toHaveBeenCalledWith("/v2/spaces/{space_id}/users", {
      params: {
        path: { space_id: "U3BhY2U6YWJjMTIz" },
        query: { limit: 10, cursor: undefined },
      },
    });
  });

  it("passes the user type filter", async () => {
    await listSpaceUsers({
      client: mockClient,
      spaceId: "space",
      userType: "BOT",
    });
    expect(getFn).toHaveBeenCalledWith("/v2/spaces/{space_id}/users", {
      params: {
        path: { space_id: "space" },
        query: { limit: 50, cursor: undefined, user_type: "BOT" },
      },
    });
  });

  it("passes cursor query param when provided", async () => {
    await listSpaceUsers({
      client: mockClient,
      spaceId: "U3BhY2U6YWJjMTIz",
      cursor: "abc123",
    });

    expect(getFn).toHaveBeenCalledWith("/v2/spaces/{space_id}/users", {
      params: {
        path: { space_id: "U3BhY2U6YWJjMTIz" },
        query: { limit: 50, cursor: "abc123" },
      },
    });
  });

  it("passes both limit and cursor together", async () => {
    await listSpaceUsers({
      client: mockClient,
      spaceId: "U3BhY2U6YWJjMTIz",
      limit: 10,
      cursor: "abc",
    });

    expect(getFn).toHaveBeenCalledWith("/v2/spaces/{space_id}/users", {
      params: {
        path: { space_id: "U3BhY2U6YWJjMTIz" },
        query: { limit: 10, cursor: "abc" },
      },
    });
  });

  it("transforms response data correctly", async () => {
    const result = await listSpaceUsers({
      client: mockClient,
      spaceId: "U3BhY2U6YWJjMTIz",
    });

    expect(result.data).toEqual([
      {
        id: mockRawSpaceUser.id,
        name: "Alice Smith",
        email: "alice@example.com",
        createdAt: new Date("2024-01-01T12:00:00.000Z"),
        roles: [{ type: "PREDEFINED", name: "MEMBER", resourceType: "SPACE" }],
        userType: "HUMAN",
        status: "ACTIVE",
      },
    ]);
    expect(result.pagination.hasMore).toBe(false);
    expect(result.pagination.nextCursor).toBeUndefined();
  });

  it("preserves the inherited account admin role", async () => {
    getFn.mockResolvedValue({
      data: {
        users: [
          {
            ...mockRawSpaceUser,
            roles: [
              {
                type: "PREDEFINED",
                name: "ADMIN",
                resource_type: "ACCOUNT",
              },
            ],
          },
        ],
        pagination: { has_more: false },
      },
    });

    const result = await listSpaceUsers({
      client: mockClient,
      spaceId: "space-1",
    });

    expect(result.data[0]?.roles).toEqual([
      { type: "PREDEFINED", name: "ADMIN", resourceType: "ACCOUNT" },
    ]);
  });

  it("returns pagination with hasMore and nextCursor when present", async () => {
    getFn.mockResolvedValue({
      error: undefined,
      data: {
        users: [mockRawSpaceUser],
        pagination: { has_more: true, next_cursor: "cursor-xyz" },
      },
    });

    const result = await listSpaceUsers({
      client: mockClient,
      spaceId: "U3BhY2U6YWJjMTIz",
    });

    expect(result.pagination.hasMore).toBe(true);
    expect(result.pagination.nextCursor).toBe("cursor-xyz");
  });

  it("returns empty users array when no users", async () => {
    getFn.mockResolvedValue({
      error: undefined,
      data: { users: [], pagination: { has_more: false } },
    });

    const result = await listSpaceUsers({
      client: mockClient,
      spaceId: "U3BhY2U6YWJjMTIz",
    });

    expect(result.data).toEqual([]);
    expect(result.pagination.hasMore).toBe(false);
  });

  it("throws when API returns error", async () => {
    getFn.mockResolvedValue({
      error: { detail: "space not found", title: "Not Found" },
    });

    await expect(
      listSpaceUsers({
        client: mockClient,
        spaceId: "U3BhY2U6YWJjMTIz",
      }),
    ).rejects.toThrow("space not found");
  });
});
