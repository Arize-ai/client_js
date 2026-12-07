import { beforeEach, describe, expect, it, vi } from "vitest";
import { createAlignmentRun } from "../createAlignmentRun";
import { createAlignmentTask } from "../createAlignmentTask";
import { getAlignmentTask } from "../getAlignmentTask";
import { listAlignmentRuns } from "../listAlignmentRuns";
import { listAlignmentTasks } from "../listAlignmentTasks";
import { mockRawAlignmentRun, mockRawAlignmentTask } from "./fixtures";

const getFn = vi.fn();
const postFn = vi.fn();
const mockClient = { GET: getFn, POST: postFn } as never;
const pagination = { has_more: false };

beforeEach(() => {
  getFn.mockReset();
  postFn.mockReset();
});

describe("listAlignmentTasks", () => {
  it("sends dataset_id with the default limit and transforms tasks", async () => {
    getFn.mockResolvedValue({
      data: { alignment_tasks: [mockRawAlignmentTask], pagination },
    });

    const result = await listAlignmentTasks({
      client: mockClient,
      datasetId: "RGF0YXNldDox",
    });

    expect(getFn).toHaveBeenCalledWith("/v2/alignment-tasks", {
      params: {
        query: { dataset_id: "RGF0YXNldDox", limit: 50, cursor: undefined },
      },
    });
    expect(result.data[0]?.id).toBe("QWxpZ25tZW50VGFzazox");
    expect(result.pagination).toEqual({
      hasMore: false,
      nextCursor: undefined,
    });
  });
});

describe("createAlignmentTask", () => {
  it("posts the body and returns the task", async () => {
    postFn.mockResolvedValue({ data: mockRawAlignmentTask });

    const task = await createAlignmentTask({
      client: mockClient,
      datasetId: "RGF0YXNldDox",
      name: "A different name",
      judgeLabelColumn: "eval.hallucination.label",
      annotationColumn: "annotation.hallucination.label",
      alignmentFunction: "EXACT_MATCH",
    });

    expect(postFn).toHaveBeenCalledWith("/v2/alignment-tasks", {
      body: {
        dataset_id: "RGF0YXNldDox",
        name: "A different name",
        judge_label_column: "eval.hallucination.label",
        annotation_column: "annotation.hallucination.label",
        alignment_function: "EXACT_MATCH",
      },
    });
    expect(task.name).toBe("Hallucination judge alignment");
  });

  it("leaves alignment_function unset when omitted", async () => {
    postFn.mockResolvedValue({ data: mockRawAlignmentTask });

    await createAlignmentTask({
      client: mockClient,
      datasetId: "RGF0YXNldDox",
      name: "Hallucination judge alignment",
      judgeLabelColumn: "eval.hallucination.label",
      annotationColumn: "annotation.hallucination.label",
    });

    const [, options] = postFn.mock.calls[0] as [
      string,
      { body: Record<string, unknown> },
    ];
    expect(options.body.alignment_function).toBeUndefined();
  });
});

describe("getAlignmentTask", () => {
  it("gets the task by ID", async () => {
    getFn.mockResolvedValue({ data: mockRawAlignmentTask });

    const task = await getAlignmentTask({
      client: mockClient,
      alignmentTaskId: "QWxpZ25tZW50VGFzazox",
    });

    expect(getFn).toHaveBeenCalledWith(
      "/v2/alignment-tasks/{alignment_task_id}",
      { params: { path: { alignment_task_id: "QWxpZ25tZW50VGFzazox" } } },
    );
    expect(task.judgeLabelColumn).toBe("eval.hallucination.label");
  });
});

