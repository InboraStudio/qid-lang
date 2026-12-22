import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Release Notes — Before vs Now (QID v4 → v5 Alpha 2.4)",
  description:
    "See what QID (.qid) had before (v4 / Alpha 2.2) vs what it has now (v5 / Alpha 2.4): color-mix(), hsl(), calc(), true vw/vh, exit animations, tooltip, modal, textarea, virtualized list, shared qid_parse.h, and QuinLand stability fixes.",
  alternates: { canonical: "/releases" },
};

const BEFORE_CODE = `/* QID v4 (Before — Alpha 2.2) */
.hero {
    width: 460px;                      // fixed px only
    background: #161A24;               // hex or named word only
    border: 1px solid #2F3549;
}
.btn {
    border-radius: 999px;              // class required on every button
    animate: 180ms spring;             // mount enter only, no exit
}
// No <modal>, <textarea>, virtualized <list>,
// no tooltip, no :focus ring, no Tab cycling.`;

const NOW_CODE = `/* QID v5 (Now — Alpha 2.4 Chill UI Kit) */
button {                               // element selector!
    border-radius: pill;
    transition: transform 180ms spring;
    :focus { border: 1px solid #7AA2F7; outline: 2px solid #7AA2F7; outline-offset: 2px; }
}
.hero {
    width: calc(50vw - 20px);          // true vw/vh + calc()
    background: color-mix(in srgb, #7AA2F7 25%, #161A24);
    border: 1px solid hsl(220, 28%, 24%);
    text-transform: uppercase;
    text-shadow: 0px 2px 6px rgba(0, 0, 0, 0.45);
}
.modal { enter: fade; exit: pop; exit-ms: 180ms; }
// Plus <modal>, <textarea>, virtualized <list>, tooltip, Tab nav!`;

const BEFORE_NOW_ROWS = [
  {
    area: "Units & Sizing",
    before: "Fixed px and basic % width/height only",
    now: "rem / em (14px base), true vw / vh on nested nodes, calc(50vw - 20px), margin-left: auto, row-gap / column-gap, equal-height grid rows",
  },
  {
    area: "Colors",
    before: "#hex, rgba(), 32 named words, var(--tok), theme.*",
    now: "All previous + color-mix(in srgb, ...) and hsl() / hsla() parsed at compile time",
  },
  {
    area: "Selectors & Focus",
    before: "Class selectors (.card) & hover / active blocks only",
    now: "Top-level element selectors (button { ... }), :focus pseudo-state, non-layout outline / outline-offset rings, Tab / Shift+Tab focus cycling",
  },
  {
    area: "Typography",
    before: "font-size, font-weight, font-family: mono, tracking, wrap, ellipsis",
    now: "All previous + text-shadow, text-transform (upper/lower/cap), line-height multipliers, and accurate Ring-3 word-wrap measurement",
  },
  {
    area: "Overlays & Layout",
    before: "Static/relative/absolute positioning inside parent",
    now: "position: fixed viewport overlays, visibility: hidden, transparent <if>/<else> grid fragments, saturation-boosted frosted glass",
  },
  {
    area: "Motion",
    before: "animate: curves, mount enter: transitions, continuous loop:",
    now: "Cancelable exit: animations (mid-flight reversal), property-specific transition: masks (color, opacity, transform), real-dt border fade",
  },
  {
    area: "Widgets & Controls",
    before: "23 built-in nodes (up to 24 children per node)",
    now: "Added tooltip hover dwell pills, <modal> dialogs (backdrop + Escape), multiline <textarea>, virtualized <list> (qid_node_set_list_cb), QID_MAX_CHILD = 32",
  },
  {
    area: "Compiler Internals",
    before: "Duplicated value parsers in qidc.c and qid_preview.c",
    now: "Single shared userspace/libqid/qid_parse.h removing ~565 lines of duplicated code",
  },
  {
    area: "QuinLand Shell",
    before: "Shared event cursor, partial shell.json saves, fullscreen clipped by bar zone",
    now: "Per-TGID event cursors (no stolen events), full shell.json save preserving bind/rule, TGID-scoped layer unregister, fullscreen ignores exclusive zones",
  },
];

