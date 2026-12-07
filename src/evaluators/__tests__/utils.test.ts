import { describe, expect, it } from "vitest";
import {
  codeConfigToRaw,
  decisionJudgeConfigToRaw,
  templateConfigToRaw,
  transformEvaluator,
  transformEvaluatorLlmConfig,
  transformEvaluatorVersion,
  transformEvaluatorWithVersion,
  transformTemplateConfig,
} from "../utils";
import { CodeConfig, TemplateConfigInput } from "../../types";
import {
  decisionJudgeConfig,
  mockAiIntegrationId,
  mockCodeEvaluatorId,
  mockCodeVersionId,
  mockEvaluatorId,
  mockRawCodeEvaluator,
  mockRawCodeEvaluatorWithVersion,
  mockRawCustomCodeConfig,
  mockRawEvaluator,
  mockRawEvaluatorNullableFields,
  mockRawEvaluatorVersion,
  mockRawEvaluatorVersionCustomCode,
  mockRawEvaluatorVersionDecisionJudge,
  mockRawEvaluatorVersionHarness,
  mockRawEvaluatorVersionManagedCode,
  mockRawEvaluatorVersionNullableFields,
  mockRawEvaluatorVersionRemote,
  mockRemoteIntegrationId,
  mockRawEvaluatorWithVersion,
  mockRawLlmConfig,
  mockRawManagedCodeConfig,
  mockRawTemplateConfig,
  mockRawTemplateConfigMinimal,
  mockSpaceId,
  mockUserId,
  mockVersionId,
  rawDecisionJudgeConfig,
} from "./fixtures";

describe("transformEvaluatorLlmConfig", () => {
  it("transforms snake_case fields to camelCase", () => {
    const result = transformEvaluatorLlmConfig(mockRawLlmConfig);
    expect(result).toEqual({
      aiIntegrationId: mockAiIntegrationId,
      modelName: "gpt-4o",
      invocationParameters: { temperature: 0 },
      providerParameters: {},
    });
  });
});

describe("transformTemplateConfig", () => {
  it("transforms all fields including nested llm_config", () => {
    const result = transformTemplateConfig(mockRawTemplateConfig);
    expect(result).toEqual({
      name: "Relevance",
      template:
        "Is the response relevant?\nQuery: {{query}}\nResponse: {{response}}",
      includeExplanations: true,
      useFunctionCalling: true,
      classificationChoices: { relevant: 1, irrelevant: 0 },
      direction: "MAXIMIZE",
      dataGranularity: "SPAN",
      llmConfig: {
        aiIntegrationId: mockAiIntegrationId,
        modelName: "gpt-4o",
        invocationParameters: { temperature: 0 },
        providerParameters: {},
      },
    });
  });

  it("passes through null optional fields", () => {
    const result = transformTemplateConfig(mockRawTemplateConfigMinimal);
    expect(result.classificationChoices).toBeNull();
    expect(result.direction).toBeUndefined();
    expect(result.dataGranularity).toBeNull();
  });
});

describe("transformEvaluatorVersion — template branch", () => {
  it("transforms all fields and converts created_at to Date", () => {
    const result = transformEvaluatorVersion(mockRawEvaluatorVersion);
    expect(result).toEqual({
      id: mockVersionId,
      evaluatorId: mockEvaluatorId,
      commitHash: "abc123",
      commitMessage: "Initial version",
      type: "TEMPLATE",
      templateConfig: transformTemplateConfig(mockRawTemplateConfig),
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      createdByUserId: mockUserId,
    });
  });

  it("passes through null nullable fields", () => {
    const result = transformEvaluatorVersion(
      mockRawEvaluatorVersionNullableFields,
    );
    expect(result.commitMessage).toBeNull();
    expect(result.createdByUserId).toBeNull();
  });
});

describe("transformEvaluatorVersion — managed code branch", () => {
  it("returns a code version with transformed managed code_config", () => {
    const result = transformEvaluatorVersion(
      mockRawEvaluatorVersionManagedCode,
    );
    expect(result.type).toBe("CODE");
    if (result.type !== "CODE") return;
    expect(result.id).toBe(mockCodeVersionId);
    expect(result.evaluatorId).toBe(mockCodeEvaluatorId);
    expect(result.codeConfig.type).toBe("MANAGED");
    if (result.codeConfig.type !== "MANAGED") return;
    expect(result.codeConfig.managedEvaluator).toBe("CONTAINS_ALL_KEYWORDS");
    expect(result.codeConfig.variables).toEqual(["output"]);
    expect(result.codeConfig.staticParams).toEqual([
      { name: "keywords", type: "STRING_ARRAY", defaultValue: ["one", "two"] },
    ]);
    expect(result.codeConfig.dataGranularity).toBe("SPAN");
    expect(result.codeConfig.queryFilter).toBeNull();
  });
});

