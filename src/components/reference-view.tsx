"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ChevronDown, Lightbulb, ArrowUpRight, Copy } from "lucide-react";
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
import { QidVectorIcon } from "@/components/qid-live-runner";
import { CodeBlock } from "@/components/code-block";
import { Input } from "@/components/ui/controls";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/disclosure";
import { cn } from "@/lib/utils";

function ExpandCard({
  header,
  meta,
  description,
  example,
  exampleLang = "qid",
  tip,
  playgroundHref,
  defaultOpen = false,
}: {
  header: React.ReactNode;
  meta?: React.ReactNode;
  description: string;
  example?: string;
  exampleLang?: "qid" | "c" | "bash";
  tip?: string;
  playgroundHref?: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-foreground/20">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-start justify-between gap-4 px-4 py-3 text-left"
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">{header}</div>
          <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2 pt-0.5">
          {meta}
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </div>
      </button>

      {open && (
        <div className="space-y-3 border-t border-border/80 bg-background/40 px-4 py-3.5">
          {example && <CodeBlock code={example} lang={exampleLang} />}
          <div className="flex flex-wrap items-start justify-between gap-3">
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
                className="inline-flex items-center gap-1 rounded border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-foreground transition-colors hover:bg-accent"
              >
                Try in Playground <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ReferenceView({
  initialTab = "props",
  initialQuery = "",
}: {
  initialTab?: string;
  initialQuery?: string;
}) {
  const [query, setQuery] = React.useState(initialQuery);
  const [selectedIcon, setSelectedIcon] = React.useState<string>("terminal");
  const q = query.trim().toLowerCase();

  const propsFiltered = STYLE_PROPERTIES.filter(
    (p) =>
      !q ||
      p.property.toLowerCase().includes(q) ||
      (p.aliases || "").toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.notes.toLowerCase().includes(q)
  );
  const nodesFiltered = NODE_KINDS.filter(
    (n) =>
      !q ||
      n.kind.toLowerCase().includes(q) ||
      n.tags.toLowerCase().includes(q) ||
      n.description.toLowerCase().includes(q) ||
      n.enumName.toLowerCase().includes(q)
  );
  const colorsFiltered = NAMED_COLORS.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.hex.toLowerCase().includes(q)
  );
  const builtinsFiltered = BUILTINS.filter(
    (b) =>
      !q ||
      b.signature.toLowerCase().includes(q) ||
      b.group.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q)
  );
  const iconsFiltered = VECTOR_ICONS.filter((ic) => !q || ic.includes(q));
  const cliFiltered = CLI_COMMANDS.filter(
    (c) => !q || c.cmd.toLowerCase().includes(q) || c.purpose.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter properties, nodes, colors, built-ins, CLI..."
            className="pl-9"
          />
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">
          Click any item to expand its example & pro tip
        </span>
      </div>

      <Tabs defaultValue={initialTab}>
        <TabsList className="h-auto flex-wrap justify-start gap-1.5 bg-transparent p-0 border-0">
          {[
            { id: "props", label: `Properties (${propsFiltered.length})` },
            { id: "nodes", label: `Nodes (${nodesFiltered.length})` },
            { id: "colors", label: `Colors & Tokens (${colorsFiltered.length})` },
            { id: "motion", label: "Motion & 3D" },
            { id: "icons", label: `Icons (${iconsFiltered.length})` },
            { id: "builtins", label: `Built-ins (${builtinsFiltered.length})` },
            { id: "cli", label: `CLI (${cliFiltered.length})` },
          ].map((t) => (
            <TabsTrigger
              key={t.id}
              value={t.id}
              className="border border-border bg-card px-3 py-1.5 data-[state=active]:border-foreground/30 data-[state=active]:bg-accent"
            >
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="props" className="space-y-2.5">
          {propsFiltered.map((p, idx) => {
            const guide = PROP_GUIDES[p.property];
            return (
              <ExpandCard
                key={p.property}
                defaultOpen={idx === 0 && !q}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{p.property}</code>
                    {p.aliases && (
                      <span className="font-mono text-[10px] text-muted-foreground">
                        aka {p.aliases}
                      </span>
                    )}
                    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-[#2f5578] dark:text-[#93b0cb]">
                      {p.values}
                    </code>
                  </>
                }
                meta={<Badge variant="muted">{p.category}</Badge>}
                description={p.notes}
                example={guide?.example}
                tip={guide?.tip}
                playgroundHref="/playground?demo=v5-showcase"
              />
            );
          })}
        </TabsContent>

        <TabsContent value="nodes" className="space-y-2.5">
          {nodesFiltered.map((n, idx) => {
            const guide = NODE_GUIDES[n.kind];
            return (
              <ExpandCard
                key={n.enumName}
                defaultOpen={idx === 0 && !q}
                header={
                  <>
                    <span className="text-sm font-semibold text-foreground">{n.kind}</span>
                    <code className="font-mono text-[11px] text-[#7a5724] dark:text-[#d8c19a]">{n.tags}</code>
                    <code className="font-mono text-[10px] text-muted-foreground">{n.enumName}</code>
                  </>
                }
                meta={<Badge variant="muted">{n.group}</Badge>}
                description={n.description}
                example={guide?.example}
                tip={guide?.tip}
                playgroundHref={n.kind === "Scene3D" ? "/playground?demo=scene3d" : "/playground?demo=v5-showcase"}
              />
            );
          })}
        </TabsContent>

        <TabsContent value="colors" className="space-y-6">
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-semibold">Live OS Theme Tokens (9)</h3>
              <span className="text-xs text-muted-foreground">
                Follow light/dark mode automatically at runtime
              </span>
            </div>
            {THEME_TOKENS.map((t, idx) => (
              <ExpandCard
                key={t.token}
                defaultOpen={idx === 0}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{t.token}</code>
                    <code className="font-mono text-[10px] text-muted-foreground">{t.enumName}</code>
                  </>
                }
                description={t.role}
                example={`.card {\n    background: ${t.token};\n    border: 1px solid theme.border;\n}`}
                tip="Unlike static var(--bg) tokens, theme.* updates live whenever the user flips Quin OS appearance mode."
              />
            ))}
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-semibold">Built-in Friendly Color Words ({colorsFiltered.length})</h3>
              <span className="text-xs text-muted-foreground">Click any swatch to copy hex</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {colorsFiltered.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(c.hex);
                    toast.success(`Copied ${c.hex} — use "${c.name.split(" ")[0]}" or "${c.hex}"`);
                  }}
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card p-2.5 text-left transition-colors hover:border-foreground/25 hover:bg-accent/50"
                >
                  <span
                    className="h-8 w-8 shrink-0 rounded-md border border-white/10"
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
            <CodeBlock
              code={`// Use friendly names anywhere a color is expected:\n<card bg="obsidian" border="1px solid slate">\n    <heading color="ice">Calm Contrast</heading>\n    <badge bg="charcoal" color="mint">READY</badge>\n</card>`}
              lang="qid"
              filename="color_words.qid"
            />
          </div>
        </TabsContent>

        <TabsContent value="motion" className="space-y-6">
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold">Animation Curves (`animate: &lt;ms&gt; &lt;curve&gt;`)</h3>
            {MOTION_SPEC.curves.map((c, idx) => (
              <ExpandCard
                key={c.name}
                defaultOpen={idx === 7}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{c.name}</code>
                    <code className="font-mono text-[10px] text-muted-foreground">{c.enumName}</code>
                  </>
                }
                description={c.feel}
                example={`.panel {\n    animate: ${c.name === "bouncy" || c.name === "spring" ? "320ms" : "220ms"} ${c.name};\n    hover { lift: 2px; }\n}`}
                tip={
                  c.name === "spring"
                    ? "Default recommendation for cards, drawers, and gauges — settles naturally with zero harsh stop."
                    : c.name === "bouncy"
                    ? "Best for small playful elements like toggle thumbs and pop badges."
                    : "When settled, app->motion_live becomes 0 so idle CPU returns to 0%."
                }
                playgroundHref="/playground?demo=motion-demo"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-lg border border-border bg-card p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Entrance Transitions (`enter:`)
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {MOTION_SPEC.enters.map((e) => (
                  <Badge key={e} variant="default" className="px-2 py-1 text-[11px]">{e}</Badge>
                ))}
              </div>
              <CodeBlock
                code={`.card {\n    enter: slide-up;\n    enter-speed: 280ms;\n    delay: 60ms;\n}`}
                lang="qid"
              />
              <p className="text-xs text-muted-foreground">
                Hidden elements automatically replay their <code className="font-mono text-foreground">enter:</code> transition whenever <code className="font-mono text-foreground">&lt;if&gt;</code> turns true.
              </p>
            </div>
            <div className="space-y-3 rounded-lg border border-border bg-card p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Continuous Loops (`loop:`)
              </h4>
              <ul className="space-y-1.5 text-xs">
                {MOTION_SPEC.loops.map((l) => (
                  <li key={l.name} className="flex gap-2">
                    <span className="font-mono text-foreground">{l.name}</span>
                    <span className="text-muted-foreground">— {l.effect}</span>
                  </li>
                ))}
              </ul>
              <CodeBlock
                code={`.live-dot {\n    loop: pulse;\n    loop-speed: 1800ms;\n}`}
                lang="qid"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold">Built-in 3D Primitives (`&lt;scene3d&gt;`)</h3>
            {PRIMITIVES_3D.map((s, idx) => (
              <ExpandCard
                key={s.enumName}
                defaultOpen={idx === 0}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">&lt;{s.shape} /&gt;</code>
                    <span className="font-mono text-[10px] text-muted-foreground">aka {s.aliases}</span>
                    <code className="font-mono text-[10px] text-[#2f5578] dark:text-[#93b0cb]">{s.enumName}</code>
                  </>
                }
                description={`Supported properties: ${s.props}`}
                example={`<scene3d grid={true} autoOrbit={true} camera="14, 21, 7.1">\n    <${s.shape} color="#c89b54" size="1.0" pos="0, 0, 0" spin="18, 36, 0" metal="0.75" />\n</scene3d>`}
                tip="Keep metal between 0.35 and 0.90 for crisp software-rasterized specular highlights without washout."
                playgroundHref="/playground?demo=scene3d"
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="icons" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-background">
                <QidVectorIcon name={selectedIcon} className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-foreground">
                  {selectedIcon}
                </div>
                <div className="text-xs text-muted-foreground">
                  Click any icon below to preview and copy its QID tag.
                </div>
              </div>
            </div>
            <CodeBlock
              code={`<icon name="${selectedIcon}" size="16px" color="var(--accent)" />`}
              lang="qid"
              className="w-full sm:w-auto sm:min-w-[360px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5">
            {iconsFiltered.map((name) => (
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
        </TabsContent>

        <TabsContent value="builtins" className="space-y-2.5">
          {builtinsFiltered.map((b, idx) => {
            const guide = BUILTIN_GUIDES[b.signature];
            return (
              <ExpandCard
                key={b.signature}
                defaultOpen={idx === 0 && !q}
                header={
                  <>
                    <code className="font-mono text-xs font-semibold text-foreground">{b.signature}</code>
                    <code className="font-mono text-[10px] text-[#2f5578] dark:text-[#93b0cb]">→ {b.mapsTo}</code>
                  </>
                }
                meta={<Badge variant="muted">{b.group}</Badge>}
                description={b.description}
                example={guide?.example}
                tip={guide?.tip}
                playgroundHref="/playground?demo=notes-app"
              />
            );
          })}
        </TabsContent>

        <TabsContent value="cli" className="space-y-2.5">
          {cliFiltered.map((c, idx) => (
            <ExpandCard
              key={c.cmd}
              defaultOpen={idx === 0 && !q}
              header={<code className="font-mono text-xs font-semibold text-foreground">{c.cmd}</code>}
              description={c.purpose}
              example={`$ ${c.cmd}`}
              exampleLang="bash"
              tip={
                c.cmd.startsWith("qidc emit")
                  ? "Always inspect emitted C99 when learning how QID flattens tokens, watch blocks, and @media rules."
                  : c.cmd.startsWith("qidc build")
                  ? "Outputs a standalone Ring-3 ELF with zero external runtime interpreter."
                  : "All shell controls run instantaneously via SYS_SHELL_CTL (591) without restarting the compositor."
              }
            />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
