"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Search,
  Moon,
  Sun,
  Menu,
  Github,
  PanelLeftClose,
  PanelLeft,
  CheckCircle2,
  ChevronRight,
  Download,
  Sparkles,
} from "lucide-react";
import { SIDEBAR_NAV, TOP_NAV, SITE, type NavSection } from "@/content/site";
import { LESSONS } from "@/content/docs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/controls";
import { Progress } from "@/components/ui/inputs";
import { Dialog, SheetContent } from "@/components/ui/overlays";
import { CommandPalette } from "@/components/command-palette";
import { useStageProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

function isItemActive(pathname: string, href: string) {
  return ["/", "/learn", "/reference", "/quinland"].includes(href)
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarGroup({
  group,
  pathname,
  completed,
  onNavigate,
}: {
  group: NavSection;
  pathname: string;
  completed: string[];
  onNavigate?: () => void;
}) {
  const hasActive = group.items.some((it) => isItemActive(pathname, it.href));
  const [open, setOpen] = React.useState(
    !group.collapsible || hasActive || group.title.startsWith("Reference · Core") || group.title.startsWith("Reference · UI")
  );

  React.useEffect(() => {
    if (hasActive) setOpen(true);
  }, [hasActive]);

  return (
    <div>
      {group.collapsible ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mb-1 flex w-full items-center justify-between rounded-md px-2 py-1 text-[11.5px] font-medium text-muted-foreground transition-colors hover:bg-accent/40 hover:text-foreground"
        >
          <span>{group.title}</span>
          <ChevronRight
            className={cn(
              "h-3 w-3 shrink-0 transition-transform",
              open && "rotate-90"
            )}
          />
        </button>
      ) : (
        <div className="mb-1.5 px-2 text-[11.5px] font-medium text-muted-foreground">
          {group.title}
        </div>
      )}

      {open && (
        <ul className="space-y-0.5">
          {group.items.map((item) => {
            const active = isItemActive(pathname, item.href);
            const slug = item.href.replace("/learn/", "");
            const ticked =
              item.href.startsWith("/learn/") && completed.includes(slug);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors",
                    active
                      ? "bg-accent font-medium text-foreground"
                      : "text-muted-foreground hover:bg-accent/55 hover:text-foreground"
                  )}
                >
                  <span className="flex items-center gap-2 truncate">
                    {ticked && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2f6841] dark:text-[#8fb89a]" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <Badge variant="muted" className="shrink-0 text-[9px]">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { completed } = useStageProgress();
  const done = LESSONS.filter((l) => completed.includes(l.slug)).length;
  const pct = Math.round((done / LESSONS.length) * 100);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="rounded-lg border border-border bg-card/60 p-3">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium text-foreground">Lessons</span>
          <span className="font-mono text-muted-foreground">
            {done} of {LESSONS.length}
          </span>
        </div>
        <Progress value={pct} className="mt-2 h-1" />
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto pr-1" aria-label="Sidebar">
        {SIDEBAR_NAV.map((group) => (
          <SidebarGroup
            key={group.title}
            group={group}
            pathname={pathname}
            completed={completed}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className="space-y-2.5 border-t border-border pt-3">
        <a
          href="/qid-complete-knowledge.md"
          download="qid-complete-knowledge.md"
          className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card/70 px-3 py-2 text-[12px] font-medium text-foreground transition-colors hover:bg-accent"
        >
          <span className="flex items-center gap-1.5 truncate">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate">AI Knowledge .md</span>
          </span>
          <Download className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        </a>
        <div className="px-1 text-[11px] text-muted-foreground">
          <div className="font-medium text-foreground/90">{SITE.author}</div>
          <div className="mt-0.5 font-mono text-[10px]">for Quin OS</div>
        </div>
      </div>
    </div>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 h-13 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="flex h-12 w-full items-center justify-between gap-3 px-4 lg:px-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle sidebar"
              className="hidden h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:inline-flex"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeft className="h-4 w-4" />
              )}
            </button>

            <Link href="/" className="flex items-center gap-2 pr-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-[5px] border border-border bg-card font-mono text-[10px] font-bold text-foreground">
                .q
              </span>
              <span className="text-sm font-semibold tracking-tight">QID</span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
              {TOP_NAV.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs transition-colors",
                      active
                        ? "bg-accent font-medium text-foreground"
                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex h-8 items-center gap-2 rounded-md border border-border bg-card/80 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:w-52 sm:justify-between"
            >
              <span className="flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Search</span>
              </span>
              <Kbd className="hidden sm:inline-flex">⌘K</Kbd>
            </button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
            >
              {mounted && theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </Button>

            <Button variant="ghost" size="icon" asChild>
              <a
                href={SITE.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
              >
                <Github className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {sidebarOpen && (
          <aside className="sticky top-12 hidden h-[calc(100vh-3rem)] w-64 shrink-0 border-r border-sidebar-border bg-sidebar p-3.5 lg:block">
            <SidebarContent />
          </aside>
        )}

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="font-medium text-foreground">.qid and Quinland</div>
            <div>
              By {SITE.author} ({SITE.creator}), for Quin OS
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a href="/qid-complete-knowledge.md" download className="hover:text-foreground">
              qid-complete-knowledge.md
            </a>
            <a href="/qid-ai-cheatsheet.md" download className="hover:text-foreground">
              qid-ai-cheatsheet.md
            </a>
            <a href="/llms.txt" className="hover:text-foreground">
              llms.txt
            </a>
            <a href="/llms-full.txt" className="hover:text-foreground">
              llms-full.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-foreground">
              sitemap.xml
            </a>
            <a
              href={SITE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent>
          <div className="mb-4 flex items-center gap-2 pr-8">
            <span className="flex h-6 w-6 items-center justify-center rounded-[5px] border border-border bg-card font-mono text-[10px] font-bold">
              .q
            </span>
            <span className="text-sm font-semibold">QID Docs</span>
          </div>
          <SidebarContent onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Dialog>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
}
