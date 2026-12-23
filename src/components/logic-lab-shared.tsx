"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { highlightLine } from "@/components/code-block";
import { LAB_CODE, labLines } from "@/content/lab-code";
import { cn } from "@/lib/utils";

export type LabId = keyof typeof LAB_CODE;

export function SyncedCode({
  code,
  badge,
  activeLine,
}: {
  code: LabId;
  badge: string;
  activeLine: number;
}) {
  const filename = LAB_CODE[code].file;
  const lines = labLines(code);
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[#f6f5f2] dark:bg-[#09090b]">
      <div className="flex items-center justify-between border-b border-border/80 bg-[#efede8] px-3.5 py-2 dark:bg-[#0d0d10]">
        <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
          {filename}
        </span>
        <Badge variant="muted">{badge}</Badge>
      </div>
      <div className="overflow-x-auto py-2.5 font-mono text-[12px] leading-[1.7]">
        {lines.map((line, i) => {
          const lineNo = i + 1;
          const active = activeLine === lineNo;
          return (
            <div
              key={lineNo}
              className={cn(
                "flex gap-3 px-3.5 transition-colors duration-150",
                active
                  ? "bg-[#5e81ac]/15 font-medium text-foreground dark:bg-[#7aa2f7]/15 dark:text-white"
                  : "text-zinc-700 dark:text-zinc-300"
              )}
            >
              <span
                className={cn(
                  "w-5 shrink-0 select-none text-right text-[11px]",
                  active ? "text-[#2f5578] dark:text-[#93b0cb]" : "text-zinc-400 dark:text-zinc-600"
                )}
              >
                {lineNo}
              </span>
              <span className="whitespace-pre">{highlightLine(line, "qid")}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StatusBar({ left, right }: { left: React.ReactNode; right: string }) {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-card px-3.5 py-2 text-xs text-muted-foreground">
      <span>{left}</span>
      <code className="font-mono text-[11px] text-foreground/80">{right}</code>
    </div>
  );
}
