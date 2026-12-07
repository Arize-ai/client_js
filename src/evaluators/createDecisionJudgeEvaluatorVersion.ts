import { createClient } from "../client";
import {
  CreateDecisionJudgeEvaluatorVersionInput,
  EvaluatorVersion,
  WithClient,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import { handleApiError } from "../errors";
import { decisionJudgeConfigToRaw, transformEvaluatorVersion } from "./utils";
import { findEvaluatorId, toSpaceRef } from "../utils/resolve";

export type CreateDecisionJudgeEvaluatorVersionParams =
  WithClient<CreateDecisionJudgeEvaluatorVersionInput>;

/**
 * Create a new Decision Judge version of an existing Decision Judge evaluator.
 *
 * The new version becomes the latest version immediately. It replaces the
 * whole configuration, including every question, so pass all the questions
 * the version should ask. A name is looked up among Decision Judge
 * evaluators.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param evaluator - The evaluator name or ID.
 * @param space - An optional space name or ID (required when resolving by evaluator name).
 * @param commitMessage - A commit message describing the changes.
 * @param decisionJudgeConfig - The AI integration, Decision Judge model, state
 *   template, and 1 to 64 typed questions.
 * @returns The created {@link EvaluatorVersion}.
 * @throws Error if the version cannot be created or the response is invalid.
 * @example
 * ```typescript
 * import { createDecisionJudgeEvaluatorVersion } from "@arizeai/ax-client"
 *
 * const version = await createDecisionJudgeEvaluatorVersion({
 *   evaluator: "support reply",
 *   space: "my-space",
 *   commitMessage: "Add a helpfulness question",
 *   decisionJudgeConfig: {
 *     aiIntegrationId: "<AI integration global ID>",
 *     modelName: "gpt-6-luna",
 *     stateTemplate: '{"input": "{input}", "output": "{output}"}',
 *     questions: [
 *       {
 *         type: "SCORE",
 *         name: "helpfulness",
 *         instructions: "How helpful is the reply?",
 *         criteria: { levels: ["Not helpful", "Very helpful"] },
 *       },
 *     ],
 *   },
 * });
 * console.log(version);
 * ```
 */
export async function createDecisionJudgeEvaluatorVersion(
  params: CreateDecisionJudgeEvaluatorVersionParams,
): Promise<EvaluatorVersion> {
  warnPreRelease({
    functionName: "createDecisionJudgeEvaluatorVersion",
    stage: "beta",
  });
  const {
    client: clientInstance,
    evaluator,
    space,
    commitMessage,
    decisionJudgeConfig,
  } = params;
  const client = clientInstance ?? createClient();
  const evaluatorId = await findEvaluatorId(
    client,
    evaluator,
    toSpaceRef(space),
    "DECISION_JUDGE",
  );
  const response = await client.POST("/v2/evaluators/{evaluator_id}/versions", {
    params: {
      path: { evaluator_id: evaluatorId },
    },
    body: {
      commit_message: commitMessage,
      decision_judge_config: decisionJudgeConfigToRaw(decisionJudgeConfig),
    },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return transformEvaluatorVersion(response.data);
}
