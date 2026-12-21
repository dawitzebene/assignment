import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ScheduleManager } from "../src/schedule/scheduleManager.js";

describe("ScheduleManager", () => {
  it("adds and lists schedule items sorted by startTime", () => {
    const manager = new ScheduleManager();
    manager.addItem({
      title: "Study Algorithms",
      category: "study",
      startTime: "2026-12-14T14:00:00Z",
      endTime: "2026-12-14T16:00:00Z",
    });
    manager.addItem({
      title: "Software Engineering Lecture",
      category: "class",
      startTime: "2026-12-14T09:00:00Z",
      endTime: "2026-12-14T11:00:00Z",
    });

    const items = manager.listItems();
    assert.equal(items.length, 2);
    assert.equal(items[0].title, "Software Engineering Lecture");
    assert.equal(items[1].title, "Study Algorithms");
  });

  it("rejects overlapping schedule items", () => {
    const manager = new ScheduleManager();
    manager.addItem({
      title: "Database Lab",
      category: "class",
      startTime: "2026-12-14T10:00:00Z",
      endTime: "2026-12-14T12:00:00Z",
    });

    assert.throws(
      () =>
        manager.addItem({
          title: "Group Meeting",
          category: "personal",
          startTime: "2026-12-14T11:00:00Z",
          endTime: "2026-12-14T13:00:00Z",
        }),
      /Time conflict/
    );
  });

  it("filters by category and updates item status", () => {
    const manager = new ScheduleManager();
    const task = manager.addItem({
      title: "Git Progress Report",
      category: "assignment",
      startTime: "2026-12-14T18:00:00Z",
      endTime: "2026-12-14T19:00:00Z",
    });

    const updated = manager.updateStatus(task.id, "completed");
    assert.equal(updated.status, "completed");
    assert.equal(manager.listItems({ status: "completed" }).length, 1);
    assert.equal(manager.listItems({ category: "class" }).length, 0);
  });

  it("removes an existing schedule item", () => {
    const manager = new ScheduleManager();
    const item = manager.addItem({
      title: "Evening Review",
      category: "study",
      startTime: "2026-12-14T20:00:00Z",
      endTime: "2026-12-14T21:00:00Z",
    });

    assert.equal(manager.removeItem(item.id), true);
    assert.equal(manager.listItems().length, 0);
  });
});
