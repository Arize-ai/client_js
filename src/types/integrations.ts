import { components } from "../__generated__/api/v2";

/** The integration category. Selects the shape of `config`. */
export type IntegrationType = components["schemas"]["IntegrationType"];

/** Outcome of a provider request made through a saved LLM integration. */
export interface IntegrationTestResult {
  success: boolean;
  /** Reason for a failed test. Null when the provider request succeeds. */
  errorMessage: string | null;
}

/** The LLM vendor for an `LLM` integration. */
export type LlmIntegrationProvider =
  components["schemas"]["LlmIntegrationProvider"];

/** Visibility scoping for an integration (account-wide when empty). */
export interface IntegrationScoping {
  organizationId?: string | null;
  spaceId?: string | null;
}

// ---- LLM read config (provider-discriminated union) ----

/**
 * AWS Bedrock auth settings (read), discriminated on `authType`. Secrets are
 * never returned; a configured bearer token surfaces only as `hasApiKey`.
 */
export interface AwsBedrockDefaultAuthConfig {
  authType: "DEFAULT";
  /** AWS IAM role ARN Arize assumes for cross-account access. */
  roleArn: string;
  /** External ID on the assume-role policy. Null when not set. */
  externalId: string | null;
  /** Custom Bedrock endpoint URL. Null when not set. */
  baseUrl: string | null;
}

export interface AwsBedrockBearerTokenAuthConfig {
  authType: "BEARER_TOKEN";
  /** Whether a bearer token is configured (the token is never returned). */
  hasApiKey: boolean;
  /** Custom Bedrock endpoint URL. Null when not set. */
  baseUrl: string | null;
}

export interface AwsBedrockProxyWithHeadersAuthConfig {
  authType: "PROXY_WITH_HEADERS";
  /** Proxy URL requests are forwarded to. */
  baseUrl: string;
  /** Names of the configured custom request headers (values never returned). */
  headerNames: string[];
}

/** AWS Bedrock auth (read), discriminated on `authType`. */
export type AwsBedrockAuthConfig =
  | AwsBedrockDefaultAuthConfig
  | AwsBedrockBearerTokenAuthConfig
  | AwsBedrockProxyWithHeadersAuthConfig;

/** Read config for an OpenAI LLM integration. */
export interface OpenAiLlmConfig {
  provider: "OPEN_AI";
  /** Whether an API key is configured (the key itself is never returned). */
  hasApiKey: boolean;
  /** Whether function/tool calling is enabled. */
  isFunctionCallingEnabled: boolean;
}

export interface AzureOpenAiLlmConfig {
  provider: "AZURE_OPEN_AI";
  /** Azure endpoint URL. Null when an older integration has no endpoint. */
  baseUrl: string | null;
  hasApiKey: boolean;
  /** Configured request header names. Values are write-only. */
  headerNames: string[];
  isDefaultModelsEnabled: boolean;
  /** Azure OpenAI deployment names. */
  modelNames: string[];
  isFunctionCallingEnabled: boolean;
}

/** Read config for an Anthropic LLM integration. */
export interface AnthropicLlmConfig {
  provider: "ANTHROPIC";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
}

/** Read config for a Google Gemini LLM integration. */
export interface GeminiLlmConfig {
  provider: "GEMINI";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
}

/**
 * Read config for an AWS Bedrock LLM integration. Function/tool-calling and a
 * top-level API key do not apply; credentials live in the nested {@link auth}.
 */
export interface AwsBedrockLlmConfig {
  provider: "AWS_BEDROCK";
  /** Whether Arize's default Bedrock model catalog is enabled. */
  isDefaultModelsEnabled: boolean;
  /** Custom model names configured on this integration. Empty when none. */
  modelNames: string[];
  /** Auth settings, discriminated on `authType`. */
  auth: AwsBedrockAuthConfig;
}

/** Read config for a custom OpenAI-compatible endpoint integration. */
export interface CustomLlmConfig {
  provider: "CUSTOM";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
  /** Endpoint URL requests are sent to. */
  baseUrl: string;
  /** Names of the configured custom request headers (values never returned). */
  headerNames: string[];
  isDefaultModelsEnabled: boolean;
  modelNames: string[];
  /** TLS client certificate presented to the endpoint (mTLS), or null when none is configured. */
  clientCertificate?: ClientCertificate | null;
}

