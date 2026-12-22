"use client";

import * as React from "react";
import { RotateCcw, Copy, Trash2, Terminal, Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Switch, Slider, Progress } from "@/components/ui/inputs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/controls";
import { Scene3DPreview } from "@/components/scene3d-preview";
import { cn } from "@/lib/utils";

export type PreviewId =
  | "hello"
  | "tokens"
  | "control"
  | "motion"
  | "scene3d"
  | "notes"
  | "bar";

function PreviewChrome({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[#0b0b0e]">
      <div className="flex items-center justify-between border-b border-border/80 bg-[#0f0f13] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="ml-1.5 font-mono text-[11px] text-zinc-300">{title}</span>
        </div>
        {meta && <span className="font-mono text-[10px] text-zinc-500">{meta}</span>}
      </div>
      <div className="qid-dots p-5">{children}</div>
    </div>
  );
}

function HelloPreview() {
  const [name, setName] = React.useState("Tony Parker");
  const [likes, setLikes] = React.useState(0);
  const status =
    likes === 0
      ? "Counter reset to 0"
      : `Updated — ${likes} like(s) for ${name || "developer"}`;

  return (
    <PreviewChrome title="hello_hybrid.qid" meta="Interactive · live watch">
      <div className="mx-auto max-w-md rounded-2xl rounded-br-md border border-[#2a2c34] border-l-[3px] border-l-[#5e81ac] bg-[#141418]/90 p-6 text-center shadow-2xl">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#3a3d46] bg-[#202229] font-mono text-xs font-semibold text-zinc-200">
          {((name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("")) || "QD").toUpperCase()}
        </div>
        <h4 className="text-xl font-semibold tracking-tight text-zinc-100">
          I am {name || "QID"}.
        </h4>
        <p className="mt-1 text-xs text-zinc-400">
          Edit the input and press Enter, or right-click Like to reset.
        </p>
        <div className="my-4 h-px w-full bg-[#24262e]" />
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") setLikes((v) => v + 1);
          }}
          placeholder="Type name and press Enter..."
          className="mx-auto h-8 max-w-[260px] border-[#2e3038] bg-[#0d0d10] text-xs text-zinc-100"
        />
        <div className="mt-3.5 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setLikes((v) => v + 1)}
            onContextMenu={(e) => {
              e.preventDefault();
              setLikes(0);
              toast.info("Right-click triggered: likes = 0");
            }}
            className="rounded-md bg-[#ececef] px-4 py-1.5 text-xs font-semibold text-[#0b0b0d] transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            Like {likes}
          </button>
          <button
            type="button"
            onClick={() => setLikes(0)}
            className="rounded-md border border-[#30323a] bg-[#1c1d22] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-[#24262c]"
          >
            Reset
          </button>
        </div>
        <div className="mt-3.5 flex justify-center">
          <Badge variant={likes > 0 ? "easy" : "medium"}>
            {likes > 0 ? "ACTIVE" : "IDLE"}
          </Badge>
        </div>
        <p className="mt-2.5 font-mono text-[11px] text-[#9cb2ca]">{status}</p>
      </div>
    </PreviewChrome>
  );
}

const TOKEN_THEMES = {
  graphite: { label: "Graphite", bg: "#0e0e11", surface: "#151519", border: "#27272e", accent: "#8ea8c3", text: "#ececef" },
  tokyo: { label: "Tokyo Night", bg: "#0d0f14", surface: "#161824", border: "#2f3549", accent: "#7aa2f7", text: "#c0caf5" },
  sage: { label: "Quiet Sage", bg: "#0d0f0e", surface: "#151816", border: "#262d28", accent: "#8fb89a", text: "#e6ebe8" },
  minimal: { label: "Obsidian Mono", bg: "#070708", surface: "#101012", border: "#222226", accent: "#d4d4d8", text: "#fafafa" },
};

