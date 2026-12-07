import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  AmbiguousNameError,
  APIError,
  BadRequestError,
  ResolutionError,
} from "../../errors";
import {
  findAiIntegrationId,
  findEvaluatorId,
  findExperimentId,
  findIntegrationId,
  findSpaceId,
  findTaskId,
  findWebhookId,
} from "../resolve";

// A valid base64 resource ID — decodes to "Space:1:abc" which contains ":"
const SPACE_ID_1 = btoa("Space:1:abc");
const SPACE_ID_2 = btoa("Space:1:xyz");
const EXPERIMENT_ID_1 = btoa("Experiment:1:abc");
const EXPERIMENT_ID_2 = btoa("Experiment:1:xyz");
const ORGANIZATION_ID = btoa("Organization:1:abc");
const WEBHOOK_ID_1 = btoa("Webhook:1:abc");

describe("findSpaceId", () => {
  const getFn = vi.fn();
  const mockClient = { GET: getFn } as never;

  beforeEach(() => {
    vi.restoreAllMocks();
    getFn.mockReset();
  });

  it("returns a resource ID as-is without calling the API", async () => {
    const result = await findSpaceId(mockClient, SPACE_ID_1);
    expect(result).toBe(SPACE_ID_1);
    expect(getFn).not.toHaveBeenCalled();
  });

  it("resolves a name to a space ID", async () => {
    getFn.mockResolvedValue({
      data: {
        spaces: [{ id: SPACE_ID_1, name: "my-space" }],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    const result = await findSpaceId(mockClient, "my-space");
    expect(result).toBe(SPACE_ID_1);
  });

  it("throws ResolutionError when name is not found", async () => {
    getFn.mockResolvedValue({
      data: {
        spaces: [],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    await expect(findSpaceId(mockClient, "missing")).rejects.toBeInstanceOf(
      ResolutionError,
    );
  });

  it("throws AmbiguousNameError when multiple spaces share the same name", async () => {
    getFn.mockResolvedValue({
      data: {
        spaces: [
          { id: SPACE_ID_1, name: "shared-space" },
          { id: SPACE_ID_2, name: "shared-space" },
        ],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    let thrown: unknown;
    try {
      await findSpaceId(mockClient, "shared-space");
    } catch (e) {
      thrown = e;
    }

    expect(thrown).toBeInstanceOf(AmbiguousNameError);
    const err = thrown as AmbiguousNameError;
    expect(err.resourceType).toBe("space");
    expect(err.resourceName).toBe("shared-space");
    expect(err.matchingIds).toEqual([SPACE_ID_1, SPACE_ID_2]);
    expect(err.message).toContain("shared-space");
    expect(err.message).toContain("ID");
  });

  it("collects matches across pages before raising AmbiguousNameError", async () => {
    getFn
      .mockResolvedValueOnce({
        data: {
          spaces: [{ id: SPACE_ID_1, name: "shared-space" }],
          pagination: { has_more: true, next_cursor: "cursor1" },
        },
      })
      .mockResolvedValueOnce({
        data: {
          spaces: [{ id: SPACE_ID_2, name: "shared-space" }],
          pagination: { has_more: false, next_cursor: null },
        },
      });

    await expect(
      findSpaceId(mockClient, "shared-space"),
    ).rejects.toBeInstanceOf(AmbiguousNameError);
    expect(getFn).toHaveBeenCalledTimes(2);
  });
});

describe("findExperimentId", () => {
  const getFn = vi.fn();
  const mockClient = { GET: getFn } as never;

  beforeEach(() => {
    vi.restoreAllMocks();
    getFn.mockReset();
  });

  it("returns a resource ID as-is without calling the API", async () => {
    const result = await findExperimentId(mockClient, EXPERIMENT_ID_1);
    expect(result).toBe(EXPERIMENT_ID_1);
    expect(getFn).not.toHaveBeenCalled();
  });

  it("throws ResolutionError when neither datasetId nor space is given", async () => {
    await expect(
      findExperimentId(mockClient, "my-experiment"),
    ).rejects.toBeInstanceOf(ResolutionError);
    expect(getFn).not.toHaveBeenCalled();
  });

  it("resolves a name to an experiment ID within a dataset", async () => {
    getFn.mockResolvedValue({
      data: {
        experiments: [{ id: EXPERIMENT_ID_1, name: "my-experiment" }],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    const result = await findExperimentId(
      mockClient,
      "my-experiment",
      "dataset_id",
    );
    expect(result).toBe(EXPERIMENT_ID_1);
    expect(getFn).toHaveBeenCalledWith(
      "/v2/experiments",
      expect.objectContaining({
        params: {
          query: {
            dataset_id: "dataset_id",
            name: "my-experiment",
            limit: 100,
            cursor: undefined,
          },
        },
      }),
    );
  });

  it("resolves a standalone experiment by name via a space ID", async () => {
    getFn.mockResolvedValue({
      data: {
        experiments: [{ id: EXPERIMENT_ID_1, name: "my-experiment" }],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    const result = await findExperimentId(
      mockClient,
      "my-experiment",
      undefined,
      {
        spaceId: SPACE_ID_1,
      },
    );
    expect(result).toBe(EXPERIMENT_ID_1);
    expect(getFn).toHaveBeenCalledWith(
      "/v2/experiments",
      expect.objectContaining({
        params: {
          query: {
            space_id: SPACE_ID_1,
            name: "my-experiment",
            limit: 100,
            cursor: undefined,
          },
        },
      }),
    );
  });

  it("resolves a space name to an ID before searching by space", async () => {
    getFn
      .mockResolvedValueOnce({
        data: {
          spaces: [{ id: SPACE_ID_1, name: "my-space" }],
          pagination: { has_more: false, next_cursor: null },
        },
      })
      .mockResolvedValueOnce({
        data: {
          experiments: [{ id: EXPERIMENT_ID_1, name: "my-experiment" }],
          pagination: { has_more: false, next_cursor: null },
        },
      });

    const result = await findExperimentId(
      mockClient,
      "my-experiment",
      undefined,
      "my-space",
    );
    expect(result).toBe(EXPERIMENT_ID_1);
    expect(getFn).toHaveBeenNthCalledWith(1, "/v2/spaces", expect.anything());
    expect(getFn).toHaveBeenNthCalledWith(
      2,
      "/v2/experiments",
      expect.objectContaining({
        params: {
          query: {
            space_id: SPACE_ID_1,
            name: "my-experiment",
            limit: 100,
            cursor: undefined,
          },
        },
      }),
    );
  });

  it("throws AmbiguousNameError when a name collides across standalone and dataset-backed experiments in a space", async () => {
    getFn.mockResolvedValue({
      data: {
        experiments: [
          { id: EXPERIMENT_ID_1, name: "shared-name" },
          { id: EXPERIMENT_ID_2, name: "shared-name" },
        ],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    let thrown: unknown;
    try {
      await findExperimentId(mockClient, "shared-name", undefined, {
        spaceId: SPACE_ID_1,
      });
    } catch (e) {
      thrown = e;
    }

    expect(thrown).toBeInstanceOf(AmbiguousNameError);
    const err = thrown as AmbiguousNameError;
    expect(err.matchingIds).toEqual([EXPERIMENT_ID_1, EXPERIMENT_ID_2]);
  });

  it("collects matches across pages before raising AmbiguousNameError", async () => {
    getFn
      .mockResolvedValueOnce({
        data: {
          experiments: [{ id: EXPERIMENT_ID_1, name: "shared-name" }],
          pagination: { has_more: true, next_cursor: "cursor1" },
        },
      })
      .mockResolvedValueOnce({
        data: {
          experiments: [{ id: EXPERIMENT_ID_2, name: "shared-name" }],
          pagination: { has_more: false, next_cursor: null },
        },
      });

    let thrown: unknown;
    try {
      await findExperimentId(mockClient, "shared-name", undefined, {
        spaceId: SPACE_ID_1,
      });
    } catch (e) {
      thrown = e;
    }

    // A single match on page 1 must not short-circuit — uniqueness within a
    // space isn't guaranteed, so every page has to be read before deciding.
    expect(getFn).toHaveBeenCalledTimes(2);
    expect(thrown).toBeInstanceOf(AmbiguousNameError);
    expect((thrown as AmbiguousNameError).matchingIds).toEqual([
      EXPERIMENT_ID_1,
      EXPERIMENT_ID_2,
    ]);
  });

  it("resolves a single match found only on a later page", async () => {
    getFn
      .mockResolvedValueOnce({
        data: {
          experiments: [{ id: EXPERIMENT_ID_2, name: "other-name" }],
          pagination: { has_more: true, next_cursor: "cursor1" },
        },
      })
      .mockResolvedValueOnce({
        data: {
          experiments: [{ id: EXPERIMENT_ID_1, name: "my-experiment" }],
          pagination: { has_more: false, next_cursor: null },
        },
      });

    const result = await findExperimentId(
      mockClient,
      "my-experiment",
      undefined,
      { spaceId: SPACE_ID_1 },
    );
    expect(result).toBe(EXPERIMENT_ID_1);
    expect(getFn).toHaveBeenCalledTimes(2);
  });

  it("throws ResolutionError when the name is not found within the space", async () => {
    getFn.mockResolvedValue({
      data: {
        experiments: [],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    await expect(
      findExperimentId(mockClient, "missing", undefined, {
        spaceId: SPACE_ID_1,
      }),
    ).rejects.toBeInstanceOf(ResolutionError);
  });
});

describe("findWebhookId", () => {
  const getFn = vi.fn();
  const mockClient = { GET: getFn } as never;

  beforeEach(() => {
    vi.restoreAllMocks();
    getFn.mockReset();
  });

  it("returns a resource ID as-is without calling the API", async () => {
    const result = await findWebhookId(mockClient, WEBHOOK_ID_1);
    expect(result).toBe(WEBHOOK_ID_1);
    expect(getFn).not.toHaveBeenCalled();
  });

  it("throws ResolutionError with a hint when a name is given without an organization", async () => {
    let thrown: unknown;
    try {
      await findWebhookId(mockClient, "my-webhook");
    } catch (e) {
      thrown = e;
    }

    expect(thrown).toBeInstanceOf(ResolutionError);
    expect((thrown as ResolutionError).message).toContain("organization");
    expect(getFn).not.toHaveBeenCalled();
  });

  it("resolves a name within an organization ID using org_id and name filters", async () => {
    getFn.mockResolvedValue({
      data: {
        webhooks: [
          { id: btoa("Webhook:9:abc"), name: "my-webhook-staging" },
          { id: WEBHOOK_ID_1, name: "my-webhook" },
        ],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    const result = await findWebhookId(
      mockClient,
      "my-webhook",
      ORGANIZATION_ID,
    );

    expect(result).toBe(WEBHOOK_ID_1);
    expect(getFn).toHaveBeenCalledTimes(1);
    expect(getFn).toHaveBeenCalledWith("/v2/webhooks", {
      params: {
        query: {
          org_id: ORGANIZATION_ID,
          name: "my-webhook",
          limit: 100,
          cursor: undefined,
        },
      },
    });
  });

  it("resolves an organization name before listing webhooks", async () => {
    getFn
      .mockResolvedValueOnce({
        data: {
          organizations: [{ id: ORGANIZATION_ID, name: "my-org" }],
          pagination: { has_more: false, next_cursor: null },
        },
      })
      .mockResolvedValueOnce({
        data: {
          webhooks: [{ id: WEBHOOK_ID_1, name: "my-webhook" }],
          pagination: { has_more: false, next_cursor: null },
        },
      });

    const result = await findWebhookId(mockClient, "my-webhook", "my-org");

    expect(result).toBe(WEBHOOK_ID_1);
    expect(getFn).toHaveBeenNthCalledWith(1, "/v2/organizations", {
      params: { query: { name: "my-org", limit: 100, cursor: undefined } },
    });
    expect(getFn).toHaveBeenNthCalledWith(2, "/v2/webhooks", {
      params: {
        query: {
          org_id: ORGANIZATION_ID,
          name: "my-webhook",
          limit: 100,
          cursor: undefined,
        },
      },
    });
  });

  it("pages until an exact match is found", async () => {
    getFn
      .mockResolvedValueOnce({
        data: {
          webhooks: [{ id: btoa("Webhook:9:abc"), name: "my-webhook-2" }],
          pagination: { has_more: true, next_cursor: "cursor1" },
        },
      })
      .mockResolvedValueOnce({
        data: {
          webhooks: [{ id: WEBHOOK_ID_1, name: "my-webhook" }],
          pagination: { has_more: false, next_cursor: null },
        },
      });

    const result = await findWebhookId(
      mockClient,
      "my-webhook",
      ORGANIZATION_ID,
    );

    expect(result).toBe(WEBHOOK_ID_1);
    expect(getFn).toHaveBeenCalledTimes(2);
    expect(getFn.mock.calls[1]![1]).toEqual({
      params: {
        query: {
          org_id: ORGANIZATION_ID,
          name: "my-webhook",
          limit: 100,
          cursor: "cursor1",
        },
      },
    });
  });

  it("does not match case-insensitively or on substrings", async () => {
    getFn.mockResolvedValue({
      data: {
        webhooks: [
          { id: btoa("Webhook:9:abc"), name: "My-Webhook" },
          { id: btoa("Webhook:8:abc"), name: "my-webhook-2" },
        ],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    await expect(
      findWebhookId(mockClient, "my-webhook", ORGANIZATION_ID),
    ).rejects.toBeInstanceOf(ResolutionError);
  });

  it("lists the near misses in the ResolutionError", async () => {
    getFn.mockResolvedValue({
      data: {
        webhooks: [
          { id: btoa("Webhook:9:abc"), name: "my-webhook-staging" },
          { id: btoa("Webhook:8:abc"), name: "my-webhook-prod" },
        ],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    let thrown: unknown;
    try {
      await findWebhookId(mockClient, "my-webhook", ORGANIZATION_ID);
    } catch (e) {
      thrown = e;
    }

    expect(thrown).toBeInstanceOf(ResolutionError);
    const err = thrown as ResolutionError;
    expect(err.resourceType).toBe("webhook");
    expect(err.resourceName).toBe("my-webhook");
    expect(err.availableNames).toEqual([
      "my-webhook-staging",
      "my-webhook-prod",
    ]);
  });

  it("throws ResolutionError when the list is empty", async () => {
    getFn.mockResolvedValue({
      data: {
        webhooks: [],
        pagination: { has_more: false, next_cursor: null },
      },
    });

    await expect(
      findWebhookId(mockClient, "missing", ORGANIZATION_ID),
    ).rejects.toBeInstanceOf(ResolutionError);
  });
});

describe("Decision Judge name lookups", () => {
  const getFn = vi.fn();
  const mockClient = { GET: getFn } as never;
  const page = (key: string, items: { id: string; name: string }[]) => ({
    data: { [key]: items, pagination: { has_more: false, next_cursor: null } },
  });

  beforeEach(() => {
    getFn.mockReset();
  });

  it("findEvaluatorId retries with type=DECISION_JUDGE on a miss", async () => {
    getFn
      .mockResolvedValueOnce(page("evaluators", [{ id: "e1", name: "other" }]))
      .mockResolvedValueOnce(page("evaluators", [{ id: "dj", name: "judge" }]));

    const id = await findEvaluatorId(mockClient, "judge", "my-space");

    expect(id).toBe("dj");
    const types = getFn.mock.calls.map(([, o]) => o.params.query.type);
    expect(types).toEqual([undefined, "DECISION_JUDGE"]);
  });

  it("findEvaluatorId lists each available name once on a miss", async () => {
    getFn.mockResolvedValue(page("evaluators", [{ id: "e1", name: "other" }]));

    const err = await findEvaluatorId(mockClient, "missing", "my-space").catch(
      (e: unknown) => e,
    );

    expect(err).toBeInstanceOf(ResolutionError);
    expect((err as ResolutionError).availableNames).toEqual(["other"]);
  });

  it("findTaskId retries with type=DECISION_JUDGE_EVALUATION on a miss", async () => {
    getFn
      .mockResolvedValueOnce(page("tasks", [{ id: "t1", name: "other" }]))
      .mockResolvedValueOnce(page("tasks", [{ id: "dj", name: "judge-task" }]));

    const id = await findTaskId(mockClient, "judge-task", "my-space");

    expect(id).toBe("dj");
    const types = getFn.mock.calls.map(([, o]) => o.params.query.type);
    expect(types).toEqual([undefined, "DECISION_JUDGE_EVALUATION"]);
  });

  it("findTaskId stops at the default list when the name is there", async () => {
    getFn.mockResolvedValue(page("tasks", [{ id: "t1", name: "my-task" }]));

    expect(await findTaskId(mockClient, "my-task", "my-space")).toBe("t1");
    expect(getFn).toHaveBeenCalledOnce();
  });

  it("findTaskId lists each available name once on a miss", async () => {
    getFn.mockResolvedValue(page("tasks", [{ id: "t1", name: "other" }]));

    const err = await findTaskId(mockClient, "missing", "my-space").catch(
      (e: unknown) => e,
    );

    expect(err).toBeInstanceOf(ResolutionError);
    expect((err as ResolutionError).availableNames).toEqual(["other"]);
  });

  it("findEvaluatorId with a type does a single scoped lookup", async () => {
    getFn.mockResolvedValue(page("evaluators", []));

    await expect(
      findEvaluatorId(mockClient, "judge", "my-space", "DECISION_JUDGE"),
    ).rejects.toBeInstanceOf(ResolutionError);
    expect(getFn).toHaveBeenCalledOnce();
  });

  it("findAiIntegrationId retries each Decision-Judge-only provider", async () => {
    getFn
      .mockResolvedValueOnce(page("ai_integrations", []))
      .mockResolvedValueOnce(page("ai_integrations", []))
      .mockResolvedValueOnce(page("ai_integrations", []))
      .mockResolvedValueOnce(
        page("ai_integrations", [{ id: "cf", name: "cloudflare" }]),
      );

    const id = await findAiIntegrationId(mockClient, "cloudflare", "my-space");

    expect(id).toBe("cf");
    const providers = getFn.mock.calls.map(([, o]) => o.params.query.provider);
    expect(providers).toEqual([
      undefined,
      "TYPE_SAFE_AI",
      "PERPLEXITY",
      "CLOUDFLARE",
    ]);
  });

  it("findIntegrationId retries Decision-Judge-only providers for LLM", async () => {
    getFn
      .mockResolvedValueOnce(page("integrations", []))
      .mockResolvedValueOnce(
        page("integrations", [{ id: "ts", name: "type-safe" }]),
      );

    const id = await findIntegrationId(mockClient, "type-safe", "LLM");

    expect(id).toBe("ts");
    const providers = getFn.mock.calls.map(([, o]) => o.params.query.provider);
    expect(providers).toEqual([undefined, "TYPE_SAFE_AI"]);
  });

  it("resolves an Azure LLM integration by name after an unfiltered miss", async () => {
    getFn.mockImplementation((_path, options) =>
      page(
        "integrations",
        options.params.query.provider === "AZURE_OPEN_AI"
          ? [{ id: "azure-id", name: "my-azure" }]
          : [],
      ),
    );

    await expect(
      findIntegrationId(mockClient, "my-azure", "LLM", "my-space"),
    ).resolves.toBe("azure-id");
    expect(getFn).toHaveBeenLastCalledWith(
      "/v2/integrations",
      expect.objectContaining({
        params: {
          query: expect.objectContaining({
            type: "LLM",
            provider: "AZURE_OPEN_AI",
            name: "my-azure",
            space_name: "my-space",
          }),
        },
      }),
    );
  });

  const problem = (status: number) => ({
    error: { status, title: "rejected", detail: "unknown filter value" },
  });

  it.each([400, 422])(
    "treats a %i on every fallback lookup as not found",
    async (status) => {
      getFn.mockImplementation((_path, o) =>
        o.params.query.provider ||
        (_path !== "/v2/integrations" && o.params.query.type)
          ? problem(status)
          : page(
              _path === "/v2/evaluators"
                ? "evaluators"
                : _path === "/v2/tasks"
                  ? "tasks"
                  : _path === "/v2/ai-integrations"
                    ? "ai_integrations"
                    : "integrations",
              [],
            ),
      );

      await expect(
        findEvaluatorId(mockClient, "missing", "my-space"),
      ).rejects.toBeInstanceOf(ResolutionError);
      await expect(
        findTaskId(mockClient, "missing", "my-space"),
      ).rejects.toBeInstanceOf(ResolutionError);
      await expect(
        findAiIntegrationId(mockClient, "missing", "my-space"),
      ).rejects.toBeInstanceOf(ResolutionError);
      await expect(
        findIntegrationId(mockClient, "missing", "LLM"),
      ).rejects.toBeInstanceOf(ResolutionError);
    },
  );

  it("keeps searching later providers after a rejected fallback", async () => {
    getFn
      .mockResolvedValueOnce(page("ai_integrations", []))
      .mockResolvedValueOnce(problem(400))
      .mockResolvedValueOnce(problem(400))
      .mockResolvedValueOnce(
        page("ai_integrations", [{ id: "cf", name: "cloudflare" }]),
      );

    expect(
      await findAiIntegrationId(mockClient, "cloudflare", "my-space"),
    ).toBe("cf");
  });

  it("propagates other errors on the fallback lookup", async () => {
    getFn
      .mockResolvedValueOnce(page("tasks", []))
      .mockResolvedValueOnce(problem(500));

    const err = await findTaskId(mockClient, "missing", "my-space").catch(
      (e: unknown) => e,
    );

    expect(err).toBeInstanceOf(APIError);
    expect(err).not.toBeInstanceOf(ResolutionError);
  });

  it("propagates a 400 on the default lookup", async () => {
    getFn.mockResolvedValue(problem(400));

    await expect(
      findTaskId(mockClient, "missing", "my-space"),
    ).rejects.toBeInstanceOf(BadRequestError);
  });

  it("findIntegrationId does not retry for AGENT", async () => {
    getFn.mockResolvedValue(page("integrations", []));

    await expect(
      findIntegrationId(mockClient, "agent", "AGENT"),
    ).rejects.toBeInstanceOf(ResolutionError);
    expect(getFn).toHaveBeenCalledOnce();
  });
});
