import fs from "fs";
import path from "path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";

// --- Types ---

export type DocCategory = "user-guides" | "service-guides" | "reference";

export interface DocMeta {
  slug: string;
  file: string;
  title: string;
  description: string;
  category: DocCategory;
}

export interface TocItem {
  text: string;
  slug: string;
  level: number;
}

export interface DocContent {
  content: string;
  meta: DocMeta;
  toc: TocItem[];
}

// --- Doc Registry ---

const docs: DocMeta[] = [
  // User Guides
  { slug: "getting-started", file: "GETTING-STARTED.md", title: "Getting Started", description: "Set up ShipDeck and start building", category: "user-guides" },
  { slug: "tutorial", file: "TUTORIAL.md", title: "Tutorial", description: "Build your first feature step by step", category: "user-guides" },
  { slug: "customization", file: "CUSTOMIZATION.md", title: "Customization", description: "Make ShipDeck yours", category: "user-guides" },
  { slug: "deployment", file: "DEPLOYMENT.md", title: "Deployment", description: "Deploy to production", category: "user-guides" },
  // Service Guides
  { slug: "clerk", file: "CLERK.md", title: "Authentication", description: "Set up Clerk for your app", category: "service-guides" },
  { slug: "neon", file: "NEON.md", title: "Database", description: "Neon PostgreSQL + Drizzle ORM", category: "service-guides" },
  { slug: "stripe", file: "STRIPE.md", title: "Payments", description: "Accept payments with Stripe", category: "service-guides" },
  { slug: "posthog", file: "POSTHOG.md", title: "Analytics", description: "Track events with PostHog", category: "service-guides" },
  { slug: "resend", file: "RESEND.md", title: "Email", description: "Send emails with Resend", category: "service-guides" },
  // Reference
  { slug: "architecture", file: "ARCHITECTURE.md", title: "Architecture", description: "Codebase structure and data flows", category: "reference" },
  { slug: "codebase", file: "CODEBASE.md", title: "Codebase Reference", description: "Files, imports, and conventions", category: "reference" },
  { slug: "security", file: "SECURITY.md", title: "Security", description: "Security features and best practices", category: "reference" },
];

// --- Category Labels ---

export const categoryLabels: Record<DocCategory, string> = {
  "user-guides": "User Guides",
  "service-guides": "Service Guides",
  "reference": "Reference",
};

// --- Functions ---

export function getAllDocs(): DocMeta[] {
  return docs;
}

export function getDocsByCategory(category: DocCategory): DocMeta[] {
  return docs.filter((doc) => doc.category === category);
}

export function getDocMeta(slug: string): DocMeta | undefined {
  return docs.find((doc) => doc.slug === slug);
}

export function getAdjacentDocs(slug: string): { prev: DocMeta | null; next: DocMeta | null } {
  const index = docs.findIndex((doc) => doc.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? docs[index - 1] : null,
    next: index < docs.length - 1 ? docs[index + 1] : null,
  };
}

export function generateToc(markdown: string): TocItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const toc: TocItem[] = [];
  let match;

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const slug = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
    toc.push({ text, slug, level });
  }

  return toc;
}

export async function getDocBySlug(slug: string): Promise<DocContent | null> {
  const meta = getDocMeta(slug);
  if (!meta) return null;

  const filePath = path.join(process.cwd(), "docs", meta.file);

  let raw: string;
  try {
    raw = fs.readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }

  const toc = generateToc(raw);

  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypePrettyCode, {
      theme: "one-dark-pro",
      keepBackground: true,
    })
    .use(rehypeSlug)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(raw);

  return {
    content: String(result),
    meta,
    toc,
  };
}

export function getAllSlugs(): string[] {
  return docs.map((doc) => doc.slug);
}
