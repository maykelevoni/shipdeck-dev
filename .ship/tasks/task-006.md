# Task 006: Update docs hub page

## Description
Update the existing `/docs` hub page to match the new content structure (User Guides, Service Guides, Reference) and fix broken links.

## Files
- `app/docs/page.tsx` (modify)

## Requirements
1. Update the `quickStart` array to become "User Guides" with 4 items:
   - Getting Started (keep)
   - Tutorial (keep)
   - Customization (new — "Make ShipDeck yours")
   - Deployment (new — "Deploy to production")

2. Update the `services` array with user-friendly descriptions:
   - Clerk → "Set up authentication"
   - Neon → "Configure your database"
   - Stripe → "Accept payments"
   - PostHog → "Add analytics"
   - Resend → "Send emails"

3. Update the `references` array (keep 2 items):
   - Architecture (keep)
   - Codebase Reference (keep)

4. Fix `moreResources`:
   - Security Guide href: change from `/SECURITY` to `/docs/security`
   - GitHub link: keep as-is (external)

5. Update section headers:
   - "Quick Start" → "User Guides"
   - "Service Guides" stays
   - "Reference" stays

6. Remove the standalone header at the top (the layout now provides navigation)
7. Remove the standalone footer (the layout handles it)
8. Keep the hero section but adjust spacing for sidebar layout

## Existing Code to Reference
- `app/docs/page.tsx` (current file being modified)

## Acceptance Criteria
- [ ] Hub page shows 3 sections: User Guides, Service Guides, Reference
- [ ] All links point to correct `/docs/[slug]` URLs
- [ ] Security link fixed
- [ ] Customization and Deployment cards appear
- [ ] No duplicate header/footer (layout provides these)
- [ ] Page looks good within the sidebar layout

## Dependencies
- Task 005 (layout must exist)

## Commit Message
feat: update docs hub page with new content structure
