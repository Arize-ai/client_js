import { deleteSpansByTimeRange } from "../src/spans";

(async () => {
  try {
    const result = await deleteSpansByTimeRange({
      space: "your_space_name",
      project: "your_project_name",
      startTime: new Date("2026-01-01T00:00:00Z"),
      endTime: new Date("2026-01-08T00:00:00Z"),
    });

    for (const interval of result.deletedIntervals) {
      // eslint-disable-next-line no-console
      console.log(
        `Deleted spans received from ${interval.startTime.toISOString()} to ${interval.endTime.toISOString()}`,
      );
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error deleting spans:", error);
  }
})();
