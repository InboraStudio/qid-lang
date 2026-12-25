"use client";

import * as React from "react";
import { Search, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/inputs";
import { cn } from "@/lib/utils";

const POPULAR = "home search settings menu close add remove check edit delete folder file-open image music-note play-arrow pause skip-next skip-previous volume-up volume-off wifi bluetooth battery-full light-mode dark-mode notifications person lock power-settings-new restart-alt logout calendar-month schedule cloud partly-cloudy-day thermostat memory speed storage terminal code language star favorite bookmark share download upload refresh sync arrow-back arrow-forward chevron-left chevron-right expand-more expand-less more-vert drag-indicator grid-view view-list palette wallpaper brush photo-camera mic videocam chat mail call map location-on lightbulb bolt trending-up check-circle radio-button-unchecked thumb-up warning error info help visibility".split(" ");

const CATEGORIES: { id: string; label: string; words?: string[] }[] = [
  { id: "popular", label: "Popular" },
  { id: "all", label: "All" },
  { id: "nav", label: "Navigation", words: ["arrow", "chevron", "expand", "menu", "home", "back", "forward", "north", "south", "east", "west", "close", "open", "tab", "nav", "more", "fullscreen", "zoom", "undo", "redo"] },
  { id: "media", label: "Media", words: ["play", "pause", "stop", "skip", "volume", "music", "audio", "mic", "video", "cam", "photo", "image", "movie", "radio", "album", "cast", "equalizer", "headphone", "speaker", "replay", "shuffle", "repeat"] },
  { id: "files", label: "Files", words: ["file", "folder", "doc", "note", "save", "upload", "download", "cloud", "drive", "attach", "copy", "cut", "paste", "archive", "zip", "pdf", "draft", "description", "inventory", "snippet"] },
  { id: "system", label: "System", words: ["settings", "wifi", "bluetooth", "battery", "power", "lock", "key", "shield", "security", "cpu", "memory", "storage", "speed", "terminal", "code", "bug", "build", "tune", "display", "brightness", "dark", "light", "usb", "router", "sim"] },
  { id: "comm", label: "Communication", words: ["mail", "chat", "message", "call", "phone", "send", "forum", "comment", "notif", "share", "person", "group", "people", "account", "contact", "inbox", "reply"] },
  { id: "edit", label: "Editing", words: ["edit", "draw", "brush", "pen", "palette", "color", "format", "text", "font", "bold", "italic", "align", "list", "grid", "table", "crop", "filter", "layers", "select", "shape", "border", "shadow"] },
  { id: "time", label: "Time & Weather", words: ["time", "clock", "schedule", "calendar", "event", "alarm", "timer", "watch", "date", "sun", "moon", "cloud", "rain", "snow", "wind", "thermo", "weather", "fog", "thunder", "bolt", "air"] },
  { id: "actions", label: "Actions", words: ["add", "remove", "delete", "check", "done", "cancel", "search", "refresh", "sync", "star", "favorite", "bookmark", "thumb", "flag", "pin", "tag", "label", "print", "sort", "visibility", "help", "info", "warning", "error"] },
];

const PAGE_SIZE = 120;

export function IconSearch() {
  const [icons, setIcons] = React.useState<Map<string, number> | null>(null);
  const [failed, setFailed] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [category, setCategory] = React.useState("popular");
  const [filled, setFilled] = React.useState(false);
  const [size, setSize] = React.useState(26);
  const [copyMode, setCopyMode] = React.useState<"tag" | "name">("tag");
  const [limit, setLimit] = React.useState(PAGE_SIZE);
  const [copiedName, setCopiedName] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch("/qid/fonts/MaterialSymbols.names")
      .then((r) => { if (!r.ok) throw new Error(); return r.text(); })
      .then((t) =>
        setIcons(
          new Map(
            t
              .trim()
              .split("\n")
              .map((l) => {
                const [n, c] = l.split(" ");
                return [n.replace(/^_/, "").replaceAll("_", "-"), parseInt(c, 16)];
              })
          )
        )
      )
      .catch(() => setFailed(true));
  }, []);

  React.useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [q, category]);

  const word = q.trim().toLowerCase().replace(/[\s_]+/g, "-");

  const found = React.useMemo(() => {
    if (!icons) return [];
    const allNames = [...icons.keys()];
    if (word) {
      return allNames
        .filter((n) => n.includes(word))
        .sort((a, b) => Number(b.startsWith(word)) - Number(a.startsWith(word)) || a.length - b.length);
    }
    if (category === "popular") return POPULAR.filter((n) => icons.has(n));
    if (category === "all") return allNames;
    const cat = CATEGORIES.find((c) => c.id === category);
    if (!cat?.words) return allNames;
    return allNames.filter((n) => cat.words!.some((w) => n.includes(w)));
  }, [icons, word, category]);

  function copyIcon(n: string) {
    const snippet =
      copyMode === "name"
        ? n
        : `<icon name="${n}"${filled ? " filled" : ""}${size !== 26 ? ` size={${size}}` : ""} />`;
    navigator.clipboard.writeText(snippet).then(
      () => {
        setCopiedName(n);
        toast.success(`Copied ${snippet}`);
        window.setTimeout(() => setCopiedName((cur) => (cur === n ? null : cur)), 1400);
      },
      () => toast.error("The clipboard could not be used")
    );
  }

  return (
    <div className="space-y-4">
      <style>{`@font-face{font-family:QidIcons;src:url(/qid/fonts/MaterialSymbols.ttf);font-display:block}@font-face{font-family:QidIconsFilled;src:url(/qid/fonts/MaterialSymbolsFilled.ttf);font-display:block}`}</style>

      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card/50 p-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-md border border-border bg-background px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={icons ? `Search all ${icons.size.toLocaleString()} Material Symbols` : "Loading icon names"}
              aria-label="Search icons"
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </label>

          <label className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <Switch checked={filled} onCheckedChange={setFilled} />
            filled
          </label>

          <label className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <span>{size}px</span>
            <input
              type="range"
              min={16}
              max={44}
              step={2}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              aria-label="Icon preview size"
              className="w-20 accent-foreground"
            />
          </label>

          <div className="flex items-center rounded-md border border-border bg-background p-0.5 text-[11.5px]">
            <button
              type="button"
              onClick={() => setCopyMode("tag")}
              className={cn(
                "flex items-center gap-1 rounded px-2 py-1 transition-colors",
                copyMode === "tag" ? "bg-accent font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Copy className="h-3 w-3" /> tag
            </button>
            <button
              type="button"
              onClick={() => setCopyMode("name")}
              className={cn(
                "rounded px-2 py-1 transition-colors",
                copyMode === "name" ? "bg-accent font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              name
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((c) => {
            const active = !word && category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => { setQ(""); setCategory(c.id); }}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11.5px] transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {c.label}
              </button>
            );
          })}
          {icons && (
            <span className="ml-auto font-mono text-[11px] text-muted-foreground">
              {found.length.toLocaleString()} / {icons.size.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {failed && <p className="text-sm text-muted-foreground">The icon names could not be loaded. Try again later.</p>}

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
        {found.slice(0, limit).map((n) => {
          const isCopied = copiedName === n;
          return (
            <button
              key={n}
              type="button"
              title={`Click to copy ${copyMode === "name" ? n : `<icon name="${n}" />`}`}
              onClick={() => copyIcon(n)}
              className={cn(
                "group relative flex flex-col items-center gap-1.5 rounded-lg border px-1.5 py-3 transition-colors",
                isCopied
                  ? "border-foreground/50 bg-accent"
                  : "border-border bg-card/50 hover:bg-accent"
              )}
            >
              {isCopied && <Check className="absolute right-1.5 top-1.5 h-3 w-3 text-foreground" />}
              <span
                aria-hidden
                className="leading-none text-foreground"
                style={{ fontFamily: filled ? "QidIconsFilled" : "QidIcons", fontSize: `${size}px` }}
              >
                {String.fromCodePoint(icons!.get(n)!)}
              </span>
              <span className="w-full truncate text-center text-[11px] text-muted-foreground group-hover:text-foreground">
                {n}
              </span>
            </button>
          );
        })}
      </div>

      {icons && !found.length && (
        <p className="text-sm text-muted-foreground">No icon matches &quot;{q}&quot;.</p>
      )}

      {found.length > limit && (
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE_SIZE)}
            className="rounded-md border border-border bg-card px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            Show more ({(found.length - limit).toLocaleString()} left)
          </button>
          {found.length - limit <= 600 && (
            <button
              type="button"
              onClick={() => setLimit(found.length)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Show all
            </button>
          )}
        </div>
      )}
    </div>
  );
}
