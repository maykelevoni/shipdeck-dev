---
name: ship
description: Spec-driven feature development with isolated sub-agents. 4 phases - requirements, planning, task breakdown, implementation. Use /ship to start or resume a feature build.
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, Task, AskUserQuestion
---

# Ship: Spec-Driven Feature Development

> This workflow is designed for adding features to the **existing shipdeck codebase**.
> Each feature goes through 4 phases with state persisted in `.ship/`.

---

## STEP 0: Read State (ALWAYS DO THIS FIRST)

Read `.ship/state.json`. Based on the `phase` field, jump to the matching section below.

If the file doesn't exist:
```
Run: ./ship.sh init
```

Also read `.ship/context.md` for key decisions from previous sessions.

---

## Phase 1: Requirements Gathering (`phase: "requirements"`)

### Goal
Understand what feature the user wants and create `.ship/spec.md`.

### Process

1. If `.ship/spec.md` exists, read it and ask if revisions are needed
2. Otherwise, ask structured questions ONE CATEGORY AT A TIME:

**Category 1: Feature Overview**
- What feature are you building? One-sentence description
- What problem does it solve for the user?
- What is the MVP scope vs nice-to-have?

**Category 2: User Stories**
- Who uses this feature? (end user, admin, both?)
- Walk through the user flow step by step
- What happens on success? On error?
- Any edge cases to handle?

**Category 3: Technical Constraints**
- Does this need new database tables or modify existing ones?
- Does this integrate with existing services (Stripe, Clerk, Resend, PostHog)?
- Any new external APIs or services needed?
- Performance requirements?

**Category 4: UI/UX**
- Where does this live in the app? (dashboard, public page, new route?)
- What components are needed? (forms, tables, modals, etc.)
- Mobile considerations?
- Any design references?

**Category 5: Scope Boundaries**
- What is explicitly OUT of scope?
- Any known limitations to accept for MVP?

3. Create `.ship/spec.md` with these sections:
   - Feature Summary
   - Problem Statement
   - User Stories (with acceptance criteria per story)
   - Technical Requirements
   - UI/UX Requirements
   - Integration Points (with existing shipdeck services)
   - Out of Scope
   - Success Criteria

4. Ask user to review and approve

5. After approval:
   - Update `.ship/state.json`: set `phase` to `"planning"`
   - Log key decisions to `.ship/context.md`

---

## Phase 2: Technical Planning (`phase: "planning"`)

### Goal
Design how the feature integrates with the existing shipdeck architecture. Create `.ship/plan.md`.

### Process

1. Read these files to understand existing architecture:
   - `.ship/spec.md` (approved feature spec)
   - `.ship/context.md` (decisions log)
   - `CLAUDE.md` or `.claude/CLAUDE.md` (project conventions)
   - Any existing files related to the feature area

2. Create `.ship/plan.md` covering:

**Section 1: Architecture Integration**
- How this feature fits into the existing Next.js App Router structure
- Which existing patterns to follow
- New routes, API endpoints, or components needed

**Section 2: Database Changes**
- New tables/columns (Drizzle schema format)
- Migrations needed
- Relationship to existing tables (users, purchases, etc.)

**Section 3: API Design**
- New API routes (method, path, request/response shape)
- Auth requirements per endpoint
- Which existing utilities to reuse (e.g., `lib/users.ts`)

**Section 4: Frontend Components**
- New pages and their routes
- Components to create (using shadcn/ui where possible)
- State management approach
- How it connects to existing layouts/navigation

**Section 5: Service Integration**
- Clerk auth hooks needed
- Stripe integration (if payments involved)
- Resend emails (if notifications needed)
- PostHog events to track

**Section 6: File Map**
- Complete list of files to create or modify
- Purpose of each file

3. Present plan and ask for approval

4. After approval:
   - Update `.ship/state.json`: set `phase` to `"breakdown"`
   - Log technical decisions to `.ship/context.md`

---

## Phase 3: Task Breakdown (`phase: "breakdown"`)

