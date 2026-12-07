import { createClient } from "../client";
import {
  Integration,
  IntegrationType,
  LlmIntegrationProvider,
  PaginatedResponse,
  PaginationParams,
  WithClient,
} from "../types";
import {
  DEFAULT_LIST_LIMIT,
  transformPaginationMetadata,
} from "../utils/pagination";
import { handleApiError } from "../errors";
import { warnPreRelease } from "../utils/warning";
import { resolveSpace } from "../utils/space";
import { transformIntegration } from "./utils";

export type ListIntegrationsParams = WithClient<
  PaginationParams & {
    /**
     * The integration type to list. Optional — when set, the response
     * contains only integrations of this type. When omitted, the response
     * contains LLM and AGENT integrations; EVALUATOR integrations require an
     * explicit `type: "EVALUATOR"` filter.
     */
    type?: IntegrationType;
    /**
     * Return only `LLM` integrations of this provider. This implies
     * `type: "LLM"`. Any other `type` fails with 400. Azure OpenAI and the
     * Decision Judge providers (`TYPE_SAFE_AI`, `PERPLEXITY`, and
     * `CLOUDFLARE`) require an explicit provider filter.
     */
    provider?: LlmIntegrationProvider;
    /**
     * Optional space filter. If the value is a base64-encoded resource ID it
     * is treated as a space ID; otherwise it is used as a case-insensitive
     * substring filter on the space name.
     */
    space?: string;
    /** Case-insensitive substring filter on the integration name. */
    name?: string;
  }
>;

/**
 * List integrations available to the client.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param type - An optional integration type filter (`"LLM"`, `"AGENT"`, or `"EVALUATOR"`). Omit to list LLM and AGENT integrations.
 * @param provider - An optional LLM provider filter. Required to list `AZURE_OPEN_AI`, `TYPE_SAFE_AI`, `PERPLEXITY`, and `CLOUDFLARE` integrations.
 * @param space - An optional space filter. Pass a base64 space ID or a space name for substring filtering.
 * @param name - An optional case-insensitive substring filter on the integration name.
 * @param limit - An optional limit on the number of integrations to return.
 * @param cursor - An optional cursor for pagination.
 * @returns A list of {@link Integration} objects.
 * @throws Error if the integrations cannot be listed or the response is invalid.
 * @example
 * ```typescript
 * import { listIntegrations } from "@arizeai/ax-client"
 *
 * // Only agent integrations
 * const agents = await listIntegrations({ type: "AGENT", space: "my-space" });
 *
 * // Default LLM and AGENT integrations, discriminated by `integration.type`
 * const integrations = await listIntegrations({});
 * ```
 */
export async function listIntegrations(
  params: ListIntegrationsParams,
): Promise<PaginatedResponse<Integration>> {
  warnPreRelease({ functionName: "listIntegrations", stage: "alpha" });
  const {
    client: clientInstance,
    type,
    provider,
    space,
    name,
    limit = DEFAULT_LIST_LIMIT,
    cursor,
  } = params;
  const { spaceId, spaceName } = resolveSpace(space);
  const client = clientInstance ?? createClient();
  const response = await client.GET("/v2/integrations", {
    params: {
      query: {
        type,
        provider,
        space_id: spaceId,
        space_name: spaceName,
        name,
        limit,
        cursor,
      },
    },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return {
    data: response.data.integrations.map(transformIntegration),
    pagination: transformPaginationMetadata(response.data.pagination),
  };
}
