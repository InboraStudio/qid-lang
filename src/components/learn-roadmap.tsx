"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Download } from "lucide-react";
import { LESSONS, docsIn } from "@/content/docs";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/inputs";
import { useStageProgress } from "@/lib/progress";

const STAGES = [
  {
    id: "beginner",
    tag: "0 → 30",
    title: "Stage 1 · Absolute beginner",
    description: "No prior coding required. Learn what code is, variables, decisions, switch/case patterns, and loops with tiny live previews.",
    range: [1, 4] as const,
  },
  {
    id: "builder",
    tag: "30 → 70",
    title: "Stage 2 · Building real UIs & logic",
    description: "Master layouts, themes, reactive state, reusable components, controls, animations, functions, lists, and records.",
    range: [5, 8] as const,
  },
  {
    id: "mastery",
    tag: "70 → 100",
    title: "Stage 3 · Mastery & desktops",
    description: "Debug confidently, build a complete Focus & Habit Tracker capstone app, use system/file APIs, and write Quinland shells.",
    range: [9, 12] as const,
  },
  {
    id: "dsa",
    tag: "DSA",
    title: "Stage 4 · DSA & logic solving",
    description: "Think in algorithms and Big-O, master core data structures and patterns, traverse trees & graphs, and solve DP & backtracking puzzles.",
    range: [13, 16] as const,
  },
  {
    id: "pro",
    tag: "PRO",
    title: "Stage 5 · Pro engineering",
    description: "State machines, higher-order functional pipelines, time-travel Undo/Redo, multi-file architecture, debouncing, and memoization.",
    range: [17, 20] as const,
  },
];

export function LearnRoadmap() {
  const { completed } = useStageProgress();
  const totalDone = LESSONS.filter((l) => completed.includes(l.slug)).length;
  const totalPct = Math.round((totalDone / LESSONS.length) * 100);
  const totalMins = LESSONS.reduce((s, l) => s + l.minutes, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-5 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-foreground">Your progress</span>
            <span className="font-mono text-muted-foreground">
              {totalDone} of {LESSONS.length} lessons · ~{totalMins} min total
            </span>
          </div>
          <Progress value={totalPct} className="h-1.5" />
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button asChild size="sm">
            <Link href="/learn/start-from-zero">
              Start from zero <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href="/qid-complete-knowledge.md" download="qid-complete-knowledge.md">
              <Download className="h-3.5 w-3.5" /> AI .md
            </a>
          </Button>
        </div>
      </div>

      {STAGES.map((stage) => {
        const lessons = LESSONS.filter((d) => d.order >= stage.range[0] && d.order <= stage.range[1]);
        const done = lessons.filter((l) => completed.includes(l.slug)).length;
        const mins = lessons.reduce((s, l) => s + l.minutes, 0);
        return (
          <section key={stage.id} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">{stage.title}</h2>
                  <Badge variant="muted">{stage.tag}</Badge>
                </div>
                <p className="text-[13.5px] text-muted-foreground">{stage.description}</p>
              </div>
              <span className="font-mono text-[11.5px] text-muted-foreground">
                {done}/{lessons.length} done · {mins} min
              </span>
            </div>

            <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card/60">
              {lessons.map((d) => {
                const ticked = completed.includes(d.slug);
                return (
                  <Link
                    key={d.slug}
                    href={d.href}
                    className="group flex items-center gap-4 p-4 transition-colors hover:bg-accent/50 sm:p-5"
                  >
                    <span className="flex w-6 shrink-0 items-center justify-center text-sm text-muted-foreground">
                      {ticked ? (
                        <CheckCircle2 className="h-4 w-4 text-[#2f6841] dark:text-[#8fb89a]" />
                      ) : (
                        d.order
                      )}
                    </span>
                    <span className="min-w-0 flex-1 space-y-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold tracking-tight text-foreground">{d.title}</span>
                        <Badge variant={levelBadgeVariant(d.level)}>{d.level}</Badge>
                      </span>
                      <span className="block text-[13px] leading-relaxed text-muted-foreground">{d.summary}</span>
                    </span>
                    <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{d.minutes} min</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <div className="flex flex-col justify-between gap-3 rounded-lg border border-border bg-card/40 p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5 text-[13.5px] text-muted-foreground">
          <Sparkles className="h-4 w-4 shrink-0 text-foreground/70" />
          <span>Ready to step through 45+ animated algorithms? Try the interactive Algorithm Lab or grab the complete AI pack.</span>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Link href="/logic-lab" className="text-[13px] font-medium text-foreground underline underline-offset-4">
            Open Algorithm Lab
          </Link>
          <Link href="/knowledge" className="text-[13px] font-medium text-foreground underline underline-offset-4">
            Knowledge Panel
          </Link>
        </div>
      </div>

      <section className="space-y-2 pt-2">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Also here</h2>
        <ul className="space-y-2 text-[14px] text-muted-foreground">
          {docsIn("learn")
            .filter((d) => !d.level)
            .map((d) => (
              <li key={d.slug}>
                <Link
                  href={d.href}
                  className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                >
                  {d.title}
                </Link>
                . {d.summary}
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
