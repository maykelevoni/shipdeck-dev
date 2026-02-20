---
name: coderabbit
description: CodeRabbit AI code review integration. Helps set up automated code review with GitHub integration.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash, WebSearch
---

# CodeRabbit Integration Skill

## Overview

CodeRabbit is an AI code reviewer that provides automated feedback on pull requests.

---

## Setup Steps

### 1. Install CodeRabbit GitHub App

1. Go to https://coderabbit.ai
2. Click "Install" for your GitHub repository
3. Grant necessary permissions

### 2. Configure for Repository

Create `.coderabbit.yml` in project root:

```yaml
# CodeRabbit Configuration File
#
# Documentation: https://docs.coderabbit.ai

language: "typescript"
framework: "react"

# Reviews are summarized in a table format
review_summary_table:
  enabled: true

# Optimizes summary generation
optimized_review_generation: true

# Provides a high level summary of the review
high_level_summary: true

# Specific instructions for reviewing
reviews:
  # Path to files that should always be reviewed
  include:
    - "app/**/*.tsx"
    - "app/**/*.ts"
    - "lib/**/*.ts"
    - "components/**/*.tsx"

  # Path to files that should be excluded
  exclude:
    - "node_modules/**"
    - ".next/**"
    - "*.md"

# Chat instructions
chat:
  # Custom instructions for AI assistant
  instructions: |
    - Focus on TypeScript strict mode compliance
    - Check for security vulnerabilities
    - Verify auth checks on API routes
    - Ensure CSP headers are updated for external services
    - Check for proper error handling
    - Verify no placeholder images are used

# Custom questions
questions:
  - "Does this change follow the project's workflow rules?"
  - "Are all tasks in tasks.md properly tracked?"
  - "Is the git commit using --no-attribution?"
```

### 3. Environment Variables (Optional)

```bash
# .env.local
CODERABBIT_API_KEY=your_api_key_here
```

---

## Workflow Integration

### After Making Changes

1. Create feature branch: `git checkout -b feature/name`
2. Commit changes: `git commit --no-attribution -m "feat: description"`
3. Push to GitHub: `git push origin feature/name`
4. Create Pull Request
5. CodeRabbit automatically reviews the PR
6. Address CodeRabbit feedback
7. Merge when approved

### Review Criteria

CodeRabbit will check for:

- [ ] TypeScript strict mode compliance
- [ ] Security vulnerabilities (XSS, injection, etc.)
- [ ] Auth validation on API routes
- [ ] Proper error handling
- [ ] CSP headers updated for external services
- [ ] No placeholder images (real images only)
- [ ] Proper Git commit format
- [ ] tasks.md updated before implementation

---

## Task Tracking

When setting up CodeRabbit, track these tasks in `tasks.md`:

1. Install CodeRabbit GitHub App
2. Create .coderabbit.yml configuration
3. Configure review include/exclude paths
4. Set up custom chat instructions
5. Test with a sample PR
6. Verify review feedback is helpful
7. Move to `[~] TESTING` and verify

---

## Testing Checklist

Before marking as `[x] READY`:

- [ ] CodeRabbit GitHub App installed
- [ ] .coderabbit.yml created
- [ ] Custom instructions include project rules
- [ ] Test PR triggers CodeRabbit review
- [ ] Review feedback is accurate
- [ ] Team can respond to CodeRabbit comments
