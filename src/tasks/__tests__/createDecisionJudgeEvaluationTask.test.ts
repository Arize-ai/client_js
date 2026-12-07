import { afterEach, describe, expect, it, vi } from "vitest";
import type { ArizeClient } from "../../types";
import * as resolveModule from "../../utils/resolve";
import { createDecisionJudgeEvaluationTask } from "../createDecisionJudgeEvaluationTask";
import { createTask } from "../createTask";

const PROJECT_ID = "UHJvamVjdDoxOmFCY0Q=";
const DATASET_ID = "RGF0YXNldDoxOmFCY0Q=";
const EXPERIMENT_ID = "RXhwZXJpbWVudDoxOmFCY0Q=";
const TASK_ID = "T25saW5lVGFzazo0NTphQmNE";
const CREATED_AT = "2026-10-01T10:00:00.000Z";

function makeClient(): ArizeClient {
  const postMock = vi.fn().mockResolvedValue({
    data: {
      id: TASK_ID,
      name: "Support Reply Judge",
      type: "DECISION_JUDGE_EVALUATION",
      dataset_id: null,
      project_id: PROJECT_ID,
      sampling_rate: 0.5,
      is_continuous: true,
      query_filter: null,
      evaluators: [
        {
          evaluator_id: "ev-1",
          evaluator_name: "Judge",
          evaluator_version_id: null,
          query_filter: null,
          column_mappings: { input: "attributes.input.value" },
        },
      ],
      experiment_ids: [],
      run_configuration: null,
      last_run_at: null,
      created_at: CREATED_AT,
      updated_at: CREATED_AT,
      created_by_user_id: "user-1",
    },
    error: undefined,
  });
  return { POST: postMock } as unknown as ArizeClient;
}

describe("createDecisionJudgeEvaluationTask", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("posts a DECISION_JUDGE_EVALUATION body for the resolved project", async () => {
    const findProject = vi
      .spyOn(resolveModule, "findProjectId")
      .mockResolvedValue(PROJECT_ID);
    const client = makeClient();

    const task = await createDecisionJudgeEvaluationTask({
      client,
      name: "Support Reply Judge",
      space: "my-space",
      project: "my-project",
      isContinuous: true,
      samplingRate: 0.5,
      queryFilter: "status_code = 'OK'",
      evaluators: [
        {
          evaluatorId: "ev-1",
          columnMappings: { input: "attributes.input.value" },
        },
        { evaluatorId: "ev-2", evaluatorVersionId: "ver-2" },
      ],
    });

    expect(findProject).toHaveBeenCalledWith(client, "my-project", {
      spaceName: "my-space",
    });
    expect(client.POST).toHaveBeenCalledWith("/v2/tasks", {
      body: {
        name: "Support Reply Judge",
        type: "DECISION_JUDGE_EVALUATION",
        project_id: PROJECT_ID,
        dataset_id: undefined,
        experiment_ids: undefined,
        is_continuous: true,
        sampling_rate: 0.5,
        query_filter: "status_code = 'OK'",
        evaluators: [
          {
            evaluator_id: "ev-1",
            evaluator_version_id: undefined,
            query_filter: undefined,
            column_mappings: { input: "attributes.input.value" },
          },
          {
            evaluator_id: "ev-2",
            evaluator_version_id: "ver-2",
            query_filter: undefined,
            column_mappings: undefined,
          },
        ],
      },
    });
    expect(task.id).toBe(TASK_ID);
    expect(task.type).toBe("DECISION_JUDGE_EVALUATION");
    expect(task.evaluators[0].columnMappings).toEqual({
      input: "attributes.input.value",
    });
  });

  it("posts a dataset target with experiment_ids", async () => {
    const findProject = vi.spyOn(resolveModule, "findProjectId");
    const findDataset = vi
      .spyOn(resolveModule, "findDatasetId")
      .mockResolvedValue(DATASET_ID);
    const client = makeClient();

    await createDecisionJudgeEvaluationTask({
      client,
      name: "Support Reply Judge",
      space: "my-space",
      dataset: "my-dataset",
      experimentIds: [EXPERIMENT_ID],
      evaluators: [{ evaluatorId: "ev-1" }],
    });

    expect(findDataset).toHaveBeenCalledWith(client, "my-dataset", {
      spaceName: "my-space",
    });
    expect(findProject).not.toHaveBeenCalled();
    expect(client.POST).toHaveBeenCalledWith("/v2/tasks", {
      body: expect.objectContaining({
        type: "DECISION_JUDGE_EVALUATION",
        project_id: undefined,
        dataset_id: DATASET_ID,
        experiment_ids: [EXPERIMENT_ID],
      }),
    });
  });

  it("is reachable through the generic createTask", async () => {
    vi.spyOn(resolveModule, "findProjectId").mockResolvedValue(PROJECT_ID);
    const client = makeClient();

    await createTask({
      client,
      name: "Support Reply Judge",
      type: "DECISION_JUDGE_EVALUATION",
      project: PROJECT_ID,
      evaluators: [{ evaluatorId: "ev-1" }],
    });

    expect(client.POST).toHaveBeenCalledWith("/v2/tasks", {
      body: expect.objectContaining({ type: "DECISION_JUDGE_EVALUATION" }),
    });
  });

  it("rejects the trace/session evaluator shape before calling the API", async () => {
    vi.spyOn(resolveModule, "findProjectId").mockResolvedValue(PROJECT_ID);
    const client = makeClient();

    await expect(
      createDecisionJudgeEvaluationTask({
        client,
        name: "Bad",
        project: PROJECT_ID,
        evaluators: [
          {
            evaluatorId: "ev-1",
            queryMappings: [
              {
                variableName: "input",
                queryIds: ["A"],
                attributePath: "attributes.input.value",
              },
            ],
          } as never,
        ],
      }),
    ).rejects.toThrow(/queryMappings is not supported/);
    expect(client.POST).not.toHaveBeenCalled();
  });
});
