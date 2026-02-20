# Tasks Command

Shows the current task tracking status from `tasks.md`.

## Usage

Type `/tasks` to display:
- DOING: Currently in progress
- TESTING: Currently being tested
- NOT READY: Blocked or for later
- READY: Completed tasks

## Task Format

```
- [~] Task name | @agent-name | started:ISO-timestamp
- [ ] Task name | reason:description
- [x] Task name | completed:ISO-timestamp
```

## Archiving

When READY tasks exceed 20 items, archive them to `tasks-archive.md`.
