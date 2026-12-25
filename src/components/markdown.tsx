import * as React from "react";
import Link from "next/link";
import { Info, Lightbulb, AlertTriangle } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { QidExample } from "@/components/qid-example";
import { IconSearch } from "@/components/icon-search";
import { NameList } from "@/components/name-list";
import { PROGRAMS, sourceOf, nameOf, filesOf } from "@/content/programs";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const CALLOUTS = { tip: [Lightbulb, "Tip"], note: [Info, "Note"], careful: [AlertTriangle, "Careful"] } as const;

/** `code`, **bold** and [links](/somewhere) */
export function inline(text: string): React.ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((t, i) => {
    if (t.startsWith("`")) return <code key={i} className="rounded bg-secondary/70 px-1 py-0.5 font-mono text-[0.88em] text-foreground">{t.slice(1, -1)}</code>;
    if (t.startsWith("**")) return <strong key={i} className="font-medium text-foreground">{t.slice(2, -2)}</strong>;
    const m = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <Link key={i} href={m[2]} className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">{m[1]}</Link>;
    return t;
  });
}

/** The few parts of Markdown the pages in content/ use, and three kinds of code block of our own: qid live, live and list. */
export function Markdown({ text }: { text: string }) {
  const lines = text.replace(/^---\n[\s\S]*?\n---\n/, "").split("\n");
  const out: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    const key = i;
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("```")) {
      const [kind, ...words] = l.slice(3).split(" ");
      const body: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) body.push(lines[i]);
      i++;
      const code = body.join("\n");
      if (kind === "live") {
        const p = PROGRAMS.find((x) => x.id === words[0]);
        if (!p) throw new Error(`there is no program ${words[0]}`);
        out.push(<QidExample key={key} source={sourceOf(p.id)} name={nameOf(p.id)} files={filesOf(p.id)} demo={p.id} />);
      } else if (kind === "icons") out.push(<IconSearch key={key} />);
      else if (kind === "gallery") {
        const cards = body.filter(Boolean).map((r) => r.split(" | ").map((s) => s.trim()) as [string, string, string?]);
        out.push(
          <div key={key} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {cards.map(([src, title, caption]) => (
              <figure key={src} className="overflow-hidden rounded-lg border border-border bg-card/50">
                <a href={src} target="_blank" rel="noopener noreferrer" className="block bg-background/60">
                  <img src={src} alt={title} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-200 hover:scale-[1.015]" />
                </a>
                <figcaption className="space-y-0.5 border-t border-border px-3.5 py-2.5">
                  <div className="text-[13px] font-medium text-foreground">{title}</div>
                  {caption && <div className="text-[12px] leading-relaxed text-muted-foreground">{inline(caption)}</div>}
                </figcaption>
              </figure>
            ))}
          </div>
        );
      } else if (kind === "list") out.push(<NameList key={key} rows={body.filter(Boolean).map((r) => r.split(" | ") as [string, string])} />);
      else if (kind === "qid" && words[0] === "live") out.push(<QidExample key={key} source={code} name={words[1] ?? "try.qid"} />);
      else out.push(<CodeBlock key={key} code={code} lang={kind === "qid" ? "qid" : kind === "bash" ? "bash" : "text"} filename={words[0]} />);
    } else if (l.startsWith("### ")) { out.push(<h3 key={key} id={slug(l.slice(4))} className="pt-3 text-base font-semibold tracking-tight text-foreground">{inline(l.slice(4))}</h3>); i++; }
    else if (l.startsWith("## ")) { out.push(<h2 key={key} id={slug(l.slice(3))} className="pt-7 text-xl font-semibold tracking-tight text-foreground">{inline(l.slice(3))}</h2>); i++; }
    else if (/^(- |\d+\. )/.test(l)) {
      const numbered = /^\d/.test(l);
      const items: string[] = [];
      for (; i < lines.length && lines[i].trim() && !lines[i].startsWith("```"); i++) {
        if (/^(- |\d+\. )/.test(lines[i])) items.push(lines[i].replace(/^(- |\d+\. )/, "")); else items[items.length - 1] += ` ${lines[i].trim()}`;
      }
      const List = numbered ? "ol" : "ul";
      out.push(<List key={key} className={`space-y-1.5 pl-5 text-[14.5px] leading-[1.7] text-muted-foreground marker:text-muted-foreground/60 ${numbered ? "list-decimal" : "list-disc"}`}>{items.map((t, n) => <li key={n}>{inline(t)}</li>)}</List>);
    } else {
      const body: string[] = [];
      for (; i < lines.length && lines[i].trim() && !/^(```|## |### |- )/.test(lines[i]); i++) body.push(lines[i]);
      const t = body.join(" ");
      const img = t.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (img) {
        out.push(
          <figure key={key} className="overflow-hidden rounded-lg border border-border bg-card/50">
            <a href={img[2]} target="_blank" rel="noopener noreferrer" className="block bg-background/60">
              <img src={img[2]} alt={img[1]} className="w-full object-cover" />
            </a>
            {img[1] && <figcaption className="border-t border-border px-3.5 py-2 text-[12px] text-muted-foreground">{img[1]}</figcaption>}
          </figure>
        );
        continue;
      }
      const c = t.match(/^> (tip|note|careful): (.*)$/);
      if (c) {
        const [Icon, label] = CALLOUTS[c[1] as keyof typeof CALLOUTS];
        out.push(
          <div key={key} className="flex gap-3 rounded-lg border border-border bg-card/60 px-4 py-3 text-[13.5px] leading-relaxed text-muted-foreground">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-foreground/70" aria-label={label} />
            <p>{inline(c[2])}</p>
          </div>
        );
      } else out.push(<p key={key} className="text-[14.5px] leading-[1.75] text-muted-foreground">{inline(t)}</p>);
    }
  }
  return <div className="space-y-4">{out}</div>;
}
