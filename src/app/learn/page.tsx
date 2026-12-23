import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LESSONS, docsIn } from "@/content/docs";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Learn .qid",
  description: "Seven lessons, from a first window to your own panels in Quinland. Every example runs in the page.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Learn .qid</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Seven lessons, from a first window to your own panels in Quinland. Every example runs in the page, and you can change it in the playground.
        </p>
      </header>
      <div className="mt-8 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card/60">
        {LESSONS.map((d) => (
          <Link key={d.slug} href={d.href} className="group flex items-center gap-4 p-4 transition-colors hover:bg-accent/50 sm:p-5">
            <span className="w-5 shrink-0 text-center text-sm text-muted-foreground">{d.order}</span>
            <span className="min-w-0 flex-1 space-y-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-[15px] font-semibold tracking-tight">{d.title}</span>
                <Badge variant={levelBadgeVariant(d.level)}>{d.level}</Badge>
              </span>
              <span className="block text-[13px] leading-relaxed text-muted-foreground">{d.summary}</span>
            </span>
            <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{d.minutes} min</span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </div>
      <h2 className="mt-10 text-lg font-semibold tracking-tight">Also here</h2>
      <ul className="mt-3 space-y-2 text-[14px] text-muted-foreground">
        {docsIn("learn").filter((d) => !d.level).map((d) => (
          <li key={d.slug}><Link href={d.href} className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">{d.title}</Link>. {d.summary}</li>
        ))}
      </ul>
    </div>
  );
}
