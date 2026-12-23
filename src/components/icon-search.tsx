"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/inputs";

const FIRST = "home search settings menu close add remove check edit delete folder file-open image music-note play-arrow pause skip-next skip-previous volume-up volume-off wifi bluetooth battery-full light-mode dark-mode notifications person lock power-settings-new restart-alt logout calendar-month schedule cloud partly-cloudy-day thermostat memory speed storage terminal code language star favorite bookmark share download upload refresh sync arrow-back arrow-forward chevron-left chevron-right expand-more expand-less more-vert drag-indicator grid-view view-list palette wallpaper brush photo-camera mic videocam chat mail call map location-on".split(" ");

export function IconSearch() {
  const [icons, setIcons] = React.useState<Map<string, number> | null>(null);
  const [failed, setFailed] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [filled, setFilled] = React.useState(false);

  React.useEffect(() => {
    fetch("/qid/fonts/MaterialSymbols.names")
      .then((r) => { if (!r.ok) throw new Error(); return r.text(); })
      .then((t) => setIcons(new Map(t.trim().split("\n").map((l) => { const [n, c] = l.split(" "); return [n.replace(/^_/, "").replaceAll("_", "-"), parseInt(c, 16)]; }))))
      .catch(() => setFailed(true));
  }, []);

  const word = q.trim().toLowerCase().replace(/[\s_]+/g, "-");
  const found = !icons ? [] : word ? [...icons.keys()].filter((n) => n.includes(word)).sort((a, b) => Number(b.startsWith(word)) - Number(a.startsWith(word)) || a.length - b.length) : FIRST.filter((n) => icons.has(n));

  return (
    <div className="space-y-3">
      <style>{`@font-face{font-family:QidIcons;src:url(/qid/fonts/MaterialSymbols.ttf);font-display:block}@font-face{font-family:QidIconsFilled;src:url(/qid/fonts/MaterialSymbolsFilled.ttf);font-display:block}`}</style>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={icons ? `Search ${icons.size} icons` : "Loading the names"} aria-label="Search icons" className="w-full bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none" />
        </label>
        <label className="flex items-center gap-2 text-[13px] text-muted-foreground"><Switch checked={filled} onCheckedChange={setFilled} /> filled</label>
      </div>
      {failed && <p className="text-sm text-muted-foreground">The names could not be loaded. Try again later.</p>}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
        {found.slice(0, 180).map((n) => (
          <button
            key={n}
            type="button"
            title={n}
            onClick={() => navigator.clipboard.writeText(`<icon name="${n}"${filled ? " filled" : ""} />`).then(() => toast.success(`Copied ${n}`), () => toast.error("The clipboard could not be used"))}
            className="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-card/50 px-1.5 py-3 transition-colors hover:bg-accent"
          >
            <span aria-hidden className="text-[26px] leading-none" style={{ fontFamily: filled ? "QidIconsFilled" : "QidIcons" }}>{String.fromCodePoint(icons!.get(n)!)}</span>
            <span className="w-full truncate text-center text-[11px] text-muted-foreground">{n}</span>
          </button>
        ))}
      </div>
      {icons && !found.length && <p className="text-sm text-muted-foreground">No icon is called &quot;{q}&quot;.</p>}
      {found.length > 180 && <p className="text-[13px] text-muted-foreground">And {found.length - 180} more. Type a longer word.</p>}
    </div>
  );
}
