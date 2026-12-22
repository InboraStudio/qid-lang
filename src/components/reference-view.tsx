"use client";

import * as React from "react";
import { Search } from "lucide-react";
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
import { Input } from "@/components/ui/controls";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/disclosure";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

export function ReferenceView({
  initialTab = "props",
  initialQuery = "",
}: {
  initialTab?: string;
  initialQuery?: string;
}) {
  const [query, setQuery] = React.useState(initialQuery);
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
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter properties, nodes, colors, built-ins, CLI..."
          className="pl-9"
        />
      </div>

      <Tabs defaultValue={initialTab}>
        <TabsList className="h-auto flex-wrap justify-start gap-1 bg-transparent p-0 border-0">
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

        <TabsContent value="props">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>Aliases</TableHead>
                <TableHead>Values</TableHead>
                <TableHead>Group</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {propsFiltered.map((p) => (
                <TableRow key={p.property}>
                  <TableCell className="font-mono text-foreground">{p.property}</TableCell>
                  <TableCell className="font-mono text-muted-foreground">{p.aliases || "—"}</TableCell>
                  <TableCell className="font-mono text-[#93b0cb]">{p.values}</TableCell>
                  <TableCell><Badge variant="muted">{p.category}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{p.notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="nodes">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Node</TableHead>
                <TableHead>JSX Tags</TableHead>
                <TableHead>C Enum</TableHead>
                <TableHead>Group</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {nodesFiltered.map((n) => (
                <TableRow key={n.enumName}>
                  <TableCell className="font-medium text-foreground">{n.kind}</TableCell>
                  <TableCell className="font-mono text-[#d8c19a]">{n.tags}</TableCell>
                  <TableCell className="font-mono text-muted-foreground">{n.enumName}</TableCell>
                  <TableCell><Badge variant="muted">{n.group}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{n.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="colors" className="space-y-6">
          <div>
            <h3 className="mb-3 text-sm font-semibold">Live OS Theme Tokens</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Token</TableHead>
                  <TableHead>Runtime Enum</TableHead>
                  <TableHead>Purpose</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {THEME_TOKENS.map((t) => (
                  <TableRow key={t.token}>
                    <TableCell className="font-mono text-foreground">{t.token}</TableCell>
                    <TableCell className="font-mono text-muted-foreground">{t.enumName}</TableCell>
                    <TableCell className="text-muted-foreground">{t.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold">Built-in Friendly Color Words</h3>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {colorsFiltered.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(c.hex);
                    toast.success(`Copied ${c.hex} (${c.name})`);
                  }}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-2.5 text-left transition-colors hover:bg-accent/60"
                >
                  <span
                    className="h-7 w-7 shrink-0 rounded-md border border-white/10"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-foreground">{c.name}</div>
                    <div className="font-mono text-[10px] text-muted-foreground">{c.hex}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="motion" className="space-y-6">
          <div>
            <h3 className="mb-3 text-sm font-semibold">Animation Curves (`animate: &lt;ms&gt; &lt;curve&gt;`)</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Curve</TableHead>
                  <TableHead>Runtime Enum</TableHead>
                  <TableHead>Character</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOTION_SPEC.curves.map((c) => (
                  <TableRow key={c.name}>
                    <TableCell className="font-mono text-foreground">{c.name}</TableCell>
                    <TableCell className="font-mono text-muted-foreground">{c.enumName}</TableCell>
                    <TableCell className="text-muted-foreground">{c.feel}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Entrance Transitions (`enter:`)
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {MOTION_SPEC.enters.map((e) => (
                  <Badge key={e} variant="default" className="px-2.5 py-1 text-[11px]">{e}</Badge>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Continuous Loops (`loop:`)
              </h4>
              <ul className="mt-3 space-y-1.5 text-xs">
                {MOTION_SPEC.loops.map((l) => (
                  <li key={l.name} className="flex gap-2">
                    <span className="font-mono text-foreground">{l.name}</span>
                    <span className="text-muted-foreground">— {l.effect}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold">Built-in 3D Primitives (`&lt;scene3d&gt;`)</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Shape</TableHead>
                  <TableHead>Aliases</TableHead>
                  <TableHead>C Enum</TableHead>
                  <TableHead>Supported Props</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRIMITIVES_3D.map((s) => (
                  <TableRow key={s.enumName}>
                    <TableCell className="font-mono text-foreground">&lt;{s.shape} /&gt;</TableCell>
                    <TableCell className="font-mono text-muted-foreground">{s.aliases}</TableCell>
                    <TableCell className="font-mono text-muted-foreground">{s.enumName}</TableCell>
                    <TableCell className="font-mono text-[#93b0cb]">{s.props}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="icons">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-5">
            {iconsFiltered.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  const snippet = `<icon name="${name}" size="16px" />`;
                  navigator.clipboard?.writeText(snippet);
                  toast.success(`Copied ${snippet}`);
                }}
                className="rounded-md border border-border bg-card px-3 py-2.5 text-left font-mono text-xs text-foreground transition-colors hover:bg-accent"
              >
                {name}
              </button>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="builtins">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Signature</TableHead>
                <TableHead>Group</TableHead>
                <TableHead>Maps To (C)</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {builtinsFiltered.map((b) => (
                <TableRow key={b.signature}>
                  <TableCell className="font-mono text-foreground">{b.signature}</TableCell>
                  <TableCell><Badge variant="muted">{b.group}</Badge></TableCell>
                  <TableCell className="font-mono text-[#93b0cb]">{b.mapsTo}</TableCell>
                  <TableCell className="text-muted-foreground">{b.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="cli">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Command</TableHead>
                <TableHead>Purpose</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cliFiltered.map((c) => (
                <TableRow key={c.cmd}>
                  <TableCell className="font-mono text-foreground">{c.cmd}</TableCell>
                  <TableCell className="text-muted-foreground">{c.purpose}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>
      </Tabs>
    </div>
  );
}
