"use client";

import * as React from "react";
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { WORKFLOW_STEPS } from "@/content/workflow";
import { CodeBlock } from "@/components/code-block";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function WorkflowPipeline({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [playing]);

  const step = WORKFLOW_STEPS[active];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {WORKFLOW_STEPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setPlaying(false);
                setActive(idx);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs transition-colors",
                idx === active
                  ? "border-foreground/30 bg-accent text-foreground font-medium"
                  : "border-border bg-card text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <span className="font-mono text-[10px] opacity-60">{s.index}</span>
              <span>{s.short}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setPlaying(false);
              setActive((p) => (p - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length);
            }}
            aria-label="Previous step"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? (
              <>
                <Pause className="h-3 w-3" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3" /> Play
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setPlaying(false);
              setActive((p) => (p + 1) % WORKFLOW_STEPS.length);
            }}
            aria-label="Next step"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setPlaying(false);
              setActive(0);
            }}
            aria-label="Reset pipeline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-card p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Badge variant="subtle">Stage {step.index} / {WORKFLOW_STEPS.length}</Badge>
            <Badge variant="muted">{step.duration}</Badge>
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {step.label}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {step.summary}
            </p>
            {!compact && (
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground/90">
                {step.detail}
              </p>
            )}
          </div>
          {step.command && (
            <div className="rounded-md border border-border bg-background px-3 py-2 font-mono text-[11px] text-foreground">
              <span className="mr-2 text-muted-foreground">$</span>
              {step.command}
            </div>
          )}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {step.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-md border border-border/80 bg-background/60 p-2.5"
              >
                <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </div>
                <div className="mt-1 font-mono text-[11px] font-medium text-foreground">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <CodeBlock
            code={step.artifactCode}
            lang={step.artifactLang}
            filename={step.artifactTitle}
            maxHeight={compact ? "280px" : "360px"}
          />
        </div>
      </div>
    </div>
  );
}
