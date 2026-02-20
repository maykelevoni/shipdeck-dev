---
name: resend
description: Implement Resend email sending for Next.js apps. Use for transactional emails like password reset, invoices, welcome emails, and notifications.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash, WebSearch
---

# Resend Email Integration (Next.js 15+)

**This boilerplate already has Resend integrated.**

**Current implementation:**
- Email templates in `emails/` folder
- Sending via Resend API

---

## Task Tracking

When implementing Resend, track these tasks in `tasks.md`:

1. Install `resend` package
2. Add `RESEND_API_KEY` to `.env.local`
3. Create Resend client (`lib/resend.ts`)
4. Create email templates
5. Create API route for sending emails
6. Test email delivery
7. Move to `[~] TESTING` and verify

---

## Quick Setup

### Installation

```bash
bun add resend
```

### Environment Variables

```bash
# .env.local
RESEND_API_KEY=re_xxxxxxxxxxxxxx
RESEND_FROM_EMAIL=your-app@yourdomain.com
```

### Resend Client

Create `lib/resend.ts`:

```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export { resend };
```

### Sending Emails

```typescript
import { resend } from '@/lib/resend';

await resend.emails.send({
  from: process.env.RESEND_FROM_EMAIL!,
  to: ['user@example.com'],
  subject: 'Welcome to Your App',
  html: '<h1>Welcome!</h1><p>Thanks for signing up.</p>',
});
```

---

## Testing Checklist

Before marking as `[x] READY`, verify:

- [ ] Can send basic email successfully
- [ ] Email templates render correctly
- [ ] From address is verified
- [ ] Emails arrive in inbox (not spam)
- [ ] Error handling works for invalid requests
