# Task 010: Polish reference docs (Architecture, Codebase, Security)

## Description
Polish the three reference docs. These stay technical (for devs and AI tools) but need consistent formatting, proper code block language tags, and clear heading hierarchy.

## Files
- `docs/ARCHITECTURE.md` (modify)
- `docs/CODEBASE.md` (modify)
- `docs/SECURITY.md` (modify)

## Requirements

### General polish for all three:
1. Ensure every code block has a language tag (```typescript, ```bash, ```sql, etc.)
2. Ensure consistent heading hierarchy (H1 title, H2 sections, H3 subsections)
3. Add file paths as comments in code examples where missing
4. Ensure tables render correctly in markdown
5. Remove any outdated references (e.g., "zenflow" if still present)
6. Ensure each doc starts with a brief one-line description of what this doc covers

### ARCHITECTURE.md specific:
- Verify directory structure matches current codebase
- Update any file paths that may have changed
- Ensure data flow descriptions are accurate

### CODEBASE.md specific:
- Verify all import paths are correct
- Update any patterns that may have changed
- Ensure "Key Files" table is current

### SECURITY.md specific:
- Verify rate limiting configuration matches actual code
- Ensure CSP documentation matches `next.config.ts`
- Update production checklist if needed

## Existing Code to Reference
- Current versions of each doc
- Actual codebase files for verification

## Acceptance Criteria
- [ ] All code blocks have language tags
- [ ] Heading hierarchy is consistent (H1 → H2 → H3)
- [ ] No outdated references
- [ ] File paths match actual codebase
- [ ] Each doc has a one-line description at the top

## Dependencies
- None (content-only task)

## Commit Message
docs: polish reference docs formatting and accuracy
