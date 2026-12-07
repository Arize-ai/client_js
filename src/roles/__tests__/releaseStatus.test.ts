import { expect, it, vi } from "vitest";
import { createRole, deleteRole, getRole, listRoles, updateRole } from "..";
import { createClient } from "../../client";
import { mockRole } from "./fixtures";

it("does not warn when calling Stable role operations", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(
      Response.json({ roles: [mockRole], pagination: { has_more: false } }),
    )
    .mockResolvedValueOnce(Response.json(mockRole))
    .mockResolvedValueOnce(Response.json(mockRole, { status: 201 }))
    .mockResolvedValueOnce(Response.json(mockRole))
    .mockResolvedValueOnce(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetchMock);
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

  try {
    const client = createClient({
      apiKey: "test-key",
      baseUrl: "https://example.test",
      getEnvironmentOptions: () => ({}),
    });
    await listRoles({ client });
    await getRole({ client, roleId: mockRole.id });
    await createRole({
      client,
      name: mockRole.name,
      permissions: ["PROJECT_READ"],
    });
    await updateRole({ client, roleId: mockRole.id, name: "Renamed" });
    await deleteRole({ client, roleId: mockRole.id });

    expect(warn).not.toHaveBeenCalled();
  } finally {
    warn.mockRestore();
    vi.unstubAllGlobals();
  }
});