/**
 * Metadata of the TLS client certificate a custom endpoint presents (mTLS).
 * The certificate, private key and passphrase are never returned. Leaf fields
 * describe the first certificate of the stored chain.
 */
export interface ClientCertificate {
  subject: string;
  issuer: string;
  /** Serial number, in hexadecimal. */
  serialNumber: string;
  /** SHA-256 fingerprint, as colon-separated hexadecimal. */
  fingerprintSha256: string;
  validFrom: Date;
  expiresAt: Date;
  /** Whether the certificate is presented to the OAuth 2.0 token endpoint. */
  applyToTokenEndpoint: boolean;
  /** Whether the certificate is presented to the model endpoint at `baseUrl`. */
  applyToModelEndpoint: boolean;
  hasPrivateKey: boolean;
}

/**
 * Read config for a Google Vertex AI integration. No credentials are stored;
 * function/tool-calling and an API key do not apply.
 */
export interface VertexAiLlmConfig {
  provider: "VERTEX_AI";
  /** GCP project ID Arize accesses Vertex through. */
  projectId: string;
  /** GCP region (e.g. us-central1). */
  location: string;
  /** Label used to verify Arize's access to the GCP project. */
  projectAccessLabel: string;
}

/** Read config for an NVIDIA NIM integration. */
export interface NvidiaNimLlmConfig {
  provider: "NVIDIA_NIM";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
  /** Self-hosted NIM endpoint URL. Null when using the provider default. */
  baseUrl: string | null;
  /** Names of the configured custom request headers (values never returned). */
  headerNames: string[];
  isDefaultModelsEnabled: boolean;
  modelNames: string[];
}

/**
 * Read config for a LiteLLM integration. `baseUrl` is always set: LiteLLM is
 * self-hosted, so there is no default endpoint. `modelNames` holds only the
 * model names configured on the integration.
 */
export interface LiteLlmConfig {
  provider: "LITELLM";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
  /** LiteLLM endpoint URL requests are sent to. */
  baseUrl: string;
  /** Names of the configured custom request headers (values never returned). */
  headerNames: string[];
  modelNames: string[];
}

/**
 * Read config for a Fireworks AI integration. Fireworks is a single hosted
 * service, so there is no endpoint field and no custom request headers.
 * `modelNames` holds only the model names configured on the integration.
 */
export interface FireworksLlmConfig {
  provider: "FIREWORKS";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
  isDefaultModelsEnabled: boolean;
  modelNames: string[];
}

/**
 * Read config for a Together AI integration. Together AI is a single hosted
 * service, so there is no endpoint field and no custom request headers.
 * `modelNames` holds only the model names configured on the integration.
 */
export interface TogetherAiLlmConfig {
  provider: "TOGETHER_AI";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
  isDefaultModelsEnabled: boolean;
  modelNames: string[];
}

/**
 * Read config for a DeepSeek integration. DeepSeek is a single hosted service,
 * so there is no endpoint field and no custom request headers. `modelNames`
 * holds only the model names configured on the integration.
 */
export interface DeepSeekLlmConfig {
  provider: "DEEP_SEEK";
  hasApiKey: boolean;
  isFunctionCallingEnabled: boolean;
  isDefaultModelsEnabled: boolean;
  modelNames: string[];
}

/**
 * Read config for a TypeSafe AI integration. TypeSafe AI integrations are used
 * only by Decision Judge evaluators.
 */
export interface TypeSafeAiLlmConfig {
  provider: "TYPE_SAFE_AI";
  hasApiKey: boolean;
}

/**
 * Read config for a Perplexity integration. Perplexity integrations are used
 * only by Decision Judge evaluators.
 */
export interface PerplexityLlmConfig {
  provider: "PERPLEXITY";
  hasApiKey: boolean;
}

/**
 * Read config for a Cloudflare integration. Cloudflare integrations are used
 * only by Decision Judge evaluators.
 */
