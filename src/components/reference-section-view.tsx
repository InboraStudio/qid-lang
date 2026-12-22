"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Lightbulb, ArrowUpRight, Copy, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import {
  STYLE_PROPERTIES,
  NAMED_COLORS,
  THEME_TOKENS,
  NODE_KINDS,
  VECTOR_ICONS,
  PRIMITIVES_3D,
  MOTION_SPEC,
  BUILTINS,
  CLI_COMMANDS,
} from "@/content/reference";
import { PROP_GUIDES, NODE_GUIDES, BUILTIN_GUIDES } from "@/content/reference-guides";
import { REF_SECTIONS, type RefSectionSlug } from "@/content/reference-sections";
import { QidVectorIcon } from "@/components/qid-live-runner";
import {
  CurveMiniPreview,
  EnterPreviewStrip,
  LoopPreviewStrip,
  NodeMiniPreview,
  Primitive3DMiniPreview,
  PropertyMiniPreview,
} from "@/components/reference-previews";
import { CodeBlock } from "@/components/code-block";
import { Input } from "@/components/ui/controls";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function ItemCard({
  header,
  meta,
  description,
  preview,
  example,
  exampleLang = "qid",
  tip,
  playgroundHref,
}: {
  header: React.ReactNode;
  meta?: React.ReactNode;
  description: string;
  preview?: React.ReactNode;
  example?: string;
  exampleLang?: "qid" | "c" | "bash";
  tip?: string;
  playgroundHref?: string;
}) {
  return (
    <article className="space-y-3 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">{header}</div>
          <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
        {meta}
      </div>

      {preview}
      {example && <CodeBlock code={example} lang={exampleLang} />}

      {(tip || playgroundHref) && (
        <div className="flex flex-wrap items-start justify-between gap-3 pt-0.5">
          {tip && (
            <div className="flex max-w-2xl items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8a6627] dark:text-[#c9ab78]" />
              <span>
                <strong className="font-medium text-foreground">Tip: </strong>
                {tip}
              </span>
            </div>
          )}
          {playgroundHref && (
            <Link
              href={playgroundHref}
              className="inline-flex items-center gap-1 rounded border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-foreground transition-colors hover:bg-accent"
            >
              Try in Playground <ArrowUpRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      )}
    </article>
  );
}

function groupBy<T>(items: T[], keyFn: (item: T) => string): [string, T[]][] {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = keyFn(item);
    const list = map.get(k) || [];
    list.push(item);
    map.set(k, list);
  }
  return Array.from(map.entries());
}

export function ReferenceSectionView({
  section,
  initialQuery = "",
}: {
  section: RefSectionSlug;
  initialQuery?: string;
}) {
  const [query, setQuery] = React.useState(initialQuery);
  const [selectedIcon, setSelectedIcon] = React.useState("terminal");
  const q = query.trim().toLowerCase();

  const metaIdx = REF_SECTIONS.findIndex((s) => s.slug === section);
  const meta = REF_SECTIONS[metaIdx];
  const prev = metaIdx > 0 ? REF_SECTIONS[metaIdx - 1] : undefined;
  const next = metaIdx < REF_SECTIONS.length - 1 ? REF_SECTIONS[metaIdx + 1] : undefined;

  let groupAnchors: string[] = [];
  let content: React.ReactNode = null;

  if (section === "properties") {
    const filtered = STYLE_PROPERTIES.filter(
      (p) =>
        !q ||
        p.property.toLowerCase().includes(q) ||
        (p.aliases || "").toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.notes.toLowerCase().includes(q)
    );
    const groups = groupBy(filtered, (p) => p.category);
    groupAnchors = groups.map(([g]) => g);
    content = groups.map(([groupName, items]) => (
      <section key={groupName} id={`group-${groupName.toLowerCase()}`} className="scroll-mt-20 space-y-3">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-lg font-semibold tracking-tight">{groupName}</h2>
          <Badge variant="muted">{items.length}</Badge>
        </div>
        <div className="grid grid-cols-1 gap-3.5">
          {items.map((p) => {
            const guide = PROP_GUIDES[p.property];
            return (
              <ItemCard
                key={p.property}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{p.property}</code>
                    {p.aliases && <span className="font-mono text-[10px] text-muted-foreground">aka {p.aliases}</span>}
                    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-[#2f5578] dark:text-[#93b0cb]">
                      {p.values}
                    </code>
                  </>
                }
                meta={<Badge variant="muted">{p.category}</Badge>}
                description={p.notes}
                preview={<PropertyMiniPreview property={p.property} />}
                example={guide?.example}
                tip={guide?.tip}
                playgroundHref="/playground?demo=v5-showcase"
              />
            );
          })}
        </div>
      </section>
    ));
  } else if (section === "nodes") {
    const filtered = NODE_KINDS.filter(
      (n) =>
        !q ||
        n.kind.toLowerCase().includes(q) ||
        n.tags.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q) ||
        n.group.toLowerCase().includes(q)
    );
    const groups = groupBy(filtered, (n) => n.group);
    groupAnchors = groups.map(([g]) => g);
    content = groups.map(([groupName, items]) => (
      <section key={groupName} id={`group-${groupName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="scroll-mt-20 space-y-3">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-lg font-semibold tracking-tight">{groupName}</h2>
          <Badge variant="muted">{items.length}</Badge>
        </div>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((n) => {
            const guide = NODE_GUIDES[n.kind];
            return (
              <ItemCard
                key={n.enumName}
                header={
                  <>
                    <span className="text-sm font-semibold text-foreground">{n.kind}</span>
                    <code className="font-mono text-[11px] text-[#7a5724] dark:text-[#d8c19a]">{n.tags}</code>
                  </>
                }
                meta={<code className="font-mono text-[9px] text-muted-foreground">{n.enumName}</code>}
                description={n.description}
                preview={<NodeMiniPreview kind={n.kind} />}
                example={guide?.example}
                tip={guide?.tip}
                playgroundHref={n.kind === "Scene3D" ? "/playground?demo=scene3d" : "/playground?demo=v5-showcase"}
              />
            );
          })}
        </div>
      </section>
    ));
  } else if (section === "colors") {
    const neutrals = NAMED_COLORS.filter((c) =>
      ["white", "silver", "ice", "cream", "black", "midnight", "obsidian", "charcoal", "navy", "graphite", "slate", "gray / grey"].includes(c.name)
    ).filter((c) => !q || c.name.toLowerCase().includes(q) || c.hex.toLowerCase().includes(q));
    const accents = NAMED_COLORS.filter(
      (c) => !["white", "silver", "ice", "cream", "black", "midnight", "obsidian", "charcoal", "navy", "graphite", "slate", "gray / grey"].includes(c.name)
    ).filter((c) => !q || c.name.toLowerCase().includes(q) || c.hex.toLowerCase().includes(q));

    groupAnchors = ["Theme Tokens", "Neutrals & Surfaces", "Accents & Status"];
    content = (
      <>
        <section id="group-theme-tokens" className="scroll-mt-20 space-y-3">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h2 className="text-lg font-semibold tracking-tight">Live OS Theme Tokens</h2>
            <Badge variant="muted">{THEME_TOKENS.length}</Badge>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {THEME_TOKENS.map((t) => (
              <ItemCard
                key={t.token}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{t.token}</code>
                    <code className="font-mono text-[10px] text-muted-foreground">{t.enumName}</code>
                  </>
                }
                description={t.role}
                example={`.card { background: ${t.token}; }`}
              />
            ))}
          </div>
        </section>

        {[
          { id: "neutrals-surfaces", title: "Neutrals & Surfaces", list: neutrals },
          { id: "accents-status", title: "Accents & Status", list: accents },
        ].map((grp) => (
          <section key={grp.id} id={`group-${grp.id}`} className="scroll-mt-20 space-y-3">
            <div className="flex items-center justify-between border-b border-border pb-2">
              <h2 className="text-lg font-semibold tracking-tight">{grp.title}</h2>
              <Badge variant="muted">{grp.list.length}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {grp.list.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(c.hex);
                    toast.success(`Copied ${c.hex} (${c.name})`);
                  }}
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card p-2.5 text-left transition-colors hover:border-foreground/25 hover:bg-accent/50"
                >
                  <span
                    className="h-8 w-8 shrink-0 rounded-md border border-border"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-medium text-foreground">{c.name}</div>
                    <div className="font-mono text-[10px] text-muted-foreground">{c.hex}</div>
                  </div>
                  <Copy className="h-3 w-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </section>
        ))}

        <CodeBlock
          code={`// Use friendly color names or hex anywhere:\n<card bg="obsidian" border="1px solid slate">\n    <heading color="ice">Calm Contrast</heading>\n    <badge bg="charcoal" color="mint">READY</badge>\n</card>`}
          lang="qid"
          filename="colors.qid"
        />
      </>
    );
  } else if (section === "motion") {
    groupAnchors = ["Animation Curves", "Entrances & Loops", "3D Primitives"];
    content = (
      <>
        <section id="group-animation-curves" className="scroll-mt-20 space-y-3">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h2 className="text-lg font-semibold tracking-tight">Animation Curves</h2>
            <Badge variant="muted">{MOTION_SPEC.curves.length}</Badge>
          </div>
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {MOTION_SPEC.curves.map((c) => (
              <ItemCard
                key={c.name}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{c.name}</code>
                    <code className="font-mono text-[10px] text-muted-foreground">{c.enumName}</code>
                  </>
                }
                description={c.feel}
                preview={<CurveMiniPreview curve={c.name} />}
                example={`.panel { animate: ${c.name === "spring" || c.name === "bouncy" ? "320ms" : "220ms"} ${c.name}; }`}
              />
            ))}
          </div>
        </section>

        <section id="group-entrances-loops" className="scroll-mt-20 space-y-3">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h2 className="text-lg font-semibold tracking-tight">Entrances & Ambient Loops</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-lg border border-border bg-card p-4">
              <h3 className="text-sm font-semibold">Entrance Transitions (`enter:`)</h3>
              <EnterPreviewStrip />
              <CodeBlock code={`.card { enter: slide-up; enter-speed: 280ms; delay: 60ms; }`} lang="qid" />
            </div>
            <div className="space-y-3 rounded-lg border border-border bg-card p-4">
              <h3 className="text-sm font-semibold">Continuous Loops (`loop:`)</h3>
              <LoopPreviewStrip />
              <CodeBlock code={`.live-dot { loop: pulse; loop-speed: 1800ms; }`} lang="qid" />
            </div>
          </div>
        </section>

        <section id="group-3d-primitives" className="scroll-mt-20 space-y-3">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h2 className="text-lg font-semibold tracking-tight">3D Primitives (`&lt;scene3d&gt;`)</h2>
            <Badge variant="muted">{PRIMITIVES_3D.length}</Badge>
          </div>
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {PRIMITIVES_3D.map((s) => (
              <ItemCard
                key={s.enumName}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">&lt;{s.shape} /&gt;</code>
                    <span className="font-mono text-[10px] text-muted-foreground">aka {s.aliases}</span>
                  </>
                }
                meta={<code className="font-mono text-[9px] text-[#2f5578] dark:text-[#93b0cb]">{s.enumName}</code>}
                description={`Props: ${s.props}`}
                preview={<Primitive3DMiniPreview shape={s.shape} />}
                example={`<scene3d grid={true} autoOrbit={true}>\n    <${s.shape} color="#c89b54" size="1.0" spin="18, 36, 0" metal="0.75" />\n</scene3d>`}
                playgroundHref="/playground?demo=scene3d"
              />
            ))}
          </div>
        </section>
      </>
    );
  } else if (section === "icons") {
    const filtered = VECTOR_ICONS.filter((ic) => !q || ic.includes(q));
    content = (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background">
              <QidVectorIcon name={selectedIcon} className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <div className="font-mono text-sm font-semibold text-foreground">{selectedIcon}</div>
              <div className="text-xs text-muted-foreground">Click any glyph to preview and copy its tag.</div>
            </div>
          </div>
          <CodeBlock
            code={`<icon name="${selectedIcon}" size="16px" color="var(--accent)" />`}
            lang="qid"
            className="w-full sm:w-auto sm:min-w-[360px]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
          {filtered.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                setSelectedIcon(name);
                const snippet = `<icon name="${name}" size="16px" />`;
                navigator.clipboard?.writeText(snippet);
                toast.success(`Copied ${snippet}`);
              }}
              className={cn(
                "flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors",
                selectedIcon === name
                  ? "border-foreground/30 bg-accent text-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              )}
            >
              <QidVectorIcon name={name} className="h-4 w-4 shrink-0" />
              <span className="truncate font-mono text-[11px]">{name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  } else if (section === "builtins") {
    const filtered = BUILTINS.filter(
      (b) =>
        !q ||
        b.signature.toLowerCase().includes(q) ||
        b.group.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
    );
    const groups = groupBy(filtered, (b) => b.group);
    groupAnchors = groups.map(([g]) => g);
    content = groups.map(([groupName, items]) => (
      <section key={groupName} id={`group-${groupName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="scroll-mt-20 space-y-3">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-lg font-semibold tracking-tight">{groupName}</h2>
          <Badge variant="muted">{items.length}</Badge>
        </div>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((b) => {
            const guide = BUILTIN_GUIDES[b.signature];
            return (
              <ItemCard
                key={b.signature}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{b.signature}</code>
                    <code className="font-mono text-[10px] text-[#2f5578] dark:text-[#93b0cb]">→ {b.mapsTo}</code>
                  </>
                }
                description={b.description}
                example={guide?.example}
                tip={guide?.tip}
                playgroundHref="/playground?demo=notes-app"
              />
            );
          })}
        </div>
      </section>
    ));
  } else if (section === "cli") {
    const filtered = CLI_COMMANDS.filter(
      (c) => !q || c.cmd.toLowerCase().includes(q) || c.purpose.toLowerCase().includes(q)
    );
    const groups = groupBy(filtered, (c) =>
      c.cmd.startsWith("qidc")
        ? "qidc Compiler"
        : c.cmd.startsWith("qctl")
        ? "qctl shell"
        : "Packaging"
    );
    groupAnchors = groups.map(([g]) => g);
    content = groups.map(([groupName, items]) => (
      <section key={groupName} id={`group-${groupName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="scroll-mt-20 space-y-3">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h2 className="text-lg font-semibold tracking-tight">{groupName}</h2>
          <Badge variant="muted">{items.length}</Badge>
        </div>
        <div className="space-y-3">
          {items.map((c) => (
            <ItemCard
              key={c.cmd}
              header={<code className="font-mono text-xs font-semibold text-foreground">{c.cmd}</code>}
              description={c.purpose}
              example={`$ ${c.cmd}`}
              exampleLang="bash"
            />
          ))}
        </div>
      </section>
    ));
  }

  return (
    <div className="space-y-8">
      <nav className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">QID</Link>
        <span>/</span>
        <Link href="/reference" className="hover:text-foreground">Reference</Link>
        <span>/</span>
        <span className="text-foreground">{meta.title}</span>
      </nav>

      <header className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="subtle">{meta.count}</Badge>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Language Reference
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">{meta.title}</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{meta.desc}</p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {section !== "motion" && (
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Filter ${meta.title.toLowerCase()}...`}
              className="pl-9"
            />
          </div>
        )}
        {groupAnchors.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {groupAnchors.map((g) => (
              <a
                key={g}
                href={`#group-${g.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="rounded-md border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {g}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-10">{content}</div>

      <div className="grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/reference/${prev.slug}`}
            className="flex items-center gap-3 rounded-lg border border-border bg-card/60 p-4 transition-colors hover:bg-accent/50"
          >
            <ChevronLeft className="h-4 w-4 shrink-0 text-muted-foreground" />
            <div>
              <div className="font-mono text-[10px] uppercase text-muted-foreground">Previous</div>
              <div className="text-sm font-medium text-foreground">{prev.title}</div>
            </div>
          </Link>
        ) : <div />}
        {next && (
          <Link
            href={`/reference/${next.slug}`}
            className="flex items-center justify-end gap-3 rounded-lg border border-border bg-card/60 p-4 text-right transition-colors hover:bg-accent/50"
          >
            <div>
              <div className="font-mono text-[10px] uppercase text-muted-foreground">Next</div>
              <div className="text-sm font-medium text-foreground">{next.title}</div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        )}
      </div>
    </div>
  );
}
