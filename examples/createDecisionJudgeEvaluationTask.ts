import { createDecisionJudgeEvaluationTask } from "../src/tasks";

/**
 * Creates a task that runs a Decision Judge evaluator on the spans of a
 * project.
 *
 * Prerequisites:
 *   1. A Decision Judge evaluator must already exist.
 *   2. Decision Judge must be enabled on your account.
 */
(async () => {
  try {
    const task = await createDecisionJudgeEvaluationTask({
      name: "Support Reply Judge",
      space: "your_space_name",
      project: "your_project_name",
      isContinuous: true,
      queryFilter: "span_kind = 'LLM'",
      evaluators: [
        {
          evaluatorId: "your_decision_judge_evaluator_id",
          columnMappings: { input: "attributes.input.value" },
        },
      ],
    });
    // eslint-disable-next-line no-console
    console.log(task);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error creating Decision Judge evaluation task:", error);
  }
})();
