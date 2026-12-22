import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ScheduleManager } from "../src/schedule/scheduleManager.js";

describe("ScheduleManager edge cases", () => {
  it("rejects empty title, invalid category, and invalid time ranges", () => {
    const manager = new ScheduleManager();

    assert.throws(
      () =>
        manager.addItem({
          title: "   ",
          category: "study",
          startTime: "2026-12-23T09:00:00Z",
          endTime: "2026-12-23T10:00:00Z",
        }),
      /Title is required/
    );

    assert.throws(
      () =>
        manager.addItem({
          title: "Invalid Category Task",
          category: "unknown",
          startTime: "2026-12-23T09:00:00Z",
          endTime: "2026-12-23T10:00:00Z",
        }),
      /Invalid category/
    );

    assert.throws(
      () =>
        manager.addItem({
          title: "Reversed Time",
          category: "class",
          startTime: "2026-12-23T12:00:00Z",
          endTime: "2026-12-23T11:00:00Z",
        }),
      /Valid startTime and endTime/
    );
  });

  it("allows back-to-back non-overlapping schedule items", () => {
    const manager = new ScheduleManager();
    manager.addItem({
      title: "Morning Class",
      category: "class",
      startTime: "2026-12-23T08:00:00Z",
      endTime: "2026-12-23T09:00:00Z",
    });
    manager.addItem({
      title: "Lab Session",
      category: "class",
      startTime: "2026-12-23T09:00:00Z",
      endTime: "2026-12-23T10:00:00Z",
    });

    assert.equal(manager.listItems().length, 2);
  });

  it("rejects invalid status values and unknown item IDs", () => {
    const manager = new ScheduleManager();
    assert.throws(() => manager.updateStatus("sch-999", "completed"), /not found/);

    const item = manager.addItem({
      title: "QA Review",
      category: "assignment",
      startTime: "2026-12-23T15:00:00Z",
      endTime: "2026-12-23T16:00:00Z",
    });
    assert.throws(() => manager.updateStatus(item.id, "archived"), /Invalid status/);
  });
});