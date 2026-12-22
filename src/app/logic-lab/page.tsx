import type { Metadata } from "next";
import { LogicLabView } from "@/components/logic-lab-view";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Logic & DSA Animation Lab (27 Interactive Previews)",
  description:
    "27 animated visualizers with synchronized code highlights: A* Pathfinding, Maze Solver, Flood Fill, N-Queens, RPN Expression Calc, Fast Power, Prime Sieve, Sorting, Searching, Trees, Heaps, Hash Map, Graphs, DP, Sliding Window, Two Pointers, and Reactive Flow.",
  alternates: { canonical: "/logic-lab" },
};

export default function LogicLabPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "QID Logic & DSA Animation Lab",
    description: metadata.description,
    url: `${SITE_URL}/logic-lab`,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-6 py-10 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="space-y-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Interactive Teaching Lab
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Logic & DSA Animation Previews
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Watch data move step-by-step with synchronized line-by-line code highlights — built to teach reactivity, state flow, and core algorithms cleanly.
        </p>
      </header>
      <LogicLabView />
    </div>
  );
}
