# Personal Schedule Management System

A collaborative Software Engineering course project for organizing university classes, assignments, study sessions, and personal tasks.

## Team & Roles

| Member | Role | Branch |
| --- | --- | --- |
| Tekieleysu Getachew (`RU2093/17`) | Backend & Schedule Module Developer | `feature/schedule-module` |
| Yishak Andualem (`RU 2289/17`) | Frontend & UI Developer | `feature/ui-dashboard` |
| Dawit Zenebe (`RU 0611/17`) | Database & Persistence Developer | `feature/storage-layer` |
| Daniel Tessema (`RU 0594/17`) | Testing & Documentation Lead | `feature/qa-docs` |

## Task Assignments

- **Tekieleysu Getachew (`RU2093/17`) — `feature/schedule-module`** (Merged via PR #1):
  - Implement `ScheduleManager` (`addItem`, `listItems`, `updateStatus`, `removeItem`, and time-conflict detection) in `src/schedule/scheduleManager.js`.
  - Add unit tests in `tests/scheduleManager.test.js` and API docs in `docs/schedule-module.md`.
- **Yishak Andualem (`RU 2289/17`) — `feature/ui-dashboard`**:
  - Build the schedule dashboard UI in `src/ui/` (view schedule items, filter by category/status, add/delete items, and update status).
  - Connect the UI to `ScheduleManager` and document usage in `docs/ui-dashboard.md`.
- **Dawit Zenebe (`RU 0611/17`) — `feature/storage-layer`**:
  - Implement a JSON/file-based persistence layer in `src/storage/` to save and load `ScheduleManager` items across runs.
  - Add storage unit tests in `tests/` and document the storage format in `docs/storage-layer.md`.
- **Daniel Tessema (`RU 0594/17`) — `feature/qa-docs`**:
  - Expand integration and edge-case tests in `tests/` (validation errors, boundary times, persistence + schedule integration).
  - Review Pull Requests, maintain `README.md` / `docs/`, and verify `node --test` passes across all modules.

## Project Structure

```text
.
├── src/
│   └── schedule/          # Schedule & task management logic
├── tests/                 # Automated unit tests (node --test)
├── package.json
└── README.md
```

## Getting Started

```bash
# Run unit tests
node --test
```
