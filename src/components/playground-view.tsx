"use client";

import * as React from "react";
import { Download, Copy, Check, RotateCcw, Sparkles, AlertCircle, Play } from "lucide-react";
import { toast } from "sonner";
import { QID_EXAMPLES } from "@/content/examples";
import { parseQidSource } from "@/lib/qid-parser";
import { QidLiveRunner } from "@/components/qid-live-runner";
import { CodeBlock } from "@/components/code-block";
import { QidPreview } from "@/components/qid-preview";
import { Button } from "@/components/ui/button";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/disclosure";
import { cn } from "@/lib/utils";

function buildInitialState(source: string): Record<string, number | string | boolean | string[]> {
  const parsed = parseQidSource(source);
  const map: Record<string, number | string | boolean | string[]> = {};
  for (const s of parsed.states) map[s.name] = s.value;
  return map;
}

export function PlaygroundView({ initialDemo }: { initialDemo?: string }) {
  const start =
    QID_EXAMPLES.find((e) => e.id === initialDemo)?.id || QID_EXAMPLES[0].id;
  const [selectedId, setSelectedId] = React.useState(start);
  const example = QID_EXAMPLES.find((e) => e.id === selectedId) || QID_EXAMPLES[0];

  const [code, setCode] = React.useState(example.source);
  const [stateMap, setStateMap] = React.useState<Record<string, number | string | boolean | string[]>>(() =>
    buildInitialState(example.source)
  );
  const [copied, setCopied] = React.useState(false);

  const parsed = React.useMemo(() => parseQidSource(code), [code]);

  const selectPreset = (id: string) => {
    const ex = QID_EXAMPLES.find((e) => e.id === id) || QID_EXAMPLES[0];
    setSelectedId(id);
    setCode(ex.source);
    setStateMap(buildInitialState(ex.source));
  };

  const resetCode = () => {
    setCode(example.source);
    setStateMap(buildInitialState(example.source));
    toast.info(`Reset ${example.filename}`);
  };

  const syncStateFromCode = () => {
    setStateMap(buildInitialState(code));
    toast.success("State reset from code defaults");
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = example.filename;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${example.filename}`);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(`Copied ${example.filename}`);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Clipboard unavailable");
    }
  };

  const isDirty = code !== example.source;
  const lineCount = code.split("\n").length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {QID_EXAMPLES.map((ex) => {
          const active = ex.id === selectedId;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => selectPreset(ex.id)}
              className={cn(
                "flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs transition-colors",
                active
                  ? "border-foreground/30 bg-accent font-medium text-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <span>{ex.title}</span>
              <Badge variant={levelBadgeVariant(ex.level)} className="text-[9px]">
                {ex.level}
              </Badge>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4 rounded-lg border border-border bg-card p-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold tracking-tight">{example.title}</h2>
            <span className="font-mono text-[11px] text-muted-foreground">
              {example.filename}
            </span>
            {isDirty && <Badge variant="hard">Modified</Badge>}
            <Badge variant="easy">
              <Play className="h-2.5 w-2.5" /> Live Editable
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {example.summary} Edit anything in the code editor — preview and C99 output update instantly as you type.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={syncStateFromCode}>
            Reset State
          </Button>
          <Button variant="outline" size="sm" onClick={resetCode} disabled={!isDirty}>
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Code
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            Copy
          </Button>
          <Button variant="secondary" size="sm" onClick={handleDownload}>
            <Download className="h-3.5 w-3.5" />
            Download
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <Tabs defaultValue="editor">
            <TabsList>
              <TabsTrigger value="editor">Live Editor (.qid)</TabsTrigger>
              <TabsTrigger value="highlight">Syntax View</TabsTrigger>
              <TabsTrigger value="c99">Live C99 Output</TabsTrigger>
            </TabsList>

            <TabsContent value="editor">
              <div className="overflow-hidden rounded-lg border border-border bg-[#f6f5f2] dark:bg-[#09090b]">
                <div className="flex items-center justify-between border-b border-border/80 bg-[#efede8] px-3.5 py-2 dark:bg-[#0d0d10]">
                  <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                    {example.filename} · {lineCount} lines
                  </span>
                  <span className="font-mono text-[10px] text-[#2f6841] dark:text-[#8fb89a]">
                    {parsed.root
                      ? `OK · ${Object.keys(parsed.tokens).length} tokens · ${parsed.states.length} state vars`
                      : "CSS-block / layer mode"}
                  </span>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => {
                    const next = e.target.value;
                    setCode(next);
                    // Sync newly declared state variables without wiping active interactive state
                    const nextParsed = parseQidSource(next);
                    setStateMap((prev) => {
                      const merged = { ...prev };
                      for (const st of nextParsed.states) {
                        if (!(st.name in merged)) merged[st.name] = st.value;
                      }
                      return merged;
                    });
                  }}
                  spellCheck={false}
                  aria-label="Editable QID source code"
                  className="block h-[470px] w-full resize-y bg-[#f6f5f2] p-4 font-mono text-[12px] leading-[1.65] text-[#27272a] focus:outline-none dark:bg-[#09090b] dark:text-[#e4e4e7]"
                />
              </div>
            </TabsContent>

            <TabsContent value="highlight">
              <CodeBlock
                code={code}
                lang="qid"
                filename={example.filename}
                maxHeight="510px"
                showLineNumbers
              />
            </TabsContent>

            <TabsContent value="c99">
              <CodeBlock
                code={parsed.root ? parsed.emittedC : example.emittedC}
                lang="c"
                filename={example.filename.replace(".qid", ".gen.c")}
                maxHeight="510px"
                showLineNumbers
              />
            </TabsContent>
          </Tabs>

          {parsed.warnings.length > 0 && parsed.root && (
            <div className="mt-2.5 flex items-start gap-2 rounded-md border border-border bg-card px-3 py-2 text-[11px] text-muted-foreground">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8a6627] dark:text-[#c9ab78]" />
              <span>{parsed.warnings.join(" · ")}</span>
            </div>
          )}
        </div>

        <div className="space-y-3 xl:col-span-6">
          <div className="flex h-8 items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Realtime Interactive Preview
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              {parsed.root ? "Rendered from your editor" : "Native shell preview"}
            </span>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-[#0b0b0e]">
            <div className="flex items-center justify-between border-b border-border/80 bg-[#0f0f13] px-3.5 py-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#6b9e78]" />
                <span className="font-mono text-[11px] text-zinc-300">{parsed.title}</span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">
                Live · interactive
              </span>
            </div>
            <div className="qid-dots p-4">
              {parsed.root ? (
                <QidLiveRunner parsed={parsed} stateMap={stateMap} setStateMap={setStateMap} />
              ) : (
                <QidPreview id={example.previewId} />
              )}
            </div>
          </div>

          {Object.keys(stateMap).length > 0 && parsed.root && (
            <div className="rounded-lg border border-border bg-card p-3.5">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>Live State Inspector</span>
                <span>Click controls above to watch changes</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(stateMap).map(([k, v]) => (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-2 py-1 font-mono text-[11px]"
                  >
                    <span className="text-muted-foreground">{k}</span>
                    <span className="text-zinc-500">=</span>
                    <span className="text-[#2f6841] dark:text-[#96b89e]">
                      {Array.isArray(v) ? `[${v.length}]` : typeof v === "string" ? `"${v.slice(0, 22)}"` : String(v)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-start gap-2.5 rounded-lg border border-border bg-card/60 px-3.5 py-2.5 text-xs text-muted-foreground">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2f5578] dark:text-[#93b0cb]" />
            <span>
              <strong className="font-medium text-foreground">Try editing:</strong> change a color word (<code className="font-mono text-[11px]">mint</code>, <code className="font-mono text-[11px]">amber</code>, <code className="font-mono text-[11px]">obsidian</code>), tweak <code className="font-mono text-[11px]">round: pill</code>, add a new <code className="font-mono text-[11px]">&lt;button onClick={`{inc(likes)}`}&gt;+1&lt;/button&gt;</code>, or add a <code className="font-mono text-[11px]">&lt;badge&gt;</code>.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
