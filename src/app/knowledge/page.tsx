import type { Metadata } from "next";
import Link from "next/link";
import { KnowledgePanel } from "@/components/knowledge-panel";
import { SITE, SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Knowledge Panel — Download .qid AI Pack (.md)",
  description:
    "Download a single .md file containing 100% of .qid syntax, tags, logical tags, design properties, control flow, switch/case patterns, loops, examples, and strict AI rules.",
  alternates: { canonical: "/knowledge" },
  openGraph: {
    title: `Knowledge Panel | ${SITE.name}`,
    description:
      "Download one .md file to teach any AI 100% of the .qid language — tags, logical tags, design properties, loops, switch/case patterns, and real working examples.",
    url: `${SITE_URL}/knowledge`,
  },
};

export default function KnowledgePage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 lg:px-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "QID Knowledge Panel",
          url: `${SITE_URL}/knowledge`,
          description:
            "Downloadable Markdown knowledge packs for teaching any AI assistant the complete .qid language.",
        }}
      />
      <nav className="mb-6 flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">QID</Link>
        <span>/</span>
        <span className="text-foreground">Knowledge Panel</span>
      </nav>
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[34px]">
          Knowledge Panel
        </h1>
        <p className="max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">
          Download a single Markdown (<code className="font-mono text-[0.92em] text-foreground">.md</code>) file and drop it into ChatGPT, Claude, Gemini, Cursor, or any AI tool. It carries every tag, logical tag, design property, loop, condition, switch/case pattern, and working example — plus strict rules so AI never writes broken HTML/JS instead of <code className="font-mono text-[0.92em] text-foreground">.qid</code>.
        </p>
      </header>
      <KnowledgePanel />
    </div>
  );
}
