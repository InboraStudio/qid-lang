import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DOCS } from "@/content/docs.gen";
import { docsIn } from "@/content/docs";
import { SITE, SITE_URL } from "@/content/site";
import { Markdown } from "@/components/markdown";
import { MarkComplete } from "@/components/mark-complete";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { JsonLd } from "@/components/json-ld";

const NAMES: Record<string, string> = { learn: "Learn", quinland: "Quinland", reference: "Reference" };

export function docMetadata(section: string, slug: string): Metadata {
  const d = docsIn(section).find((x) => x.slug === slug);
  if (!d) return {};
  return { title: d.title, description: d.summary, alternates: { canonical: d.href }, openGraph: { title: `${d.title} | ${SITE.name}`, description: d.summary, url: `${SITE_URL}${d.href}` } };
}

/** One page out of content/ */
export function DocPage({ section, slug }: { section: string; slug: string }) {
  const all = docsIn(section);
  const at = all.findIndex((d) => d.slug === slug);
  if (at < 0) notFound();
  const doc = all[at];
  const [prev, next] = [all[at - 1], all[at + 1]];

  return (
    <div className="mx-auto flex max-w-6xl gap-10 px-5 py-10 sm:px-6 lg:px-10">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "TechArticle", headline: doc.title, description: doc.summary, url: `${SITE_URL}${doc.href}`, author: { "@type": "Organization", name: SITE.author } },
          { "@type": "BreadcrumbList", itemListElement: [["Home", "/"], [NAMES[section], `/${section}`], ...(slug === "index" ? [] : [[doc.title, doc.href]])].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${href}` })) },
        ],
      }} />
      <article className="doc-prose min-w-0 max-w-3xl flex-1">
        <nav className="mb-6 flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-foreground">QID</Link><span>/</span>
          <Link href={`/${section}`} className="hover:text-foreground">{NAMES[section]}</Link>
          {slug !== "index" && <><span>/</span><span className="text-foreground">{doc.label}</span></>}
        </nav>
        <header className="mb-6 space-y-3">
          {doc.level && (
            <div className="flex items-center gap-2">
              <Badge variant={levelBadgeVariant(doc.level)}>{doc.level}</Badge>
              <span className="text-xs text-muted-foreground">Lesson {doc.order}, about {doc.minutes} minutes</span>
            </div>
          )}
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[34px]">{doc.title}</h1>
          <p className="text-[15.5px] leading-relaxed text-muted-foreground">{doc.summary}</p>
        </header>
        <Markdown text={DOCS[`${section}/${slug}.md`]} />
        {doc.level && <MarkComplete slug={slug} />}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={prev.href} className="flex items-center gap-3 rounded-lg border border-border bg-card/50 p-4 transition-colors hover:bg-accent/50">
              <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0"><span className="block text-xs text-muted-foreground">Before this</span><span className="block truncate text-sm font-medium">{prev.title}</span></span>
            </Link>
          ) : <div />}
          {next && (
            <Link href={next.href} className="flex items-center justify-end gap-3 rounded-lg border border-border bg-card/50 p-4 text-right transition-colors hover:bg-accent/50">
              <span className="min-w-0"><span className="block text-xs text-muted-foreground">Next</span><span className="block truncate text-sm font-medium">{next.title}</span></span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          )}
        </div>
      </article>
      <aside className="hidden w-52 shrink-0 xl:block">
        {doc.headings.length > 0 && <div className="sticky top-20 max-h-[calc(100vh-6rem)] space-y-2.5 overflow-y-auto text-xs">
          <div className="font-medium text-foreground">On this page</div>
          <ul className="space-y-1.5 border-l border-border pl-3 text-muted-foreground">
            {doc.headings.map(([id, name]) => <li key={id}><a href={`#${id}`} className="block leading-snug hover:text-foreground">{name}</a></li>)}
          </ul>
        </div>}
      </aside>
    </div>
  );
}
