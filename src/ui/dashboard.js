import { ScheduleManager } from "../schedule/scheduleManager.js";

/**
 * Presentation/UI controller for the Personal Schedule Management System.
 * Formats schedule items for display and delegates actions to ScheduleManager.
 */
export class ScheduleDashboard {
  #manager;

  constructor(manager = new ScheduleManager()) {
    this.#manager = manager;
  }

  addTask(input) {
    return this.#manager.addItem(input);
  }

  changeStatus(id, status) {
    return this.#manager.updateStatus(id, status);
  }

  deleteTask(id) {
    return this.#manager.removeItem(id);
  }

  getFilteredView(filters = {}) {
    return this.#manager.listItems(filters).map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      status: item.status,
      window: ${item.startTime} -> ${item.endTime},
    }));
  }

  renderTextSummary(filters = {}) {
    const rows = this.getFilteredView(filters);
    if (rows.length === 0) {
      return "No schedule items found.";
    }
    return rows
      .map((r) => `[${r.status.toUpperCase()}] (${r.category}) ${r.title} | ${r.window} [${r.id}]`)
      .join("\n");
  }
}