describe("createAlignmentRun", () => {
  const params = {
    client: mockClient,
    alignmentTaskId: "QWxpZ25tZW50VGFzazox",
    evaluatorVersionId: "RXZhbHVhdG9yVmVyc2lvbjox",
    datasetVersionId: "RGF0YXNldFZlcnNpb246MQ==",
    predictedEntity: {
      id: "RGF0YXNldFZlcnNpb246MQ==",
      entityType: "DATASET_VERSION" as const,
    },
  };

  it("posts the snake_case body and returns the scored run", async () => {
    postFn.mockResolvedValue({ data: mockRawAlignmentRun() });

    const run = await createAlignmentRun(params);

    expect(postFn).toHaveBeenCalledWith(
      "/v2/alignment-tasks/{alignment_task_id}/runs",
      {
        params: { path: { alignment_task_id: "QWxpZ25tZW50VGFzazox" } },
        body: {
          evaluator_version_id: "RXZhbHVhdG9yVmVyc2lvbjox",
          dataset_version_id: "RGF0YXNldFZlcnNpb246MQ==",
          predicted_entity: {
            id: "RGF0YXNldFZlcnNpb246MQ==",
            entity_type: "DATASET_VERSION",
          },
        },
      },
    );
    expect(run.score).toBe(0.75);
  });

  it("resolves with a FAILED run instead of throwing", async () => {
    postFn.mockResolvedValue({
      data: mockRawAlignmentRun({
        status: "FAILED",
        score: null,
        comparable_row_count: null,
        failed_reason: "Scoring failed",
      }),
    });

    const run = await createAlignmentRun(params);

    expect(run.status).toBe("FAILED");
    expect(run.score).toBeNull();
    expect(run.comparableRowCount).toBeNull();
    expect(run.failedReason).toBe("Scoring failed");
  });
});

describe("listAlignmentRuns", () => {
  it("forwards evaluator_id, limit and cursor and keeps null scores", async () => {
    getFn.mockResolvedValue({
      data: {
        alignment_runs: [
          mockRawAlignmentRun({ score: 0, comparable_row_count: 8 }),
          mockRawAlignmentRun({ score: null, comparable_row_count: 0 }),
        ],
        pagination,
      },
    });

    const result = await listAlignmentRuns({
      client: mockClient,
      alignmentTaskId: "QWxpZ25tZW50VGFzazox",
      evaluatorId: "RXZhbHVhdG9yOjE=",
      limit: 10,
      cursor: "abc",
    });

    expect(getFn).toHaveBeenCalledWith(
      "/v2/alignment-tasks/{alignment_task_id}/runs",
      {
        params: {
          path: { alignment_task_id: "QWxpZ25tZW50VGFzazox" },
          query: { evaluator_id: "RXZhbHVhdG9yOjE=", limit: 10, cursor: "abc" },
        },
      },
    );
    expect(result.data[0]?.score).toBe(0);
    expect(result.data[1]?.score).toBeNull();
  });
});

describe("API errors", () => {
  const apiError = (status: number) => ({
    error: { status, title: "Error" },
    response: new Response(null, { status }),
  });

  it.each([
    {
      name: "listAlignmentTasks",
      fn: getFn,
      call: () =>
        listAlignmentTasks({ client: mockClient, datasetId: "RGF0YXNldDox" }),
    },
    {
      name: "createAlignmentTask",
      fn: postFn,
      call: () =>
        createAlignmentTask({
          client: mockClient,
          datasetId: "RGF0YXNldDox",
          name: "Hallucination judge alignment",
          judgeLabelColumn: "eval.hallucination.label",
          annotationColumn: "annotation.hallucination.label",
        }),
    },
    {
      name: "getAlignmentTask",
      fn: getFn,
      call: () =>
        getAlignmentTask({
          client: mockClient,
          alignmentTaskId: "QWxpZ25tZW50VGFzazox",
        }),
    },
    {
      name: "createAlignmentRun",
      fn: postFn,
      call: () =>
        createAlignmentRun({
          client: mockClient,
          alignmentTaskId: "QWxpZ25tZW50VGFzazox",
          evaluatorVersionId: "RXZhbHVhdG9yVmVyc2lvbjox",
          datasetVersionId: "RGF0YXNldFZlcnNpb246MQ==",
          predictedEntity: {
            id: "RGF0YXNldFZlcnNpb246MQ==",
            entityType: "DATASET_VERSION",
          },
        }),
    },
    {
      name: "listAlignmentRuns",
      fn: getFn,
      call: () =>
        listAlignmentRuns({
          client: mockClient,
          alignmentTaskId: "QWxpZ25tZW50VGFzazox",
        }),
    },
  ])("$name throws on an API error", async ({ fn, call }) => {
    fn.mockResolvedValue(apiError(404));
    await expect(call()).rejects.toThrow();
  });
});
