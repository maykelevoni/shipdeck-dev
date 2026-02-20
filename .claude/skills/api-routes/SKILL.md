---
name: api-routes
description: Standard patterns for Next.js App Router API routes. Use for creating API endpoints with auth validation, error handling, response formatting, and rate limiting.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash
---

# API Routes Patterns (Next.js 15+)

**This boilerplate uses standard API route patterns throughout.**

---

## Task Tracking

When creating API routes, track these tasks in `tasks.md`:

1. Create API route folder structure
2. Add auth validation (Clerk)
3. Add error handling wrapper
4. Implement GET/POST/PUT/DELETE handlers
5. Add response formatting
6. Add rate limiting (optional)
7. Test endpoint
8. Move to `[~] TESTING` and verify

---

## Standard API Route Template

```typescript
// app/api/example/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

// GET handler
export async function GET(request: NextRequest) {
  try {
    // Auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Your logic here
    const data = { message: "Hello", userId };

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST handler
export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // Your logic here
    const result = { created: true, ...body };

    return NextResponse.json({
      success: true,
      data: result,
    }, { status: 201 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
```

---

## Response Formatting

Always use consistent response format:

```typescript
// Success response
return NextResponse.json({
  success: true,
  data: result,
});

// Error response
return NextResponse.json({
  error: "Error message",
}, { status: 400 });
```

---

## Testing Checklist

Before marking as `[x] READY`, verify:

- [ ] Auth check works correctly
- [ ] Error responses have proper format
- [ ] Success responses have proper format
- [ ] Route handles all HTTP methods needed
- [ ] Dynamic params work correctly
