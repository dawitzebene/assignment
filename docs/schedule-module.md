# Schedule Module Documentation

Owned by **Tekieleysu Getachew** (`RU2093/17`, Section 1) on branch `feature/schedule-module`.

## Features Implemented
- `ScheduleManager.addItem(input)`: Validates title, category (`class`, `assignment`, `study`, `personal`), and time range, and prevents overlapping time slots.
- `ScheduleManager.listItems(filters)`: Lists schedule entries sorted chronologically with optional `category` and `status` filtering.
- `ScheduleManager.updateStatus(id, status)`: Transitions items between `pending`, `in_progress`, and `completed`.
- `ScheduleManager.removeItem(id)`: Deletes an item by ID.

## Running Tests

```bash
node --test
```
