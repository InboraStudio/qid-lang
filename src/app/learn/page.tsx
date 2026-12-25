import type { Metadata } from "next";
import { LearnRoadmap } from "@/components/learn-roadmap";

export const metadata: Metadata = {
  title: "Learn .qid — 0 to 100 + DSA track",
  description:
    "Sixteen hands-on lessons from absolute zero (no coding needed) through building full apps and Quinland shells, plus a complete DSA & logic-solving track.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-10">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Learn .qid</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Sixteen lessons taking you from <strong className="font-medium text-foreground">0 to 100+</strong> — from what a variable is (no prior coding needed), through layouts, state, debugging, and a full capstone app, into <strong className="font-medium text-foreground">DSA &amp; logic solving</strong> (Big-O, stacks, sliding window, BFS/DFS, DP, and backtracking). Every example runs live in the page.
        </p>
      </header>
      <LearnRoadmap />
    </div>
  );
}
