"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, BookOpen, Code2, Cpu, Layers, Hash } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/overlays";
import { LEARNING_STAGES } from "@/content/stages";
import { QID_EXAMPLES } from "@/content/examples";
import { NODE_KINDS, BUILTINS } from "@/content/reference";

interface SearchItem {
  label: string;
  hint: string;
  href: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ITEMS: SearchItem[] = [
  { label: "Overview", hint: "QID home & quick start", href: "/", group: "Pages", icon: BookOpen },
  { label: "Curriculum Map", hint: "Easy to Expert learning path", href: "/learn", group: "Pages", icon: BookOpen },
  { label: "Interactive Playground", hint: "Live previews & C99 output", href: "/playground", group: "Pages", icon: Code2 },
  { label: "Logic & DSA Lab", hint: "5 animated previews with synced code", href: "/logic-lab", group: "Pages", icon: Cpu },
  { label: "Release Notes (Alpha 2.4)", hint: "QID v5 Chill UI Kit & fixes", href: "/releases", group: "Pages", icon: BookOpen },
  { label: "Workflow Pipeline", hint: "qidc compiler & runtime stages", href: "/workflow", group: "Pages", icon: Cpu },
  { label: "Language Reference", hint: "Properties, colors, icons & CLI", href: "/reference", group: "Pages", icon: Layers },
  ...LEARNING_STAGES.map((s) => ({
    label: `${s.number}. ${s.title}`,
    hint: `${s.level} · ${s.duration}`,
    href: `/learn/${s.slug}`,
    group: "Curriculum",
    icon: BookOpen,
  })),
  ...QID_EXAMPLES.map((ex) => ({
    label: ex.title,
    hint: ex.filename,
    href: `/playground?demo=${ex.id}`,
    group: "Examples",
    icon: Code2,
  })),
  ...NODE_KINDS.map((n) => ({
    label: `${n.kind} (${n.tags.split(",")[0]})`,
    hint: n.description,
    href: `/reference/nodes?q=${encodeURIComponent(n.kind)}`,
    group: "Nodes",
    icon: Hash,
  })),
  ...BUILTINS.map((b) => ({
    label: b.signature,
    hint: b.description,
    href: `/reference/builtins?q=${encodeURIComponent(b.signature.split("(")[0])}`,
    group: "Built-ins",
    icon: Hash,
  })),
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS.slice(0, 14);
    return ITEMS.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.hint.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q)
    ).slice(0, 18);
  }, [query]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, SearchItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 max-w-lg">
        <div className="flex items-center gap-2.5 border-b border-border px-3.5 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stages, nodes, built-ins, examples..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {grouped.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              No matches for "{query}"
            </p>
          ) : (
            grouped.map(([group, list]) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {group}
                </div>
                {list.map((it) => {
                  const Icon = it.icon;
                  return (
                    <button
                      key={`${group}-${it.label}`}
                      type="button"
                      onClick={() => {
                        router.push(it.href);
                        onOpenChange(false);
                        setQuery("");
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-xs transition-colors hover:bg-accent"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span className="truncate font-medium text-foreground">{it.label}</span>
                        <span className="hidden truncate text-muted-foreground sm:inline">
                          {it.hint}
                        </span>
                      </span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-muted-foreground" />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
