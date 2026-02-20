# Ship: Spec-Driven Development

This directory contains the state and artifacts from ShipDeck's AI-powered development workflow.

## How It Works

The Ship system breaks feature development into 4 phases:

1. **Requirements** (`spec.md`) — Structured feature specification with user stories and acceptance criteria
2. **Planning** (`plan.md`) — Technical architecture and integration plan
3. **Breakdown** (`tasks/`) — Small, sequential tasks for isolated AI agent execution
4. **Implementation** — AI agents execute tasks independently via `./ship.sh run`

## Files

| File | Purpose |
|------|---------|
| `state.json` | Current phase and progress tracking |
| `context.md` | Key decisions that persist across sessions |
| `spec.md` | Feature specification (Phase 1 output) |
| `plan.md` | Technical plan (Phase 2 output) |
| `tasks.md` | Master task checklist (Phase 3 output) |
| `tasks/` | Individual task files for sub-agents |

## Usage

```bash
./ship.sh init          # Start a new feature
./ship.sh run           # Run next task
./ship.sh run all       # Run all remaining tasks
./ship.sh status        # Check progress
```

Or invoke interactively with `/ship` in Claude Code.

## Example

The files in this directory are real examples from ShipDeck's own development. Browse `spec.md` and `plan.md` to see how features are specified and planned.
