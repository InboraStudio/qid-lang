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
  return (
    <div className="mx-auto max-w-6xl space-y-7 px-5 py-10 sm:px-6 lg:px-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Algorithm lab</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {LAB_COUNT} data structures and algorithms you can walk through one step at a time, with their code in .qid. New to the language? Start with <Link href="/learn/logic-and-lists" className="text-foreground underline decoration-foreground/30 underline-offset-4">functions and lists</Link>.
        </p>
      </header>
      <LogicLabView key={lab ?? ""} lab={lab} />
    </div>
  );
}