export interface CloudflareLlmConfig {
  provider: "CLOUDFLARE";
  hasApiKey: boolean;
  /** The 32-character Cloudflare account ID. */
  accountId: string;
}

/**
 * Config for an `LLM` integration — a provider-discriminated union covering all
 * supported vendors. Narrow on `provider` to access provider-specific fields.
 */
export type LlmIntegrationConfig =
  | OpenAiLlmConfig
  | AzureOpenAiLlmConfig
  | AnthropicLlmConfig
  | GeminiLlmConfig
  | AwsBedrockLlmConfig
  | CustomLlmConfig
  | VertexAiLlmConfig
  | NvidiaNimLlmConfig
  | LiteLlmConfig
  | FireworksLlmConfig
  | TogetherAiLlmConfig
  | DeepSeekLlmConfig
  | TypeSafeAiLlmConfig
  | PerplexityLlmConfig
  | CloudflareLlmConfig;

/** A named, reusable request payload bound to an agent integration. */
export interface AgentRequestPreset {
  /** Server-generated, opaque preset identifier. Read-only. */
  id?: string;
  name: string;
  description?: string | null;
  /** Partial request body validated against the integration's input schema. */
  config: Record<string, unknown>;
  createdAt?: Date;
  updatedAt?: Date;
}

/** Config for an `AGENT` integration. */
export interface AgentIntegrationConfig {
  /** HTTPS endpoint URL Arize calls for replay. */
  endpoint: string;
  /** Whether any headers are configured (values are never returned). */
  hasHeaders: boolean;
  /** JSON Schema (Draft-07) the endpoint's request body conforms to. */
  inputSchema: Record<string, unknown>;
  /** Named, reusable request payloads. Empty when none are configured. */
  requestPresets: AgentRequestPreset[];
}

interface IntegrationBase {
  id: string;
  name: string;
  scopings: IntegrationScoping[];
  createdAt: Date;
  updatedAt: Date;
  /** ID of the user who created the integration, or null if that user was deleted. */
  createdByUserId: string | null;
}

/** An LLM integration (a model-provider integration such as OpenAI). */
export interface LlmIntegration extends IntegrationBase {
  type: "LLM";
  config: LlmIntegrationConfig;
}

/** An agent integration (a customer-hosted HTTPS endpoint). */
export interface AgentIntegration extends IntegrationBase {
  type: "AGENT";
  description?: string | null;
  config: AgentIntegrationConfig;
}

/** Config for an `EVALUATOR` integration. */
export interface EvaluatorIntegrationConfig {
  /** HTTPS endpoint URL Arize calls for remote evaluation. */
  endpoint: string;
  /** Whether any headers are configured (values are never returned). */
  hasHeaders: boolean;
  /** JSON Schema (Draft-07) the endpoint's request body conforms to. */
  inputSchema: Record<string, unknown>;
}

/** An evaluator integration (customer-hosted HTTPS endpoint used for remote evaluators). */
export interface EvaluatorIntegration extends IntegrationBase {
  type: "EVALUATOR";
  description?: string | null;
  config: EvaluatorIntegrationConfig;
}

/** A polymorphic integration resource, discriminated by `type`. */
export type Integration =
  | LlmIntegration
  | AgentIntegration
  | EvaluatorIntegration;

// ---- Create input types (discriminated on `type`) ----

// ---- LLM create config (provider-discriminated union) ----

/** Create role-assumption auth for AWS Bedrock. `roleArn` is required. */
export interface CreateAwsBedrockDefaultAuthInput {
  authType: "DEFAULT";
  /** AWS IAM role ARN Arize assumes for cross-account access. */
  roleArn: string;
  /** External ID on the assume-role policy. */
  externalId?: string;
  /** Custom Bedrock endpoint URL. Defaults to the provider default endpoint. */
  baseUrl?: string;
}

/** Create bearer-token auth for AWS Bedrock. `apiKey` is required (write-only). */
export interface CreateAwsBedrockBearerTokenAuthInput {
  authType: "BEARER_TOKEN";
  /** Bearer token for Bedrock (write-only, never returned). */
  apiKey: string;
  /** Custom Bedrock endpoint URL. Defaults to the provider default endpoint. */
  baseUrl?: string;
}

