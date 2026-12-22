"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Info,
  Lightbulb,
  AlertTriangle,
  Cpu,
} from "lucide-react";
import { toast } from "sonner";
import type { LearningStage } from "@/content/stages";
import { CodeBlock } from "@/components/code-block";
import { QidPreview } from "@/components/qid-preview";
import { Button } from "@/components/ui/button";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent, Separator } from "@/components/ui/disclosure";
import { useStageProgress } from "@/lib/progress";

const CALLOUT_META = {
  info: { icon: Info, iconColor: "text-[#2f5578] dark:text-[#93b0cb]", label: "Note" },
  tip: { icon: Lightbulb, iconColor: "text-[#2f6841] dark:text-[#8fb89a]", label: "Tip" },
  warning: { icon: AlertTriangle, iconColor: "text-[#8a6627] dark:text-[#c9ab78]", label: "Important" },
  compiler: { icon: Cpu, iconColor: "text-foreground/75", label: "Compiler Fact" },
};

export function StageView({
  stage,
  prev,
  next,
}: {
  stage: LearningStage;
  prev?: { slug: string; title: string; number: number };
  next?: { slug: string; title: string; number: number };
}) {
  const { isDone, toggle } = useStageProgress();
  const done = isDone(stage.slug);

  return (
    <div className="mx-auto flex max-w-6xl gap-10 px-6 py-10 lg:px-10">
      <article className="doc-prose min-w-0 flex-1 max-w-3xl">
        <nav className="mb-6 flex items-center gap-2 font-mono text-[11px] text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-foreground">QID</Link>
          <span>/</span>
          <Link href="/learn" className="hover:text-foreground">Learn</Link>
          <span>/</span>
          <span className="text-foreground">Stage {stage.number}</span>
        </nav>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={levelBadgeVariant(stage.level)}>{stage.level}</Badge>
            <Badge variant="muted">Stage {stage.number} of 6</Badge>
            <Badge variant="muted">{stage.duration}</Badge>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[34px]">
            {stage.title}
          </h1>
          <div className="rounded-lg border border-border bg-card/70 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
            <span className="font-mono text-[10px] uppercase tracking-wider text-foreground/80">
              Summary ·{" "}
            </span>
            {stage.tldr}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {stage.concepts.map((c) => (
              <span
                key={c}
                className="rounded border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </header>

        <section id="live-demo" className="mt-9 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">Interactive Preview</h2>
            <Link
              href="/playground"
              className="font-mono text-[11px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Open in Playground →
            </Link>
          </div>
          <Tabs defaultValue="preview">
            <TabsList>
              <TabsTrigger value="preview">Live Preview</TabsTrigger>
              <TabsTrigger value="c99">Generated C99</TabsTrigger>
            </TabsList>
            <TabsContent value="preview">
              <QidPreview id={stage.previewId} />
            </TabsContent>
            <TabsContent value="c99">
              <CodeBlock
                code={stage.emittedPreview.content}
                lang="c"
                filename={stage.emittedPreview.filename}
                showLineNumbers
              />
              <p className="mt-2 text-xs text-muted-foreground">
                {stage.emittedPreview.caption}
              </p>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="my-10" />

        <div className="space-y-10">
          {stage.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="space-y-3.5">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {sec.heading}
              </h2>
              {sec.body.map((p, idx) => (
                <p key={idx} className="text-[14.5px] leading-[1.75] text-muted-foreground">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 pl-5 text-[14px] leading-relaxed text-muted-foreground list-disc marker:text-muted-foreground/60">
                  {sec.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.code && (
                <div className="pt-1">
                  <CodeBlock
                    code={sec.code.content}
                    lang={sec.code.lang}
                    filename={sec.code.filename}
                    showLineNumbers
                  />
                </div>
              )}
              {sec.callout && (() => {
                const meta = CALLOUT_META[sec.callout.kind];
                const Icon = meta.icon;
                return (
                  <div
                    className="mt-2 flex gap-3 rounded-lg border border-border bg-card/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground"
                  >
                    <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${meta.iconColor}`} />
                    <div>
                      <div className="font-medium text-foreground">{sec.callout.title}</div>
                      <p className="mt-1">{sec.callout.body}</p>
                    </div>
                  </div>
                );
              })()}
            </section>
          ))}
        </div>

        <Separator className="my-10" />

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
          <div>
            <div className="text-sm font-medium text-foreground">
              {done ? "Stage completed" : "Finished this stage?"}
            </div>
            <div className="text-xs text-muted-foreground">
              Track your progress locally across all six QID levels.
            </div>
          </div>
          <Button
            variant={done ? "secondary" : "default"}
            size="sm"
            onClick={() => {
              toggle(stage.slug);
              toast.success(done ? "Marked incomplete" : `Completed Stage ${stage.number}`);
            }}
          >
            {done ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2f6841] dark:text-[#8fb89a]" /> Completed
              </>
            ) : (
              <>
                <Circle className="h-3.5 w-3.5" /> Mark Complete
              </>
            )}
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/learn/${prev.slug}`}
              className="group flex items-center gap-3 rounded-lg border border-border bg-card/50 p-4 transition-colors hover:bg-accent/50"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-muted-foreground">
                  Previous · Stage {prev.number}
                </div>
                <div className="truncate text-sm font-medium text-foreground">{prev.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/learn/${next.slug}`}
              className="group flex items-center justify-end gap-3 rounded-lg border border-border bg-card/50 p-4 text-right transition-colors hover:bg-accent/50"
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-muted-foreground">
                  Next · Stage {next.number}
                </div>
                <div className="truncate text-sm font-medium text-foreground">{next.title}</div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          )}
        </div>
      </article>

      <aside className="hidden w-52 shrink-0 xl:block">
        <div className="sticky top-20 space-y-2.5 text-xs">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            On this page
          </div>
          <ul className="space-y-1.5 border-l border-border pl-3 text-muted-foreground">
            <li>
              <a href="#live-demo" className="hover:text-foreground">
                Interactive Preview
              </a>
            </li>
            {stage.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block leading-snug hover:text-foreground">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
