import { afterEach, describe, expect, it, vi } from "vitest";
import { createClient } from "../../client";
import { listProjects } from "../listProjects";
import { mockRawProject } from "./fixtures";

afterEach(() => vi.unstubAllGlobals());

describe("listProjects", () => {
  it.each([undefined, "APPLICATION", "HARNESS", "EXPERIMENT"] as const)(
    "serializes project type %s in the request URL",
    async (projectType) => {
      const fetch = vi
        .fn()
        .mockResolvedValue(
          new Response(
            JSON.stringify({ projects: [], pagination: { has_more: false } }),
            { status: 200, headers: { "Content-Type": "application/json" } },
          ),
        );
      vi.stubGlobal("fetch", fetch);

      const client = createClient({
        apiKey: "test-key",
        baseUrl: "https://api.example.com",
        getEnvironmentOptions: () => ({}),
      });
      await listProjects({ client, projectType });

      const [request] = fetch.mock.calls[0] as [Request];
      const query = new URL(request.url).searchParams;
      if (projectType === undefined) {
        expect(query.has("project_type")).toBe(false);
      } else {
        expect(query.get("project_type")).toBe(projectType);
      }
    },
  );

  it.each([undefined, "APPLICATION", "HARNESS", "EXPERIMENT"] as const)(
    "forwards project type %s and preserves pagination",
    async (projectType) => {
      const get = vi.fn().mockResolvedValue({
        data: {
          projects: [{ ...mockRawProject, project_type: projectType ?? null }],
          pagination: { has_more: true, next_cursor: "next" },
        },
      });
      const result = await listProjects({
        client: { GET: get } as never,
        projectType,
        cursor: "previous",
      });
      expect(get).toHaveBeenCalledWith("/v2/projects", {
        params: {
          query: expect.objectContaining({
            project_type: projectType,
            cursor: "previous",
          }),
        },
      });
      expect(result.data[0].projectType).toBe(projectType ?? null);
      expect(result.pagination).toMatchObject({
        hasMore: true,
        nextCursor: "next",
      });
    },
  );
});
