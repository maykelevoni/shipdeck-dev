import Link from "next/link";
import { ArrowRight, Book, Rocket, Database, CreditCard, Mail, BarChart3, FileText, Shield, ChevronRight, Palette, Globe, Zap } from "lucide-react";

export const metadata = {
  title: "Documentation - ShipDeck",
  description: "Everything you need to set up, customize, and deploy your SaaS with ShipDeck.",
};

export default function DocsPage() {
  const userGuides = [
    {
      title: "Getting Started",
      description: "Go from purchase to running app in under 30 minutes",
      href: "/docs/getting-started",
      icon: Rocket,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Tutorial",
      description: "Build your first feature step by step",
      href: "/docs/tutorial",
      icon: Book,
      color: "from-violet-500 to-purple-500",
    },
    {
      title: "Customization",
      description: "Branding, landing page, themes, and more",
      href: "/docs/customization",
      icon: Palette,
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Deployment",
      description: "Deploy to Vercel and go live",
      href: "/docs/deployment",
      icon: Globe,
      color: "from-green-500 to-emerald-500",
    },
  ];

  const serviceGuides = [
    { title: "Authentication", desc: "Set up Clerk for your app", href: "/docs/clerk", icon: Book, color: "from-purple-500 to-purple-600" },
    { title: "Database", desc: "Configure Neon + Drizzle ORM", href: "/docs/neon", icon: Database, color: "from-green-500 to-green-600" },
    { title: "Payments", desc: "Accept payments with Stripe", href: "/docs/stripe", icon: CreditCard, color: "from-blue-500 to-blue-600" },
    { title: "Analytics", desc: "Track events with PostHog", href: "/docs/posthog", icon: BarChart3, color: "from-yellow-500 to-orange-500" },
    { title: "Email", desc: "Send emails with Resend", href: "/docs/resend", icon: Mail, color: "from-orange-500 to-red-500" },
  ];

  const reference = [
    {
      title: "Architecture",
      description: "Codebase structure and data flows",
      href: "/docs/architecture",
      icon: FileText,
    },
    {
      title: "Codebase Reference",
      description: "Files, imports, and conventions",
      href: "/docs/codebase",
      icon: Zap,
    },
    {
      title: "Security",
      description: "Security features and best practices",
      href: "/docs/security",
      icon: Shield,
    },
  ];

  return (
    <div className="py-10 px-6 lg:px-10 max-w-5xl">
      {/* Hero */}
      <section className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Documentation</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Everything you need to set up, customize, and deploy your SaaS with ShipDeck.
        </p>
      </section>

      {/* User Guides */}
      <section className="mb-12">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">User Guides</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {userGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group block bg-card border border-border/50 rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${guide.color} flex items-center justify-center flex-shrink-0`}>
                  <guide.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{guide.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all mt-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Service Guides */}
      <section className="mb-12">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Service Guides</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {serviceGuides.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group bg-card border border-border/50 rounded-xl p-5 hover:border-primary/50 hover:shadow-lg transition-all"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-3`}>
                <service.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold mb-0.5 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Reference */}
      <section>
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Reference</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reference.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 bg-muted/30 border border-border/50 rounded-xl p-4 hover:border-primary/50 hover:bg-muted/50 transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-card flex items-center justify-center flex-shrink-0">
                <item.icon className="w-4.5 h-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
