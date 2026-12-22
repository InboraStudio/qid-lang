import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEARNING_STAGES } from "@/content/stages";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Learn QID — Easy to Expert Curriculum",
  description:
    "Step-by-step interactive guide covering every feature of QID (.qid) from first window and design tokens to spring motion, declarative 3D, and QuinLand OS shell layers.",
  alternates: { canonical: "/learn" },
};

export default function LearnIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Learn", item: `${SITE_URL}/learn` },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="space-y-3">
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Curriculum Map
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Learn QID from start to end
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Six progressive stages designed to take you from writing your first 20-line window to shipping full single-file native apps and QuinLand layer-shell surfaces.
        </p>
      </header>

      <div className="mt-10 space-y-3">
        {LEARNING_STAGES.map((stage) => (
          <Link
            key={stage.slug}
            href={`/learn/${stage.slug}`}
            className="group flex flex-col gap-3 rounded-lg border border-border bg-card/60 p-5 transition-colors hover:border-foreground/20 hover:bg-card sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Stage 0{stage.number}
                </span>
                <Badge variant={levelBadgeVariant(stage.level)}>{stage.level}</Badge>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {stage.duration}
                </span>
              </div>
              <h2 className="text-base font-semibold tracking-tight text-foreground group-hover:underline underline-offset-4">
                {stage.title}
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {stage.tldr}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {stage.concepts.map((c) => (
                  <span
                    key={c}
                    className="rounded border border-border/80 bg-background/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </div>
  );
}
