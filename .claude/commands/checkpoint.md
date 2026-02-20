# Checkpoint Command

Force a checkpoint to update `tasks.md` with current progress.

## Usage

Type `/checkpoint` to:
1. Save current progress to tasks.md
2. Update task statuses
3. Archive completed tasks if needed
4. Note any discovered issues

## When to Use

- Before switching contexts
- After completing a sub-task
- When you discover a new bug or improvement
- Before ending a session

## Format

Updates tasks.md with:
- Current task marked as `[~] DOING | @agent-name | started:timestamp`
- Any new discoveries added to `[ ] NOT READY`
- Completed tasks moved to `[x] READY`
