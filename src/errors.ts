import type { components } from "./__generated__/api/v2";

type Problem = components["schemas"]["Problem"];

/**
 * Thrown when the server rejects the request due to missing or invalid credentials (HTTP 401).
 */
export class AuthenticationError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(
      `Authentication failed (HTTP ${statusCode}): ${message}. Verify your API key is correct.`,
    );
    this.name = "AuthenticationError";
  }
}

/**
 * Thrown when the server rejects the request due to insufficient permissions (HTTP 403).
 */
export class AuthorizationError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(
      `Authorization failed (HTTP ${statusCode}): ${message}. Verify you have permission to perform this action.`,
    );
    this.name = "AuthorizationError";
  }
}

/**
 * Thrown when the server returns a non-2xx response.
 */
export class APIError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(`Request failed (HTTP ${statusCode}): ${message}`);
    this.name = "APIError";
  }
}

/**
 * Thrown when the server returns HTTP 400 (Bad Request).
 * Extends {@link APIError}.
 */
export class BadRequestError extends APIError {
  /**
   * The problem's machine-readable reason, when the endpoint sets one (for
   * example a rejected client certificate's `KEY_DOES_NOT_MATCH`).
   */
  public readonly code?: string;

  constructor(message: string, code?: string) {
    super(400, message);
    this.name = "BadRequestError";
    this.code = code;
  }
}

/**
 * Thrown when the server returns HTTP 404 (Not Found).
 * Extends {@link APIError}.
 */
export class NotFoundError extends APIError {
  constructor(message: string) {
    super(404, message);
    this.name = "NotFoundError";
  }
}

/**
 * Thrown when a resource name matches more than one resource (e.g. a space
 * name shared across different organizations). Pass a resource ID instead of
 * the name to disambiguate.
 */
export class AmbiguousNameError extends Error {
  constructor(
    public readonly resourceType: string,
    public readonly resourceName: string,
    public readonly matchingIds: string[],
  ) {
    super(
      `Multiple ${resourceType}s named '${resourceName}' found. ` +
        `Use a ${resourceType} ID to disambiguate. ` +
        `Matching IDs: ${matchingIds.join(", ")}`,
    );
    this.name = "AmbiguousNameError";
  }
}

/**
 * Thrown when a resource name cannot be resolved to an ID.
 */
export class ResolutionError extends Error {
  constructor(
    public readonly resourceType: string,
    public readonly resourceName: string,
    public readonly availableNames: string[],
    hint?: string,
  ) {
    const available =
      availableNames.length > 0
        ? ` Available ${resourceType}s: ${availableNames.join(", ")}`
        : "";
    const hintText = hint ? ` ${hint}` : "";
    super(
      `${resourceType} '${resourceName}' not found.${available}${hintText}`,
    );
    this.name = "ResolutionError";
  }
}

function problemCode(problem: Problem): string | undefined {
  const code: unknown = (problem as Record<string, unknown>)["code"];
  return typeof code === "string" ? code : undefined;
}

/**
 * Handle API error responses from an openapi-fetch call.
 * Throws {@link AuthenticationError} for 401,
 * {@link AuthorizationError} for 403,
 * {@link BadRequestError} for 400,
 * {@link NotFoundError} for 404,
 * {@link APIError} for all other non-2xx responses.
 *
 * Useful for consistent fail-fast error handling across multiple API calls.
 */
export function handleApiError(response: { error: Problem }): never {
  const { error } = response;
  const status = error.status;
  const message = error.detail ?? error.title ?? "Unknown error";

  if (status === 401) {
    throw new AuthenticationError(status, message);
  }
  if (status === 403) {
    throw new AuthorizationError(status, message);
  }
  if (status === 400) {
    throw new BadRequestError(message, problemCode(error));
  }
  if (status === 404) {
    throw new NotFoundError(message);
  }
  throw new APIError(status, message);
}
