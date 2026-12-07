import { AlignmentRun, AlignmentTask } from "../types";
import { RawAlignmentRun, RawAlignmentTask } from "../types/internal";

export function transformAlignmentTask(task: RawAlignmentTask): AlignmentTask {
  return {
    id: task.id,
    createdAt: new Date(task.created_at),
    updatedAt: new Date(task.updated_at),
    name: task.name,
    datasetId: task.dataset_id,
    judgeLabelColumn: task.judge_label_column,
    annotationColumn: task.annotation_column,
    alignmentFunction: task.alignment_function,
  };
}

export function transformAlignmentRun(run: RawAlignmentRun): AlignmentRun {
  return {
    id: run.id,
    createdAt: new Date(run.created_at),
    updatedAt: new Date(run.updated_at),
    alignmentTaskId: run.alignment_task_id,
    evaluatorVersionId: run.evaluator_version_id,
    datasetVersionId: run.dataset_version_id,
    predictedEntity:
      run.predicted_entity === null
        ? null
        : {
            id: run.predicted_entity.id,
            entityType: run.predicted_entity.entity_type,
          },
    status: run.status,
    score: run.score,
    comparableRowCount: run.comparable_row_count,
    failedReason: run.failed_reason,
  };
}