describe("transformEvaluatorVersion — custom code branch", () => {
  it("returns a code version with transformed custom code_config", () => {
    const result = transformEvaluatorVersion(mockRawEvaluatorVersionCustomCode);
    expect(result.type).toBe("CODE");
    if (result.type !== "CODE") return;
    expect(result.codeConfig.type).toBe("CUSTOM");
    if (result.codeConfig.type !== "CUSTOM") return;
    expect(result.codeConfig.code).toContain("MyEvaluator");
    expect(result.codeConfig.imports).toBe("from typing import Any");
    expect(result.codeConfig.variables).toEqual(["output"]);
    expect(result.codeConfig.staticParams).toBeUndefined();
  });
});

describe("transformEvaluatorVersion — harness branch", () => {
  it("returns a harness version with only common metadata", () => {
    const result = transformEvaluatorVersion(mockRawEvaluatorVersionHarness);
    expect(result).toEqual({
      id: mockVersionId,
      evaluatorId: mockEvaluatorId,
      commitHash: "harness123",
      commitMessage: "Initial harness version",
      type: "HARNESS",
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      createdByUserId: mockUserId,
    });
  });
});

describe("transformEvaluatorVersion — remote branch", () => {
  it("returns a remote version with common metadata and remoteConfig", () => {
    const result = transformEvaluatorVersion(mockRawEvaluatorVersionRemote);
    expect(result).toEqual({
      id: mockVersionId,
      evaluatorId: mockEvaluatorId,
      commitHash: "remote123",
      commitMessage: "Initial remote version",
      type: "REMOTE",
      remoteConfig: { integrationId: mockRemoteIntegrationId },
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      createdByUserId: mockUserId,
    });
  });

  it("exposes remoteConfig.integrationId on the transformed result", () => {
    const result = transformEvaluatorVersion(mockRawEvaluatorVersionRemote);
    expect(result.type).toBe("REMOTE");
    if (result.type !== "REMOTE") return;
    expect(result.remoteConfig.integrationId).toBe(mockRemoteIntegrationId);
  });
});

describe("transformEvaluatorVersion — Decision Judge branch", () => {
  it("returns a Decision Judge version with camelCase config and questions", () => {
    const result = transformEvaluatorVersion(
      mockRawEvaluatorVersionDecisionJudge,
    );
    expect(result).toEqual({
      id: mockVersionId,
      evaluatorId: mockEvaluatorId,
      commitHash: "dj123",
      commitMessage: "Initial Decision Judge version",
      type: "DECISION_JUDGE",
      decisionJudgeConfig: {
        aiIntegrationId: mockAiIntegrationId,
        modelName: "gpt-6-luna",
        stateTemplate: '{"input": "{input}"}',
        questions: [
          {
            type: "BOOLEAN",
            name: "resolved",
            instructions: "Is the issue resolved?",
            criteria: { trueMeans: "Resolved", falseMeans: "Open" },
            threshold: 0.7,
          },
          {
            type: "CHOICE",
            name: "tone",
            instructions: "What is the tone?",
            criteria: { options: { friendly: "Warm", rude: "Dismissive" } },
          },
          {
            type: "SCORE",
            name: "helpfulness",
            instructions: "How helpful is it?",
            criteria: { levels: ["Low", "High"] },
            direction: "MAXIMIZE",
          },
        ],
        dataGranularity: "SPAN",
      },
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      createdByUserId: mockUserId,
    });
  });
});

describe("transformEvaluator", () => {
  it("transforms all fields and converts date strings to Date objects", () => {
    const result = transformEvaluator(mockRawEvaluator);
    expect(result).toEqual({
      id: mockEvaluatorId,
      name: "Relevance Evaluator",
      description: "Evaluates response relevance",
      type: "TEMPLATE",
      spaceId: mockSpaceId,
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      updatedAt: new Date("2024-01-01T00:00:00.000Z"),
      createdByUserId: mockUserId,
    });
  });

  it("passes through null nullable fields", () => {
    const result = transformEvaluator(mockRawEvaluatorNullableFields);
    expect(result.description).toBeNull();
    expect(result.createdByUserId).toBeNull();
  });

  it("handles code evaluator type", () => {
    const result = transformEvaluator(mockRawCodeEvaluator);
    expect(result.type).toBe("CODE");
  });
});

