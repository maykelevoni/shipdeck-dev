import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import { getDocBySlug, getAllSlugs, getAdjacentDocs, getDocMeta, categoryLabels } from "@/lib/docs";
import { TableOfContents } from "@/components/table-of-contents";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = getDocMeta(slug);
  if (!meta) return { title: "Not Found - ShipDeck Docs" };
  return {
    title: `${meta.title} - ShipDeck Docs`,
    description: meta.description,
  };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);
  if (!doc) notFound();

  const { prev, next } = getAdjacentDocs(slug);
  const categoryLabel = categoryLabels[doc.meta.category];

  return (
    <div className="flex gap-10">
      {/* Main content */}
      <article className="flex-1 min-w-0 max-w-3xl py-10 px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
          <Link href="/docs" className="hover:text-foreground transition-colors">
            Docs
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>{categoryLabel}</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">{doc.meta.title}</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{doc.meta.title}</h1>
        <p className="text-lg text-muted-foreground mb-8">{doc.meta.description}</p>

        {/* Rendered markdown */}
        <div
          className="prose dark:prose-invert max-w-none
            prose-headings:scroll-mt-20 prose-headings:font-semibold
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-code:before:content-none prose-code:after:content-none
            prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
            prose-pre:bg-[#282c34] prose-pre:border prose-pre:border-border prose-pre:rounded-lg
            prose-img:rounded-lg
            prose-th:text-left
            prose-table:text-sm"
          dangerouslySetInnerHTML={{ __html: doc.content }}
        />

        {/* Prev / Next navigation */}
        <div className="flex items-center justify-between mt-16 pt-6 border-t">
          {prev ? (
            <Link
              href={`/docs/${prev.slug}`}
              className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
              <div>
                <div className="text-xs text-muted-foreground">Previous</div>
                <div className="font-medium">{prev.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/docs/${next.slug}`}
              className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors text-right"
            >
              <div>
                <div className="text-xs text-muted-foreground">Next</div>
                <div className="font-medium">{next.title}</div>
              </div>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </article>

      {/* Table of contents */}
      <aside className="hidden xl:block flex-shrink-0 py-10 pr-6">
        <TableOfContents toc={doc.toc} />
      </aside>
    </div>
  );
}
