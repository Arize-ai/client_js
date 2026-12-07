import { describe, expect, it, vi } from "vitest";
import { createDecisionJudgeEvaluator } from "../createDecisionJudgeEvaluator";
import {
  decisionJudgeConfig,
  mockRawEvaluatorVersionDecisionJudge,
  rawDecisionJudgeConfig,
} from "./fixtures";

const mockSpaceGlobalId = "U3BhY2U6MTpBQkM="; // decodes to "Space:1:ABC"

const mockResponseData = {
  id: "RXZhbHVhdG9yOjE=",
  name: "support reply",
  description: "Checks replies",
  type: "DECISION_JUDGE" as const,
  space_id: mockSpaceGlobalId,
  created_at: "2024-01-01T00:00:00.000Z",
  updated_at: "2024-01-01T00:00:00.000Z",
  created_by_user_id: null,
  version: mockRawEvaluatorVersionDecisionJudge,
};

function makeMockClient() {
  return {
    POST: vi
      .fn()
      .mockResolvedValue({ data: mockResponseData, error: undefined }),
  };
}

describe("createDecisionJudgeEvaluator", () => {
  it("posts a DECISION_JUDGE evaluator with the snake_case config", async () => {
    const mockClient = makeMockClient();

    await createDecisionJudgeEvaluator({
      client: mockClient as never,
      name: "support reply",
      description: "Checks replies",
      space: mockSpaceGlobalId,
      commitMessage: "Initial version",
      decisionJudgeConfig,
    });

    expect(mockClient.POST).toHaveBeenCalledOnce();
    const [path, opts] = mockClient.POST.mock.lastCall!;
    expect(path).toBe("/v2/evaluators");
    expect(opts.body).toEqual({
      name: "support reply",
      description: "Checks replies",
      space_id: mockSpaceGlobalId,
      type: "DECISION_JUDGE",
      version: {
        commit_message: "Initial version",
        decision_judge_config: rawDecisionJudgeConfig,
      },
    });
  });

  it("omits boolean criteria when they are not given", async () => {
    const mockClient = makeMockClient();

    await createDecisionJudgeEvaluator({
      client: mockClient as never,
      name: "support reply",
      space: mockSpaceGlobalId,
      commitMessage: "Initial version",
      decisionJudgeConfig: {
        ...decisionJudgeConfig,
        questions: [{ type: "BOOLEAN", name: "resolved", instructions: "?" }],
      },
    });

    const [, opts] = mockClient.POST.mock.lastCall!;
    expect(opts.body.version.decision_judge_config.questions).toEqual([
      {
        type: "BOOLEAN",
        name: "resolved",
        instructions: "?",
        criteria: undefined,
      },
    ]);
  });

  it("returns the evaluator with camelCase Decision Judge questions", async () => {
    const mockClient = makeMockClient();

    const result = await createDecisionJudgeEvaluator({
      client: mockClient as never,
      name: "support reply",
      space: mockSpaceGlobalId,
      commitMessage: "Initial version",
      decisionJudgeConfig,
    });

    expect(result.type).toBe("DECISION_JUDGE");
    if (result.version.type !== "DECISION_JUDGE") {
      throw new Error("expected a Decision Judge version");
    }
    expect(result.version.decisionJudgeConfig.dataGranularity).toBe("SPAN");
    expect(result.version.decisionJudgeConfig.questions[0]).toEqual({
      type: "BOOLEAN",
      name: "resolved",
      instructions: "Is the issue resolved?",
      criteria: { trueMeans: "Resolved", falseMeans: "Open" },
      threshold: 0.7,
    });
  });

  it("throws when the API returns an error", async () => {
    const mockClient = {
      POST: vi.fn().mockResolvedValue({
        data: undefined,
        error: { status: 403, title: "Forbidden" },
        response: { status: 403 },
      }),
    };

    await expect(
      createDecisionJudgeEvaluator({
        client: mockClient as never,
        name: "support reply",
        space: mockSpaceGlobalId,
        commitMessage: "Initial version",
        decisionJudgeConfig,
      }),
    ).rejects.toThrow();
  });
});
