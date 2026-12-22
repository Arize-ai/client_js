import { createClient } from "../client";
import type { components } from "../__generated__/api/v2";
import { WithClient } from "../types";
import { warnPreRelease } from "../utils/warning";
import { handleApiError } from "../errors";
import { findProjectId, toSpaceRef } from "../utils/resolve";

type DeleteSpansProjectParams = {
  /**
   * The project name or ID containing the spans to delete.
   */
  project: string;
  /**
   * The space name or ID. Required when `project` is a name.
   */
  space?: string;
};

export type DeleteSpansByIdsParams = WithClient<
  DeleteSpansProjectParams & {
    /**
     * Span IDs from the last two years to delete (maximum 5000).
     */
    spanIds: string[];
  }
>;

export type DeleteSpansByTimeRangeParams = WithClient<
  DeleteSpansProjectParams & {
    /**
     * First UTC day to delete (inclusive), at exactly 00:00 UTC.
     */
    startTime: Date;
    /**
     * The UTC day after the last day to delete (exclusive), at exactly
     * 00:00 UTC and after `startTime`.
     */
    endTime: Date;
  }
>;

export type DeletedSpanInterval = {
  /** Start of the first deleted day, 00:00 UTC (inclusive). */
  startTime: Date;
  /** Start of the day after the last deleted day, 00:00 UTC (exclusive). */
  endTime: Date;
};

export type SpanDeleteResult = {
  /**
   * `true` when the server processed every requested span ID; it does not
   * mean every span was found. When `false`, some spans may already be
   * deleted: retry, or send fewer IDs per request.
   */
  completed: boolean;
  /** Span IDs deleted in this request. */
  deletedSpanIds: string[];
  /**
   * Span IDs older than 30 days, queued for a daily background run that
   * deletes them. Retrying them does not speed this up.
   */
  queuedForDeletionSpanIds: string[];
  /**
   * Requested span IDs that were not deleted. When `completed` is `true`,
   * these were not found (never ingested or already deleted). When
   * `completed` is `false`, some IDs may not have been processed yet.
   */
  notDeletedSpanIds: string[];
  /**
   * For a whole-day delete, one entry for the deleted range. Empty when
   * deleting by span ID.
   */
  deletedIntervals: DeletedSpanInterval[];
};

function transformDeleteResponse(
  raw: components["schemas"]["DeleteSpansResponse"],
): SpanDeleteResult {
  return {
    completed: raw.completed,
    deletedSpanIds: raw.deleted_span_ids,
    queuedForDeletionSpanIds: raw.queued_for_deletion_span_ids ?? [],
    notDeletedSpanIds: raw.not_deleted_span_ids,
    deletedIntervals: (raw.deleted_intervals ?? []).map((interval) => ({
      startTime: new Date(interval.start_time),
      endTime: new Date(interval.end_time),
    })),
  };
}

function isMidnightUtc(date: Date): boolean {
  return (
    date.getUTCHours() === 0 &&
    date.getUTCMinutes() === 0 &&
    date.getUTCSeconds() === 0 &&
    date.getUTCMilliseconds() === 0
  );
}

function validateDeleteDays(startTime: Date, endTime: Date): void {
  for (const [name, value] of [
    ["startTime", startTime],
    ["endTime", endTime],
  ] as const) {
    if (Number.isNaN(value.getTime())) {
      throw new Error(`${name} is not a valid date`);
    }
    if (!isMidnightUtc(value)) {
      throw new Error(`${name} must be exactly 00:00 UTC`);
    }
  }
  if (startTime.getTime() >= endTime.getTime()) {
    throw new Error("startTime must be before endTime");
  }
}

async function sendDeleteSpans({
  client: clientInstance,
  project,
  space,
  body,
}: WithClient<
  DeleteSpansProjectParams & {
    body:
      | Omit<components["schemas"]["DeleteSpansByIdsRequest"], "project_id">
      | Omit<
          components["schemas"]["DeleteSpansByTimeRangeRequest"],
          "project_id"
        >;
  }
>): Promise<SpanDeleteResult> {
  const client = clientInstance ?? createClient();
  const projectId = await findProjectId(client, project, toSpaceRef(space));
  const response = await client.DELETE("/v2/spans", {
    body: { ...body, project_id: projectId },
  });
  if (response.error) {
    return handleApiError(response);
  }
  return transformDeleteResponse(response.data);
}