function TokensPreview() {
  const [themeKey, setThemeKey] = React.useState<keyof typeof TOKEN_THEMES>("graphite");
  const [vw, setVw] = React.useState([720]);
  const [grad, setGrad] = React.useState<"linear" | "radial" | "conic">("linear");
  const t = TOKEN_THEMES[themeKey];
  const narrow = vw[0] <= 580;

  const gradStyle: React.CSSProperties =
    grad === "linear"
      ? { background: "linear-gradient(135deg, #1b222e 0%, #3d5673 55%, #7a6039 100%)" }
      : grad === "radial"
      ? { background: "radial-gradient(circle at 30% 35%, #2e4239 0%, #101211 75%)" }
      : { background: "conic-gradient(from 180deg, #324359, #3b5745, #6c5636, #324359)" };

  return (
    <PreviewChrome title="v5_showcase.qid" meta={`@media width: ${vw[0]}px`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#23232a] bg-[#0f0f13] px-3 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(TOKEN_THEMES) as (keyof typeof TOKEN_THEMES)[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setThemeKey(k)}
              className={cn(
                "rounded px-2 py-1 font-mono text-[10px] transition-colors border",
                themeKey === k
                  ? "border-zinc-500 bg-zinc-800 text-zinc-100"
                  : "border-transparent text-zinc-400 hover:bg-white/[0.04]"
              )}
            >
              {TOKEN_THEMES[k].label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] text-zinc-400">Viewport {vw[0]}px</span>
          <Slider value={vw} onValueChange={setVw} min={400} max={760} step={10} className="w-28" />
        </div>
      </div>

      <div
        className="mx-auto rounded-xl border p-4 transition-all duration-300"
        style={{
          backgroundColor: t.bg,
          borderColor: t.border,
          color: t.text,
          maxWidth: `${vw[0]}px`,
        }}
      >
        <div
          className={cn(
            "mb-3 flex gap-2",
            narrow ? "flex-col items-start" : "flex-row items-center justify-between"
          )}
        >
          <span className="text-sm font-semibold">QID v5 Studio</span>
          <span
            className="rounded px-2 py-0.5 font-mono text-[10px]"
            style={{ backgroundColor: t.surface, border: `1px solid ${t.border}`, color: t.accent }}
          >
            {narrow ? "@media <= 580px (1 col)" : "Desktop Grid (3 cols)"}
          </span>
        </div>

        <div
          className={cn(
            "grid gap-3 transition-all",
            narrow ? "grid-cols-1" : "grid-cols-3"
          )}
        >
          <div
            className={cn("rounded-lg border p-4", narrow ? "" : "col-span-2")}
            style={{ backgroundColor: t.surface, borderColor: t.border }}
          >
            <div className="text-xs font-medium">Bento Search Panel (colSpan=2)</div>
            <p className="mt-1 text-[11px] opacity-65">
              Drag the viewport slider below 580px to watch QID's @media rule reflow live.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(["linear", "radial", "conic"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrad(g)}
                  className={cn(
                    "rounded border px-2 py-0.5 font-mono text-[10px] transition-colors",
                    grad === g
                      ? "border-zinc-400 bg-white/10 text-white"
                      : "border-white/10 text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex min-h-[104px] flex-col justify-between rounded-lg border p-3.5"
            style={{ ...gradStyle, borderColor: t.border }}
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/75">
              {grad}
            </span>
            <span className="text-xs font-medium text-white">Surface shader</span>
          </div>
        </div>
      </div>
    </PreviewChrome>
  );
}

function ControlCenterPreview() {
  const [wifi, setWifi] = React.useState(true);
  const [bt, setBt] = React.useState(false);
  const [dnd, setDnd] = React.useState(false);
  const [vol, setVol] = React.useState([72]);
  const [bright, setBright] = React.useState([85]);
  const battery = 88;
  const r = 24;
  const circ = 2 * Math.PI * r;

  return (
    <PreviewChrome title="control_center.qid" meta="Reactive watch + toggles">
      <div className="mx-auto max-w-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-100">Control Center</span>
          <Badge variant={dnd ? "hard" : "easy"}>{dnd ? "QUIET" : "ONLINE"}</Badge>
        </div>

        <div className="flex items-center gap-4 rounded-xl rounded-tr-sm border border-[#2a2b32] bg-[#141418]/90 p-3.5">
          <div className="relative h-14 w-14 shrink-0">
            <svg viewBox="0 0 60 60" className="h-14 w-14 -rotate-90">
              <circle cx="30" cy="30" r={r} fill="none" stroke="#25252b" strokeWidth="5" />
              <circle
                cx="30"
                cy="30"
                r={r}
                fill="none"
                stroke="#6b9e78"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - battery / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-semibold text-zinc-100">
              {battery}%
            </span>
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="text-xs font-medium text-zinc-100">QuinLand Session</div>
            <div className="text-[11px] text-zinc-400">Dwindle tiling · Native layer</div>
            <Progress value={battery} className="h-1.5" />
          </div>
        </div>

        <div className="divide-y divide-[#232329] rounded-xl border border-[#2a2b32] bg-[#141418]/90 px-3.5">
          {[
            { label: "Wi-Fi", checked: wifi, set: setWifi },
            { label: "Bluetooth", checked: bt, set: setBt },
            { label: "Do Not Disturb", checked: dnd, set: setDnd },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2.5 text-xs text-zinc-200">
              <span>{item.label}</span>
              <Switch checked={item.checked} onCheckedChange={item.set} />
            </div>
          ))}
        </div>

        <div className="space-y-3 rounded-xl border border-[#2a2b32] bg-[#141418]/90 p-3.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onContextMenu={(e) => {
                  e.preventDefault();
                  setVol([0]);
                }}
                className="text-zinc-200 hover:underline"
                title="Right-click to mute"
              >
                Volume (r-click mute)
              </button>
              <span className="font-mono text-[11px] text-[#9cb2ca]">
                {vol[0] === 0 ? "0% (muted)" : `${vol[0]}% (active)`}
              </span>
            </div>
            <Slider value={vol} onValueChange={setVol} min={0} max={100} />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-200">Brightness</span>
              <span className="font-mono text-[11px] text-[#c9ab78]">{bright[0]}%</span>
            </div>
            <Slider value={bright} onValueChange={setBright} min={10} max={100} />
          </div>
        </div>
      </div>
    </PreviewChrome>
  );
}

