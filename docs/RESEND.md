# Resend Email Guide

Complete guide for using Resend email in this boilerplate.

---

## What's Included

- Resend SDK integration
- Email sending API route (optional)
- Placeholder for email templates

---

## Files Reference

| File | Purpose |
|------|---------|
| `lib/notifications.ts` | Notification helpers (email placeholder) |

---

## Setup Steps

### 1. Get Resend API Key

1. Go to https://resend.com
2. Sign up for free
3. Go to API Keys
4. Copy to `.env.local`:

```bash
RESEND_API_KEY=re_...
```

### 2. Set From Email

Add to `.env.local`:

```bash
# Option 1: Use your verified domain
RESEND_FROM_EMAIL=Your Name <noreply@yourdomain.com>

# Option 2: Use Resend's default (for testing)
RESEND_FROM_EMAIL=onboarding@resend.dev
```

### 3. Verify Your Domain (Recommended)

1. In Resend Dashboard → Domains
2. Add your domain (e.g., `yourapp.com`)
3. Add DNS records (TXT + CNAME)
4. Wait for verification

---

## Common Tasks

### Send an Email

```typescript
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: process.env.RESEND_FROM_EMAIL,
  to: "user@example.com",
  subject: "Welcome to ShipDeck",
  html: "<p>Welcome!</p>",
});
```

### Send Email from API Route

```typescript
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { to, subject, html } = await req.json();

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to,
    subject,
    html,
  });

  return NextResponse.json({ success: true });
}
```

---

## Testing Emails

Use a test email service like:
- https://ethereal.email (creates a temporary inbox)
- https://mailtrap.io (email testing sandbox)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Email not sent | Check API key is valid |
| From address rejected | Verify your domain in Resend |
| Email goes to spam | Add SPF/DKIM records |

---

## Resources

- [Resend Docs](https://resend.com/docs)
- [React Email](https://react.email)
