import nock from "nock";
import { afterEach, describe, expect, it } from "vitest";
import { createClient, createIntegration } from "../../index";
import { makeLlmIntegration } from "./fixtures";

describe("createIntegration", () => {
  afterEach(() => {
    nock.cleanAll();
  });

  it("creates an Azure OpenAI integration using its endpoint and deployment names", async () => {
    const baseUrl = "https://api.example.test";
    const name = "Production Azure OpenAI";
    const response = makeLlmIntegration({
      provider: "AZURE_OPEN_AI",
      base_url: "https://my-resource.openai.azure.com",
      has_api_key: true,
      header_names: ["x-team-token"],
      model_names: ["support-gpt-4o"],
      is_default_models_enabled: false,
      is_function_calling_enabled: false,
    });
    const scope = nock(baseUrl)
      .post("/v2/integrations", {
        type: "LLM",
        name,
        config: {
          provider: "AZURE_OPEN_AI",
          base_url: "https://my-resource.openai.azure.com",
          api_key: "azure-test-key",
          headers: { "x-team-token": "test-token" },
          model_names: ["support-gpt-4o"],
          is_default_models_enabled: false,
          is_function_calling_enabled: false,
        },
      })
      .reply(201, { ...response, name });

    const integration = await createIntegration({
      client: createClient({ apiKey: "arize-test-key", baseUrl }),
      type: "LLM",
      name,
      config: {
        provider: "AZURE_OPEN_AI",
        baseUrl: "https://my-resource.openai.azure.com",
        apiKey: "azure-test-key",
        headers: { "x-team-token": "test-token" },
        modelNames: ["support-gpt-4o"],
        isDefaultModelsEnabled: false,
        isFunctionCallingEnabled: false,
      },
    });

    scope.done();
    expect(integration.type).toBe("LLM");
    expect(integration.config).toEqual({
      provider: "AZURE_OPEN_AI",
      baseUrl: "https://my-resource.openai.azure.com",
      hasApiKey: true,
      headerNames: ["x-team-token"],
      modelNames: ["support-gpt-4o"],
      isDefaultModelsEnabled: false,
      isFunctionCallingEnabled: false,
    });
  });
});