/**
 * Permanently delete spans by their IDs.
 *
 * This cannot be undone. Up to 5,000 span IDs from the last two years can be
 * deleted per call. Spans from the last 30 days are deleted during the call.
 * Older spans are queued and a daily background run deletes them, so
 * retrying queued IDs does not speed up their deletion. When `completed` is
 * `true`, each requested ID is in exactly one of `deletedSpanIds`,
 * `queuedForDeletionSpanIds`, or `notDeletedSpanIds`.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param project - The project name or ID containing the spans.
 * @param space - An optional space name or ID. Required when `project` is a name.
 * @param spanIds - The IDs of the spans to delete.
 * @returns A {@link SpanDeleteResult}. `deletedIntervals` is empty. When
 *   `completed` is `false`, retry, or send fewer IDs per request — the
 *   delete is idempotent.
 * @throws Error if `spanIds` is empty, or if the spans cannot be deleted.
 * @example
 * ```typescript
 * import { deleteSpansByIds } from "@arizeai/ax-client"
 *
 * const result = await deleteSpansByIds({
 *   project: "UHJvamVjdDox",
 *   spanIds: ["a1b2c3d4e5f6a7b8", "f8e7d6c5b4a39281"],
 * });
 * ```
 */
export async function deleteSpansByIds({
  client,
  project,
  space,
  spanIds,
}: DeleteSpansByIdsParams): Promise<SpanDeleteResult> {
  warnPreRelease({ functionName: "deleteSpansByIds", stage: "beta" });
  if (spanIds.length === 0) {
    throw new Error("spanIds must not be empty");
  }
  return sendDeleteSpans({
    client,
    project,
    space,
    body: { delete_by: "SPAN_IDS", span_ids: spanIds },
  });
}

/**
 * Permanently delete every span in whole UTC days.
 *
 * This cannot be undone. Every span Arize received for the project from
 * `startTime` up to `endTime` is deleted. Days are counted by when Arize
 * received each span, not when it started, and spans received after the
 * delete are kept. The range cannot include the last 7 days, and the caller
 * needs permission to delete the project.
 *
 * @param client - An optional ArizeClient instance to use for the request.
 * @param project - The project name or ID containing the spans.
 * @param space - An optional space name or ID. Required when `project` is a name.
 * @param startTime - First UTC day to delete (inclusive), at 00:00 UTC.
 * @param endTime - The UTC day after the last day to delete (exclusive), at 00:00 UTC.
 * @returns A {@link SpanDeleteResult} whose `deletedIntervals` holds the
 *   deleted range. `deletedSpanIds`, `queuedForDeletionSpanIds`, and
 *   `notDeletedSpanIds` are empty.
 * @throws Error if `startTime` or `endTime` is not a valid date or not
 *   exactly 00:00 UTC, if `startTime` is not before `endTime`, or if the
 *   spans cannot be deleted.
 * @example
 * ```typescript
 * import { deleteSpansByTimeRange } from "@arizeai/ax-client"
 *
 * // Every span received January 1 through January 7, 2026
 * const result = await deleteSpansByTimeRange({
 *   project: "My Project",
 *   space: "my-space",
 *   startTime: new Date("2026-01-01T00:00:00Z"),
 *   endTime: new Date("2026-01-08T00:00:00Z"),
 * });
 * ```
 */
export async function deleteSpansByTimeRange({
  client,
  project,
  space,
  startTime,
  endTime,
}: DeleteSpansByTimeRangeParams): Promise<SpanDeleteResult> {
  warnPreRelease({ functionName: "deleteSpansByTimeRange", stage: "beta" });
  validateDeleteDays(startTime, endTime);
  return sendDeleteSpans({
    client,
    project,
    space,
    body: {
      delete_by: "TIME_RANGE",
      start_time: startTime.toISOString(),
      end_time: endTime.toISOString(),
    },
  });
}
