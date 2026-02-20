#!/usr/bin/env bash
set -euo pipefail

# =============================================================================
# ship.sh - Spec-Driven Feature Development Orchestrator for Claude Code
#
# Manages a 4-phase workflow: requirements → planning → breakdown → implementation
# Phase 4 spawns isolated Claude Code sub-agents for each task.
#
# Usage: ./ship.sh <command> [args]
# Run ./ship.sh help for all commands.
# =============================================================================

# --- Configuration ---
SHIP_DIR=".ship"
STATE_FILE="$SHIP_DIR/state.json"
CONTEXT_FILE="$SHIP_DIR/context.md"
TASKS_DIR="$SHIP_DIR/tasks"
LOGS_DIR="$SHIP_DIR/logs"
BLOCKERS_DIR="$SHIP_DIR/blockers"
SPEC_FILE="$SHIP_DIR/spec.md"
PLAN_FILE="$SHIP_DIR/plan.md"
MASTER_TASKS="$SHIP_DIR/tasks.md"

# Model for sub-agents: sonnet (fast/cheap) or opus (complex tasks)
SHIP_MODEL="${SHIP_MODEL:-sonnet}"

# Max spend per sub-agent task (USD). Safety net for runaway agents.
SHIP_MAX_BUDGET="${SHIP_MAX_BUDGET:-2.00}"

# Additional claude CLI flags (e.g., --verbose)
SHIP_CLAUDE_FLAGS="${SHIP_CLAUDE_FLAGS:-}"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
DIM='\033[2m'
NC='\033[0m'

# --- Helpers ---

now() { date -u +"%Y-%m-%dT%H:%M:%SZ"; }
pad() { printf '%03d' "$1"; }

die() {
  echo -e "${RED}Error: $1${NC}" >&2
  exit 1
}

check_deps() {
  command -v jq &>/dev/null || die "jq is required. Install: sudo apt install jq"
  command -v claude &>/dev/null || die "claude CLI not found. Install Claude Code first."
}

check_init() {
  [ -f "$STATE_FILE" ] || die "Not initialized. Run: ./ship.sh init"
}

get_state() {
  jq -r ".$1" "$STATE_FILE"
}

set_state() {
  local tmp
  tmp=$(mktemp)
  if [[ "$2" =~ ^-?[0-9]+$ ]]; then
    jq ".$1 = $2 | .updated_at = \"$(now)\"" "$STATE_FILE" > "$tmp"
  elif [[ "$2" == "["* || "$2" == "{"* ]]; then
    jq ".$1 = $2 | .updated_at = \"$(now)\"" "$STATE_FILE" > "$tmp"
  else
    jq ".$1 = \"$2\" | .updated_at = \"$(now)\"" "$STATE_FILE" > "$tmp"
  fi
  mv "$tmp" "$STATE_FILE"
}

array_push() {
  local tmp
  tmp=$(mktemp)
  jq ".$1 += [$2] | .updated_at = \"$(now)\"" "$STATE_FILE" > "$tmp"
  mv "$tmp" "$STATE_FILE"
}

array_contains() {
  jq -e ".$1 | index($2)" "$STATE_FILE" &>/dev/null
}

# --- Commands ---

cmd_init() {
  local feature_name="${1:-}"

  echo -e "${CYAN}${BOLD}Initializing Ship${NC}"

  mkdir -p "$TASKS_DIR" "$LOGS_DIR" "$BLOCKERS_DIR"

  if [ -f "$STATE_FILE" ]; then
    echo -e "${YELLOW}State file already exists. Use './ship.sh reset' to start over.${NC}"
    cmd_status
    return 0
  fi

  if [ -z "$feature_name" ]; then
    echo -n "Feature name (short, e.g. 'user-profiles'): "
    read -r feature_name
    [ -z "$feature_name" ] && die "Feature name required"
  fi

  cat > "$STATE_FILE" << EOF
{
  "project": "shipdeck",
  "feature": "$feature_name",
  "phase": "requirements",
  "current_task": 0,
  "total_tasks": 0,
  "completed_tasks": [],
  "skipped_tasks": [],
  "failed_tasks": [],
  "created_at": "$(now)",
  "updated_at": "$(now)"
}
EOF

  cat > "$CONTEXT_FILE" << 'EOF'
# Ship Context Log

## Key Decisions
<!-- Important decisions from spec/planning phases -->

## Constraints
<!-- Technical or business constraints -->

## Notes
<!-- Important notes for sub-agents -->
EOF

  cat > "$SHIP_DIR/.gitignore" << 'EOF'
logs/
blockers/
EOF

  echo ""
  echo -e "${GREEN}Initialized .ship/ for feature: ${BOLD}$feature_name${NC}"
  echo ""
  echo -e "Next steps:"
  echo -e "  ${BOLD}Option A:${NC} Run ${CYAN}./ship.sh spec${NC} to start requirements gathering"
  echo -e "  ${BOLD}Option B:${NC} Open Claude Code and type ${CYAN}/ship${NC}"
}

