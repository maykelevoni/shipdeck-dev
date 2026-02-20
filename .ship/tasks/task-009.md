# Task 009: Rewrite service guides (Clerk, Neon, Stripe, PostHog, Resend)

## Description
Rewrite all 5 service guides from the user's perspective. Change tone from "here are the files" to "here's how to set up X for YOUR app."

## Files
- `docs/CLERK.md` (rewrite)
- `docs/NEON.md` (rewrite)
- `docs/STRIPE.md` (rewrite)
- `docs/POSTHOG.md` (rewrite)
- `docs/RESEND.md` (rewrite)

## Requirements

### General rewrite approach for ALL service guides:
- Start with what the service does for the user (1-2 sentences)
- "Already set up" note: if they followed Getting Started, basic setup is done
- Focus on common tasks the user will actually do
- Include "How to customize" section specific to their app
- End with troubleshooting
- Use "you/your" language throughout
- All code examples must have language tags and file paths

### CLERK.md — "Authentication"
1. What Clerk does for you
2. Common tasks:
   - Protect a new route
   - Get the current user in a server component
   - Get the current user in an API route
   - Add social login providers
   - Customize the sign-in/sign-up appearance
   - Check if user is admin
3. How the auth flow works (simplified)
4. Troubleshooting

### NEON.md — "Database"
1. What Neon + Drizzle does for you
2. Common tasks:
   - View your database (Drizzle Studio)
   - Add a new table
   - Add a column to existing table
   - Query data (select, insert, update, delete examples)
   - Use relations between tables
3. Schema reference (existing tables)
4. Troubleshooting

### STRIPE.md — "Payments"
1. What Stripe does for you
2. How the payment flow works (simplified diagram)
3. Common tasks:
   - Change your product/price
   - Test a payment (test card numbers)
   - Check if a user has paid
   - Access customer portal
   - Handle refunds
4. Webhook events explained
5. Going live checklist (switch to live keys)
6. Troubleshooting

### POSTHOG.md — "Analytics"
1. What PostHog does for you
2. What's tracked automatically (page views, user identification)
3. Common tasks:
   - Track a custom event
   - Set up a funnel
   - Create a feature flag
   - Use a feature flag in code
4. Event naming conventions
5. Troubleshooting

### RESEND.md — "Email"
1. What Resend does for you
2. Common tasks:
   - Send a transactional email from an API route
   - Customize the email template
   - Set up your own sending domain
   - Test emails in development
3. Troubleshooting

## Existing Code to Reference
- Current versions of each doc in `docs/`
- `middleware.ts` (Clerk patterns)
- `db/schema/` (Drizzle patterns)
- `app/api/webhooks/stripe/route.ts` (Stripe patterns)
- `components/providers/posthog-provider.tsx` (PostHog patterns)
- `lib/emails.ts` (Resend patterns)

## Acceptance Criteria
- [ ] Each guide starts with what the service does for the user
- [ ] Common tasks are action-oriented ("How to..." format)
- [ ] Code examples have file paths and language tags
- [ ] Troubleshooting section in each
- [ ] Written in "you/your" language
- [ ] Technically accurate (matches actual codebase patterns)

## Dependencies
- None (content-only task)

## Commit Message
docs: rewrite service guides from user perspective
