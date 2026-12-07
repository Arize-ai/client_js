import { listEvaluatorTemplates } from "../src/evaluators";

(async () => {
  try {
    const templates = await listEvaluatorTemplates();
    // eslint-disable-next-line no-console
    console.dir(templates, { depth: null });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error listing evaluator templates:", error);
  }
})();
