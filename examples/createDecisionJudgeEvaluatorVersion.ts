import { createDecisionJudgeEvaluatorVersion } from "../src/evaluators";

/**
 * Creates a new version of an existing Decision Judge evaluator.
 *
 * The version replaces the whole configuration, so it lists every question
 * the evaluator should ask from now on.
 *
 * Prerequisites:
 *   1. A Decision Judge evaluator must already exist.
 *   2. Decision Judge must be enabled on your account.
 */
(async () => {
  try {
    const version = await createDecisionJudgeEvaluatorVersion({
      evaluator: "support reply",
      space: "your_space_name",
      commitMessage: "Drop the tone question",
      decisionJudgeConfig: {
        aiIntegrationId: "your_ai_integration_id",
        modelName: "gpt-6-luna",
        stateTemplate: '{"input": "{input}", "output": "{output}"}',
        questions: [
          {
            type: "BOOLEAN",
            name: "resolved",
            instructions: "Does the reply resolve the customer's issue?",
          },
          {
            type: "SCORE",
            name: "helpfulness",
            instructions: "How helpful is the reply?",
            criteria: {
              levels: ["Not helpful", "Somewhat helpful", "Very helpful"],
            },
          },
        ],
      },
    });
    // eslint-disable-next-line no-console
    console.dir(version, { depth: null });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error creating Decision Judge evaluator version:", error);
  }
})();
