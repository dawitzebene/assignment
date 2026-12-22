import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ScheduleManager } from "../src/schedule/scheduleManager.js";
import { JsonScheduleStorage } from "../src/storage/jsonStorage.js";

describe("JsonScheduleStorage", () => {
    it("saves and restores ScheduleManager items to JSON", async () => {
        const dir = await mkdtemp(join(tmpdir(), "schedule-storage-"));
        try {
            const filePath = join(dir, "schedule.json");
            const storage = new JsonScheduleStorage(filePath);

            const writer = new ScheduleManager();
            const item = writer.addItem({
                title: "Database Design",
                category: "study",
                startTime: "2026-12-23T14:00:00Z",
                endTime: "2026-12-23T16:00:00Z",
            });
            writer.updateStatus(item.id, "completed");

            const savedCount = await storage.saveFromManager(writer);
            assert.equal(savedCount, 1);

            const reader = new ScheduleManager();
            const loadedCount = await storage.loadIntoManager(reader);
            assert.equal(loadedCount, 1);

            const items = reader.listItems();
            assert.equal(items[0].title, "Database Design");
            assert.equal(items[0].status, "completed");
        } finally {
            await rm(dir, { recursive: true, force: true });
        }
    });

    it("returns an empty array when the storage file does not exist", async () => {
        const storage = new JsonScheduleStorage(join(tmpdir(), "nonexistent-schedule-12345.json"));
        assert.deepEqual(await storage.load(), []);
    });
});