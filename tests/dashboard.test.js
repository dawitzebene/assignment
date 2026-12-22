import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ScheduleDashboard } from "../src/ui/dashboard.js";

describe("ScheduleDashboard", () => {
  it("renders a formatted summary and supports filtering", () => {
    const dashboard = new ScheduleDashboard();
    const item = dashboard.addTask({
      title: "UI Wireframe Review",
      category: "assignment",
      startTime: "2026-12-23T09:00:00Z",
      endTime: "2026-12-23T10:00:00Z",
    });

    dashboard.changeStatus(item.id, "in_progress");
    const output = dashboard.renderTextSummary({ category: "assignment" });

    assert.match(output, /\[IN_PROGRESS\] \(assignment\) UI Wireframe Review/);
    assert.equal(dashboard.deleteTask(item.id), true);
    assert.equal(dashboard.renderTextSummary(), "No schedule items found.");
  });
});
