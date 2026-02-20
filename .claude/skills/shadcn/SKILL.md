---
name: shadcn
description: Set up and use shadcn/ui components in Next.js. Use for adding pre-built React components like Button, Card, Input, etc.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash
---

# shadcn/ui Components (Next.js 15+)

**This boilerplate already has shadcn/ui configured.**

**Available components:** Button, Card, Input, Select, Textarea, Checkbox, Label, Badge, Sonner (toast)

Add more components with: `npx shadcn@latest add [component-name]`

---

## Task Tracking

When implementing shadcn/ui, track these tasks in `tasks.md`:

1. Initialize shadcn/ui (`npx shadcn@latest init`)
2. Configure components.json
3. Create components/ui folder
4. Add essential components (Button, Card, Input, etc.)
5. Update tailwind.config.ts
6. Test component usage
7. Move to `[~] TESTING` and verify

---

## Quick Setup

### Installation

```bash
npx shadcn@latest init
```

### Configuration

During init, use these settings:
- TypeScript: Yes
- Style: Default (Tailwind CSS)
- Base color: Slate or Neutral
- CSS variables: Yes
- Import alias: `@/components`

---

## Adding Components

```bash
# Core components
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add label

# Form components
npx shadcn@latest add textarea
npx shadcn@latest add select
npx shadcn@latest add checkbox

# Feedback components
npx shadcn@latest add dialog
npx shadcn@latest add sonner
npx shadcn@latest add dropdown-menu
```

---

## Component Usage

### Button

```typescript
import { Button } from "@/components/ui/button";

<Button>Click me</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="ghost" size="sm">Small</Button>
```

### Card

```typescript
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card content</p>
  </CardContent>
</Card>
```

---

## Testing Checklist

Before marking as `[x] READY`, verify:

- [ ] Components render correctly
- [ ] Dark mode works
- [ ] Variants work (destructive, outline, ghost)
- [ ] Sizes work (default, sm, lg, icon)
- [ ] Components are responsive