function MotionPreview() {
  const [power, setPower] = React.useState(72);
  const [replay, setReplay] = React.useState(0);
  const [showNote, setShowNote] = React.useState(true);
  const [curve, setCurve] = React.useState("cubic-bezier(0.34, 1.56, 0.64, 1)");
  const [curveLabel, setCurveLabel] = React.useState("spring");

  const curves = [
    { name: "linear", css: "linear" },
    { name: "ease-out", css: "cubic-bezier(0, 0, 0.2, 1)" },
    { name: "smooth", css: "cubic-bezier(0.22, 1, 0.36, 1)" },
    { name: "spring", css: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
    { name: "bouncy", css: "cubic-bezier(0.22, 1.85, 0.36, 1)" },
  ];

  return (
    <PreviewChrome title="motion_demo.qid" meta={`curve: ${curveLabel} · 0% idle CPU`}>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#2c2c34] border-l-[3px] border-l-[#6b9e78] bg-[#141418]/90 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 animate-qid-float items-center justify-center rounded-full border border-[#424550] bg-[#202229] font-mono text-xs font-semibold text-zinc-100">
              M
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-100">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#6b9e78]" />
                Motion Engine
              </div>
              <div className="text-[11px] text-zinc-400">
                Damped springs · enter transitions · hover lift
              </div>
            </div>
          </div>
          <span className="animate-qid-shimmer rounded-full border border-[#35473a] bg-[#17211a] px-2.5 py-0.5 font-mono text-[10px] text-[#8fb89a]">
            ACTIVE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPower((p) => (p >= 88 ? 24 : p + 12))}
            className="rounded-md bg-[#ececef] px-3 py-1.5 text-xs font-semibold text-[#0b0b0d] transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            Step +12% ({power}%)
          </button>
          <button
            type="button"
            onClick={() => setShowNote((v) => !v)}
            className="rounded-md border border-[#32343d] bg-[#18191e] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-transform hover:-translate-y-0.5 active:scale-95"
          >
            {showNote ? "Hide Callout" : "Replay Enter"}
          </button>
          <button
            type="button"
            onClick={() => setReplay((r) => r + 1)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2d323e] bg-[#12141a] px-2.5 py-1.5 font-mono text-[11px] text-zinc-400 hover:text-zinc-200"
          >
            <RotateCcw className="h-3 w-3" />
            Replay
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {curves.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => {
                setCurve(c.css);
                setCurveLabel(c.name);
                setReplay((r) => r + 1);
              }}
              className={cn(
                "rounded border px-2 py-0.5 font-mono text-[10px] transition-colors",
                curveLabel === c.name
                  ? "border-zinc-500 bg-zinc-800 text-zinc-100"
                  : "border-[#26262d] text-zinc-400 hover:text-zinc-200"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div key={replay} className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { label: "Spring Fill", accent: "#5e81ac", value: power },
            { label: "Bouncy Track", accent: "#6b9e78", value: Math.min(100, power + 8) },
            { label: "Smooth Gauge", accent: "#c89b54", value: Math.max(12, power - 14) },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded-xl border border-[#2a2a31] bg-[#141418]/90 p-3.5 transition-transform duration-200 hover:-translate-y-1"
              style={{ borderTop: `2px solid ${tile.accent}` }}
            >
              <div className="text-[11px] font-medium text-zinc-200">{tile.label}</div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#24242b]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${tile.value}%`,
                    backgroundColor: tile.accent,
                    transition: `width 420ms ${curve}`,
                  }}
                />
              </div>
              <div className="mt-2 font-mono text-[10px] text-zinc-400">
                {tile.value}% · {curveLabel}
              </div>
            </div>
          ))}
        </div>

        {showNote && (
          <div className="rounded-lg border border-[#2d323e] border-l-[3px] border-l-[#5e81ac] bg-[#12141a] px-3.5 py-2.5 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-100">
              <Sparkles className="h-3 w-3 text-[#93b0cb]" />
              Re-triggered entrance
            </span>{" "}
            — Hidden nodes automatically replay <code className="font-mono text-[11px] text-[#9cb2ca]">enter: slide-up</code> whenever their condition flips true.
          </div>
        )}
      </div>
    </PreviewChrome>
  );
}

