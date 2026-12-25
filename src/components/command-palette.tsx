"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, BookOpen, Code2, Cpu, Layers, Hash } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/overlays";
import { DOC_INDEX } from "@/content/docs-index.gen";
import { PROGRAMS } from "@/content/programs";

interface SearchItem {
  label: string;
  hint: string;
  href: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
}

const GROUP: Record<string, string> = { learn: "Lessons", quinland: "Quinland", reference: "Reference" };

const ITEMS: SearchItem[] = [
  { label: "Knowledge Panel", hint: "Download complete .qid AI knowledge pack (.md)", href: "/knowledge", group: "Pages", icon: BookOpen },
  { label: "Playground", hint: "Write .qid and see it run", href: "/playground", group: "Pages", icon: Code2 },
  { label: "Algorithm lab", hint: "Data structures and algorithms, step by step", href: "/logic-lab", group: "Pages", icon: Cpu },
  { label: "What is new", hint: "In the language, Quinland and this site", href: "/releases", group: "Pages", icon: BookOpen },
  ...DOC_INDEX.map((d) => ({ label: d.title, hint: d.summary, href: d.href, group: GROUP[d.section], icon: BookOpen })),
  ...PROGRAMS.map((p) => ({ label: p.title, hint: p.summary, href: p.group === "Algorithms" ? `/logic-lab?lab=${p.id.slice(4)}` : `/playground?demo=${p.id}`, group: p.group === "Algorithms" ? "Algorithms" : "Programs", icon: Code2 })),
  ...DOC_INDEX.flatMap((d) => d.names.map(([name, what, at]) => ({ label: name, hint: what.replaceAll("`", ""), href: `${d.href}#${at}`, group: "Names", icon: Hash }))),
  ...DOC_INDEX.flatMap((d) => d.headings.map(([at, name]) => ({ label: name, hint: d.title, href: `${d.href}#${at}`, group: "Sections", icon: Layers }))),
];

/** what begins with the words comes first, then what has them in its name, then in its description */
const rank = (it: SearchItem, q: string) => {
  const l = it.label.toLowerCase();
  return l === q ? 0 : l.startsWith(q) ? 1 : l.includes(q) ? 2 : it.hint.toLowerCase().includes(q) ? 3 : 9;
};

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
    if (!q) return ITEMS.slice(0, 13);
    return ITEMS.map((it) => ({ it, r: rank(it, q) })).filter((x) => x.r < 9).sort((a, b) => a.r - b.r).slice(0, 24).map((x) => x.it);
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
            placeholder="Search pages, properties, functions, programs"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {grouped.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              Nothing found for &quot;{query}&quot;
            </p>
          ) : (
            grouped.map(([group, list]) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-2 py-1 text-[11.5px] text-muted-foreground">
                  {group}
                </div>
                {list.map((it) => {
                  const Icon = it.icon;
                  return (
                    <button
                      key={`${it.href}-${it.label}`}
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
                        <span className="max-w-[60%] shrink-0 truncate font-medium text-foreground">{it.label}</span>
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
