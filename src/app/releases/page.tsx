import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Release Notes — Alpha 2.4 (QID v5 & QuinLand)",
  description:
    "Release notes for QID v5 & QuinLand Alpha 2.4: Chill UI Kit, color-mix(), hsl(), calc(), true vw/vh, exit animations, tooltip, modal, textarea, virtualized list, shared qid_parse.h, and stability fixes.",
  alternates: { canonical: "/releases" },
};

const CHILL_SNIPPET = `button {
    border-radius: pill;
    transition: transform 180ms spring;
    :focus { border: 1px solid #7AA2F7; outline: 2px solid #7AA2F7; outline-offset: 2px; }
}
.heroCard {
    width: calc(50vw - 20px);
    background: color-mix(in srgb, #7AA2F7 25%, #161A24);
    border: 1px solid hsl(220, 28%, 24%);
    text-transform: uppercase;
    text-shadow: 0px 2px 6px rgba(0, 0, 0, 0.45);
}
.modal { enter: fade; exit: pop; exit-ms: 180ms; }`;

export default function ReleasesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "QID v5 & QuinLand Release Notes",
    description: metadata.description,
    url: `${SITE_URL}/releases`,
  };

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-10 lg:px-10">
      <JsonLd data={jsonLd} />
      <header className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="easy">Latest: Alpha 2.4</Badge>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Changelog
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">Release Notes</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Major upgrades to QID (`.qid`), `qidc`, `libqid.a`, Quin Studio preview, and the QuinLand tiling session.
        </p>
      </header>

      <article className="space-y-6 rounded-xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Alpha 2.4 — Chill UI Kit, Exit Motion &amp; Shared Parsers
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
            <span>
              True viewport <code className="font-mono text-xs text-foreground">vw</code>/<code className="font-mono text-xs text-foreground">vh</code> + <code className="font-mono text-xs text-foreground">calc()</code>, <code className="font-mono text-xs text-foreground">rem</code>/<code className="font-mono text-xs text-foreground">em</code> (14px base), <code className="font-mono text-xs text-foreground">color-mix()</code>, <code className="font-mono text-xs text-foreground">hsl()</code>/<code className="font-mono text-xs text-foreground">hsla()</code>, element selectors (<code className="font-mono text-xs text-foreground">button {'{ ... }'}</code>), <code className="font-mono text-xs text-foreground">:focus</code> + non-layout <code className="font-mono text-xs text-foreground">outline</code> rings, <code className="font-mono text-xs text-foreground">text-shadow</code>, <code className="font-mono text-xs text-foreground">text-transform</code>, <code className="font-mono text-xs text-foreground">visibility: hidden</code>, <code className="font-mono text-xs text-foreground">row-gap</code>/<code className="font-mono text-xs text-foreground">column-gap</code>, <code className="font-mono text-xs text-foreground">margin-left: auto</code>, and equal-height grid rows.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="easy" className="mt-0.5 shrink-0">Added</Badge>
            <span>
              Cancelable <code className="font-mono text-xs text-foreground">exit:</code> animations, property-specific <code className="font-mono text-xs text-foreground">transition:</code> masks (<code className="font-mono text-xs text-foreground">color</code>, <code className="font-mono text-xs text-foreground">opacity</code>, <code className="font-mono text-xs text-foreground">transform</code>), <code className="font-mono text-xs text-foreground">tooltip</code> hover dwell pills, <code className="font-mono text-xs text-foreground">&lt;modal&gt;</code> dialogs (backdrop + <code className="font-mono text-xs text-foreground">Escape</code>), <code className="font-mono text-xs text-foreground">&lt;textarea&gt;</code>, virtualized <code className="font-mono text-xs text-foreground">&lt;list&gt;</code> (<code className="font-mono text-xs text-foreground">qid_node_set_list_cb</code>), <code className="font-mono text-xs text-foreground">position: fixed</code>, <code className="font-mono text-xs text-foreground">Tab</code>/<code className="font-mono text-foreground">Shift+Tab</code> nav, and showcase <code className="font-mono text-xs text-foreground">examples/qid-demo/chill_kit.qid</code>.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="expert" className="mt-0.5 shrink-0">Refactor</Badge>
            <span>
              Extracted shared <code className="font-mono text-xs text-foreground">userspace/libqid/qid_parse.h</code>, removing ~565 lines of duplicated value-parsing logic between <code className="font-mono text-xs text-foreground">qidc.c</code> and <code className="font-mono text-xs text-foreground">qid_preview.c</code>.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="hard" className="mt-0.5 shrink-0">Fixed</Badge>
            <span>
              All 6 Critical audit bugs: per-TGID <code className="font-mono text-xs text-foreground">shell_mode</code> event cursors (stopping <code className="font-mono text-xs text-foreground">bar</code>/<code className="font-mono text-xs text-foreground">notifyd</code> stealing events), full <code className="font-mono text-xs text-foreground">shell.json</code> persistence preserving <code className="font-mono text-xs text-foreground">bind</code>/<code className="font-mono text-xs text-foreground">rule</code>, password <code className="font-mono text-xs text-foreground">&lt;input&gt;</code> UB, <code className="font-mono text-xs text-foreground">QID_MAX_CHILD = 32</code>, <code className="font-mono text-xs text-foreground">QID_ID_*</code> hyphen sanitization, and <code className="font-mono text-xs text-foreground">active {'{ color }'}</code> mapping.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="hard" className="mt-0.5 shrink-0">Fixed</Badge>
            <span>
              High/Medium bugs: <code className="font-mono text-xs text-foreground">flex_wrap</code> measure/place mismatch (<code className="font-mono text-xs text-foreground">H17</code>), TGID-scoped layer unregister (<code className="font-mono text-xs text-foreground">H22</code>), preview ternary dynamic colors + <code className="font-mono text-xs text-foreground">QID_NODE_LIST</code> sync (<code className="font-mono text-xs text-foreground">H1</code>), <code className="font-mono text-xs text-foreground">&lt;else&gt;</code> buffer 96→256 bytes (<code className="font-mono text-xs text-foreground">M5</code>), widget text fade (<code className="font-mono text-xs text-foreground">M11</code>), LRU image cache with 3s retry backoff (<code className="font-mono text-xs text-foreground">M13</code>), Ring-3 word-wrap measurement (<code className="font-mono text-xs text-foreground">M16</code>), <code className="font-mono text-xs text-foreground">parse_time_ms()</code> unit handling, and fullscreen ignoring exclusive zones.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Badge variant="muted" className="mt-0.5 shrink-0">Verified</Badge>
            <span>
              Host unit tests (normal + ASan/UBSan), <code className="font-mono text-xs text-foreground">build/host/qidc</code>, <code className="font-mono text-xs text-foreground">libqid.a</code>, 11/11 <code className="font-mono text-xs text-foreground">examples/qid-demo</code> ELFs, <code className="font-mono text-xs text-foreground">r3_ide.elf</code>, and <code className="font-mono text-xs text-foreground">build/quin_kernel.elf</code> under <code className="font-mono text-xs text-foreground">-Wall -Wextra -Werror</code>.
            </span>
          </li>
        </ul>

        <CodeBlock code={CHILL_SNIPPET} lang="qid" filename="chill_kit.qid (excerpt)" showLineNumbers />

        <div className="flex flex-wrap gap-3 pt-1 text-xs">
          <Link href="/logic-lab" className="font-mono text-foreground underline underline-offset-4">
            Open Logic &amp; DSA Lab →
          </Link>
          <Link href="/reference/properties" className="font-mono text-muted-foreground hover:text-foreground underline underline-offset-4">
            Browse Properties →
          </Link>
        </div>
      </article>

      <article className="space-y-4 rounded-xl border border-border bg-card/60 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Alpha 2.2 — Virgl 3D, IPv6, SACK TCP &amp; On-Device LLM
            </h2>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">2026-11-04 · TR-2026-Q4</p>
          </div>
          <Badge variant="muted">Archive</Badge>
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
          <li>VirtIO-GPU 3D (Virgl) + Mesa 24.0.9 OpenGL (71–91 FPS in Quincraft 1.5), RFC 2018 SACK TCP + IPv6, HTTP keep-alive connection pooling.</li>
          <li>PT_INTERP musl ldso dynamic linking, LLVM libc++ C++23, CPython 3.12, Rust target compatibility, and on-device Llama2 15M inference at 498 tok/s.</li>
        </ul>
      </article>
    </div>
  );
}
