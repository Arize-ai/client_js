import { expect, it, vi } from "vitest";
import { getRole } from "../getRole";
import { createClient } from "../../client";
import { mockRole } from "./fixtures";

it("preserves unfamiliar permissions in role responses", async () => {
  const permissions = ["PROJECT_READ", "FUTURE_PERMISSION_EXAMPLE"];
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(Response.json({ ...mockRole, permissions })),
  );
  try {
    const client = createClient({
      apiKey: "test-key",
      baseUrl: "https://example.test",
      getEnvironmentOptions: () => ({}),
    });
    const role = await getRole({ client, roleId: mockRole.id });
    expect(role.permissions).toEqual(permissions);
  } finally {
    vi.unstubAllGlobals();
  }
});
