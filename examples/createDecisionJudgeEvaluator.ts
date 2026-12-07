import { createDecisionJudgeEvaluator } from "../src/evaluators";

/**
 * Creates a Decision Judge evaluator that asks three typed questions about
 * each span: a yes or no question, a choice among fixed options, and a score
 * on an ordered scale. Each question writes its own result.
 *
 * Prerequisites:
 *   1. Decision Judge must be enabled on your account.
 *   2. An AI integration whose provider supports Decision Judge (for example
 *      OpenAI with `gpt-6-luna`, or a TypeSafe AI, Perplexity, or Cloudflare
 *      integration).
 */
(async () => {
  try {
    const evaluator = await createDecisionJudgeEvaluator({
      name: "support reply",
      space: "your_space_name",
      commitMessage: "Initial version",
      description: "Checks support replies for resolution, tone, and help",
      decisionJudgeConfig: {
        aiIntegrationId: "your_ai_integration_id",
        modelName: "gpt-6-luna",
        stateTemplate: '{"input": "{input}", "output": "{output}"}',
        questions: [
          {
            type: "BOOLEAN",
            name: "resolved",
            instructions: "Does the reply resolve the customer's issue?",
            criteria: {
              trueMeans: "The reply fully resolves the issue",
              falseMeans: "The issue is still open after the reply",
            },
          },
          {
            type: "CHOICE",
            name: "tone",
            instructions: "What is the tone of the reply?",
            criteria: {
              options: {
                friendly: "Warm and polite",
                neutral: "Factual with no particular warmth",
                rude: "Dismissive or impolite",
              },
            },
          },
          {
            type: "SCORE",
            name: "helpfulness",
            instructions: "How helpful is the reply?",
            criteria: {
              levels: ["Not helpful", "Somewhat helpful", "Very helpful"],
            },
            direction: "MAXIMIZE",
          },
        ],
      },
    });
    // eslint-disable-next-line no-console
    console.dir(evaluator, { depth: null });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error creating Decision Judge evaluator:", error);
  }
})();