### Goal
Break the plan into small, sequential tasks. Create individual task files for sub-agent execution.

### Process

1. Read `.ship/spec.md` and `.ship/plan.md`

2. Break into tasks following these rules:

**Sizing:** Each task = 15-45 min of work, touches 1-5 files, has one clear purpose

**Ordering:**
1. Database schema/migrations first
2. Backend API routes next
3. Frontend components and pages
4. Wiring (connecting frontend to backend)
5. Integration with existing services
6. Polish, edge cases, error handling

3. For EACH task, create `.ship/tasks/task-NNN.md`:

```markdown
# Task NNN: [Title]

## Description
[What to implement and why, with reference to the plan]

## Files
- `path/to/file.ts` (create|modify)

## Requirements
1. [Specific, implementable requirement]
2. [Another requirement]

## Existing Code to Reference
- `path/to/existing/file.ts` (pattern to follow)

## Acceptance Criteria
- [ ] [Testable criterion]

## Dependencies
- Task NNN (if any)

## Commit Message
type: description
```

4. Create `.ship/tasks.md` (master checklist):
```markdown
# Feature Tasks: [Feature Name]
Generated: [timestamp]
Total: [N] tasks

## Checklist
- [ ] 001: [Title]
- [ ] 002: [Title]
```

5. Update `.ship/state.json`:
   - Set `phase` to `"implementation"`
   - Set `total_tasks` to the count
   - Set `current_task` to 1

6. Tell the user:
   > Tasks are ready. Exit this session and run `./ship.sh run` for isolated
   > sub-agent execution, or `./ship.sh run all` for fully automated mode.

---

## Phase 4: Implementation (`phase: "implementation"`)

### Sub-agent execution is handled by `ship.sh`

Tell the user to use the bash orchestrator:

```bash
./ship.sh run          # Run next task
./ship.sh run 5        # Run specific task
./ship.sh run all      # Run all remaining tasks
./ship.sh status       # Check progress
./ship.sh skip 5       # Skip a task
```

### If user wants to run tasks in THIS session:

You CAN implement tasks here, but warn about context pollution between tasks.
For each task:
1. Read ONLY the current task file
2. Implement it
3. Commit with the exact message from the task
4. Update `.ship/state.json` (increment current_task, add to completed_tasks)

Prefer using the Task tool with `subagent_type: "general-purpose"` for partial isolation:
```
Task tool → subagent_type: "general-purpose"
prompt: "Read .ship/tasks/task-005.md and .ship/plan.md. Implement ONLY task 5. Commit with the message specified. Do not read other task files."
```

---

## Context Recovery

Every time `/ship` is invoked (new session, after compaction, etc.):

1. Read `.ship/state.json` → know the current phase
2. Read `.ship/context.md` → know key decisions
3. Based on phase:
   - `requirements` → Read `.ship/spec.md` if it exists
   - `planning` → Read `.ship/spec.md`
   - `breakdown` → Read `.ship/spec.md` + `.ship/plan.md`
   - `implementation` → Read `.ship/tasks.md` + current task file

This ensures full recovery without needing prior conversation history.

---

## State File Format

```json
{
  "project": "shipdeck",
  "feature": "feature-name",
  "phase": "requirements|planning|breakdown|implementation|complete",
  "current_task": 0,
  "total_tasks": 0,
  "completed_tasks": [],
  "skipped_tasks": [],
  "failed_tasks": [],
  "created_at": "ISO-timestamp",
  "updated_at": "ISO-timestamp"
}
```

## Directory Structure

```
.ship/
  state.json          # Phase tracking and progress
  context.md          # Key decisions log (persists across sessions)
  spec.md             # Feature specification (Phase 1 output)
  plan.md             # Technical plan (Phase 2 output)
  tasks.md            # Master task checklist (Phase 3 output)
  tasks/              # Individual task files for sub-agents
    task-001.md
    task-002.md
    ...
  logs/               # Sub-agent execution logs
    task-001.log
    ...
  blockers/           # Blocker reports from sub-agents
    ...
  .gitignore          # Excludes logs and blockers
```
