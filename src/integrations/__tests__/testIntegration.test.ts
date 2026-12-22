import nock from "nock";
import { afterEach, describe, expect, it } from "vitest";
import {
  AuthorizationError,
  createClient,
  IntegrationTestResult,
  testIntegration,
} from "../../index";
import { ResolutionError } from "../../errors";
import { mockLlmIntegration } from "./fixtures";

describe("testIntegration", () => {
  const baseUrl = "https://api.example.test";
  const client = createClient({ apiKey: "test-key", baseUrl });
  const spaceId = "U3BhY2U6MTIzOmFiYw==";
  const model = "gpt-4o";
  const path = `/v2/integrations/${encodeURIComponent(mockLlmIntegration.id)}/test`;

  afterEach(() => {
    nock.cleanAll();
  });

  it("resolves both names and tests the saved LLM integration in the selected space", async () => {
    const space = "Development";
    const scope = nock(baseUrl)
      .get("/v2/spaces")
      .query({ name: space, limit: 100 })
      .reply(200, {
        spaces: [{ name: space, id: spaceId }],
        pagination: { next_cursor: null },
      })
      .get("/v2/integrations")
      .query({
        type: "LLM",
        space_id: spaceId,
        name: mockLlmIntegration.name,
        limit: 100,
      })
      .reply(200, {
        integrations: [mockLlmIntegration],
        pagination: { next_cursor: null },
      })
      .post(path, { space_id: spaceId, model })
      .reply(200, { success: true, error_message: null });

    const result: IntegrationTestResult = await testIntegration({
      client,
      integration: mockLlmIntegration.name,
      space,
      model,
    });

    scope.done();
    expect(result).toEqual({ success: true, errorMessage: null });
  });

  it.each(["", " \t\n", "m".repeat(257)])(
    "rejects an invalid model before making either name lookup",
    async (invalidModel) => {
      await expect(
        testIntegration({
          client,
          integration: mockLlmIntegration.name,
          space: "Development",
          model: invalidModel,
        }),
      ).rejects.toThrow("Model must contain 1–256 characters");
    },
  );

  it.each([model, "m".repeat(256)])(
    "sends the trimmed model",
    async (trimmedModel) => {
      const scope = nock(baseUrl)
        .post(path, { space_id: spaceId, model: trimmedModel })
        .reply(200, { success: true, error_message: null });

      await testIntegration({
        client,
        integration: mockLlmIntegration.id,
        space: spaceId,
        model: `  ${trimmedModel}\t`,
      });

      scope.done();
    },
  );

  it("throws when the space name cannot be resolved", async () => {
    const scope = nock(baseUrl)
      .get("/v2/spaces")
      .query({ name: "missing space", limit: 100 })
      .reply(200, { spaces: [], pagination: {} });

    await expect(
      testIntegration({
        client,
        integration: mockLlmIntegration.name,
        space: "missing space",
        model,
      }),
    ).rejects.toBeInstanceOf(ResolutionError);
    scope.done();
  });

  it("throws when the integration name cannot be resolved", async () => {
    const scope = nock(baseUrl);
    for (const provider of [
      undefined,
      "TYPE_SAFE_AI",
      "PERPLEXITY",
      "CLOUDFLARE",
      "AZURE_OPEN_AI",
    ]) {
      scope
        .get("/v2/integrations")
        .query({
          type: "LLM",
          space_id: spaceId,
          name: "missing integration",
          limit: 100,
          ...(provider && { provider }),
        })
        .reply(200, { integrations: [], pagination: {} });
    }

    await expect(
      testIntegration({
        client,
        integration: "missing integration",
        space: spaceId,
        model,
      }),
    ).rejects.toBeInstanceOf(ResolutionError);
    scope.done();
  });

  it("uses supplied IDs directly and returns a failed provider test", async () => {
    const errorMessage = "The model is unavailable.";
    const scope = nock(baseUrl)
      .post(path, { space_id: spaceId, model })
      .reply(200, { success: false, error_message: errorMessage });

    const result = await testIntegration({
      client,
      integration: mockLlmIntegration.id,
      space: spaceId,
      model,
    });

    scope.done();
    expect(result).toEqual({ success: false, errorMessage });
  });

  it("throws the SDK authorization error when the caller cannot run models", async () => {
    const scope = nock(baseUrl)
      .post(path, { space_id: spaceId, model })
      .reply(403, { status: 403, title: "Forbidden" });

    await expect(
      testIntegration({
        client,
        integration: mockLlmIntegration.id,
        space: spaceId,
        model,
      }),
    ).rejects.toBeInstanceOf(AuthorizationError);
    scope.done();
  });
});
