import { createClient } from "../client";
import { handleApiError } from "../errors";
import type { IntegrationTestResult, WithClient } from "../types";
import { findIntegrationId, findSpaceId } from "../utils/resolve";

export type TestIntegrationParams = WithClient<{
  /** Name or ID of the saved LLM integration. */
  integration: string;
  /** Name or ID of the space in which to run the test. */
  space: string;
  /** Model name, 1–256 characters after trimming whitespace. */
  model: string;
}>;

/**
 * Send a test request to a model using the integration's saved credentials and
 * configuration. The caller needs permission to run models in the space.
 *
 * @returns The provider's outcome. A failed provider test resolves with
 * `success: false` and an `errorMessage`.
 * @throws RangeError if the trimmed model is empty or exceeds 256 characters.
 * @throws Error if a name cannot be resolved or the API rejects the request.
 */
export async function testIntegration({
  integration,
  space,
  model,
  client: clientInstance,
}: TestIntegrationParams): Promise<IntegrationTestResult> {
  const trimmedModel = model.trim();
  if (!trimmedModel || Array.from(trimmedModel).length > 256) {
    throw new RangeError("Model must contain 1–256 characters after trimming");
  }

  const client = clientInstance ?? createClient();
  const spaceId = await findSpaceId(client, space);
  const integrationId = await findIntegrationId(client, integration, "LLM", {
    spaceId,
  });
  const response = await client.POST("/v2/integrations/{integration_id}/test", {
    params: { path: { integration_id: integrationId } },
    body: { space_id: spaceId, model: trimmedModel },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return {
    success: response.data.success,
    errorMessage: response.data.error_message,
  };
}
