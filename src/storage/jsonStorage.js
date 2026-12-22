import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

/**
 * JSON file-based persistence layer for schedule items.
 */
export class JsonScheduleStorage {
    #filePath;

    constructor(filePath) {
        if (!filePath) {
            throw new Error("A storage filePath is required.");
        }
        this.#filePath = filePath;
    }

    async save(items) {
        await mkdir(dirname(this.#filePath), { recursive: true });
        await writeFile(this.#filePath, JSON.stringify(items, null, 2), "utf8");
    }

    async load() {
        try {
            const raw = await readFile(this.#filePath, "utf8");
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            if (error.code === "ENOENT") {
                return [];
            }
            throw error;
        }
    }

    async saveFromManager(manager) {
        const items = manager.listItems();
        await this.save(items);
        return items.length;
    }

    async loadIntoManager(manager) {
        const items = await this.load();
        for (const item of items) {
            const created = manager.addItem({
                title: item.title,
                category: item.category,
                startTime: item.startTime,
                endTime: item.endTime,
                notes: item.notes ?? "",
            });
            if (item.status && item.status !== "pending") {
                manager.updateStatus(created.id, item.status);
            }
        }
        return items.length;
    }
}