function NotesPreview() {
  const [draft, setDraft] = React.useState("Ship QID dynamic lists & glass blur");
  const [notes, setNotes] = React.useState([
    "Single-file QID backend + UI",
    "Press Enter in input to add + save",
  ]);
  const [saves, setSaves] = React.useState(0);
  const [up, setUp] = React.useState(12);
  const [status, setStatus] = React.useState("Ready");

  React.useEffect(() => {
    const id = window.setInterval(() => setUp((u) => u + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const addNote = () => {
    const v = draft.trim();
    if (!v) return;
    setNotes((prev) => [v, ...prev].slice(0, 12));
    setSaves((s) => s + 1);
    setStatus(`Saved #${saves + 1}`);
    setDraft("");
  };

  return (
    <PreviewChrome title="notes_app.qid" meta="Single-file OS stdlib demo">
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { lbl: "UPTIME (1S)", val: `${up}s` },
            { lbl: "SAVES", val: String(saves) },
            { lbl: "NOTES", val: String(notes.length) },
          ].map((s) => (
            <div key={s.lbl} className="rounded-lg border border-[#272a33] bg-[#131419] px-3 py-2">
              <div className="font-mono text-[9px] tracking-wider text-zinc-500">{s.lbl}</div>
              <div className="mt-0.5 font-mono text-base font-semibold text-zinc-100">{s.val}</div>
            </div>
          ))}
        </div>

        <div className="space-y-2 rounded-xl border border-[#2a2d36] border-l-[3px] border-l-[#5e81ac] bg-[#14151a] p-3.5">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
            <span>/tmp/qid_note.txt</span>
            <span className="text-[#8fb89a]">{status}</span>
          </div>
          <Input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addNote();
            }}
            placeholder="Write a note and press Enter..."
            className="h-8 border-[#2d3039] bg-[#0c0d11] text-xs text-zinc-100"
          />
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={addNote}
              className="rounded-md bg-[#5e81ac] px-3 py-1 text-[11px] font-medium text-white hover:bg-[#6a8fb9]"
            >
              Add + Save
            </button>
            <button
              type="button"
              onClick={() => {
                setNotes((p) => p.slice(1));
                setStatus("Popped last");
              }}
              className="rounded-md border border-[#30333d] bg-[#1c1e24] px-2.5 py-1 text-[11px] text-zinc-300 hover:bg-[#24272f]"
            >
              Pop
            </button>
            <button
              type="button"
              onClick={() => {
                setNotes([]);
                setStatus("Cleared list");
              }}
              className="inline-flex items-center gap-1 rounded-md border border-[#30333d] bg-[#1c1e24] px-2.5 py-1 text-[11px] text-zinc-300 hover:bg-[#24272f]"
            >
              <Trash2 className="h-3 w-3" />
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(notes[0] || draft);
                setStatus("Copied");
                toast.success("Copied note to clipboard");
              }}
              className="inline-flex items-center gap-1 rounded-md border border-[#30333d] bg-[#1c1e24] px-2.5 py-1 text-[11px] text-zinc-300 hover:bg-[#24272f]"
            >
              <Copy className="h-3 w-3" />
              Copy
            </button>
          </div>
        </div>

        <div className="max-h-36 space-y-1.5 overflow-y-auto rounded-lg border border-[#24262f] bg-[#0e0f13] p-2">
          {notes.length === 0 ? (
            <div className="py-5 text-center text-xs text-zinc-500">
              No notes — add one above.
            </div>
          ) : (
            notes.map((n, i) => (
              <div
                key={`${n}-${i}`}
                className="flex items-center gap-2.5 rounded-md border border-[#262933] border-l-2 border-l-[#6b9e78] bg-[#15171d] px-3 py-1.5 text-xs text-zinc-200"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6b9e78]" />
                <span className="truncate">{n}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </PreviewChrome>
  );
}

function BarPreview() {
  const [ws, setWs] = React.useState(1);
  const [layout, setLayout] = React.useState<"DWINDLE" | "MASTER">("DWINDLE");
  const [showToast, setShowToast] = React.useState(true);

  return (
    <PreviewChrome title="bar.qid + notifyd.qid" meta="QuinLand layer-shell">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#262b3d] bg-[#0e1019] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="pr-1.5 font-mono text-[11px] font-semibold text-[#7aa2f7]">QuinLand</span>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setWs(i)}
                className={cn(
                  "h-6 w-6 rounded font-mono text-[10px] font-medium transition-colors border",
                  ws === i
                    ? "border-[#7aa2f7]/60 bg-[#7aa2f7]/15 text-[#c0caf5]"
                    : "border-[#232737] text-zinc-500 hover:text-zinc-300"
                )}
              >
                {i}
              </button>
            ))}
          </div>
          <span className="hidden font-mono text-[10px] text-zinc-400 sm:inline">
            WS {ws} · terminal.elf
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLayout((l) => (l === "DWINDLE" ? "MASTER" : "DWINDLE"))}
              className="rounded border border-[#2c3b2f] bg-[#161f19] px-2 py-0.5 font-mono text-[10px] text-[#8fb89a]"
            >
              {layout}
            </button>
            <span className="font-mono text-[10px] text-zinc-300">18:42</span>
          </div>
        </div>

        <div className="flex min-h-[120px] items-start justify-end rounded-lg border border-dashed border-[#24242c] bg-[#09090c] p-3">
          {showToast ? (
            <div className="w-64 rounded-xl border border-[#7aa2f7]/50 bg-[#141620] p-3 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-100">QuinLand Ready</span>
                <button
                  type="button"
                  onClick={() => setShowToast(false)}
                  className="rounded bg-[#222533] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 hover:bg-[#2c3042]"
                >
                  x
                </button>
              </div>
              <p className="mt-1 text-[11px] text-zinc-400">
                Live layer-shell notification powered by notifyd.qid.
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowToast(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#2b2d36] bg-[#14151a] px-2.5 py-1 text-[11px] text-zinc-300 hover:text-white"
            >
              <Terminal className="h-3 w-3" />
              Trigger Notify Toast
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500">
          <Check className="h-3 w-3 text-[#8fb89a]" />
          <span>SYS_SHELL_LAYER (592) · exclusive_zone: 36px · nocapture: true</span>
        </div>
      </div>
    </PreviewChrome>
  );
}

export function QidPreview({ id, compact = false }: { id: PreviewId; compact?: boolean }) {
  if (id === "scene3d") return <Scene3DPreview compact={compact} />;
  if (id === "hello") return <HelloPreview />;
  if (id === "tokens") return <TokensPreview />;
  if (id === "control") return <ControlCenterPreview />;
  if (id === "motion") return <MotionPreview />;
  if (id === "notes") return <NotesPreview />;
  return <BarPreview />;
}
