---
name: landing-page
description: Build dark-themed landing pages with 10 sections: Header, Hero, Benefits, Process, Features, Pricing, Testimonials, FAQ, CTA, Footer. Uses /design skill for images.
allowed-tools: Read, Glob, Grep, Write, Edit, Bash, WebSearch
---

# Landing Page Builder (Dark Theme)

## Design Reference

**Dark-themed, high-converting landing page with:**
- Deep dark background (#121212)
- Light gray/white text
- Pink/magenta accent for CTAs (#FF4081)
- Yellow/green for trust elements

---

## Sections (In Order)

### 1. Header/Navigation
- Fixed position top
- Logo on left
- Nav links center
- CTA button on right

### 2. Hero Section
- Large headline (text-5xl to text-7xl)
- Subheadline (text-xl, muted)
- Primary CTA button
- Trust badges (5 stars, logos)
- Optional: Product visual/gradient

### 3. Benefits Section
- 3-column grid
- Cards with icon + title + description

### 4. Process Section
- 3 numbered steps
- Step number, title, description

### 5. Features Section
- 5-column grid or 2x3
- Feature cards with icons

### 6. Pricing Section
- 3 pricing cards
- Basic ($29), Pro ($79), Enterprise ($149)
- Checkmarks for features
- CTA buttons

### 7. Testimonials Section
- 3-column grid
- Quote + author + role + 5-star rating

### 8. FAQ Section
- Accordion style (use Radix UI or details/summary)
- 5-8 common questions

### 9. CTA Section
- "Ready to get started?"
- Large headline + CTA button

### 10. Footer
- Logo
- Navigation links
- Social icons
- Copyright

---

## Task Tracking

When implementing landing page, track these tasks in `tasks.md`:

1. Create Header component with nav
2. Create Hero section with CTA
3. Create Benefits section (3 cards)
4. Create Process section (3 steps)
5. Create Features section (5+ cards)
6. Create Pricing section (3 plans)
7. Create Testimonials section (3 cards)
8. Create FAQ section (accordion)
9. Create CTA section
10. Create Footer component
11. Assemble in app/page.tsx
12. Verify mobile responsiveness
13. Check all images are real (use /design rules)
14. Move to `[~] TESTING` and verify

---

## Component Structure

```tsx
// app/page.tsx
import Header from "@/components/landing/header";
import HeroSection from "@/components/landing/hero-section";
import BenefitsSection from "@/components/landing/benefits-section";
import ProcessSection from "@/components/landing/process-section";
import FeaturesSection from "@/components/landing/features-section";
import PricingSection from "@/components/landing/pricing-section";
import TestimonialsSection from "@/components/landing/testimonials-section";
import FAQSection from "@/components/landing/faq-section";
import CTASection from "@/components/landing/cta-section";
import Footer from "@/components/landing/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <ProcessSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
```

---

## Testing Checklist

Before marking as `[x] READY`:

- [ ] All 10 sections present and in order
- [ ] Dark theme applied throughout
- [ ] No placeholder images (use /design rules)
- [ ] Mobile responsive (check breakpoints)
- [ ] All CTAs link correctly
- [ ] FAQ accordions work
- [ ] Navigation links work
