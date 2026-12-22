"use client";

import * as React from "react";
import { Download, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { QID_EXAMPLES } from "@/content/examples";
import { CodeBlock } from "@/components/code-block";
import { QidPreview } from "@/components/qid-preview";
import { Button } from "@/components/ui/button";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/disclosure";
import { cn } from "@/lib/utils";

export function PlaygroundView({ initialDemo }: { initialDemo?: string }) {
  const start =
    QID_EXAMPLES.find((e) => e.id === initialDemo)?.id || QID_EXAMPLES[0].id;
  const [selectedId, setSelectedId] = React.useState(start);
  const [copied, setCopied] = React.useState(false);

  const example = QID_EXAMPLES.find((e) => e.id === selectedId) || QID_EXAMPLES[0];

  const handleDownload = () => {
    const blob = new Blob([example.source], { type: "text/plain;charset=utf-8" });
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
      await navigator.clipboard.writeText(example.source);
      setCopied(true);
      toast.success(`Copied ${example.filename}`);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Clipboard unavailable");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {QID_EXAMPLES.map((ex) => {
          const active = ex.id === selectedId;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedId(ex.id)}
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
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {example.summary}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {example.tags.map((t) => (
              <Badge key={t} variant="muted">{t}</Badge>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            Copy .qid
          </Button>
          <Button variant="secondary" size="sm" onClick={handleDownload}>
            <Download className="h-3.5 w-3.5" />
            Download
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <Tabs defaultValue="source">
            <TabsList>
              <TabsTrigger value="source">Source (.qid)</TabsTrigger>
              <TabsTrigger value="c99">Emitted C99</TabsTrigger>
            </TabsList>
            <TabsContent value="source">
              <CodeBlock
                code={example.source}
                lang="qid"
                filename={example.filename}
                maxHeight="520px"
                showLineNumbers
              />
            </TabsContent>
            <TabsContent value="c99">
              <CodeBlock
                code={example.emittedC}
                lang="c"
                filename={example.filename.replace(".qid", ".gen.c")}
                maxHeight="520px"
                showLineNumbers
              />
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-3 xl:col-span-6">
          <div className="flex h-8 items-center">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Live Interactive Output
            </span>
          </div>
          <QidPreview id={example.previewId} />
        </div>
      </div>
    </div>
  );
}
