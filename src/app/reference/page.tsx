import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { REF_SECTIONS } from "@/content/reference-sections";
import { Badge } from "@/components/ui/badge";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Language Reference",
  description:
    "Browse QID (.qid) reference by category: Properties, Nodes & Widgets, Colors & Tokens, Motion & 3D, Vector Icons, Built-in Functions, and CLI commands — each with live previews, examples, and tips.",
  alternates: { canonical: "/reference" },
};

export default function ReferenceHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Reference", item: `${SITE_URL}/reference` },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="space-y-3">
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Language Reference
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Every part of QID, grouped by type
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Verified directly against <code className="font-mono text-xs text-foreground">tools/qidc/qidc.c</code> and{" "}
          <code className="font-mono text-xs text-foreground">userspace/libqid/qid_runtime.h</code>. Pick any section to see every item openly with live visual previews, copyable code examples, and tips.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {REF_SECTIONS.map((sec) => (
          <Link
            key={sec.slug}
            href={`/reference/${sec.slug}`}
            className="group flex flex-col justify-between gap-4 rounded-lg border border-border bg-card/70 p-5 transition-colors hover:border-foreground/20 hover:bg-card"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold tracking-tight text-foreground group-hover:underline underline-offset-4">
                  {sec.title}
                </h2>
                <Badge variant="muted">{sec.count}</Badge>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{sec.desc}</p>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground group-hover:text-foreground">
              Browse {sec.title} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
