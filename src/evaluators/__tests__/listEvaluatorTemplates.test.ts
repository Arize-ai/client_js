import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ArizeClient } from "../../types";
import { listEvaluatorTemplates } from "../listEvaluatorTemplates";

describe("listEvaluatorTemplates", () => {
  const get = vi.fn();

  const mockClient = { GET: get } satisfies Pick<
    ArizeClient,
    "GET"
  > as unknown as ArizeClient;

  beforeEach(() => {
    get.mockReset();
    get.mockResolvedValue({
      error: undefined,
      data: {
        evaluator_templates: [
          {
            column_name: "hallucination",
            display_name: "Hallucination",
            template: "{input} {output}",
            rails: ["hallucinated", "factual"],
            classification_choices: { hallucinated: 1, factual: 0 },
            direction: "MINIMIZE",
            data_granularity: null,
          },
        ],
      },
    });
  });

  it("calls GET /v2/evaluator-templates", async () => {
    await listEvaluatorTemplates({ client: mockClient });

    expect(get).toHaveBeenCalledTimes(1);
    expect(get).toHaveBeenCalledWith("/v2/evaluator-templates");
  });

  it("returns camelCase templates", async () => {
    const result = await listEvaluatorTemplates({ client: mockClient });

    expect(result).toEqual([
      {
        columnName: "hallucination",
        displayName: "Hallucination",
        template: "{input} {output}",
        rails: ["hallucinated", "factual"],
        classificationChoices: { hallucinated: 1, factual: 0 },
        direction: "MINIMIZE",
        dataGranularity: null,
      },
    ]);
  });

  it("throws when the API returns an error", async () => {
    get.mockResolvedValue({
      error: { status: 403, title: "Forbidden" },
      response: { status: 403 },
    });

    await expect(
      listEvaluatorTemplates({ client: mockClient }),
    ).rejects.toThrow();
  });
});
