import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ArizeClient } from "../../types";
import { deleteSpansByIds, deleteSpansByTimeRange } from "../deleteSpans";
import { findProjectId } from "../../utils/resolve";

vi.mock("../../client", () => ({
  createClient: vi.fn(),
}));

vi.mock("../../utils/warning", () => ({
  warnPreRelease: vi.fn(),
}));

vi.mock("../../utils/resolve", () => ({
  findProjectId: vi.fn().mockResolvedValue("resolved-project-id"),
  toSpaceRef: vi.fn().mockReturnValue(undefined),
}));

describe("deleteSpansByIds", () => {
  beforeEach(() => {
    vi.mocked(findProjectId).mockClear();
  });

  it("should throw without a request when spanIds is empty", async () => {
    const mockDelete = vi.fn();
    const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

    await expect(
      deleteSpansByIds({
        client: mockClient,
        project: "UHJvamVjdDox",
        spanIds: [],
      }),
    ).rejects.toThrow("spanIds must not be empty");
    expect(mockDelete).not.toHaveBeenCalled();
    expect(vi.mocked(findProjectId)).not.toHaveBeenCalled();
  });

  it("should call DELETE /v2/spans with delete_by SPAN_IDS and the resolved project ID", async () => {
    const mockDelete = vi.fn().mockResolvedValue({
      data: {
        completed: true,
        deleted_span_ids: ["span-1", "span-2"],
        not_deleted_span_ids: [],
      },
    });
    const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

    await deleteSpansByIds({
      client: mockClient,
      project: "UHJvamVjdDox",
      spanIds: ["span-1", "span-2"],
    });

    expect(mockDelete).toHaveBeenCalledOnce();
    expect(mockDelete).toHaveBeenCalledWith("/v2/spans", {
      body: {
        delete_by: "SPAN_IDS",
        project_id: "resolved-project-id",
        span_ids: ["span-1", "span-2"],
      },
    });
  });

  it("should return SpanDeleteResult with deleted, queued and not-deleted IDs", async () => {
    const mockDelete = vi.fn().mockResolvedValue({
      data: {
        completed: true,
        deleted_span_ids: ["span-1"],
        queued_for_deletion_span_ids: ["span-old"],
        not_deleted_span_ids: ["span-2"],
      },
    });
    const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

    const result = await deleteSpansByIds({
      client: mockClient,
      project: "UHJvamVjdDox",
      spanIds: ["span-1", "span-old", "span-2"],
    });

    expect(result).toEqual({
      completed: true,
      deletedSpanIds: ["span-1"],
      queuedForDeletionSpanIds: ["span-old"],
      notDeletedSpanIds: ["span-2"],
      deletedIntervals: [],
    });
  });

  it("should return completed=false when server could not fully process", async () => {
    const mockDelete = vi.fn().mockResolvedValue({
      data: {
        completed: false,
        deleted_span_ids: ["span-1"],
        not_deleted_span_ids: ["span-2"],
      },
    });
    const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

    const result = await deleteSpansByIds({
      client: mockClient,
      project: "UHJvamVjdDox",
      spanIds: ["span-1", "span-2"],
    });

    expect(result.completed).toBe(false);
    expect(result.deletedSpanIds).toEqual(["span-1"]);
    expect(result.notDeletedSpanIds).toEqual(["span-2"]);
  });

  it("should throw on API error response", async () => {
    const mockDelete = vi.fn().mockResolvedValue({
      error: { status: 404, title: "Not Found", detail: "Project not found" },
    });
    const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

    await expect(
      deleteSpansByIds({
        client: mockClient,
        project: "UHJvamVjdDox",
        spanIds: ["span-1"],
      }),
    ).rejects.toThrow();
  });
});

