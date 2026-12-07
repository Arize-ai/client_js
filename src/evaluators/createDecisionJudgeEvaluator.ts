import { createClient } from "../client";
import {
  CreateDecisionJudgeEvaluatorInput,
  EvaluatorWithVersion,
  WithClient,
} from "../types";
import { warnPreRelease } from "../utils/warning";
import { handleApiError } from "../errors";
import {
  decisionJudgeConfigToRaw,
  transformEvaluatorWithVersion,
} from "./utils";
import { findSpaceId } from "../utils/resolve";

export type CreateDecisionJudgeEvaluatorParams =
  WithClient<CreateDecisionJudgeEvaluatorInput>;

/**
 * Create a new Decision Judge evaluator with an initial version.
 *
 * A Decision Judge evaluator asks a set of typed questions about each span
 * and writes one result per question, named
 * `eval.<evaluator name> <question name>.label` and `.score`. It runs on spans
 * only. Decision Judge must be enabled for the account; otherwise the request
 * fails with 403.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param name - The name of the evaluator (must be unique within the space).
 * @param space - The space name or ID to create the evaluator in.
 * @param commitMessage - A commit message for the initial version.
 * @param decisionJudgeConfig - The AI integration, Decision Judge model, state
 *   template, and 1 to 64 typed questions.
 * @param description - An optional description for the evaluator.
 * @returns The created {@link EvaluatorWithVersion}.
 * @throws Error if the evaluator cannot be created or the response is invalid.
 * @example
 * ```typescript
 * import { createDecisionJudgeEvaluator } from "@arizeai/ax-client"
 *
 * const evaluator = await createDecisionJudgeEvaluator({
 *   name: "support reply",
 *   space: "my-space",
 *   commitMessage: "Initial version",
 *   decisionJudgeConfig: {
 *     aiIntegrationId: "<AI integration global ID>",
 *     modelName: "gpt-6-luna",
 *     stateTemplate: '{"input": "{input}", "output": "{output}"}',
 *     questions: [
 *       { type: "BOOLEAN", name: "resolved", instructions: "Is the issue resolved?" },
 *     ],
 *   },
 * });
 * console.log(evaluator);
 * ```
 */
export async function createDecisionJudgeEvaluator(
  params: CreateDecisionJudgeEvaluatorParams,
): Promise<EvaluatorWithVersion> {
  warnPreRelease({
    functionName: "createDecisionJudgeEvaluator",
    stage: "beta",
  });
  const {
    client: clientInstance,
    name,
    description,
    space,
    commitMessage,
    decisionJudgeConfig,
  } = params;
  const client = clientInstance ?? createClient();
  const spaceId = await findSpaceId(client, space);
  const response = await client.POST("/v2/evaluators", {
    body: {
      name,
      description,
      space_id: spaceId,
      type: "DECISION_JUDGE",
      version: {
        commit_message: commitMessage,
        decision_judge_config: decisionJudgeConfigToRaw(decisionJudgeConfig),
      },
    },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return transformEvaluatorWithVersion(response.data);
}
