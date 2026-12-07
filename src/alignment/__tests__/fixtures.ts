import { RawAlignmentRun, RawAlignmentTask } from "../../types/internal";

export const mockRawAlignmentTask: RawAlignmentTask = {
  id: "QWxpZ25tZW50VGFzazox",
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-02T00:00:00Z",
  name: "Hallucination judge alignment",
  dataset_id: "RGF0YXNldDox",
  judge_label_column: "eval.hallucination.label",
  annotation_column: "annotation.hallucination.label",
  alignment_function: "EXACT_MATCH",
};

export function mockRawAlignmentRun(
  overrides: Partial<RawAlignmentRun> = {},
): RawAlignmentRun {
  return {
    id: "QWxpZ25tZW50UnVuOjE=",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    alignment_task_id: "QWxpZ25tZW50VGFzazox",
    evaluator_version_id: "RXZhbHVhdG9yVmVyc2lvbjox",
    dataset_version_id: "RGF0YXNldFZlcnNpb246MQ==",
    predicted_entity: {
      id: "RGF0YXNldFZlcnNpb246MQ==",
      entity_type: "DATASET_VERSION",
    },
    status: "COMPLETED",
    score: 0.75,
    comparable_row_count: 40,
    failed_reason: null,
    ...overrides,
  };
}