/** Create proxy auth for AWS Bedrock. `baseUrl` is required. */
export interface CreateAwsBedrockProxyWithHeadersAuthInput {
  authType: "PROXY_WITH_HEADERS";
  /** Proxy URL requests are forwarded to (HTTPS). */
  baseUrl: string;
  /** Custom request headers as a name-to-value map. Write-only. */
  headers?: Record<string, string>;
}

/**
 * Create/replace shape for AWS Bedrock auth, discriminated on `authType`. Also
 * used on update, where it replaces the stored auth settings wholesale.
 */
export type CreateAwsBedrockAuthInput =
  | CreateAwsBedrockDefaultAuthInput
  | CreateAwsBedrockBearerTokenAuthInput
  | CreateAwsBedrockProxyWithHeadersAuthInput;

/** Create config for an OpenAI LLM integration. `apiKey` is write-only. */
export interface CreateOpenAiLlmConfigInput {
  provider: "OPEN_AI";
  /** API key for the provider (write-only, never returned). */
  apiKey: string;
  /** Enable function/tool calling. Defaults to true server-side. */
  isFunctionCallingEnabled?: boolean;
}

export interface CreateAzureOpenAiLlmConfigInput {
  provider: "AZURE_OPEN_AI";
  /** Azure OpenAI endpoint URL. */
  baseUrl: string;
  /** Write-only API key. */
  apiKey?: string;
  /** Additional request headers. Values are write-only. */
  headers?: Record<string, string>;
  isDefaultModelsEnabled?: boolean;
  /** Azure OpenAI deployment names. */
  modelNames?: string[];
  isFunctionCallingEnabled?: boolean;
}

/** Create config for an Anthropic LLM integration. `apiKey` is write-only. */
export interface CreateAnthropicLlmConfigInput {
  provider: "ANTHROPIC";
  apiKey: string;
  isFunctionCallingEnabled?: boolean;
}

/** Create config for a Google Gemini LLM integration. `apiKey` is write-only. */
export interface CreateGeminiLlmConfigInput {
  provider: "GEMINI";
  apiKey: string;
  isFunctionCallingEnabled?: boolean;
}

/**
 * Create config for an AWS Bedrock LLM integration. Provide a default-models
 * catalog and/or explicit `modelNames` (the server requires ≥1 model).
 */
export interface CreateAwsBedrockLlmConfigInput {
  provider: "AWS_BEDROCK";
  /** Auth settings, discriminated on `authType`. */
  auth: CreateAwsBedrockAuthInput;
  /** Enable Arize's default Bedrock model catalog. Defaults to false. */
  isDefaultModelsEnabled?: boolean;
  /** Custom model names to make available. */
  modelNames?: string[];
}

/**
 * Create config for a custom OpenAI-compatible endpoint integration. `baseUrl`
 * is required; the server requires ≥1 model (default catalog or `modelNames`).
 */
export interface CreateCustomLlmConfigInput {
  provider: "CUSTOM";
  /** Endpoint URL requests are sent to (HTTPS). */
  baseUrl: string;
  isFunctionCallingEnabled?: boolean;
  /** API key for the endpoint (write-only, never returned). */
  apiKey?: string;
  /** Custom request headers as a name-to-value map. Write-only. */
  headers?: Record<string, string>;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
  /** TLS client certificate to present to the endpoint (mTLS). Defaults to none. */
  clientCertificate?: CreateClientCertificateInput;
}

/**
 * A TLS client certificate for a new custom endpoint (mTLS), in PEM. At least
 * one scope flag must be true, and `applyToTokenEndpoint` needs OAuth 2.0
 * client credentials auth. Rejected material fails with a `BadRequestError`
 * whose `code` says why.
 */