describe("transformEvaluatorWithVersion", () => {
  it("includes the transformed template version on the evaluator", () => {
    const result = transformEvaluatorWithVersion(mockRawEvaluatorWithVersion);
    expect(result.id).toBe(mockEvaluatorId);
    expect(result.spaceId).toBe(mockSpaceId);
    expect(result.createdByUserId).toBe(mockUserId);
    expect(result.version.id).toBe(mockVersionId);
    expect(result.version.evaluatorId).toBe(mockEvaluatorId);
    expect(result.version.commitHash).toBe("abc123");
    expect(result.version.type).toBe("TEMPLATE");
    expect(result.version.createdAt).toBeInstanceOf(Date);
    expect(result.createdAt).toBeInstanceOf(Date);
  });

  it("includes the transformed code version on a code evaluator", () => {
    const result = transformEvaluatorWithVersion(
      mockRawCodeEvaluatorWithVersion,
    );
    expect(result.type).toBe("CODE");
    expect(result.version.type).toBe("CODE");
    if (result.version.type !== "CODE") return;
    expect(result.version.codeConfig.type).toBe("MANAGED");
  });
});

describe("templateConfigToRaw", () => {
  it("converts camelCase fields to snake_case for the API, sending only use_function_calling", () => {
    const input: TemplateConfigInput = {
      name: "Relevance",
      template: "Rate: {{query}}",
      includeExplanations: true,
      useFunctionCalling: false,
      classificationChoices: { yes: 1, no: 0 },
      direction: "MAXIMIZE",
      dataGranularity: "SPAN",
      llmConfig: {
        aiIntegrationId: mockAiIntegrationId,
        modelName: "gpt-4o",
        invocationParameters: { temperature: 0 },
        providerParameters: {},
      },
    };
    const raw = templateConfigToRaw(input);
    expect(raw.include_explanations).toBe(true);
    expect(raw.use_function_calling).toBe(false);
    expect(raw.llm_config.ai_integration_id).toBe(mockAiIntegrationId);
    expect(raw.llm_config.model_name).toBe("gpt-4o");
    expect(
      (raw as Record<string, unknown>).includeExplanations,
    ).toBeUndefined();
    expect((raw as Record<string, unknown>).useFunctionCalling).toBeUndefined();
    expect(raw.classification_choices).toEqual({ yes: 1, no: 0 });
    expect(raw.data_granularity).toBe("SPAN");
    expect(raw.direction).toBe("MAXIMIZE");
    expect(
      (raw as Record<string, unknown>).classificationChoices,
    ).toBeUndefined();
    expect((raw as Record<string, unknown>).dataGranularity).toBeUndefined();
  });

  it("round-trips through transform → raw; output uses the new field only", () => {
    const transformed = transformTemplateConfig(mockRawTemplateConfig);
    const raw = templateConfigToRaw(transformed);
    // templateConfigToRaw sends use_function_calling only; the server returns both.
    expect(raw.use_function_calling).toBe(
      mockRawTemplateConfig.use_function_calling,
    );
    expect(raw.name).toBe(mockRawTemplateConfig.name);
    expect(raw.include_explanations).toBe(
      mockRawTemplateConfig.include_explanations,
    );
  });

  it("throws when classificationChoices is missing (defensive guard for untyped callers)", () => {
    // A legacy freeform evaluator reads back with null classification_choices.
    // The input type forbids this, but an untyped JS caller could still pass a
    // read-back config through, so the runtime guard must reject it.
    const transformed = transformTemplateConfig(mockRawTemplateConfigMinimal);
    expect(transformed.classificationChoices).toBeNull();
    expect(() =>
      templateConfigToRaw(transformed as unknown as TemplateConfigInput),
    ).toThrow(/classificationChoices is required/);
  });

  it("throws when classificationChoices is an empty map", () => {
    const input: TemplateConfigInput = {
      name: "Relevance",
      template: "Rate: {{query}}",
      includeExplanations: true,
      useFunctionCalling: false,
      classificationChoices: {},
      llmConfig: {
        aiIntegrationId: mockAiIntegrationId,
        modelName: "gpt-4o",
        invocationParameters: {},
        providerParameters: {},
      },
    };
    expect(() => templateConfigToRaw(input)).toThrow(
      /classificationChoices is required/,
    );
  });
});

