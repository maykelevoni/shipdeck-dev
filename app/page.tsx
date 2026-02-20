import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { ArrowRight, Rocket, Star, Check, ChevronRight, Shield, Database, CreditCard, Mail, BarChart3, Code2, FileText, GitBranch, Layers, Terminal, Zap } from "lucide-react";
import { CheckoutButton } from "@/components/checkout-button";
import UserButtonClient from "./(dashboard)/user-button-client";
import { SiNextdotjs, SiTypescript, SiClerk, SiStripe, SiPostgresql, SiTailwindcss } from "react-icons/si";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* ========== HEADER ========== */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold tracking-tight">ShipDeck</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground hidden sm:block">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground hidden sm:block">
              Pricing
            </Link>
            <SignedOut>
              <Link href="/sign-in">
                <Button variant="ghost" size="sm" className="text-sm">Sign in</Button>
              </Link>
              <Link href="/sign-up">
                <Button size="sm" className="text-sm h-9">Get Started</Button>
              </Link>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="text-sm">Dashboard</Button>
              </Link>
              <UserButtonClient />
            </SignedIn>
          </div>
        </div>
      </header>

      {/* ========== HERO - BENTO GRID STYLE ========== */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left - Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-muted-foreground">Save 100+ hours of setup time</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                Ship your SaaS in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">
                  days, not weeks
                </span>
              </h1>

              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Auth, database, payments, email, analytics — everything connected and working. Just build your unique features.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/sign-up">
                  <Button size="lg" className="h-12 px-8 text-base gap-2">
                    Start building
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="#pricing">
                  <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                    See Pricing
                  </Button>
                </Link>
              </div>

            </div>

            {/* Right - Visual */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent rounded-3xl blur-3xl" />
              <div className="relative bg-card border rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div className="flex-1 bg-muted/50 rounded-full h-6" />
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex gap-2">
                    <span className="text-green-500">$</span>
                    <span className="text-muted-foreground">/stripe --add checkout</span>
                  </div>
                  <div className="text-muted-600 pl-4">
                    → Installing Stripe SDK...
                  </div>
                  <div className="text-muted-600 pl-4">
                    → Creating checkout API route...
                  </div>
                  <div className="text-muted-600 pl-4">
                    → Setting up webhook handler...
                  </div>
                  <div className="flex gap-2 pt-2">
                    <span className="text-green-500">✓</span>
                    <span className="text-green-600">Done! Checkout ready at /api/checkout</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Integrations</span>
                    <span className="text-green-600 font-medium">5/5 working</span>
                  </div>
                  <div className="flex gap-1 mt-2">
                    {['Clerk', 'Neon', 'Stripe', 'Resend', 'PostHog'].map((item) => (
                      <span key={item} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TECH STACK ========== */}
      <section className="py-10 border-y bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-x-10 gap-y-4 flex-wrap">
            <div className="flex items-center gap-2 opacity-60">
              <SiNextdotjs className="w-5 h-5" />
              <span className="text-sm font-medium">Next.js</span>
            </div>
            <div className="flex items-center gap-2 opacity-60">
              <SiTypescript className="w-5 h-5" />
              <span className="text-sm font-medium">TypeScript</span>
            </div>
            <div className="flex items-center gap-2 opacity-60">
              <SiClerk className="w-5 h-5" />
              <span className="text-sm font-medium">Clerk</span>
            </div>
            <div className="flex items-center gap-2 opacity-60">
              <SiStripe className="w-5 h-5" />
              <span className="text-sm font-medium">Stripe</span>
            </div>
            <div className="flex items-center gap-2 opacity-60">
              <SiPostgresql className="w-5 h-5" />
              <span className="text-sm font-medium">Neon</span>
            </div>
            <div className="flex items-center gap-2 opacity-60">
              <SiTailwindcss className="w-5 h-5" />
              <span className="text-sm font-medium">Tailwind</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section id="features" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything works together
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Five essential integrations, connected and ready to ship
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Authentication", desc: "Social logins, protected routes, user management", badge: "Clerk" },
              { icon: Database, title: "Database", desc: "PostgreSQL with type-safe queries and migrations", badge: "Neon + Drizzle" },
              { icon: CreditCard, title: "Payments", desc: "Checkout, subscriptions, customer portal", badge: "Stripe" },
              { icon: Mail, title: "Email", desc: "Transactional emails with React templates", badge: "Resend" },
              { icon: BarChart3, title: "Analytics", desc: "Event tracking, funnels, feature flags", badge: "PostHog" },
              { icon: Code2, title: "UI Components", desc: "Pre-built, accessible, customizable", badge: "shadcn/ui" },
            ].map((feature) => (
              <div key={feature.title} className="group bg-card border-2 border-border hover:border-primary/50 rounded-2xl p-6 transition-all hover:shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{feature.desc}</p>
                <span className="text-xs font-medium text-primary">{feature.badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Up and running in minutes
            </h2>
            <p className="text-xl text-muted-foreground">
              Three simple steps to ship your SaaS
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Get Access", desc: "Purchase the license and get instant access to the codebase." },
              { step: "02", title: "Configure", desc: "Add your API keys for each service. All have free tiers." },
              { step: "03", title: "Build & Ship", desc: "Start building your actual product. Deploy when ready." },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-primary/20 absolute -top-4 -left-2">{item.step}</div>
                <div className="relative pt-8">
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== COMPARISON ========== */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ShipDeck vs. Building from Scratch</h2>
            <p className="text-xl text-muted-foreground">See what you're skipping</p>
          </div>

          <div className="bg-card border-2 border-border rounded-3xl overflow-hidden">
            <div className="grid grid-cols-3 bg-muted/50 border-b">
              <div className="p-4 font-semibold text-sm">Feature</div>
              <div className="p-4 font-semibold text-sm text-center">ShipDeck</div>
              <div className="p-4 font-semibold text-sm text-center">From Scratch</div>
            </div>

            {[
              { feature: "Auth & User Management", shipdeck: "5 min", scratch: "12+ hrs" },
              { feature: "Database + ORM", shipdeck: "5 min", scratch: "8+ hrs" },
              { feature: "Stripe Integration", shipdeck: "5 min", scratch: "15+ hrs" },
              { feature: "Email System", shipdeck: "5 min", scratch: "10+ hrs" },
              { feature: "Analytics Setup", shipdeck: "5 min", scratch: "6+ hrs" },
              { feature: "UI Components", shipdeck: "Ready", scratch: "20+ hrs" },
              { feature: "Integration Work", shipdeck: "Done", scratch: "33+ hrs" },
              { feature: "Total", shipdeck: "~30 min", scratch: "84+ hrs" },
            ].map((item) => (
              <div key={item.feature} className="grid grid-cols-3 border-b border-border/50 last:border-0">
                <div className="p-4 text-sm font-medium">{item.feature}</div>
                <div className="p-4 text-sm text-center">
                  <span className="inline-flex items-center gap-1 text-green-600 font-semibold">
                    <Check className="w-4 h-4" />
                    {item.shipdeck}
                  </span>
                </div>
                <div className="p-4 text-sm text-center text-muted-foreground">{item.scratch}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by founders</h2>
            <p className="text-xl text-muted-foreground">See what builders are saying</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "Launched in 4 days. First paying customer on day 7. This paid for itself instantly.",
                author: "Sarah Chen",
                role: "Indie Hacker",
              },
              {
                quote: "Dev time dropped from 4 weeks to 5 days per project. This is our foundation now.",
                author: "Marcus Johnson",
                role: "Agency Owner",
              },
              {
                quote: "Finally, a boilerplate that doesn't sacrifice quality for convenience. Production-ready from day one.",
                author: "Alex Rivera",
                role: "Founder @ TechStart",
              },
            ].map((item, index) => (
              <div key={index} className="bg-card border-2 border-border rounded-2xl p-6">
                <div className="flex gap-0.5 mb-4">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">{item.quote}</p>
                <div className="flex items-center gap-3">
                  {/* Avatar Placeholder */}
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                    {item.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{item.author}</p>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== /SHIP WORKFLOW ========== */}
      <section id="ship" className="py-24 px-6 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-transparent" />
        <div className="container mx-auto max-w-5xl relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Terminal className="w-4 h-4" />
              <span>AI-Powered Workflow</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Spec-driven development with{" "}
              <code className="text-primary">/ship</code>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Describe a feature, get a spec, a plan, and isolated sub-agents that build it for you — task by task.
            </p>
          </div>

          {/* 4-Phase Workflow */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: FileText, phase: "1", title: "Spec", desc: "Define requirements with structured questions. Outputs a clear feature specification.", color: "text-blue-500" },
              { icon: GitBranch, phase: "2", title: "Plan", desc: "Architecture, API design, database changes, and a complete file map.", color: "text-purple-500" },
              { icon: Layers, phase: "3", title: "Breakdown", desc: "Auto-generate small, sequential task files — each touching 1-5 files.", color: "text-orange-500" },
              { icon: Zap, phase: "4", title: "Ship", desc: "Isolated sub-agents execute each task autonomously with budget controls.", color: "text-green-500" },
            ].map((item) => (
              <div key={item.phase} className="bg-card border-2 border-border rounded-2xl p-6 text-center hover:border-primary/50 transition-all">
                <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-4`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div className="text-xs font-mono text-muted-foreground mb-1">Phase {item.phase}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Terminal Demo */}
          <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 font-mono text-sm max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-muted-foreground ml-2">ship.sh</span>
            </div>
            <div className="text-muted-foreground">$ ./ship.sh run all</div>
            <div className="mt-3 space-y-1">
              <div className="flex gap-2"><span className="text-green-500">✓</span><span>Task 1/6: Database schema + migration</span></div>
              <div className="flex gap-2"><span className="text-green-500">✓</span><span>Task 2/6: API route with auth</span></div>
              <div className="flex gap-2"><span className="text-green-500">✓</span><span>Task 3/6: React components</span></div>
              <div className="flex gap-2"><span className="text-yellow-500">→</span><span className="text-yellow-500">Task 4/6: Frontend wiring...</span></div>
              <div className="flex gap-2"><span className="text-muted-foreground/40">○</span><span className="text-muted-foreground/40">Task 5/6: Service integration</span></div>
              <div className="flex gap-2"><span className="text-muted-foreground/40">○</span><span className="text-muted-foreground/40">Task 6/6: Polish & edge cases</span></div>
            </div>
            <div className="mt-4 pt-3 border-t text-muted-foreground text-xs">
              Each task runs in an isolated sub-agent with its own budget limit
            </div>
          </div>
        </div>
      </section>

      {/* ========== PRICING ========== */}
      <section id="pricing" className="py-24 px-6 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">One price. Everything included.</h2>
            <p className="text-xl text-muted-foreground">Single license. Lifetime updates. No subscriptions.</p>
          </div>

          <div className="bg-card border-2 border-border rounded-3xl p-8 md:p-12 max-w-2xl mx-auto">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl md:text-6xl font-bold">$99</span>
              <span className="text-muted-foreground">one-time</span>
            </div>
            <p className="text-muted-foreground mb-8">Save 80+ hours of development time per project</p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                'Complete source code',
                'Auth & user management',
                'Database + ORM setup',
                'Stripe payments integration',
                'Email system ready',
                'Analytics dashboard',
                '/ship AI workflow',
                'Lifetime updates',
                'Use on unlimited projects',
                'Priority support',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </div>

            {/* Guarantee Badge */}
            <div className="bg-primary/10 rounded-xl p-4 mb-6 flex items-center justify-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-sm font-medium">30-day money-back guarantee</span>
            </div>

            <CheckoutButton className="w-full" size="lg">
              Get Instant Access
              <ArrowRight className="w-4 h-4 ml-2" />
            </CheckoutButton>
            <p className="text-center text-sm text-muted-foreground mt-4">Secure payment via Stripe</p>
          </div>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Questions?</h2>
          <div className="space-y-3">
            {[
              { q: "What do I need to setup?", a: "Just API keys for each service. All have free tiers to get started." },
              { q: "Can I use this for client projects?", a: "Yes! Use on unlimited projects including client work." },
              { q: "How does the /ship workflow work?", a: "Type /ship in Claude Code to start a 4-phase process: define a spec, plan the architecture, break it into tasks, then isolated sub-agents build each task automatically." },
              { q: "What's included in lifetime updates?", a: "All future updates, new integrations, and bug fixes. No recurring fees." },
              { q: "Can I customize the code?", a: "Yes, it's your codebase. Change anything you want." },
            ].map((item) => (
              <details key={item.q} className="bg-card border rounded-xl p-4 cursor-pointer group">
                <summary className="font-semibold flex justify-between items-center">
                  {item.q}
                  <ChevronRight className="w-5 h-5 text-muted-foreground transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-4 text-muted-foreground text-sm leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="py-32 px-6 text-center bg-muted/30">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start shipping today
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Stop wasting time on setup. Start building your actual product.
          </p>
          <CheckoutButton size="lg" className="h-14 px-10 text-lg gap-2">
            Get ShipDeck Now
            <ArrowRight className="w-4 h-4" />
          </CheckoutButton>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="border-t py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Rocket className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold">ShipDeck</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/docs" className="hover:text-foreground">Docs</Link>
              <Link href="#pricing" className="hover:text-foreground">Pricing</Link>
              <Link href="/terms" className="hover:text-foreground">Terms</Link>
              <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
              <Link href="/sign-in" className="hover:text-foreground">Sign In</Link>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2026 ShipDeck. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
