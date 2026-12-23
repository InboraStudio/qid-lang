"use client";

import * as React from "react";
import { Copy, Check, Download, RotateCcw, Link2, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { PROGRAMS, sourceOf, nameOf, filesOf } from "@/content/programs";
import { QidLive } from "@/components/qid-live";
import { highlightLine } from "@/components/code-block";
import { Button } from "@/components/ui/button";
import { pack, unpack } from "@/lib/share";
import type { QidProblem } from "@/lib/qid-engine";
import { cn } from "@/lib/utils";

const GROUPS = ["Apps", "Quinland", "Algorithms"] as const;
const TYPE = "m-0 whitespace-pre p-3.5 font-mono text-[12.5px] leading-[20px] tracking-normal";
const MINE = "";

export function PlaygroundView({ demo }: { demo?: string }) {
  const [id, setId] = React.useState(PROGRAMS.some((p) => p.id === demo) ? demo! : PROGRAMS[0].id);
  const [code, setCode] = React.useState(sourceOf(id));
  const [running, setRunning] = React.useState(code);
  const [problems, setProblems] = React.useState<QidProblem[]>([]);
  const [said, setSaid] = React.useState<string[]>([]);
  const [other, setOther] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);
  const area = React.useRef<HTMLTextAreaElement>(null);
  const files = React.useMemo(() => (id === MINE ? {} : filesOf(id)), [id]);
  const program = PROGRAMS.find((p) => p.id === id);
  const name = id === MINE ? "shared.qid" : nameOf(id);

  // A shared program is in the part of the address after #.
  React.useEffect(() => {
    const read = () => {
      const m = window.location.hash.match(/^#code=(.+)$/);
      const text = m && unpack(m[1]);
      if (text) { setId(MINE); setCode(text); setRunning(text); setSaid([]); setOther(null); }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // It starts again a moment after the last key.
  React.useEffect(() => {
    if (code === running) return;
    const t = window.setTimeout(() => { setSaid([]); setRunning(code); }, 350);
    return () => window.clearTimeout(t);
  }, [code, running]);

  const say = React.useCallback((l: string) => setSaid((s) => [...s.slice(-60), l]), []);

  const choose = (next: string) => {
    const text = sourceOf(next);
    setId(next); setCode(text); setRunning(text); setSaid([]); setProblems([]); setOther(null);
    window.history.replaceState(null, "", `/playground?demo=${next}`);
  };
  const jump = (p: QidProblem) => {
    const a = area.current;
    if (!a || (p.file && p.file !== name)) return;
    const at = code.split("\n").slice(0, p.line - 1).reduce((n, l) => n + l.length + 1, 0) + Math.max(0, p.col - 1);
    setOther(null);
    a.focus();
    a.setSelectionRange(at, at);
    a.parentElement?.parentElement?.scrollTo({ top: Math.max(0, (p.line - 6) * 20) });
  };
  const clip = async (text: string, what: string) => {
    try { await navigator.clipboard.writeText(text); toast.success(what); return true; } catch { toast.error("The clipboard could not be used"); return false; }
  };
  const share = async () => {
    // What it brings in with `use` has to come along, so it goes into the same text.
    const whole = Object.values(files).reduce((t, f) => `${t}\n${f}`, code).replace(/^use "[^"]+"\n+/gm, "");
    const hash = `#code=${pack(whole)}`;
    await clip(`${window.location.origin}/playground${hash}`, "The link is on your clipboard");
  };
  const download = () => {
    for (const [n, t] of [[name, code], ...Object.entries(files)]) {
      const url = URL.createObjectURL(new Blob([t], { type: "text/plain" }));
      const a = Object.assign(document.createElement("a"), { href: url, download: n });
      a.click();
      URL.revokeObjectURL(url);
    }
  };
  const type = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const a = e.currentTarget;
    const put = (t: string) => { e.preventDefault(); a.setRangeText(t, a.selectionStart, a.selectionEnd, "end"); setCode(a.value); };
    if (e.key === "Tab" && !e.shiftKey) put("    ");
    if (e.key === "Enter") {
      const line = code.slice(code.lastIndexOf("\n", a.selectionStart - 1) + 1, a.selectionStart);
      put("\n" + (line.match(/^\s*/)?.[0] ?? "") + (/[{([>]\s*$/.test(line) && !/<\/|\/>/.test(line) ? "    " : ""));
    }
  };

  const shown = other ? files[other] : code;
  const lines = shown.split("\n");
  const wrong = new Set(other ? [] : problems.filter((p) => !p.file || p.file === name).map((p) => p.line));
  const changed = program ? code !== sourceOf(id) : false;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex min-w-0 items-center gap-2 text-[13px] text-muted-foreground">
          Program
          <select value={id} onChange={(e) => choose(e.target.value)} className="h-8 min-w-0 rounded-md border border-border bg-card px-2 text-[13px] text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {id === MINE && <option value={MINE}>Shared with a link</option>}
            {GROUPS.map((g) => <optgroup key={g} label={g}>{PROGRAMS.filter((p) => p.group === g).map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</optgroup>)}
          </select>
        </label>
        <div className="ml-auto flex flex-wrap gap-2">
          {changed && <Button variant="ghost" size="sm" onClick={() => choose(id)}><RotateCcw className="h-3.5 w-3.5" /> Undo all</Button>}
          <Button variant="outline" size="sm" onClick={async () => { if (await clip(code, "Copied")) { setCopied(true); window.setTimeout(() => setCopied(false), 1500); } }}>
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy
          </Button>
          <Button variant="outline" size="sm" onClick={download}><Download className="h-3.5 w-3.5" /> Download</Button>
          <Button variant="default" size="sm" onClick={share}><Link2 className="h-3.5 w-3.5" /> Share</Button>
        </div>
      </div>
      {program && <p className="text-[13.5px] text-muted-foreground">{program.summary}</p>}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <section className="min-w-0 overflow-hidden rounded-lg border border-border bg-[#f6f5f2] dark:bg-[#09090b]" aria-label="The program">
          <div className="flex items-center gap-1 border-b border-border/80 bg-[#efede8] px-2 py-1.5 dark:bg-[#0d0d10]">
            {[name, ...Object.keys(files)].map((f) => {
              const here = f === (other ?? name);
              return <button key={f} type="button" onClick={() => setOther(f === name ? null : f)} className={cn("rounded px-2 py-1 font-mono text-[11.5px]", here ? "bg-background text-foreground" : "text-muted-foreground hover:text-foreground")}>{f}</button>;
            })}
            {other && <span className="ml-auto pr-1.5 text-[11.5px] text-muted-foreground">read only</span>}
          </div>
          <div className="h-[420px] overflow-auto xl:h-[620px]">
            <div className="flex min-h-full min-w-max">
              <div aria-hidden className="sticky left-0 z-10 shrink-0 select-none bg-[#f6f5f2] py-3.5 pl-3 pr-1 text-right font-mono text-[11px] leading-[20px] text-zinc-400 dark:bg-[#09090b] dark:text-zinc-600">
                {lines.map((_, i) => <div key={i} className={wrong.has(i + 1) ? "font-semibold text-destructive dark:text-red-400" : ""}>{i + 1}</div>)}
              </div>
              <div className="relative flex-1">
                <pre aria-hidden={!other} className={cn(TYPE, "text-[#27272a] dark:text-[#d4d4d8]")}>
                  {lines.map((l, i) => <div key={i} className={cn("h-[20px]", wrong.has(i + 1) && "bg-destructive/10")}>{highlightLine(l, "qid")}</div>)}
                </pre>
                {!other && (
                  <textarea
                    ref={area}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={type}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    wrap="off"
                    aria-label="The program, in .qid"
                    className={cn(TYPE, "absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent text-transparent caret-foreground focus:outline-none")}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="min-w-0 space-y-3" aria-label="The program, running">
          <div className="qid-dots rounded-lg border border-border bg-card/50 p-3">
            <QidLive source={running} name={name} files={files} onSay={say} onProblems={setProblems} />
          </div>
          {problems.length > 0 && (
            <div className="divide-y divide-border rounded-lg border border-border bg-card" role="status">
              {problems.slice(0, 8).map((p, i) => (
                <button key={i} type="button" onClick={() => jump(p)} className="flex w-full items-start gap-2 px-3 py-2 text-left text-[12.5px] hover:bg-accent/50">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive dark:text-red-400" />
                  <span className="shrink-0 font-mono text-[11.5px] leading-[1.6] text-muted-foreground">{p.file && p.file !== name ? `${p.file}:` : ""}{p.line}:{p.col}</span>
                  <span>{p.message}</span>
                </button>
              ))}
              {running !== code || <p className="px-3 py-2 text-[12px] text-muted-foreground">The picture is from the last version that worked. It starts again when this is put right.</p>}
            </div>
          )}
          <div className="rounded-lg border border-border bg-card">
            <div className="border-b border-border px-3 py-1.5 text-[12px] text-muted-foreground">What it printed and asked for</div>
            <div className="h-24 overflow-auto px-3 py-2 font-mono text-[12px] leading-relaxed text-muted-foreground">
              {said.length ? said.map((l, i) => <div key={i}>{l}</div>) : "Nothing yet. print(value) writes here."}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
