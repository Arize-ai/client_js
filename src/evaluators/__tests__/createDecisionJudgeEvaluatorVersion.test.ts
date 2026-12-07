import { describe, expect, it, vi } from "vitest";
import { createDecisionJudgeEvaluatorVersion } from "../createDecisionJudgeEvaluatorVersion";
import {
  decisionJudgeConfig,
  mockRawEvaluatorVersionDecisionJudge,
  rawDecisionJudgeConfig,
} from "./fixtures";

const mockEvaluatorGlobalId = "RXZhbHVhdG9yOjE="; // decodes to "Evaluator:1"
const mockSpaceGlobalId = "U3BhY2U6MTpBQkM=";

describe("createDecisionJudgeEvaluatorVersion", () => {
  it("posts decision_judge_config to the versions endpoint", async () => {
    const mockClient = {
      POST: vi.fn().mockResolvedValue({
        data: mockRawEvaluatorVersionDecisionJudge,
        error: undefined,
      }),
    };

    const result = await createDecisionJudgeEvaluatorVersion({
      client: mockClient as never,
      evaluator: mockEvaluatorGlobalId,
      commitMessage: "Add tone",
      decisionJudgeConfig,
    });

    const [path, opts] = mockClient.POST.mock.lastCall!;
    expect(path).toBe("/v2/evaluators/{evaluator_id}/versions");
    expect(opts.params.path.evaluator_id).toBe(mockEvaluatorGlobalId);
    expect(opts.body).toEqual({
      commit_message: "Add tone",
      decision_judge_config: rawDecisionJudgeConfig,
    });
    expect(result.type).toBe("DECISION_JUDGE");
  });

  it("resolves an evaluator name among Decision Judge evaluators", async () => {
    const mockClient = {
      GET: vi.fn().mockResolvedValue({
        data: {
          evaluators: [{ id: mockEvaluatorGlobalId, name: "support reply" }],
          pagination: { has_more: false, next_cursor: null },
        },
        error: undefined,
      }),
      POST: vi.fn().mockResolvedValue({
        data: mockRawEvaluatorVersionDecisionJudge,
        error: undefined,
      }),
    };

    await createDecisionJudgeEvaluatorVersion({
      client: mockClient as never,
      evaluator: "support reply",
      space: mockSpaceGlobalId,
      commitMessage: "Add tone",
      decisionJudgeConfig,
    });

    expect(mockClient.GET).toHaveBeenCalledOnce();
    const [path, opts] = mockClient.GET.mock.lastCall!;
    expect(path).toBe("/v2/evaluators");
    expect(opts.params.query.type).toBe("DECISION_JUDGE");
    expect(mockClient.POST.mock.lastCall![1].params.path.evaluator_id).toBe(
      mockEvaluatorGlobalId,
    );
  });
});
