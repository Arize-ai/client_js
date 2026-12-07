import { createClient } from "../client";
import { EvaluatorTemplate, WithClient } from "../types";
import { warnPreRelease } from "../utils/warning";
import { handleApiError } from "../errors";
import { transformEvaluatorTemplate } from "./utils";

export type ListEvaluatorTemplatesParams = WithClient<object>;

/**
 * List the built-in LLM-as-a-judge evaluator templates. The catalog is the same for every caller and is not paginated.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @returns The built-in {@link EvaluatorTemplate} objects.
 * @throws Error if the templates cannot be listed or the response is invalid.
 * @example
 * ```typescript
 * import { listEvaluatorTemplates } from "@arizeai/ax-client"
 *
 * const templates = await listEvaluatorTemplates();
 * console.log(templates);
 * ```
 */
export async function listEvaluatorTemplates(
  params: ListEvaluatorTemplatesParams = {},
): Promise<EvaluatorTemplate[]> {
  warnPreRelease({ functionName: "listEvaluatorTemplates", stage: "alpha" });
  const client = params.client ?? createClient();
  const response = await client.GET("/v2/evaluator-templates");
  if (response.error) {
    return handleApiError(response);
  }
  return response.data.evaluator_templates.map(transformEvaluatorTemplate);
}