export interface CreateClientCertificateInput {
  /** Client certificate followed by any intermediates (write-only). At most 64 KiB and 10 certificates. */
  certificatePem: string;
  /** Private key: RSA 2048 to 4096 bits, or EC P-256 or P-384, optionally encrypted (write-only). At most 16 KiB. */
  privateKeyPem: string;
  /** Passphrase for an encrypted key. Used once to decrypt it and never stored. */
  privateKeyPassphrase?: string;
  applyToTokenEndpoint: boolean;
  applyToModelEndpoint: boolean;
}

/**
 * A change to a custom endpoint's TLS client certificate. Send
 * `certificatePem` and `privateKeyPem` together to replace the material; both
 * are required when no certificate is stored yet. Omit both to change only the
 * scope flags.
 */
export interface UpdateClientCertificateInput {
  /** Client certificate followed by any intermediates (write-only). At most 64 KiB and 10 certificates. */
  certificatePem?: string;
  /** Private key: RSA 2048 to 4096 bits, or EC P-256 or P-384, optionally encrypted (write-only). At most 16 KiB. */
  privateKeyPem?: string;
  /** Passphrase for an encrypted key. Used once to decrypt it and never stored. */
  privateKeyPassphrase?: string;
  applyToTokenEndpoint: boolean;
  applyToModelEndpoint: boolean;
}

/** Create config for a Google Vertex AI integration. All fields required. */
export interface CreateVertexAiLlmConfigInput {
  provider: "VERTEX_AI";
  /** GCP project ID Arize accesses Vertex through. */
  projectId: string;
  /** GCP region (e.g. us-central1). */
  location: string;
  /** Label used to verify Arize's access to the GCP project. */
  projectAccessLabel: string;
}

/**
 * Create config for an NVIDIA NIM integration. Every connection field is
 * optional; the server requires ≥1 model (default catalog or `modelNames`).
 */
