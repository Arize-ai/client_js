import { afterEach, expect, it, vi } from "vitest";
import {
  createIntegration,
  deleteIntegration,
  getIntegration,
  listIntegrations,
  testIntegration,
  updateIntegration,
} from "..";
import { createClient } from "../../client";
import * as warnings from "../../utils/warning";
import { mockLlmIntegration } from "./fixtures";

afterEach(() => {
  vi.restoreAllMocks();
});

it("calls all six stable integration operations without a prerelease warning", async () => {
  const warn = vi
    .spyOn(warnings, "warnPreRelease")
    .mockImplementation(() => {});
  vi.spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(
      Response.json({
        integrations: [mockLlmIntegration],
        pagination: { has_more: false },
      }),
    )
    .mockResolvedValueOnce(Response.json(mockLlmIntegration))
    .mockResolvedValueOnce(Response.json(mockLlmIntegration, { status: 201 }))
    .mockResolvedValueOnce(Response.json(mockLlmIntegration))
    .mockResolvedValueOnce(
      Response.json({ success: true, error_message: null }),
    )
    .mockResolvedValueOnce(new Response(null, { status: 204 }));

  const client = createClient({
    apiKey: "test-key",
    baseUrl: "https://example.test",
    getEnvironmentOptions: () => ({}),
  });
  const integration = mockLlmIntegration.id;
  await listIntegrations({ client });
  await getIntegration({ client, integration });
  await createIntegration({
    client,
    type: "LLM",
    name: "Model",
    config: { provider: "OPEN_AI", apiKey: "test-key" },
  });
  await updateIntegration({
    client,
    integration,
    type: "LLM",
    name: "Updated",
  });
  await testIntegration({
    client,
    integration,
    space: "U3BhY2U6MTIz",
    model: "model",
  });
  await deleteIntegration({ client, integration });

  expect(warn).not.toHaveBeenCalled();
});
