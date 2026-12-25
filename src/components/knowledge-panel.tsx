"use client";

import * as React from "react";
import Link from "next/link";
import {
  Download,
  Copy,
  Check,
  Sparkles,
  FileText,
  Zap,
  Eye,
  SlidersHorizontal,
  ArrowRight,
  BookOpen,
  Code2,
  Layers,
  GitBranch,
  Paintbrush,
  Smile,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/inputs";
import { KNOWLEDGE_STATS } from "@/content/knowledge-stats.gen";
import { cn } from "@/lib/utils";

const formatBytes = (b: number) => (b >= 1024 ? `${(b / 1024).toFixed(b >= 100 * 1024 ? 0 : 1)} KB` : `${b} B`);

const STARTER_PROMPTS = [
  {
    id: "learn",
    title: "Learn .qid from scratch",
    text: `I attached qid-complete-knowledge.md. Teach me .qid step by step starting from a minimal counter app. Explain every tag, logical tag (<if>, <else-if>, <else>, <each>, <slot>), design property, and loop in plain words with tiny runnable examples, then give me one short practice task.`,
  },
  {
    id: "build",
    title: "Build a new .qid app",
    text: `Using ONLY the real .qid syntax from the attached knowledge pack (no HTML, no React, no switch/case keyword, theme color tokens only), build a clean [describe your app] with smooth animations, proper keys on <each>, and clear state/let separation.`,
  },
  {
    id: "convert",
    title: "Convert HTML/React to .qid",
    text: `Convert the component below into valid .qid using the attached knowledge pack. Replace HTML tags with row/col/box/grid/text/button/input, replace switch/case with else-if or a record lookup table + ??, use theme tokens (surface, primary, on-surface), and list any differences.`,
  },
];

const COVERAGE = [
  { label: "Tags & Logical Tags", detail: "All 27 tags + <if>, <else-if>, <else>, <each>, <slot>", href: "/reference/nodes", icon: Layers },
  { label: "Design Properties", detail: "Spacing, align/justify/place, borders, shadows, shapes, transforms", href: "/reference/properties", icon: Paintbrush },
  { label: "Control Flow", detail: "if/else, switch-case patterns, for/while/break/continue, recursion", href: "/reference/control-flow", icon: GitBranch },
  { label: "Base Syntax & Values", detail: "app/shell/component/style/fn, types, operators, null safety", href: "/reference/syntax", icon: BookOpen },
  { label: "Icons (3,967)", detail: "Material Symbols dash-case naming conventions & usage", href: "/reference/icons", icon: Smile },
  { label: "Events, Colours, Motion & APIs", detail: "on-*, theme tokens, animate/curves, builtins, desktop, files, CLI", href: "/reference", icon: Code2 },
];

type PackKey = "rules" | "examples" | "cheatsheet" | "reference" | "learn" | "quinland" | "apps" | "algorithms";

const PACK_OPTIONS: { id: PackKey; label: string; hint: string; defaultOn: boolean }[] = [
  { id: "rules", label: "AI strict rules & checklist", hint: "Prevents HTML/JS/switch-case hallucinations", defaultOn: true },
  { id: "examples", label: "Base usage examples", hint: "8 small runnable examples from zero", defaultOn: true },
  { id: "cheatsheet", label: "Quick reference tables", hint: "All 27 tags, properties, aliases, events, APIs", defaultOn: true },
  { id: "reference", label: "Full Reference docs", hint: "All 12 reference pages with clean tables", defaultOn: true },
  { id: "learn", label: "Step-by-step Lessons", hint: "Complete guided tutorials", defaultOn: false },
  { id: "quinland", label: "Quinland Desktop docs", hint: "Shell panels, themes, Aurora, keys", defaultOn: false },
  { id: "apps", label: "Working apps & shells", hint: "Full .qid example programs", defaultOn: true },
  { id: "algorithms", label: "Algorithm implementations", hint: "DSA reference code in .qid", defaultOn: false },
];

function downloadMarkdown(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/** Split the generated complete pack by its known top-level sections without duplicating content into the JS bundle. */
function sliceCompletePack(full: string): Record<PackKey, string> {
  const parts = full.split("\n\n---\n\n");
  const rules = [parts[0] ?? "", parts[parts.length - 1] ?? ""].filter(Boolean).join("\n\n---\n\n");
  const examples = parts[1] ?? "";
  const cheatsheet = parts[2] ?? "";

  const reference: string[] = [];
  const learn: string[] = [];
  const quinland: string[] = [];
  const apps: string[] = [];
  const algorithms: string[] = [];

  for (let i = 3; i < parts.length - 1; i++) {
    const p = parts[i];
    if (p.startsWith("# Complete Working Programs")) apps.push(p);
    else if (p.startsWith("# Algorithm Reference Implementations")) algorithms.push(p);
    else if (p.includes("## [Reference]")) reference.push(p.replace(/^# Full Language Reference, Lessons & Quinland Guides\n\n/, ""));
    else if (p.includes("## [Lessons]")) learn.push(p);
    else if (p.includes("## [Quinland]")) quinland.push(p);
  }

  return {
    rules,
    examples,
    cheatsheet,
    reference: reference.length ? `# Reference\n\n${reference.join("\n\n---\n\n")}` : "",
    learn: learn.length ? `# Lessons\n\n${learn.join("\n\n---\n\n")}` : "",
    quinland: quinland.length ? `# Quinland Desktop\n\n${quinland.join("\n\n---\n\n")}` : "",
    apps: apps.join("\n\n"),
    algorithms: algorithms.join("\n\n"),
  };
}

export function KnowledgePanel() {
  const [completeText, setCompleteText] = React.useState<string | null>(null);
  const [cheatText, setCheatText] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [previewWhich, setPreviewWhich] = React.useState<"complete" | "cheatsheet" | "custom" | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [selected, setSelected] = React.useState<Record<PackKey, boolean>>(() =>
    Object.fromEntries(PACK_OPTIONS.map((o) => [o.id, o.defaultOn])) as Record<PackKey, boolean>
  );

  const ensureLoaded = React.useCallback(async () => {
    if (completeText && cheatText) return { complete: completeText, cheat: cheatText };
    setLoading(true);
    try {
      const [cRes, sRes] = await Promise.all([
        fetch("/qid-complete-knowledge.md"),
        fetch("/qid-ai-cheatsheet.md"),
      ]);
      if (!cRes.ok || !sRes.ok) throw new Error("fetch failed");
      const [c, s] = await Promise.all([cRes.text(), sRes.text()]);
      setCompleteText(c);
      setCheatText(s);
      return { complete: c, cheat: s };
    } finally {
      setLoading(false);
    }
  }, [completeText, cheatText]);

  const sections = React.useMemo(
    () => (completeText ? sliceCompletePack(completeText) : null),
    [completeText]
  );

  const customMarkdown = React.useMemo(() => {
    if (!sections) return "";
    const order: PackKey[] = ["rules", "examples", "cheatsheet", "reference", "learn", "quinland", "apps", "algorithms"];
    const chunks = order.filter((k) => selected[k] && sections[k]).map((k) => sections[k]);
    return chunks.join("\n\n---\n\n") + "\n";
  }, [sections, selected]);

  const customStats = React.useMemo(() => {
    if (!customMarkdown) return null;
    return {
      bytes: new Blob([customMarkdown]).size,
      lines: customMarkdown.split("\n").length,
      tokens: Math.round(customMarkdown.length / 4),
    };
  }, [customMarkdown]);

  async function handleCopy(id: string, textOrGetter: () => Promise<string>) {
    try {
      const text = await textOrGetter();
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success("Copied to clipboard");
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  }

  async function handleDownload(which: "complete" | "cheatsheet" | "custom") {
    try {
      const loaded = await ensureLoaded();
      if (which === "complete") {
        downloadMarkdown("qid-complete-knowledge.md", loaded.complete);
        toast.success("Downloaded qid-complete-knowledge.md");
      } else if (which === "cheatsheet") {
        downloadMarkdown("qid-ai-cheatsheet.md", loaded.cheat);
        toast.success("Downloaded qid-ai-cheatsheet.md");
      } else {
        const sliced = sliceCompletePack(loaded.complete);
        const order: PackKey[] = ["rules", "examples", "cheatsheet", "reference", "learn", "quinland", "apps", "algorithms"];
        const built = order.filter((k) => selected[k] && sliced[k]).map((k) => sliced[k]).join("\n\n---\n\n") + "\n";
        downloadMarkdown("qid-custom-knowledge.md", built);
        toast.success("Downloaded qid-custom-knowledge.md");
      }
    } catch {
      toast.error("Failed to download knowledge file");
    }
  }

  async function openPreview(which: "complete" | "cheatsheet" | "custom") {
    await ensureLoaded();
    setPreviewWhich((cur) => (cur === which ? null : which));
  }

  const previewContent =
    previewWhich === "complete"
      ? completeText
      : previewWhich === "cheatsheet"
        ? cheatText
        : previewWhich === "custom"
          ? customMarkdown
          : null;

  return (
    <div className="space-y-10">
      {/* Primary two download cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card/70 p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-foreground/80" />
                Complete Knowledge Pack
              </span>
              <Badge variant="muted">Recommended</Badge>
            </div>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              Everything in one <code className="font-mono text-[0.9em] text-foreground">.md</code> file: strict AI rules, all {KNOWLEDGE_STATS.tags} tags &amp; logical tags, design properties, control flow + switch/case patterns, loops, {KNOWLEDGE_STATS.docPages} doc pages, and {KNOWLEDGE_STATS.programs} working <code className="font-mono text-[0.9em] text-foreground">.qid</code> programs.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11.5px] text-muted-foreground">
              <span>{formatBytes(KNOWLEDGE_STATS.complete.bytes)}</span>
              <span>{KNOWLEDGE_STATS.complete.lines.toLocaleString()} lines</span>
              <span>~{KNOWLEDGE_STATS.complete.tokens.toLocaleString()} tokens</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => handleDownload("complete")} disabled={loading}>
              <Download className="h-4 w-4" /> Download .md
            </Button>
            <Button
              variant="outline"
              onClick={() => handleCopy("complete", async () => (await ensureLoaded()).complete)}
              disabled={loading}
            >
              {copiedId === "complete" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedId === "complete" ? "Copied" : "Copy"}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => openPreview("complete")} disabled={loading}>
              <Eye className="h-4 w-4" /> Preview
            </Button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card/50 p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <Zap className="h-4 w-4 text-foreground/80" />
                Compact AI Cheat Sheet
              </span>
              <Badge variant="muted">Low token</Badge>
            </div>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              Fast, compact prompt file ideal for system prompts, Cursor rules, or shorter chat windows. Contains the strict rules, every tag/property/alias/event, and 8 verified base-usage examples.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11.5px] text-muted-foreground">
              <span>{formatBytes(KNOWLEDGE_STATS.cheatsheet.bytes)}</span>
              <span>{KNOWLEDGE_STATS.cheatsheet.lines.toLocaleString()} lines</span>
              <span>~{KNOWLEDGE_STATS.cheatsheet.tokens.toLocaleString()} tokens</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" onClick={() => handleDownload("cheatsheet")} disabled={loading}>
              <Download className="h-4 w-4" /> Download .md
            </Button>
            <Button
              variant="outline"
              onClick={() => handleCopy("cheatsheet", async () => (await ensureLoaded()).cheat)}
              disabled={loading}
            >
              {copiedId === "cheatsheet" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedId === "cheatsheet" ? "Copied" : "Copy"}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => openPreview("cheatsheet")} disabled={loading}>
              <Eye className="h-4 w-4" /> Preview
            </Button>
          </div>
        </div>
      </div>

      {/* Live Markdown Preview */}
      {previewWhich && previewContent !== null && (
        <section className="overflow-hidden rounded-xl border border-border bg-card/50">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2.5">
            <span className="flex items-center gap-2 font-mono text-xs text-foreground">
              <FileText className="h-3.5 w-3.5 text-muted-foreground" />
              {previewWhich === "complete"
                ? "qid-complete-knowledge.md"
                : previewWhich === "cheatsheet"
                  ? "qid-ai-cheatsheet.md"
                  : "qid-custom-knowledge.md"}
            </span>
            <button
              type="button"
              onClick={() => setPreviewWhich(null)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Close preview
            </button>
          </div>
          <pre className="max-h-[420px] overflow-auto bg-background p-4 font-mono text-[12px] leading-relaxed text-foreground/90">
            {previewContent.slice(0, 28000)}
            {previewContent.length > 28000 &&
              `\n\n... (${(previewContent.length - 28000).toLocaleString()} more characters — download the .md file for the full text)`}
          </pre>
        </section>
      )}

      {/* Custom pack builder */}
      <section className="space-y-4 rounded-xl border border-border bg-card/50 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              Custom pack builder
            </h2>
            <p className="text-[13.5px] text-muted-foreground">
              Choose exactly which sections to bundle into your own tailored <code className="font-mono text-[0.9em] text-foreground">.md</code> file.
            </p>
          </div>
          {customStats && (
            <span className="font-mono text-xs text-muted-foreground">
              {formatBytes(customStats.bytes)} · ~{customStats.tokens.toLocaleString()} tokens
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {PACK_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 transition-colors",
                selected[opt.id] ? "border-foreground/30 bg-accent/40" : "border-border bg-background/60 hover:bg-accent/25"
              )}
            >
              <span className="min-w-0">
                <span className="block text-[13px] font-medium text-foreground">{opt.label}</span>
                <span className="block truncate text-[11.5px] text-muted-foreground">{opt.hint}</span>
              </span>
              <Switch
                checked={selected[opt.id]}
                onCheckedChange={(v) => {
                  setSelected((prev) => ({ ...prev, [opt.id]: v }));
                  if (!completeText) void ensureLoaded();
                }}
              />
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button onClick={() => handleDownload("custom")} disabled={loading || !Object.values(selected).some(Boolean)}>
            <Download className="h-4 w-4" /> Download custom .md
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              handleCopy("custom", async () => {
                const loaded = await ensureLoaded();
                const sliced = sliceCompletePack(loaded.complete);
                const order: PackKey[] = ["rules", "examples", "cheatsheet", "reference", "learn", "quinland", "apps", "algorithms"];
                return order.filter((k) => selected[k] && sliced[k]).map((k) => sliced[k]).join("\n\n---\n\n") + "\n";
              })
            }
            disabled={loading || !Object.values(selected).some(Boolean)}
          >
            {copiedId === "custom" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copiedId === "custom" ? "Copied" : "Copy custom .md"}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => openPreview("custom")} disabled={loading}>
            <Eye className="h-4 w-4" /> Preview
          </Button>
        </div>
      </section>

      {/* Starter prompts */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">Ready-to-use AI prompts</h2>
          <p className="text-[13.5px] text-muted-foreground">
            Upload <code className="font-mono text-[0.9em] text-foreground">qid-complete-knowledge.md</code> (or the cheat sheet), then paste one of these prompts.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {STARTER_PROMPTS.map((p) => (
            <div key={p.id} className="flex flex-col justify-between gap-3 rounded-lg border border-border bg-card/50 p-4">
              <div className="space-y-2">
                <div className="text-[13.5px] font-semibold text-foreground">{p.title}</div>
                <p className="text-[12.5px] leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-fit"
                onClick={() => handleCopy(`prompt-${p.id}`, async () => p.text)}
              >
                {copiedId === `prompt-${p.id}` ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedId === `prompt-${p.id}` ? "Copied" : "Copy prompt"}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage map */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">What is covered inside</h2>
          <p className="text-[13.5px] text-muted-foreground">
            Generated automatically from the same docs and programs powering this site — zero drift.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COVERAGE.map(({ label, detail, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className="group flex flex-col gap-1.5 rounded-lg border border-border bg-card/50 p-4 transition-colors hover:bg-accent/50"
            >
              <span className="flex items-center justify-between gap-2 text-[13.5px] font-semibold text-foreground">
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  {label}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-[12.5px] leading-relaxed text-muted-foreground">{detail}</span>
            </Link>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          Direct raw URLs for tools and agents:{" "}
          <a href="/qid-complete-knowledge.md" className="font-mono text-foreground underline underline-offset-4">
            /qid-complete-knowledge.md
          </a>
          ,{" "}
          <a href="/qid-ai-cheatsheet.md" className="font-mono text-foreground underline underline-offset-4">
            /qid-ai-cheatsheet.md
          </a>
          ,{" "}
          <a href="/llms.txt" className="font-mono text-foreground underline underline-offset-4">
            /llms.txt
          </a>
          .
        </p>
      </section>
    </div>
  );
}
