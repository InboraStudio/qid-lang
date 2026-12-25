import Link from "next/link";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { docMetadata } from "@/components/doc-page";
import { REFERENCE } from "@/content/docs";
import { REFERENCE_GROUPS } from "@/content/site";
import { KNOWLEDGE_STATS } from "@/content/knowledge-stats.gen";
import { Button } from "@/components/ui/button";

export const metadata = docMetadata("reference", "index");

export default function ReferenceIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 lg:px-10">
      <nav className="mb-6 flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">QID</Link>
        <span>/</span>
        <span className="text-foreground">Reference</span>
      </nav>

      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[34px]">
          Reference
        </h1>
        <p className="max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
          Every tag, logical tag, design property, control-flow pattern, color token, motion curve, icon, and API in <code className="font-mono text-[0.92em] text-foreground">.qid</code> — organized into three clean groups. New here? Start with the{" "}
          <Link href="/learn" className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
            lessons
          </Link>
          .
        </p>
      </header>

      <div className="mb-10 flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Sparkles className="h-4 w-4 text-muted-foreground" />
            Want all of this inside one file for AI?
          </div>
          <p className="text-[13px] text-muted-foreground">
            Download the complete <code className="font-mono text-[0.9em] text-foreground">.md</code> pack ({Math.round(KNOWLEDGE_STATS.complete.bytes / 1024)} KB · ~{KNOWLEDGE_STATS.complete.tokens.toLocaleString()} tokens) or build a custom bundle in the Knowledge Panel.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button asChild size="sm">
            <a href="/qid-complete-knowledge.md" download="qid-complete-knowledge.md">
              <Download className="h-3.5 w-3.5" /> Download .md
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/knowledge">
              Knowledge Panel <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="space-y-10">
        {REFERENCE_GROUPS.map((group) => (
          <section key={group.title} className="space-y-3">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">{group.title}</h2>
              <p className="text-[13.5px] text-muted-foreground">{group.description}</p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.slugs.map((slug) => {
                const doc = REFERENCE.find((d) => d.slug === slug);
                if (!doc) return null;
                return (
                  <Link
                    key={doc.slug}
                    href={doc.href}
                    className="group flex flex-col justify-between gap-2 rounded-lg border border-border bg-card/50 p-4 transition-colors hover:bg-accent/50"
                  >
                    <span className="flex items-center justify-between gap-2 text-[14.5px] font-semibold tracking-tight text-foreground">
                      <span>{doc.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-[13px] leading-relaxed text-muted-foreground">{doc.summary}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
