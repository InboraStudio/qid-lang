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
} from "lucide-react";
import { SIDEBAR_NAV, TOP_NAV, SITE } from "@/content/site";
import { LEARNING_STAGES } from "@/content/stages";
import { Button } from "@/components/ui/button";
import { Badge, levelBadgeVariant } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/controls";
import { Progress } from "@/components/ui/inputs";
import { Dialog, SheetContent } from "@/components/ui/overlays";
import { CommandPalette } from "@/components/command-palette";
import { useStageProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

function SidebarContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { completed } = useStageProgress();
  const pct = Math.round((completed.length / LEARNING_STAGES.length) * 100);

  return (
    <div className="flex h-full flex-col gap-5">
      <div className="rounded-lg border border-border bg-card/60 p-3">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium text-foreground">Curriculum</span>
          <span className="font-mono text-muted-foreground">
            {completed.length}/{LEARNING_STAGES.length}
          </span>
        </div>
        <Progress value={pct} className="mt-2 h-1" />
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto pr-1" aria-label="Sidebar">
        {SIDEBAR_NAV.map((group) => (
          <div key={group.title}>
            <div className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {group.title}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.href === "/" || item.href === "/learn" || item.href === "/reference"
                    ? pathname === item.href
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                const slug = item.href.replace("/learn/", "");
                const done =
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
                        {done && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2f6841] dark:text-[#8fb89a]" />
                        )}
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <Badge
                          variant={
                            ["Easy", "Medium", "Medium+", "Hard", "Hard+", "Expert"].includes(
                              item.badge
                            )
                              ? levelBadgeVariant(item.badge)
                              : "muted"
                          }
                          className="shrink-0 text-[9px]"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border pt-3 text-[11px] text-muted-foreground">
        <div className="font-medium text-foreground/90">{SITE.author}</div>
        <div className="mt-0.5 font-mono text-[10px]">
          qidc {SITE.version} · Native C99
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
              <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">
                {SITE.version}
              </span>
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
                <span className="hidden sm:inline">Search docs...</span>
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
            <div className="font-medium text-foreground">
              QID (.qid) — Quin Interface Design Language
            </div>
            <div>
              Built by {SITE.author} ({SITE.creator}) · Native AOT C99 for Quin OS & QuinLand
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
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