export interface CreateNvidiaNimLlmConfigInput {
  provider: "NVIDIA_NIM";
  isFunctionCallingEnabled?: boolean;
  /** Self-hosted NIM endpoint URL. Defaults to the provider default endpoint. */
  baseUrl?: string;
  /** API key for the endpoint (write-only, never returned). */
  apiKey?: string;
  /** Custom request headers as a name-to-value map. Write-only. */
  headers?: Record<string, string>;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/**
 * Create config for a LiteLLM integration. `baseUrl` and `apiKey` are both
 * required: LiteLLM is self-hosted, and the virtual key scopes the models
 * Arize can resolve and call.
 */
export interface CreateLiteLlmConfigInput {
  provider: "LITELLM";
  /** LiteLLM endpoint URL requests are sent to (HTTPS). */
  baseUrl: string;
  /** LiteLLM virtual key (write-only, never returned). */
  apiKey: string;
  isFunctionCallingEnabled?: boolean;
  /** Custom request headers as a name-to-value map. Write-only. */
  headers?: Record<string, string>;
  modelNames?: string[];
}

/**
 * Create config for a Fireworks AI integration. `apiKey` is required; the
 * server requires ≥1 model (default catalog or `modelNames`).
 */
export interface CreateFireworksLlmConfigInput {
  provider: "FIREWORKS";
  /** Fireworks AI API key (write-only, never returned). */
  apiKey: string;
  isFunctionCallingEnabled?: boolean;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/**
 * Create config for a Together AI integration. `apiKey` is required; the
 * server requires ≥1 model (default catalog or `modelNames`).
 */
export interface CreateTogetherAiLlmConfigInput {
  provider: "TOGETHER_AI";
  /** Together AI API key (write-only, never returned). */
  apiKey: string;
  isFunctionCallingEnabled?: boolean;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/**
 * Create config for a DeepSeek integration. `apiKey` is required. Neither
 * `isDefaultModelsEnabled` nor `modelNames` is required: models are resolved
 * from the DeepSeek account.
 */
export interface CreateDeepSeekLlmConfigInput {
  provider: "DEEP_SEEK";
  /** DeepSeek API key (write-only, never returned). */
  apiKey: string;
  isFunctionCallingEnabled?: boolean;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/**
 * Create config for a TypeSafe AI integration, used only by Decision Judge
 * evaluators. There is no endpoint, custom headers, or model list. Creating
 * one fails with 400 when this deployment has not enabled the provider,
 * which is separate from the account's Decision Judge access.
 */
export interface CreateTypeSafeAiLlmConfigInput {
  provider: "TYPE_SAFE_AI";
  /** TypeSafe AI API key (write-only, never returned). */
  apiKey: string;
}

/**
 * Create config for a Perplexity integration, used only by Decision Judge
 * evaluators. There is no endpoint, custom headers, or model list. Creating
 * one fails with 400 when this deployment has not enabled the provider,
 * which is separate from the account's Decision Judge access.
 */
export interface CreatePerplexityLlmConfigInput {
  provider: "PERPLEXITY";
  /** Perplexity API key (write-only, never returned). */
  apiKey: string;
}

/**
 * Create config for a Cloudflare integration, used only by Decision Judge
 * evaluators. There is no endpoint, custom headers, or model list. Creating
 * one fails with 400 when this deployment has not enabled the provider,
 * which is separate from the account's Decision Judge access.
 */
export interface CreateCloudflareLlmConfigInput {
  provider: "CLOUDFLARE";
  /** Cloudflare API token (write-only, never returned). */
  apiKey: string;
  /** The 32-character Cloudflare account ID. */
  accountId: string;
}

/**
 * Config for creating an `LLM` integration — a provider-discriminated union.
 * Required fields and secrets are per-provider; secrets are write-only.
 */
export type CreateLlmIntegrationConfigInput =
  | CreateOpenAiLlmConfigInput
  | CreateAzureOpenAiLlmConfigInput
  | CreateAnthropicLlmConfigInput
  | CreateGeminiLlmConfigInput
  | CreateAwsBedrockLlmConfigInput
  | CreateCustomLlmConfigInput
  | CreateVertexAiLlmConfigInput
  | CreateNvidiaNimLlmConfigInput
  | CreateLiteLlmConfigInput
  | CreateFireworksLlmConfigInput
  | CreateTogetherAiLlmConfigInput
  | CreateDeepSeekLlmConfigInput
  | CreateTypeSafeAiLlmConfigInput
  | CreatePerplexityLlmConfigInput
  | CreateCloudflareLlmConfigInput;

/** Write shape for an agent request preset on create. */
export interface CreateAgentRequestPresetInput {
  name: string;
  description?: string | null;
  config: Record<string, unknown>;
}

/** Config for creating an `AGENT` integration. */
export interface CreateAgentIntegrationConfigInput {
  endpoint: string;
  /** Cleartext header map. Encrypted at rest; never returned. */
  headers?: Record<string, string>;
  inputSchema: Record<string, unknown>;
  requestPresets?: CreateAgentRequestPresetInput[];
}

export interface CreateLlmIntegrationInput {
  type: "LLM";
  name: string;
  scopings?: IntegrationScoping[];
  config: CreateLlmIntegrationConfigInput;
}

export interface CreateAgentIntegrationInput {
  type: "AGENT";
  name: string;
  description?: string | null;
  scopings?: IntegrationScoping[];
  config: CreateAgentIntegrationConfigInput;
}

/** Config for creating an `EVALUATOR` integration. */
export interface CreateEvaluatorIntegrationConfigInput {
  endpoint: string;
  /** Cleartext header map. Encrypted at rest; never returned. */
  headers?: Record<string, string>;
  inputSchema: Record<string, unknown>;
}

export interface CreateEvaluatorIntegrationInput {
  type: "EVALUATOR";
  name: string;
  description?: string | null;
  scopings?: IntegrationScoping[];
  config: CreateEvaluatorIntegrationConfigInput;
}

/** Discriminated create input — an LLM, agent, or evaluator integration. */
export type CreateIntegrationInput =
  | CreateLlmIntegrationInput
  | CreateAgentIntegrationInput
  | CreateEvaluatorIntegrationInput;

// ---- Update input types (discriminated on `type`, which is immutable) ----

// ---- LLM update config (provider-discriminated union) ----
//
// `provider` is required on each variant so the union discriminates and only
// provider-applicable fields are offered. It is immutable server-side and must
// match the stored value. All other fields are optional (partial update):
// omit to keep unchanged, and — where the field type includes `null` — pass
// `null` to clear it.

/** Partial update config for an OpenAI LLM integration. */
export interface UpdateOpenAiLlmConfigInput {
  provider: "OPEN_AI";
  /** Rotate the API key with a non-blank value. Omit to keep unchanged. */
  apiKey?: string;
  isFunctionCallingEnabled?: boolean;
}

export interface UpdateAzureOpenAiLlmConfigInput {
  provider: "AZURE_OPEN_AI";
  baseUrl?: string;
  /** Pass null to clear the API key. */
  apiKey?: string | null;
  /** Replace the request header map or clear it with null. */
  headers?: Record<string, string> | null;
  isDefaultModelsEnabled?: boolean;
  /** Replace the configured Azure OpenAI deployment names. */
  modelNames?: string[];
  isFunctionCallingEnabled?: boolean;
}

/** Partial update config for an Anthropic LLM integration. */
export interface UpdateAnthropicLlmConfigInput {
  provider: "ANTHROPIC";
  apiKey?: string;
  isFunctionCallingEnabled?: boolean;
}

/** Partial update config for a Google Gemini LLM integration. */
export interface UpdateGeminiLlmConfigInput {
  provider: "GEMINI";
  apiKey?: string;
  isFunctionCallingEnabled?: boolean;
}

/**
 * Partial update config for an AWS Bedrock LLM integration. `auth` replaces the
 * stored auth settings wholesale.
 */
export interface UpdateAwsBedrockLlmConfigInput {
  provider: "AWS_BEDROCK";
  /** Replacement auth settings (replaces stored auth wholesale). */
  auth?: CreateAwsBedrockAuthInput;
  isDefaultModelsEnabled?: boolean;
  /** Replaces the custom model list. */
  modelNames?: string[];
}

/** Partial update config for a custom OpenAI-compatible endpoint integration. */
export interface UpdateCustomLlmConfigInput {
  provider: "CUSTOM";
  /** Replace the API key. Pass null to clear it. */
  apiKey?: string | null;
  isFunctionCallingEnabled?: boolean;
  /** New endpoint URL. Omit to keep unchanged. */
  baseUrl?: string;
  /** Replaces the full custom-header set. Pass null to clear all headers. */
  headers?: Record<string, string> | null;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
  /**
   * Sets the TLS client certificate. Omit to keep the stored one; pass null to
   * delete it. Without `certificatePem` and `privateKeyPem`, only the scope
   * flags change.
   */
  clientCertificate?: UpdateClientCertificateInput | null;
}

/** Partial update config for an NVIDIA NIM integration. */
export interface UpdateNvidiaNimLlmConfigInput {
  provider: "NVIDIA_NIM";
  /** Replace the API key. Pass null to clear it. */
  apiKey?: string | null;
  isFunctionCallingEnabled?: boolean;
  /** New endpoint URL. Pass null to fall back to the provider default. */
  baseUrl?: string | null;
  /** Replaces the full custom-header set. Pass null to clear all headers. */
  headers?: Record<string, string> | null;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/** Partial update config for a LiteLLM integration. */
export interface UpdateLiteLlmConfigInput {
  provider: "LITELLM";
  apiKey?: string;
  isFunctionCallingEnabled?: boolean;
  /** New endpoint URL. Omit to keep unchanged. */
  baseUrl?: string;
  /** Replaces the full custom-header set. Pass null to clear all headers. */
  headers?: Record<string, string> | null;
  modelNames?: string[];
}

/** Partial update config for a Fireworks AI integration. */
export interface UpdateFireworksLlmConfigInput {
  provider: "FIREWORKS";
  apiKey?: string;
  isFunctionCallingEnabled?: boolean;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/** Partial update config for a Together AI integration. */
export interface UpdateTogetherAiLlmConfigInput {
  provider: "TOGETHER_AI";
  apiKey?: string;
  isFunctionCallingEnabled?: boolean;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/** Partial update config for a DeepSeek integration. */
export interface UpdateDeepSeekLlmConfigInput {
  provider: "DEEP_SEEK";
  apiKey?: string;
  isFunctionCallingEnabled?: boolean;
  isDefaultModelsEnabled?: boolean;
  modelNames?: string[];
}

/**
 * Partial update config for a TypeSafe AI integration. The key can be rotated
 * but not cleared.
 */
export interface UpdateTypeSafeAiLlmConfigInput {
  provider: "TYPE_SAFE_AI";
  apiKey?: string;
}

/**
 * Partial update config for a Perplexity integration. The key can be rotated
 * but not cleared.
 */
export interface UpdatePerplexityLlmConfigInput {
  provider: "PERPLEXITY";
  apiKey?: string;
}

/**
 * Partial update config for a Cloudflare integration. The token and account
 * ID can be changed but not cleared.
 */
export interface UpdateCloudflareLlmConfigInput {
  provider: "CLOUDFLARE";
  apiKey?: string;
  /** New 32-character Cloudflare account ID. */
  accountId?: string;
}

/**
 * Partial update config for a Google Vertex AI integration. Fields are
 * required on the resource, so they may change but are never cleared
 * (per-scalar deep-merge).
 */
export interface UpdateVertexAiLlmConfigInput {
  provider: "VERTEX_AI";
  projectId?: string;
  location?: string;
  projectAccessLabel?: string;
}

/**
 * Partial config for updating an `LLM` integration — a provider-discriminated
 * union. `provider` is required (it selects the variant), immutable, and must
 * match the stored value.
 */
export type UpdateLlmIntegrationConfigInput =
  | UpdateOpenAiLlmConfigInput
  | UpdateAzureOpenAiLlmConfigInput
  | UpdateAnthropicLlmConfigInput
  | UpdateGeminiLlmConfigInput
  | UpdateAwsBedrockLlmConfigInput
  | UpdateCustomLlmConfigInput
  | UpdateVertexAiLlmConfigInput
  | UpdateNvidiaNimLlmConfigInput
  | UpdateLiteLlmConfigInput
  | UpdateFireworksLlmConfigInput
  | UpdateTogetherAiLlmConfigInput
  | UpdateDeepSeekLlmConfigInput
  | UpdateTypeSafeAiLlmConfigInput
  | UpdatePerplexityLlmConfigInput
  | UpdateCloudflareLlmConfigInput;

/** Write shape for an agent request preset on update. */
export interface UpdateAgentRequestPresetInput {
  name: string;
  description?: string | null;
  config: Record<string, unknown>;
}

/** Partial config for updating an `AGENT` integration (replace-on-provide). */
export interface UpdateAgentIntegrationConfigInput {
  endpoint?: string;
  /** Replace-on-provide. Pass null to clear all headers. */
  headers?: Record<string, string> | null;
  inputSchema?: Record<string, unknown>;
  /** Replace-on-provide preset list, matched by `name`. */
  requestPresets?: UpdateAgentRequestPresetInput[];
}

export interface UpdateLlmIntegrationInput {
  type: "LLM";
  name?: string;
  scopings?: IntegrationScoping[];
  config?: UpdateLlmIntegrationConfigInput;
}

export interface UpdateAgentIntegrationInput {
  type: "AGENT";
  name?: string;
  description?: string | null;
  scopings?: IntegrationScoping[];
  config?: UpdateAgentIntegrationConfigInput;
}

/** Partial config for updating an `EVALUATOR` integration (replace-on-provide). */
export interface UpdateEvaluatorIntegrationConfigInput {
  endpoint?: string;
  /** Replace-on-provide. Pass null to clear all headers. */
  headers?: Record<string, string> | null;
  inputSchema?: Record<string, unknown>;
}

export interface UpdateEvaluatorIntegrationInput {
  type: "EVALUATOR";
  name?: string;
  description?: string | null;
  scopings?: IntegrationScoping[];
  config?: UpdateEvaluatorIntegrationConfigInput;
}

/** Discriminated update input. `type` is required (selects the variant) and immutable. */
export type UpdateIntegrationInput =
  | UpdateLlmIntegrationInput
  | UpdateAgentIntegrationInput
  | UpdateEvaluatorIntegrationInput;
