import type { Metadata } from "next";
import Link from "next/link";
import { LogicLabView } from "@/components/logic-lab-view";
import { LAB_COUNT } from "@/content/site";

export const metadata: Metadata = {
  title: "Algorithm lab",
  description: `${LAB_COUNT} data structures and algorithms, step by step and with their code in .qid: sorting, searching, trees, graphs, dynamic programming, backtracking and more.`,
  alternates: { canonical: "/logic-lab" },
};

export default async function LogicLabPage({ searchParams }: { searchParams: Promise<{ lab?: string }> }) {
  const { lab } = await searchParams;
  const path = [
    ["1. Big-O & mindset", "/learn/dsa-foundations"],
    ["2. Data structures & patterns", "/learn/dsa-patterns"],
    ["3. Recursion, trees & graphs", "/learn/dsa-trees-graphs"],
    ["4. DP & backtracking", "/learn/dsa-dp-backtracking"],
  ] as const;

  return (
    <div className="mx-auto max-w-6xl space-y-7 px-5 py-10 sm:px-6 lg:px-10">
      <header className="space-y-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Algorithm lab</h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {LAB_COUNT} data structures and algorithms you can walk through one step at a time, with their code in .qid. New to algorithms? Follow the guided DSA lessons below.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {path.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-full border border-border bg-card/60 px-3 py-1.5 text-[12px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </div>
      </header>
      <LogicLabView key={lab ?? ""} lab={lab} />
    </div>
  );
}