export default function ReleasesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "QID Release Notes — Before vs Now (v4 → v5 Alpha 2.4)",
    description: metadata.description,
    url: `${SITE_URL}/releases`,
  };

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-6 py-10 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="easy">Latest: Alpha 2.4</Badge>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Before vs Now
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">Release Notes</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A clear side-by-side look at what <strong className="font-medium text-foreground">QID (.qid)</strong> had before (<code className="font-mono text-xs">v4 / Alpha 2.2</code>) versus what ships now (<code className="font-mono text-xs">v5 / Alpha 2.4</code>), plus every compiler, runtime, and QuinLand fix.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          What QID had before vs what it has now
        </h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-40">Area</TableHead>
              <TableHead>Before (v4 / Alpha 2.2)</TableHead>
              <TableHead>Now (v5 / Alpha 2.4)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BEFORE_NOW_ROWS.map((r) => (
              <TableRow key={r.area}>
                <TableCell className="font-medium text-foreground">{r.area}</TableCell>
                <TableCell className="text-muted-foreground">{r.before}</TableCell>
                <TableCell className="text-foreground">{r.now}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Code comparison: Before vs Now</h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <CodeBlock code={BEFORE_CODE} lang="qid" filename="before_v4.qid" showLineNumbers />
          <CodeBlock code={NOW_CODE} lang="qid" filename="now_v5_chill_kit.qid" showLineNumbers />
        </div>
      </section>

      <article className="space-y-6 rounded-xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Alpha 2.4 — Full Changelog
            </h2>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              2026-12-23 · QID v5 + QuinLand
            </p>
          </div>
          <Badge variant="medium">Phases 1–4 Shipped</Badge>
        </div>

        <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <li className="flex items-start gap-2.5">
            <Badge variant="easy" className="mt-0.5 shrink-0">Added</Badge>
            <span>True viewport <code className="font-mono text-xs text-foreground">vw</code>/<code className="font-mono text-xs text-foreground">vh</code> + <code className="font-mono text-xs text-foreground">calc()</code>, <code className="font-mono text-xs text-foreground">rem</code>/<code className="font-mono text-xs text-foreground">em</code>, <code className="font-mono text-xs text-foreground">color-mix()</code>, <code className="font-mono text-xs text-foreground">hsl()</code>/<code className="font-mono text-xs text-foreground">hsla()</code>, element selectors, <code className="font-mono text-xs text-foreground">:focus</code> + <code className="font-mono text-xs text-foreground">outline</code>, <code className="font-mono text-xs text-foreground">text-shadow</code>, <code className="font-mono text-xs text-foreground">text-transform</code>, <code className="font-mono text-xs text-foreground">visibility: hidden</code>, <code className="font-mono text-xs text-foreground">row-gap</code>/<code className="font-mono text-xs text-foreground">column-gap</code>, <code className="font-mono text-xs text-foreground">margin-left: auto</code>, and equal-height grid rows.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="easy" className="mt-0.5 shrink-0">Added</Badge>
            <span>Cancelable <code className="font-mono text-xs text-foreground">exit:</code> animations, property-specific <code className="font-mono text-xs text-foreground">transition:</code> masks, <code className="font-mono text-xs text-foreground">tooltip</code> dwell pills, <code className="font-mono text-xs text-foreground">&lt;modal&gt;</code>, <code className="font-mono text-xs text-foreground">&lt;textarea&gt;</code>, virtualized <code className="font-mono text-xs text-foreground">&lt;list&gt;</code>, <code className="font-mono text-xs text-foreground">position: fixed</code>, <code className="font-mono text-xs text-foreground">Tab</code>/<code className="font-mono text-xs text-foreground">Shift+Tab</code> nav, and <code className="font-mono text-xs text-foreground">examples/qid-demo/chill_kit.qid</code>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="expert" className="mt-0.5 shrink-0">Refactor</Badge>
            <span>Extracted shared <code className="font-mono text-xs text-foreground">userspace/libqid/qid_parse.h</code> (~565 lines deduplicated between <code className="font-mono text-xs text-foreground">qidc.c</code> and <code className="font-mono text-xs text-foreground">qid_preview.c</code>).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="hard" className="mt-0.5 shrink-0">Fixed</Badge>
            <span>6 Critical audit bugs: per-TGID event cursors, full <code className="font-mono text-xs text-foreground">shell.json</code> persistence, password <code className="font-mono text-xs text-foreground">&lt;input&gt;</code> UB, <code className="font-mono text-xs text-foreground">QID_MAX_CHILD = 32</code>, <code className="font-mono text-xs text-foreground">QID_ID_*</code> hyphen sanitization, and <code className="font-mono text-xs text-foreground">active {'{ color }'}</code> mapping — plus <code className="font-mono text-xs text-foreground">H1</code>, <code className="font-mono text-xs text-foreground">H17</code>, <code className="font-mono text-xs text-foreground">H22</code>, <code className="font-mono text-xs text-foreground">M5</code>, <code className="font-mono text-xs text-foreground">M11</code>, <code className="font-mono text-xs text-foreground">M13</code>, <code className="font-mono text-xs text-foreground">M16</code>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="muted" className="mt-0.5 shrink-0">Verified</Badge>
            <span>Host unit tests (normal + ASan/UBSan), <code className="font-mono text-xs text-foreground">build/host/qidc</code>, <code className="font-mono text-xs text-foreground">libqid.a</code>, 11/11 <code className="font-mono text-xs text-foreground">examples/qid-demo</code> ELFs, <code className="font-mono text-xs text-foreground">r3_ide.elf</code>, and <code className="font-mono text-xs text-foreground">build/quin_kernel.elf</code> under <code className="font-mono text-xs text-foreground">-Wall -Wextra -Werror</code>.</span>
          </li>
        </ul>

        <div className="flex flex-wrap gap-4 pt-1 text-xs">
          <Link href="/logic-lab" className="font-mono text-foreground underline underline-offset-4">
            Open Logic &amp; DSA Lab (21 previews) →
          </Link>
          <Link href="/reference" className="font-mono text-muted-foreground underline underline-offset-4 hover:text-foreground">
            Browse Language Reference →
          </Link>
        </div>
      </article>

      <article className="space-y-3 rounded-xl border border-border bg-card/60 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Alpha 2.2 — Baseline (What QID &amp; Quin OS Started With)
            </h2>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">2026-11-04 · TR-2026-Q4</p>
          </div>
          <Badge variant="muted">Archive</Badge>
        </div>
        <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
          <li>QID v4 declarative UI (CSS-block, JSX, Hybrid), 23 native nodes, 29 vector icons, 8 Z-buffered 3D primitives, damped spring motion, single-file OS stdlib, and QuinLand shell layers.</li>
          <li>VirtIO-GPU 3D (Virgl) + Mesa 24.0.9 OpenGL (71–91 FPS in Quincraft 1.5), dual-stack IPv6 + RFC 2018 SACK TCP, dynamic linking, CPython 3.12, Rust, and Llama2 15M @ 498 tok/s.</li>
        </ul>
      </article>
    </div>
  );
}
