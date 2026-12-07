import {
  CreateDecisionJudgeEvaluationTaskInput,
  Task,
  WithClient,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import { createTask } from "./createTask";

export type CreateDecisionJudgeEvaluationTaskParams = WithClient<
  Omit<CreateDecisionJudgeEvaluationTaskInput, "type">
>;

/**
 * Create a `DECISION_JUDGE_EVALUATION` task, which runs Decision Judge
 * evaluators on the spans of a project or on the experiments of a dataset.
 *
 * Provide exactly one of `project` or `dataset`. A dataset task requires
 * `experimentIds`, and does not accept `isContinuous` or `samplingRate`.
 * Every evaluator must be a Decision Judge evaluator; the server returns 422
 * for any other evaluator type, and 403 when Decision Judge evaluators are
 * not enabled for the account. The trace/session shape is not supported.
 *
 * {@link listTasks} returns these tasks only when `type` is
 * `"DECISION_JUDGE_EVALUATION"`. {@link updateTask}, {@link triggerTaskRun}
 * and the run helpers work on them as on other evaluation tasks.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param name - The display name of the task.
 * @param project - The project name or ID whose spans the task evaluates. Mutually exclusive with `dataset`.
 * @param dataset - The dataset name or ID whose experiments the task evaluates. Mutually exclusive with `project`.
 * @param experimentIds - The experiment IDs to evaluate. Required for dataset tasks, and only valid for them.
 * @param space - The space name or ID. Required when `project` or `dataset` is a name.
 * @param evaluators - The Decision Judge evaluators to attach (span shape).
 * @param isContinuous - Whether the task runs continuously on new spans. Project tasks only.
 * @param samplingRate - Fraction of spans to evaluate. Project tasks only.
 * @param queryFilter - An optional filter applied before any evaluator runs.
 * @returns A created {@link Task}.
 * @throws Error if an evaluator uses `queryMappings` or the task cannot be created.
 * @example
 * ```typescript
 * import { createDecisionJudgeEvaluationTask } from "@arizeai/ax-client"
 *
 * const task = await createDecisionJudgeEvaluationTask({
 *   name: "Support Reply Judge",
 *   space: "my-space",
 *   project: "my-project",
 *   isContinuous: true,
 *   evaluators: [
 *     {
 *       evaluatorId: "your_decision_judge_evaluator_id",
 *       columnMappings: { input: "attributes.input.value" },
 *     },
 *   ],
 * });
 *
 * const datasetTask = await createDecisionJudgeEvaluationTask({
 *   name: "Support Reply Judge (experiments)",
 *   space: "my-space",
 *   dataset: "my-dataset",
 *   experimentIds: ["your_experiment_id"],
 *   evaluators: [{ evaluatorId: "your_decision_judge_evaluator_id" }],
 * });
 * ```
 */
export async function createDecisionJudgeEvaluationTask({
  client,
  ...rest
}: CreateDecisionJudgeEvaluationTaskParams): Promise<Task> {
  warnPreRelease({
    functionName: "createDecisionJudgeEvaluationTask",
    stage: "beta",
  });
  return createTask({ client, type: "DECISION_JUDGE_EVALUATION", ...rest });
}
