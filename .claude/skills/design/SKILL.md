---
name: design
description: Image and design specialist. Use for selecting REAL images, design decisions, color choices, spacing, and visual hierarchy. NEVER uses placeholder images.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash, WebSearch
---

# Image/Design Specialist Skill

## CRITICAL RULES

### NEVER Use Placeholder Images

**FORBIDDEN:**
- NO placeholder.com
- NO via.placeholder
- NO pravatar.cc (unless specific user)
- NO images.unsplash.photos with random IDs (like `?random=1` or `?sig=xyz`)
- NO any service that generates "placeholder" graphics

**ALLOWED:**
- Direct Unsplash URLs with specific image IDs: `https://images.unsplash.com/photo-{SPECIFIC_ID}`
- Real product screenshots/assets provided by user
- CSS gradients and background patterns
- SVG icons (lucide-react, heroicons, etc.)
- Real brand logos

---

## Design Principles

### 1. Visual Hierarchy
- Largest text = Primary headline
- Medium text = Section headings
- Small text = Body content
- Smallest text = Captions, footers

### 2. Spacing (Tailwind)
- Section padding: `py-16 md:py-24`
- Container gaps: `gap-4 md:gap-8`
- Card padding: `p-6 md:p-8`

### 3. Contrast
- Light text on dark backgrounds (use `text-gray-100`, `text-white`)
- Dark text on light backgrounds (use `text-gray-900`)
- Accent colors for CTAs only

### 4. Real Image Sources

**Unsplash (with specific IDs):**
```tsx
// GOOD - Specific image
<img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800" />

// BAD - Random placeholder
<img src="https://images.unsplash.com/photo-123?random=1" />
```

**For abstract/gradient backgrounds:**
```tsx
// Use CSS gradients
<div className="bg-gradient-to-br from-primary to-primary/60" />
```

---

## Landing Page Color Palette (Dark Theme)

```css
--bg-primary: #121212;        /* Deep dark background */
--text-primary: #FFFFFF;      /* Headings */
--text-secondary: #F0F0F0;    /* Body text */
--text-muted: #A0A0A0;        /* Secondary text */
--accent-primary: #FF4081;    /* Pink CTA buttons */
--accent-secondary: #FFEB3B;  /* Yellow logos/stars */
--accent-tertiary: #4CAF50;   /* Green checkmarks */
```

---

## Component Patterns

### Hero Section
- Use large, bold headline (text-5xl to text-7xl)
- Use subheadline for context (text-xl, text-muted-foreground)
- Primary CTA with accent color
- Real product screenshot or abstract gradient (no placeholders)

### Testimonials
- Use real-sounding quotes
- Use real names (can be fictional but realistic)
- Include role/company for credibility

### Pricing Cards
- Highlight "Best Value" plan
- Use checkmarks for included features
- Clear CTA buttons

---

## Testing Checklist

Before marking design task as `[x] READY`:

- [ ] No placeholder images anywhere
- [ ] All images are real or CSS gradients
- [ ] Visual hierarchy is clear (headline > subhead > body)
- [ ] Spacing is consistent
- [ ] Colors have sufficient contrast
- [ ] Mobile responsive (check on small screens)
- [ ] CTAs are visually distinct
