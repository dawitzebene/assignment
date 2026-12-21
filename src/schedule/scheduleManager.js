/**
 * In-memory schedule item manager for the Personal Schedule Management System.
 * Supports creating, listing, filtering, updating status, and deleting schedule items
 * with basic time-conflict detection.
 */

const VALID_CATEGORIES = new Set(["class", "assignment", "study", "personal"]);
const VALID_STATUSES = new Set(["pending", "in_progress", "completed"]);

export class ScheduleManager {
  #items = new Map();
  #nextId = 1;

  /**
   * Add a new schedule item after validating required fields and time overlap.
   * @param {object} input
   * @param {string} input.title
   * @param {string} input.category - One of: class, assignment, study, personal
   * @param {string} input.startTime - ISO 8601 timestamp
   * @param {string} input.endTime - ISO 8601 timestamp
   * @param {string} [input.notes]
   * @returns {object} Created schedule item
   */
  addItem({ title, category, startTime, endTime, notes = "" }) {
    if (!title || typeof title !== "string" || !title.trim()) {
      throw new Error("Title is required.");
    }
    if (!VALID_CATEGORIES.has(category)) {
      throw new Error(`Invalid category: ${category}`);
    }

    const startMs = Date.parse(startTime);
    const endMs = Date.parse(endTime);
    if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) {
      throw new Error("Valid startTime and endTime (endTime > startTime) are required.");
    }

    const conflict = this.#findConflict(startMs, endMs);
    if (conflict) {
      throw new Error(`Time conflict with existing item "${conflict.title}" (${conflict.id}).`);
    }

    const item = {
      id: `sch-${this.#nextId++}`,
      title: title.trim(),
      category,
      startTime: new Date(startMs).toISOString(),
      endTime: new Date(endMs).toISOString(),
      status: "pending",
      notes: String(notes).trim(),
    };

    this.#items.set(item.id, item);
    return { ...item };
  }

  /**
   * List schedule items, optionally filtered by category or status, sorted by startTime.
   * @param {object} [filters]
   * @param {string} [filters.category]
   * @param {string} [filters.status]
   * @returns {object[]}
   */
  listItems({ category, status } = {}) {
    const results = [];
    for (const item of this.#items.values()) {
      if (category && item.category !== category) continue;
      if (status && item.status !== status) continue;
      results.push({ ...item });
    }
    return results.sort((a, b) => Date.parse(a.startTime) - Date.parse(b.startTime));
  }

  /**
   * Update the status of an existing schedule item.
   * @param {string} id
   * @param {string} status - One of: pending, in_progress, completed
   * @returns {object}
   */
  updateStatus(id, status) {
    if (!VALID_STATUSES.has(status)) {
      throw new Error(`Invalid status: ${status}`);
    }
    const item = this.#items.get(id);
    if (!item) {
      throw new Error(`Schedule item not found: ${id}`);
    }
    item.status = status;
    return { ...item };
  }

  /**
   * Remove a schedule item by ID.
   * @param {string} id
   * @returns {boolean}
   */
  removeItem(id) {
    return this.#items.delete(id);
  }

  #findConflict(startMs, endMs) {
    for (const item of this.#items.values()) {
      const existingStart = Date.parse(item.startTime);
      const existingEnd = Date.parse(item.endTime);
      if (startMs < existingEnd && endMs > existingStart) {
        return item;
      }
    }
    return null;
  }
}
