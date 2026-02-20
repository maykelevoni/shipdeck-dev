"use client";

import { useEffect, useState } from "react";

interface TocItem {
  text: string;
  slug: string;
  level: number;
}

export function TableOfContents({ toc }: { toc: TocItem[] }) {
  const [activeSlug, setActiveSlug] = useState("");

  useEffect(() => {
    if (toc.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -80% 0px", threshold: 0 }
    );

    for (const item of toc) {
      const el = document.getElementById(item.slug);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [toc]);

  if (toc.length === 0) return null;

  return (
    <div className="sticky top-20 w-56">
      <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        On this page
      </h4>
      <ul className="space-y-1 text-sm">
        {toc.map((item) => (
          <li key={item.slug}>
            <a
              href={`#${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.slug)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`block py-1 transition-colors ${
                item.level === 3 ? "pl-4" : ""
              } ${
                activeSlug === item.slug
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