cmd_status() {
  check_init

  local phase current total completed skipped failed feature
  phase=$(get_state "phase")
  current=$(get_state "current_task")
  total=$(get_state "total_tasks")
  completed=$(jq '.completed_tasks | length' "$STATE_FILE")
  skipped=$(jq '.skipped_tasks | length' "$STATE_FILE")
  failed=$(jq '.failed_tasks | length' "$STATE_FILE")
  feature=$(get_state "feature")

  echo ""
  echo -e "${BOLD}  Ship Status${NC}"
  echo -e "  Feature: ${CYAN}$feature${NC}"
  echo ""

  # Phase display
  local phases=("requirements" "planning" "breakdown" "implementation" "complete")
  echo -n "  "
  for p in "${phases[@]}"; do
    if [ "$p" = "$phase" ]; then
      echo -ne "${GREEN}${BOLD}[$p]${NC} "
    else
      echo -ne "${DIM}$p${NC} "
    fi
    [ "$p" != "complete" ] && echo -ne "${DIM}→${NC} "
  done
  echo ""

  # Progress (only in implementation+)
  if [ "$total" -gt 0 ]; then
    echo ""
    local pct=0
    [ "$total" -gt 0 ] && pct=$((completed * 100 / total))

    echo -e "  Tasks: ${BOLD}$completed${NC}/$total completed ($pct%)"
    [ "$phase" = "implementation" ] && echo -e "  Current: Task $current"
    [ "$skipped" -gt 0 ] && echo -e "  Skipped: ${YELLOW}$skipped${NC}"
    [ "$failed" -gt 0 ] && echo -e "  Failed:  ${RED}$failed${NC}"

    # Progress bar
    local bar_w=30
    local filled=$((pct * bar_w / 100))
    local empty=$((bar_w - filled))
    echo -n "  ["
    [ "$filled" -gt 0 ] && printf "${GREEN}%0.s█${NC}" $(seq 1 "$filled")
    [ "$empty" -gt 0 ] && printf "%0.s░" $(seq 1 "$empty")
    echo -e "] $pct%"
  fi

  # Files
  echo ""
  echo -e "  ${BOLD}Files:${NC}"
  [ -f "$SPEC_FILE" ] && echo -e "    ${GREEN}✓${NC} spec.md" || echo -e "    ${DIM}○${NC} spec.md"
  [ -f "$PLAN_FILE" ] && echo -e "    ${GREEN}✓${NC} plan.md" || echo -e "    ${DIM}○${NC} plan.md"
  [ -f "$MASTER_TASKS" ] && echo -e "    ${GREEN}✓${NC} tasks.md" || echo -e "    ${DIM}○${NC} tasks.md"
  local task_count
  task_count=$(find "$TASKS_DIR" -name 'task-*.md' 2>/dev/null | wc -l || true)
  [ "$task_count" -gt 0 ] && echo -e "    ${GREEN}✓${NC} $task_count task files"

  # Blockers
  local blocker_count
  blocker_count=$(find "$BLOCKERS_DIR" -name '*.md' 2>/dev/null | wc -l || true)
  if [ "$blocker_count" -gt 0 ]; then
    echo ""
    echo -e "  ${RED}Blockers ($blocker_count):${NC}"
    for f in "$BLOCKERS_DIR"/*.md; do
      echo -e "    - $(basename "$f")"
    done
  fi
  echo ""
}

cmd_spec() {
  check_init
  set_state "phase" "requirements"

  echo -e "${CYAN}Launching requirements gathering session...${NC}"
  echo -e "${DIM}An interactive Claude Code session will start.${NC}"
  echo ""

  claude "I'm starting the Ship requirements gathering phase for the shipdeck project.

Please read these files first:
1. .ship/state.json
2. .ship/context.md
3. .ship/spec.md (if it exists - means we're revising)
4. .claude/CLAUDE.md (for project conventions)

Then ask me structured questions about the feature I want to build, ONE CATEGORY AT A TIME:
1. Feature overview (what, why, for whom)
2. User stories and flows
3. Technical constraints and integrations with existing services
4. UI/UX requirements
5. Scope boundaries

After gathering all answers, create .ship/spec.md with structured sections.
Ask me to review and approve it.
After approval, update .ship/state.json: set phase to 'planning'.
Log key decisions to .ship/context.md."
}

cmd_plan() {
  check_init
  [ -f "$SPEC_FILE" ] || die "spec.md not found. Run './ship.sh spec' first."
  set_state "phase" "planning"

  echo -e "${CYAN}Launching technical planning session...${NC}"
  echo ""

  claude "I'm starting the Ship technical planning phase.

Read these files:
1. .ship/state.json
2. .ship/spec.md (approved feature spec)
3. .ship/context.md
4. .claude/CLAUDE.md (project conventions and stack)

Based on the feature spec, create .ship/plan.md covering:
1. Architecture integration (how it fits existing Next.js App Router structure)
2. Database changes (new Drizzle schema tables/columns)
3. API design (new routes with auth requirements)
4. Frontend components (pages, components, using shadcn/ui)
5. Service integration (Clerk, Stripe, Resend, PostHog as needed)
6. Complete file map (every file to create or modify)

Read existing relevant files to understand current patterns before planning.
Present the plan section by section, checking for feedback.
After approval, update .ship/state.json: set phase to 'breakdown'.
Log technical decisions to .ship/context.md."
}

cmd_breakdown() {
  check_init
  [ -f "$PLAN_FILE" ] || die "plan.md not found. Run './ship.sh plan' first."
  set_state "phase" "breakdown"

  echo -e "${CYAN}Launching task breakdown session...${NC}"
  echo ""

  claude "I'm starting the Ship task breakdown phase.

Read these files:
1. .ship/state.json
2. .ship/spec.md
3. .ship/plan.md
4. .ship/context.md

Break the technical plan into small, sequential, independently-implementable tasks.

TASK SIZING: 15-45 min each, 1-5 files each, one clear purpose.

ORDERING: schema/migrations → API routes → components/pages → wiring → integrations → polish

For EACH task, create .ship/tasks/task-NNN.md:
\`\`\`
# Task NNN: [Title]
## Description
## Files
- \`path/to/file.ts\` (create|modify)
## Requirements
1. [Specific requirement]
## Existing Code to Reference
- \`path/to/existing.ts\` (pattern to follow)
## Acceptance Criteria
- [ ] [Criterion]
## Dependencies
- Task NNN (if any)
## Commit Message
type: description
\`\`\`

Also create .ship/tasks.md with a master checklist.

After creating all tasks, update .ship/state.json:
- phase = 'implementation'
- total_tasks = [count]
- current_task = 1

Show me the task list for review before finalizing.
Tell me to run './ship.sh run all' for automated execution."
}

# --- Implementation Phase ---

find_next_task() {
  local total
  total=$(get_state "total_tasks")
  [ "$total" -eq 0 ] && { echo "0"; return; }

  for i in $(seq 1 "$total"); do
    if ! array_contains "completed_tasks" "$i" && ! array_contains "skipped_tasks" "$i"; then
      echo "$i"
      return
    fi
  done
  echo "0"
}

run_single_task() {
  local task_num=$1
  local padded
  padded=$(pad "$task_num")
  local task_file="$TASKS_DIR/task-${padded}.md"

  [ -f "$task_file" ] || die "Task file not found: $task_file"

  if array_contains "completed_tasks" "$task_num"; then
    echo -e "${YELLOW}Task $task_num already completed.${NC}"
    return 0
  fi

  local total
  total=$(get_state "total_tasks")
  local task_title
  task_title=$(head -1 "$task_file" | sed 's/^# //')

  echo ""
  echo -e "${BOLD}═══════════════════════════════════════════════${NC}"
  echo -e "  ${CYAN}Task $task_num / $total${NC}: $task_title"
  echo -e "${BOLD}═══════════════════════════════════════════════${NC}"
  echo ""

  set_state "current_task" "$task_num"

  # Build the system prompt with project context
  local system_prompt
  system_prompt=$(cat << 'SYSPROMPT'
You are a Ship sub-agent. You execute ONE task in isolation.

CRITICAL RULES:
1. Implement ONLY the task assigned to you - nothing else
2. Follow the existing codebase patterns and conventions
3. Create/modify ONLY the files specified in the task
4. Write clean, production-quality code - no placeholders or TODOs
5. After implementation, commit with EXACTLY the commit message from the task
6. Use: git commit --no-attribution -m "message"
7. Do NOT read other task files in .ship/tasks/
8. Do NOT modify any files in .ship/
9. Do NOT add features, optimizations, or improvements beyond the task
10. Do NOT add unnecessary comments or docstrings
11. If blocked by an issue you cannot resolve, create a blocker file explaining why

WORKFLOW:
1. Read your task file to understand what to do
2. Read the feature spec and technical plan for context
3. Read existing code files referenced in the task
4. Implement the changes
5. Verify the changes look correct
6. Commit with the exact commit message
SYSPROMPT
)

  # Build the user prompt - tells the agent what files to read
  local user_prompt
  user_prompt=$(cat << USERPROMPT
You are executing Task $task_num of $total for the shipdeck project.

Read these files in order:
1. .ship/tasks/task-${padded}.md (YOUR task - read this first)
2. .ship/spec.md (feature specification)
3. .ship/plan.md (technical plan)
4. .ship/context.md (key decisions)

Then read any existing code files referenced in the task's "Existing Code to Reference" section.

Implement the task, then commit. If you hit a blocker, create .ship/blockers/task-${padded}.md.

Start now by reading your task file.
USERPROMPT
)

  local log_file="$LOGS_DIR/task-${padded}.log"

  echo -e "  Model: ${SHIP_MODEL}"
  echo -e "  Budget: \$${SHIP_MAX_BUDGET}"
  echo -e "  Log: $log_file"
  echo -e "${DIM}───────────────────────────────────────────────${NC}"

  # Spawn isolated sub-agent
  local exit_code=0
  claude -p "$user_prompt" \
    --append-system-prompt "$system_prompt" \
    --allowedTools "Read,Write,Edit,Bash,Glob,Grep" \
    --model "$SHIP_MODEL" \
    --max-budget-usd "$SHIP_MAX_BUDGET" \
    --permission-mode "bypassPermissions" \
    $SHIP_CLAUDE_FLAGS \
    2>&1 | tee "$log_file" || exit_code=$?

  echo -e "${DIM}───────────────────────────────────────────────${NC}"

  if [ "$exit_code" -eq 0 ]; then
    array_push "completed_tasks" "$task_num"

    # Update master checklist
    if [ -f "$MASTER_TASKS" ]; then
      sed -i "s/- \[ \] ${padded}:/- [x] ${padded}:/" "$MASTER_TASKS" 2>/dev/null || true
    fi

    echo -e "${GREEN}  ✓ Task $task_num completed${NC}"
  else
    array_push "failed_tasks" "$task_num"
    echo -e "${RED}  ✗ Task $task_num failed (exit: $exit_code)${NC}"
    echo -e "  Check: $log_file"

    # Check for blocker file
    if [ -f "$BLOCKERS_DIR/task-${padded}.md" ]; then
      echo -e "${YELLOW}  Blocker report:${NC}"
      head -5 "$BLOCKERS_DIR/task-${padded}.md" | sed 's/^/    /'
    fi
  fi
  echo ""

  return $exit_code
}

cmd_run() {
  check_init

  local phase
  phase=$(get_state "phase")
  [ "$phase" = "implementation" ] || die "Not in implementation phase (current: $phase). Complete previous phases first."

  local target="${1:-next}"

  case "$target" in
    all)
      echo -e "${BOLD}Running all remaining tasks...${NC}"
      local start_time
      start_time=$(date +%s)

      while true; do
        local next
        next=$(find_next_task)
        [ "$next" -eq 0 ] && break

        run_single_task "$next" || {
          echo -e "${RED}Task $next failed. Stopping.${NC}"
          echo -e "Fix the issue then run: ./ship.sh run"
          exit 1
        }
      done

      local elapsed=$(( $(date +%s) - start_time ))
      set_state "phase" "complete"

      echo -e "${GREEN}${BOLD}═══════════════════════════════════════════════${NC}"
      echo -e "${GREEN}  All tasks completed! (${elapsed}s)${NC}"
      echo -e "${GREEN}${BOLD}═══════════════════════════════════════════════${NC}"
      ;;

    next)
      local next
      next=$(find_next_task)
      if [ "$next" -eq 0 ]; then
        set_state "phase" "complete"
        echo -e "${GREEN}All tasks completed!${NC}"
        return 0
      fi
      run_single_task "$next"
      ;;

    *)
      if [[ "$target" =~ ^[0-9]+$ ]]; then
        run_single_task "$target"
      else
        die "Invalid argument: $target. Use: run [next|all|N]"
      fi
      ;;
  esac
}

cmd_skip() {
  check_init
  local task_num="${1:-}"
  [ -n "$task_num" ] || die "Usage: ./ship.sh skip <task-number>"

  array_push "skipped_tasks" "$task_num"

  if [ -f "$MASTER_TASKS" ]; then
    local padded
    padded=$(pad "$task_num")
    sed -i "s/- \[ \] ${padded}:/- [~] ${padded}: (skipped)/" "$MASTER_TASKS" 2>/dev/null || true
  fi

  echo -e "${YELLOW}Skipped task $task_num${NC}"
}

cmd_retry() {
  check_init
  local task_num="${1:-}"
  [ -n "$task_num" ] || die "Usage: ./ship.sh retry <task-number>"

  # Remove from failed list
  local tmp
  tmp=$(mktemp)
  jq ".failed_tasks -= [$task_num] | .updated_at = \"$(now)\"" "$STATE_FILE" > "$tmp"
  mv "$tmp" "$STATE_FILE"

  # Remove blocker if exists
  rm -f "$BLOCKERS_DIR/task-$(pad "$task_num").md"

  echo -e "${CYAN}Retrying task $task_num...${NC}"
  run_single_task "$task_num"
}

cmd_reset() {
  check_init
  local target="${1:-all}"

  case "$target" in
    all|requirements)
      echo -e "${YELLOW}Resetting to: requirements${NC}"
      rm -f "$SPEC_FILE" "$PLAN_FILE" "$MASTER_TASKS"
      rm -f "$TASKS_DIR"/task-*.md "$LOGS_DIR"/*.log "$BLOCKERS_DIR"/*.md
      local tmp
      tmp=$(mktemp)
      jq '.phase = "requirements" | .current_task = 0 | .total_tasks = 0 | .completed_tasks = [] | .skipped_tasks = [] | .failed_tasks = []' "$STATE_FILE" > "$tmp"
      mv "$tmp" "$STATE_FILE"
      ;;
    planning)
      echo -e "${YELLOW}Resetting to: planning${NC}"
      rm -f "$PLAN_FILE" "$MASTER_TASKS"
      rm -f "$TASKS_DIR"/task-*.md "$LOGS_DIR"/*.log "$BLOCKERS_DIR"/*.md
      set_state "phase" "planning"
      ;;
    breakdown)
      echo -e "${YELLOW}Resetting to: breakdown${NC}"
      rm -f "$MASTER_TASKS"
      rm -f "$TASKS_DIR"/task-*.md "$LOGS_DIR"/*.log "$BLOCKERS_DIR"/*.md
      set_state "phase" "breakdown"
      ;;
    implementation|tasks)
      echo -e "${YELLOW}Resetting implementation progress${NC}"
      rm -f "$LOGS_DIR"/*.log "$BLOCKERS_DIR"/*.md
      local tmp2
      tmp2=$(mktemp)
      jq '.phase = "implementation" | .current_task = 1 | .completed_tasks = [] | .skipped_tasks = [] | .failed_tasks = []' "$STATE_FILE" > "$tmp2"
      mv "$tmp2" "$STATE_FILE"
      # Reset checkboxes in master tasks
      if [ -f "$MASTER_TASKS" ]; then
        sed -i 's/- \[x\]/- [ ]/g; s/- \[~\]/- [ ]/g' "$MASTER_TASKS" 2>/dev/null || true
      fi
      ;;
    *)
      die "Unknown phase: $target. Use: requirements|planning|breakdown|implementation"
      ;;
  esac

  echo -e "${GREEN}✓ Reset complete${NC}"
}

cmd_log() {
  check_init
  local task_num="${1:-}"

  if [ -z "$task_num" ]; then
    echo -e "${BOLD}Task Logs:${NC}"
    if ls "$LOGS_DIR"/*.log &>/dev/null; then
      for f in "$LOGS_DIR"/*.log; do
        local size
        size=$(wc -c < "$f")
        local name
        name=$(basename "$f" .log)
        echo -e "  $name  (${size} bytes)"
      done
    else
      echo "  No logs yet."
    fi
    return
  fi

  local log_file="$LOGS_DIR/task-$(pad "$task_num").log"
  if [ -f "$log_file" ]; then
    less "$log_file"
  else
    echo -e "${YELLOW}No log for task $task_num${NC}"
  fi
}

cmd_context() {
  check_init

  if [ $# -eq 0 ]; then
    cat "$CONTEXT_FILE"
    return
  fi

  echo "- $(now): $*" >> "$CONTEXT_FILE"
  echo -e "${GREEN}✓ Added to context.md${NC}"
}

cmd_clean() {
  echo -e "${YELLOW}This will delete the entire .ship/ directory.${NC}"
  echo -n "Are you sure? (y/N): "
  read -r confirm
  if [ "$confirm" = "y" ] || [ "$confirm" = "Y" ]; then
    rm -rf "$SHIP_DIR"
    echo -e "${GREEN}✓ Cleaned up .ship/${NC}"
  else
    echo "Cancelled."
  fi
}

cmd_help() {
  cat << 'HELPEOF'

  Ship - Spec-Driven Feature Development

  SETUP
    init [name]          Initialize ship for a new feature
    status               Show current phase and progress
    clean                Remove .ship/ entirely
    reset [phase]        Reset to a phase (requirements|planning|breakdown|implementation)

  INTERACTIVE PHASES (launches Claude Code session)
    spec                 Phase 1: Requirements gathering → spec.md
    plan                 Phase 2: Technical planning → plan.md
    breakdown            Phase 3: Task breakdown → task files

  AUTOMATED IMPLEMENTATION (isolated sub-agents)
    run [next]           Execute next incomplete task
    run <N>              Execute specific task number
    run all              Execute all remaining tasks sequentially
    retry <N>            Retry a failed task
    skip <N>             Skip a task

  UTILITIES
    log [N]              List logs or view log for task N
    context [note]       View or append to context.md
    help                 Show this help

  ENVIRONMENT VARIABLES
    SHIP_MODEL        Model for sub-agents (default: sonnet)
    SHIP_MAX_BUDGET   Max USD per task (default: 2.00)
    SHIP_CLAUDE_FLAGS Extra claude CLI flags

  EXAMPLES
    ./ship.sh init user-profiles
    ./ship.sh spec
    ./ship.sh plan
    ./ship.sh breakdown
    ./ship.sh run                     # run next task
    ./ship.sh run all                 # run all remaining
    SHIP_MODEL=opus ./ship.sh run 5  # complex task with opus

HELPEOF
}

# --- Main ---

# Handle Ctrl+C gracefully
trap 'echo -e "\n${YELLOW}Interrupted. State saved in .ship/state.json${NC}"; exit 130' INT

check_deps

case "${1:-help}" in
  init)       cmd_init "${2:-}" ;;
  status|st)  cmd_status ;;
  spec)       cmd_spec ;;
  plan)       cmd_plan ;;
  breakdown)  cmd_breakdown ;;
  run)        cmd_run "${2:-next}" ;;
  retry)      cmd_retry "${2:-}" ;;
  skip)       cmd_skip "${2:-}" ;;
  reset)      cmd_reset "${2:-all}" ;;
  log|logs)   cmd_log "${2:-}" ;;
  context)    shift; cmd_context "$@" ;;
  clean)      cmd_clean ;;
  help|-h|--help) cmd_help ;;
  *)          echo -e "${RED}Unknown: $1${NC}"; cmd_help; exit 1 ;;
esac