describe("deleteSpansByTimeRange", () => {
  beforeEach(() => {
    vi.mocked(findProjectId).mockClear();
  });

  it.each([
    {
      name: "startTime is not midnight UTC",
      startTime: new Date("2026-01-01T05:00:00Z"),
      endTime: new Date("2026-01-08T00:00:00Z"),
      message: "startTime must be exactly 00:00 UTC",
    },
    {
      name: "endTime is not midnight UTC",
      startTime: new Date("2026-01-01T00:00:00Z"),
      endTime: new Date("2026-01-08T00:00:00-05:00"),
      message: "endTime must be exactly 00:00 UTC",
    },
    {
      name: "startTime is invalid",
      startTime: new Date("not a date"),
      endTime: new Date("2026-01-08T00:00:00Z"),
      message: "startTime is not a valid date",
    },
    {
      name: "endTime is invalid",
      startTime: new Date("2026-01-01T00:00:00Z"),
      endTime: new Date("not a date"),
      message: "endTime is not a valid date",
    },
    {
      name: "startTime equals endTime",
      startTime: new Date("2026-01-08T00:00:00Z"),
      endTime: new Date("2026-01-08T00:00:00Z"),
      message: "startTime must be before endTime",
    },
    {
      name: "startTime is a millisecond past midnight UTC",
      startTime: new Date("2026-01-01T00:00:00.001Z"),
      endTime: new Date("2026-01-08T00:00:00Z"),
      message: "startTime must be exactly 00:00 UTC",
    },
    {
      name: "startTime is after endTime",
      startTime: new Date("2026-01-08T00:00:00Z"),
      endTime: new Date("2026-01-01T00:00:00Z"),
      message: "startTime must be before endTime",
    },
  ])(
    "should throw without a request when $name",
    async ({ startTime, endTime, message }) => {
      const mockDelete = vi.fn();
      const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

      await expect(
        deleteSpansByTimeRange({
          client: mockClient,
          project: "UHJvamVjdDox",
          startTime,
          endTime,
        }),
      ).rejects.toThrow(message);
      expect(mockDelete).not.toHaveBeenCalled();
      expect(vi.mocked(findProjectId)).not.toHaveBeenCalled();
    },
  );

  it("should delete whole days with delete_by TIME_RANGE", async () => {
    const mockDelete = vi.fn().mockResolvedValue({
      data: {
        completed: true,
        deleted_span_ids: [],
        not_deleted_span_ids: [],
        deleted_intervals: [
          {
            start_time: "2026-01-01T00:00:00Z",
            end_time: "2026-01-08T00:00:00Z",
          },
        ],
      },
    });
    const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

    const result = await deleteSpansByTimeRange({
      client: mockClient,
      project: "UHJvamVjdDox",
      startTime: new Date("2026-01-01T00:00:00Z"),
      endTime: new Date("2026-01-08T00:00:00Z"),
    });

    expect(mockDelete).toHaveBeenCalledOnce();
    expect(mockDelete).toHaveBeenCalledWith("/v2/spans", {
      body: {
        delete_by: "TIME_RANGE",
        project_id: "resolved-project-id",
        start_time: "2026-01-01T00:00:00.000Z",
        end_time: "2026-01-08T00:00:00.000Z",
      },
    });
    expect(result).toEqual({
      completed: true,
      deletedSpanIds: [],
      queuedForDeletionSpanIds: [],
      notDeletedSpanIds: [],
      deletedIntervals: [
        {
          startTime: new Date("2026-01-01T00:00:00Z"),
          endTime: new Date("2026-01-08T00:00:00Z"),
        },
      ],
    });
  });

  it("should throw on API error response", async () => {
    const mockDelete = vi.fn().mockResolvedValue({
      error: { status: 403, title: "Forbidden", detail: "Permission denied" },
    });
    const mockClient = { DELETE: mockDelete } as unknown as ArizeClient;

    await expect(
      deleteSpansByTimeRange({
        client: mockClient,
        project: "UHJvamVjdDox",
        startTime: new Date("2026-01-01T00:00:00Z"),
        endTime: new Date("2026-01-08T00:00:00Z"),
      }),
    ).rejects.toThrow();
  });
});
