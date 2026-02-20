# Test Command

Run AI tests on the current feature being implemented.

## Usage

Type `/test` to:
1. Verify the feature works as expected
2. Check for common issues
3. Test edge cases
4. Verify integration with other services

## Test Checklist

- [ ] Feature loads without errors
- [ ] Auth protection works (if applicable)
- [ ] API endpoints respond correctly
- [ ] Database operations succeed
- [ ] UI components render properly
- [ ] Mobile responsiveness works
- [ ] Dark mode applies correctly
- [ ] No placeholder images (use real images)

## After Testing

- If tests pass: Mark task as `[x] READY | completed:timestamp`
- If tests fail: Add bugs to `[ ] NOT READY`, return to `[~] DOING`
