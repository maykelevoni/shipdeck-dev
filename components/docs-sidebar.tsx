"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const navSections = [
  {
    label: "User Guides",
    items: [
      { slug: "getting-started", title: "Getting Started" },
      { slug: "tutorial", title: "Tutorial" },
      { slug: "customization", title: "Customization" },
      { slug: "deployment", title: "Deployment" },
    ],
  },
  {
    label: "Service Guides",
    items: [
      { slug: "clerk", title: "Authentication" },
      { slug: "neon", title: "Database" },
      { slug: "stripe", title: "Payments" },
      { slug: "posthog", title: "Analytics" },
      { slug: "resend", title: "Email" },
    ],
  },
  {
    label: "Reference",
    items: [
      { slug: "architecture", title: "Architecture" },
      { slug: "codebase", title: "Codebase Reference" },
      { slug: "security", title: "Security" },
    ],
  },
];

function SidebarContent({ currentSlug }: { currentSlug: string }) {
  return (
    <nav className="space-y-6">
      {navSections.map((section) => (
        <div key={section.label}>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
            {section.label}
          </h3>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const isActive = currentSlug === item.slug;
              return (
                <li key={item.slug}>
                  <Link
                    href={`/docs/${item.slug}`}
                    className={`block px-3 py-1.5 text-sm rounded-md transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary font-medium border-l-2 border-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function DocsSidebar() {
  const pathname = usePathname();
  const currentSlug = pathname.replace("/docs/", "").replace("/docs", "");
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 bg-background border-r p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <Link
                href="/docs"
                className="flex items-center gap-2 font-semibold text-foreground"
                onClick={() => setOpen(false)}
              >
                <BookOpen className="h-5 w-5" />
                Documentation
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div onClick={() => setOpen(false)}>
              <SidebarContent currentSlug={currentSlug} />
            </div>
          </aside>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0 border-r">
        <div className="sticky top-0 h-screen overflow-y-auto p-6">
          <Link
            href="/docs"
            className="flex items-center gap-2 font-semibold text-foreground mb-6"
          >
            <BookOpen className="h-5 w-5" />
            Documentation
          </Link>
          <SidebarContent currentSlug={currentSlug} />
        </div>
      </aside>
    </>
  );
}
