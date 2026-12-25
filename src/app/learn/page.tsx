import type { Metadata } from "next";
import { LearnRoadmap } from "@/components/learn-roadmap";

export const metadata: Metadata = {
  title: "Learn .qid — 0 to Pro + DSA track",
  description:
    "Twenty hands-on lessons from absolute zero (no coding needed) through DSA, logic solving, state machines, functional pipelines, undo/redo, and performance engineering.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-10">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Learn .qid</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Twenty lessons taking you from <strong className="font-medium text-foreground">0 to Pro</strong> — starting with what a variable is (no prior coding needed), through UIs, debugging, and a full capstone app, into <strong className="font-medium text-foreground">DSA &amp; logic solving</strong> and <strong className="font-medium text-foreground">Pro engineering</strong> (state machines, functional pipelines, undo/redo, debouncing, and memoization). Every example runs live in the page.
        </p>
      </header>
      <LearnRoadmap />
    </div>
  );
}