describe("codeConfigToRaw — managed", () => {
  it("serializes managed CodeConfig to raw API shape", () => {
    const input: CodeConfig = {
      type: "MANAGED",
      name: "contains_all_keywords_eval",
      managedEvaluator: "CONTAINS_ALL_KEYWORDS",
      variables: ["output"],
      staticParams: [
        {
          name: "keywords",
          type: "STRING_ARRAY",
          defaultValue: ["one", "two"],
        },
      ],
      dataGranularity: "SPAN",
      queryFilter: null,
    };
    const raw = codeConfigToRaw(input);
    expect(raw.type).toBe("MANAGED");
    if (raw.type !== "MANAGED") return;
    expect(raw.managed_evaluator).toBe("CONTAINS_ALL_KEYWORDS");
    expect(raw.variables).toEqual(["output"]);
    expect(raw.name).toBe("contains_all_keywords_eval");
    expect(raw.data_granularity).toBe("SPAN");
  });

  it("round-trips managed config through transform → raw without data loss", () => {
    const transformed = transformEvaluatorVersion(
      mockRawEvaluatorVersionManagedCode,
    );
    if (
      transformed.type !== "CODE" ||
      transformed.codeConfig.type !== "MANAGED"
    )
      return;
    const raw = codeConfigToRaw(transformed.codeConfig);
    expect(raw.type).toBe("MANAGED");
    if (raw.type !== "MANAGED") return;
    expect(raw.managed_evaluator).toBe(
      mockRawManagedCodeConfig.type === "MANAGED"
        ? mockRawManagedCodeConfig.managed_evaluator
        : undefined,
    );
  });
});

describe("codeConfigToRaw — custom", () => {
  it("serializes custom CodeConfig to raw API shape", () => {
    const input: CodeConfig = {
      type: "CUSTOM",
      name: "custom_eval",
      code: "class X(CodeEvaluator): pass",
      imports: "from typing import Any",
      variables: ["output"],
      dataGranularity: null,
      queryFilter: null,
    };
    const raw = codeConfigToRaw(input);
    expect(raw.type).toBe("CUSTOM");
    if (raw.type !== "CUSTOM") return;
    expect(raw.code).toBe("class X(CodeEvaluator): pass");
    expect(raw.imports).toBe("from typing import Any");
  });

  it("round-trips custom config through transform → raw without data loss", () => {
    const transformed = transformEvaluatorVersion(
      mockRawEvaluatorVersionCustomCode,
    );
    if (transformed.type !== "CODE" || transformed.codeConfig.type !== "CUSTOM")
      return;
    const raw = codeConfigToRaw(transformed.codeConfig);
    expect(raw.type).toBe("CUSTOM");
    if (raw.type !== "CUSTOM") return;
    expect(raw.code).toBe(
      mockRawCustomCodeConfig.type === "CUSTOM"
        ? mockRawCustomCodeConfig.code
        : undefined,
    );
  });
});

describe("decisionJudgeConfigToRaw", () => {
  it("sends the boolean question threshold", () => {
    expect(decisionJudgeConfigToRaw(decisionJudgeConfig)).toEqual(
      rawDecisionJudgeConfig,
    );
  });

  it("leaves the threshold unset when it is not given", () => {
    const raw = decisionJudgeConfigToRaw({
      ...decisionJudgeConfig,
      questions: [{ type: "BOOLEAN", name: "resolved", instructions: "?" }],
    });
    expect(JSON.parse(JSON.stringify(raw.questions[0]))).not.toHaveProperty(
      "threshold",
    );
  });

  it("keeps the threshold when a read config is saved as a new version", () => {
    const transformed = transformEvaluatorVersion(
      mockRawEvaluatorVersionDecisionJudge,
    );
    if (transformed.type !== "DECISION_JUDGE") return;
    const raw = decisionJudgeConfigToRaw(transformed.decisionJudgeConfig);
    expect(raw.questions[0]).toMatchObject({
      type: "BOOLEAN",
      threshold: 0.7,
    });
  });
});
