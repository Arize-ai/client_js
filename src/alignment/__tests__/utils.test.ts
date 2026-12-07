import { describe, expect, it } from "vitest";
import { transformAlignmentRun, transformAlignmentTask } from "../utils";
import { mockRawAlignmentRun, mockRawAlignmentTask } from "./fixtures";

describe("transformAlignmentTask", () => {
  it("maps every field to camelCase", () => {
    expect(transformAlignmentTask(mockRawAlignmentTask)).toEqual({
      id: "QWxpZ25tZW50VGFzazox",
      createdAt: new Date("2026-01-01T00:00:00Z"),
      updatedAt: new Date("2026-01-02T00:00:00Z"),
      name: "Hallucination judge alignment",
      datasetId: "RGF0YXNldDox",
      judgeLabelColumn: "eval.hallucination.label",
      annotationColumn: "annotation.hallucination.label",
      alignmentFunction: "EXACT_MATCH",
    });
  });
});

describe("transformAlignmentRun", () => {
  it("maps a scored run", () => {
    expect(transformAlignmentRun(mockRawAlignmentRun())).toEqual({
      id: "QWxpZ25tZW50UnVuOjE=",
      createdAt: new Date("2026-01-01T00:00:00Z"),
      updatedAt: new Date("2026-01-01T00:00:00Z"),
      alignmentTaskId: "QWxpZ25tZW50VGFzazox",
      evaluatorVersionId: "RXZhbHVhdG9yVmVyc2lvbjox",
      datasetVersionId: "RGF0YXNldFZlcnNpb246MQ==",
      predictedEntity: {
        id: "RGF0YXNldFZlcnNpb246MQ==",
        entityType: "DATASET_VERSION",
      },
      status: "COMPLETED",
      score: 0.75,
      comparableRowCount: 40,
      failedReason: null,
    });
  });

  it("keeps a measured score of 0 as 0", () => {
    const run = transformAlignmentRun(
      mockRawAlignmentRun({ score: 0, comparable_row_count: 12 }),
    );
    expect(run.score).toBe(0);
    expect(run.comparableRowCount).toBe(12);
  });

  it("keeps a null score as null, never 0", () => {
    const run = transformAlignmentRun(
      mockRawAlignmentRun({ score: null, comparable_row_count: 0 }),
    );
    expect(run.score).toBeNull();
    expect(run.comparableRowCount).toBe(0);
  });

  it("maps a FAILED run with null score, null count and a reason", () => {
    const run = transformAlignmentRun(
      mockRawAlignmentRun({
        status: "FAILED",
        score: null,
        comparable_row_count: null,
        failed_reason: "Column eval.hallucination.label not found",
      }),
    );
    expect(run.status).toBe("FAILED");
    expect(run.score).toBeNull();
    expect(run.comparableRowCount).toBeNull();
    expect(run.failedReason).toBe("Column eval.hallucination.label not found");
    expect(run.predictedEntity).toEqual({
      id: "RGF0YXNldFZlcnNpb246MQ==",
      entityType: "DATASET_VERSION",
    });
  });

  it("keeps a null predicted entity from older runs", () => {
    const run = transformAlignmentRun(
      mockRawAlignmentRun({ predicted_entity: null }),
    );
    expect(run.predictedEntity).toBeNull();
  });
});
