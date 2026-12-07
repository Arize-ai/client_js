import { components } from "../__generated__/api/v2";

/**
 * How an alignment task compares a judge label to a human annotation.
 */
export type AlignmentFunction = components["schemas"]["AlignmentFunction"];

/**
 * The kind of entity that produced the judge labels.
 */
export type AlignmentPredictedEntityType =
  components["schemas"]["AlignmentPredictedEntityType"];

/**
 * The status of an alignment run.
 */
export type AlignmentRunStatus = components["schemas"]["TaskRunStatus"];

/**
 * The experiment or dataset version that produced the judge labels being
 * scored.
 */
export interface AlignmentPredictedEntity {
  /**
   * An experiment ID when `entityType` is `EXPERIMENT`, or a dataset version
   * ID when `entityType` is `DATASET_VERSION`.
   */
  id: string;
  entityType: AlignmentPredictedEntityType;
}

/**
 * An alignment task names a dataset, a judge label column, an annotation
 * column and an alignment function. The dataset, the two columns and the
 * alignment function identify the task; the name does not affect identity.
 */
export interface AlignmentTask {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  name: string;
  datasetId: string;
  /**
   * The dataset column holding the evaluator's labels, e.g.
   * `eval.hallucination.label` for labels already on the dataset, or
   * `output.label` for labels an experiment produces.
   */
  judgeLabelColumn: string;
  /** The dataset column holding the human annotations to compare against. */
  annotationColumn: string;
  alignmentFunction: AlignmentFunction;
}

/**
 * An alignment run is one score computed with an alignment task for one
 * evaluator version over one dataset version.
 *
 * A null `score` means no row had both a judge label and a human annotation,
 * so nothing was measured. A null `score` is not the same as 0: 0 means rows
 * were compared and none agreed. Never treat a null `score` as 0. Read
 * `score` together with `comparableRowCount`: a high `score` over a small
 * `comparableRowCount` is not meaningful.
 *
 * A `FAILED` run always has a null `score`, a null `comparableRowCount` and a
 * `failedReason`. It is still a successfully created run, not a request
 * error.
 *
 * Runs are immutable; scoring again creates a new run. Scores are comparable
 * only within one alignment task; a different column pair is a different
 * scale.
 */
export interface AlignmentRun {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  alignmentTaskId: string;
  evaluatorVersionId: string;
  datasetVersionId: string;
  /**
   * The experiment or dataset version that produced the judge labels.
   * Required on create; may be null on reads for older runs that did not
   * record it.
   */
  predictedEntity: AlignmentPredictedEntity | null;
  status: AlignmentRunStatus;
  /**
   * The fraction of comparable rows on which the evaluator's label and the
   * human annotation agreed, from 0 to 1. A null `score` is not the same as
   * 0. Never treat a null `score` as 0.
   */
  score: number | null;
  /**
   * How many rows had both a judge label and a human annotation: the
   * denominator `score` was computed over. Null when the count is unknown,
   * which includes every `FAILED` run. A value of 0 pairs with a null
   * `score`.
   */
  comparableRowCount: number | null;
  /** Why the run failed, when `status` is `FAILED`; null otherwise. */
  failedReason: string | null;
}
