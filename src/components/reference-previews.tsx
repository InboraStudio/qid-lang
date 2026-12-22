"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Play, Loader2, Search } from "lucide-react";
import { Switch, Slider, Checkbox, Progress } from "@/components/ui/inputs";
import { cn } from "@/lib/utils";

/* ── Curve timing lookup ────────────────────────────────────────────── */
const CURVE_CSS: Record<string, string> = {
  none: "steps(1, end)",
  linear: "linear",
  ease: "ease",
  "ease-in": "cubic-bezier(0.42, 0, 1, 1)",
  "ease-out": "cubic-bezier(0, 0, 0.2, 1)",
  "ease-in-out": "cubic-bezier(0.42, 0, 0.58, 1)",
  smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  bouncy: "cubic-bezier(0.22, 1.9, 0.36, 1)",
};

export function CurveMiniPreview({ curve }: { curve: string }) {
  const [go, setGo] = React.useState(false);

  React.useEffect(() => {
    const t = window.setTimeout(() => setGo(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  const replay = () => {
    setGo(false);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => setGo(true), 40);
    });
  };

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-background/70 px-3.5 py-2.5">
      <div className="relative h-7 flex-1 overflow-hidden rounded-full border border-border/80 bg-muted/60">
        <div
          className="absolute left-1 top-1 h-5 w-5 rounded-full bg-[#5e81ac] shadow-sm dark:bg-[#93b0cb]"
          style={{
            left: go ? "calc(100% - 28px)" : "4px",
            transitionProperty: "left",
            transitionDuration: curve === "none" ? "1ms" : curve === "spring" || curve === "bouncy" ? "650ms" : "520ms",
            transitionTimingFunction: CURVE_CSS[curve] || "ease",
          }}
        />
      </div>
      <button
        type="button"
        onClick={replay}
        className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-border bg-card px-2.5 font-mono text-[10px] text-foreground transition-colors hover:bg-accent"
      >
        <Play className="h-2.5 w-2.5" /> Replay
      </button>
    </div>
  );
}

/* ── Entrance transition strip ──────────────────────────────────────── */
const ENTER_LIST = [
  "fade", "slide-up", "slide-down", "slide-left", "slide-right", "pop",
] as const;

export function EnterPreviewStrip() {
  const [selected, setSelected] = React.useState<(typeof ENTER_LIST)[number]>("slide-up");
  const [shown, setShown] = React.useState(true);

  const play = (name: (typeof ENTER_LIST)[number]) => {
    setSelected(name);
    setShown(false);
    window.setTimeout(() => setShown(true), 60);
  };

  const hiddenTransform =
    selected === "slide-up" ? "translateY(14px)"
    : selected === "slide-down" ? "translateY(-14px)"
    : selected === "slide-left" ? "translateX(18px)"
    : selected === "slide-right" ? "translateX(-18px)"
    : selected === "pop" ? "scale(0.84)"
    : "none";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {ENTER_LIST.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => play(name)}
            className={cn(
              "rounded-md border px-2 py-1 font-mono text-[10px] transition-colors",
              selected === name
                ? "border-foreground/30 bg-accent font-medium text-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flex h-20 items-center justify-center rounded-lg border border-border bg-background/70">
        <div
          className="rounded-lg border border-border bg-card px-4 py-2 font-mono text-[11px] text-foreground shadow-sm"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? "translate(0,0) scale(1)" : hiddenTransform,
            transition: shown
              ? "opacity 320ms ease, transform 360ms cubic-bezier(0.34, 1.4, 0.64, 1)"
              : "none",
          }}
        >
          enter: {selected}
        </div>
      </div>
    </div>
  );
}

/* ── Continuous loops strip ─────────────────────────────────────────── */
export function LoopPreviewStrip() {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/70 px-3 py-2.5">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#6b9e78]" />
        <span className="font-mono text-[11px] text-foreground">pulse</span>
      </div>
      <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/70 px-3 py-2.5">
        <span className="h-3.5 w-3.5 animate-qid-float rounded border border-border bg-accent" />
        <span className="font-mono text-[11px] text-foreground">float</span>
      </div>
      <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/70 px-3 py-2.5">
        <span className="h-3.5 w-3.5 animate-qid-breathe rounded-full bg-[#5e81ac]/70" />
        <span className="font-mono text-[11px] text-foreground">breathe</span>
      </div>
      <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/70 px-3 py-2.5">
        <span className="animate-qid-shimmer rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[9px] text-foreground">
          LIVE
        </span>
        <span className="font-mono text-[11px] text-foreground">shimmer</span>
      </div>
    </div>
  );
}

/* ── Single rotating 3D primitive preview ───────────────────────────── */
export function Primitive3DMiniPreview({ shape }: { shape: string }) {
  const ref = React.useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const verts: [number, number, number][] = [];
    const edges: [number, number][] = [];

    if (shape === "cube") {
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) verts.push([x, y, z]);
      for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
        const diff = (verts[i][0] !== verts[j][0] ? 1 : 0) + (verts[i][1] !== verts[j][1] ? 1 : 0) + (verts[i][2] !== verts[j][2] ? 1 : 0);
        if (diff === 1) edges.push([i, j]);
      }
    } else if (shape === "pyramid") {
      verts.push([-1, -0.8, -1], [1, -0.8, -1], [1, -0.8, 1], [-1, -0.8, 1], [0, 1.1, 0]);
      edges.push([0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]);
    } else if (shape === "diamond") {
      verts.push([0, 1.2, 0], [0, -1.2, 0], [0.95, 0, 0], [0, 0, 0.95], [-0.95, 0, 0], [0, 0, -0.95]);
      for (const i of [2, 3, 4, 5]) { edges.push([0, i], [1, i]); }
      edges.push([2, 3], [3, 4], [4, 5], [5, 2]);
    } else if (shape === "cone") {
      const seg = 10;
      verts.push([0, 1.1, 0]);
      for (let i = 0; i < seg; i++) {
        const a = (i / seg) * Math.PI * 2;
        verts.push([Math.cos(a), -0.9, Math.sin(a)]);
        edges.push([0, i + 1], [i + 1, ((i + 1) % seg) + 1]);
      }
    } else if (shape === "cylinder") {
      const seg = 10;
      for (let i = 0; i < seg; i++) {
        const a = (i / seg) * Math.PI * 2;
        verts.push([Math.cos(a) * 0.85, -0.95, Math.sin(a) * 0.85]);
        verts.push([Math.cos(a) * 0.85, 0.95, Math.sin(a) * 0.85]);
        const n = (i + 1) % seg;
        edges.push([i * 2, i * 2 + 1], [i * 2, n * 2], [i * 2 + 1, n * 2 + 1]);
      }
    } else if (shape === "plane") {
      const g = 4;
      for (let i = 0; i <= g; i++) {
        for (let j = 0; j <= g; j++) {
          verts.push([(i / g - 0.5) * 2.4, -0.2, (j / g - 0.5) * 2.4]);
        }
      }
      for (let i = 0; i <= g; i++) {
        for (let j = 0; j <= g; j++) {
          const idx = i * (g + 1) + j;
          if (i < g) edges.push([idx, idx + g + 1]);
          if (j < g) edges.push([idx, idx + 1]);
        }
      }
    } else if (shape === "torus") {
      const U = 14, V = 8;
      for (let u = 0; u < U; u++) {
        const a = (u / U) * Math.PI * 2;
        for (let v = 0; v < V; v++) {
          const b = (v / V) * Math.PI * 2;
          verts.push([(0.95 + 0.36 * Math.cos(b)) * Math.cos(a), 0.36 * Math.sin(b), (0.95 + 0.36 * Math.cos(b)) * Math.sin(a)]);
          const u1 = (u + 1) % U, v1 = (v + 1) % V;
          edges.push([u * V + v, u1 * V + v], [u * V + v, u * V + v1]);
        }
      }
    } else {
      // sphere
      const st = 6, sl = 10;
      for (let i = 0; i <= st; i++) {
        const p = (i / st) * Math.PI;
        for (let j = 0; j < sl; j++) {
          const t = (j / sl) * Math.PI * 2;
          verts.push([Math.sin(p) * Math.cos(t), Math.cos(p), Math.sin(p) * Math.sin(t)]);
          const j1 = (j + 1) % sl;
          edges.push([i * sl + j, i * sl + j1]);
          if (i < st) edges.push([i * sl + j, (i + 1) * sl + j]);
        }
      }
    }

    const bg = isLight ? "#f4f2ed" : "#0b0b0f";
    const wire = isLight ? "#7a5724" : "#c89b54";

    let raf = 0;
    let a = 0.4;
    const render = () => {
      a += 0.018;
      const w = (canvas.width = 160);
      const h = (canvas.height = 100);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const cy = Math.cos(a), sy = Math.sin(a);
      const cp = Math.cos(0.45), sp = Math.sin(0.45);
      const proj = (v: [number, number, number]) => {
        const x1 = v[0] * cy - v[2] * sy;
        const z1 = v[0] * sy + v[2] * cy;
        const y2 = v[1] * cp - z1 * sp;
        const z2 = v[1] * sp + z1 * cp + 4.1;
        const f = 92;
        return [w / 2 + (x1 * f) / z2, h / 2 - (y2 * f) / z2];
      };

      ctx.strokeStyle = wire;
      ctx.lineWidth = isLight ? 1.25 : 1.1;
      for (const [i, j] of edges) {
        const p1 = proj(verts[i]);
        const p2 = proj(verts[j]);
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [shape, isLight]);

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-[#f4f2ed] p-2.5 dark:bg-[#0b0b0f]">
      <canvas ref={ref} width={160} height={100} className="h-[100px] w-[160px] rounded" />
      <div className="font-mono text-[10px] leading-relaxed text-zinc-600 dark:text-zinc-400">
        <div className="font-medium text-zinc-900 dark:text-zinc-200">&lt;{shape} /&gt;</div>
        <div>Wireframe auto-spin</div>
        <div>Software Z-buffer</div>
      </div>
    </div>
  );
}

/* ── Live mini visual preview for every Node kind (23) ──────────────── */
export function NodeMiniPreview({ kind }: { kind: string }) {
  const [on, setOn] = React.useState(true);
  const [checked, setChecked] = React.useState(true);
  const [val, setVal] = React.useState([68]);
  const [tab, setTab] = React.useState(0);
  const [clicks, setClicks] = React.useState(0);

  return (
    <div className="flex min-h-[68px] items-center justify-center rounded-lg border border-border bg-background/70 px-4 py-3">
      {kind === "Box" && (
        <div className="rounded-md border border-dashed border-border bg-card px-5 py-2.5 font-mono text-[11px] text-muted-foreground">
          &lt;box&gt; container
        </div>
      )}
      {kind === "Card" && (
        <div className="w-52 rounded-xl border border-border bg-card p-3 shadow-sm">
          <div className="text-xs font-semibold text-foreground">Card Title</div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">Elevated surface panel</div>
        </div>
      )}
      {kind === "Row" && (
        <div className="flex items-center gap-2">
          {["A", "B", "C"].map((x) => (
            <div key={x} className="rounded border border-border bg-card px-3 py-1 font-mono text-[11px]">{x}</div>
          ))}
        </div>
      )}
      {kind === "Col" && (
        <div className="flex w-36 flex-col gap-1.5">
          {["Item 1", "Item 2"].map((x) => (
            <div key={x} className="rounded border border-border bg-card px-3 py-1 text-center font-mono text-[10px]">{x}</div>
          ))}
        </div>
      )}
      {kind === "Grid" && (
        <div className="grid w-56 grid-cols-3 gap-1.5">
          <div className="col-span-2 rounded border border-border bg-card px-2 py-2 text-center font-mono text-[10px]">colSpan=2</div>
          <div className="rounded border border-border bg-card px-2 py-2 text-center font-mono text-[10px]">1</div>
        </div>
      )}
      {kind === "Spacer" && (
        <div className="flex w-64 items-center rounded-md border border-border bg-card px-3 py-1.5 font-mono text-[10px]">
          <span>Left</span>
          <span className="mx-2 flex-1 border-b border-dashed border-muted-foreground/40" />
          <span>Right</span>
        </div>
      )}
      {kind === "Divider" && (
        <div className="w-56 space-y-2 text-center font-mono text-[10px] text-muted-foreground">
          <div>Above</div>
          <div className="h-px w-full bg-border" />
          <div>Below</div>
        </div>
      )}
      {kind === "Text" && (
        <div className="text-center">
          <div className="text-base font-semibold tracking-tight text-foreground">Hello, QID.</div>
          <div className="text-[11px] text-muted-foreground">Inherited color &amp; crisp sizing</div>
        </div>
      )}
      {kind === "Badge" && (
        <div className="flex gap-2">
          <span className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-[#8fb89a]">LIVE</span>
          <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[10px] text-foreground">v5</span>
        </div>
      )}
      {kind === "Circle" && (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card font-mono text-xs font-semibold">IN</div>
          <span className="h-2.5 w-2.5 rounded-full bg-[#6b9e78]" />
        </div>
      )}
      {kind === "Icon" && (
        <div className="flex items-center gap-2 text-xs text-foreground">
          <Search className="h-4 w-4 text-muted-foreground" />
          <span className="font-mono text-[11px]">Vector glyph (29 built-in)</span>
        </div>
      )}
      {kind === "Image" && (
        <div className="flex h-14 w-36 items-center justify-center rounded-lg border border-border bg-gradient-to-br from-[#2b3446] to-[#1a1f28] font-mono text-[10px] text-zinc-200">
          fit: cover
        </div>
      )}
      {kind === "Button" && (
        <button
          type="button"
          onClick={() => setClicks((c) => c + 1)}
          className="rounded-md bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          Click me ({clicks})
        </button>
      )}
      {kind === "Toggle" && (
        <label className="flex cursor-pointer items-center gap-2.5 text-xs">
          <Switch checked={on} onCheckedChange={setOn} />
          <span className="font-mono text-[11px]">{on ? "true" : "false"}</span>
        </label>
      )}
      {kind === "Checkbox" && (
        <label className="flex cursor-pointer items-center gap-2 text-xs">
          <Checkbox checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
          <span>Enable auto-save</span>
        </label>
      )}
      {kind === "Slider" && (
        <div className="flex w-56 items-center gap-3">
          <Slider value={val} onValueChange={setVal} min={0} max={100} />
          <span className="w-8 text-right font-mono text-[11px]">{val[0]}%</span>
        </div>
      )}
      {kind === "Input" && (
        <input
          type="text"
          defaultValue="hello@qid"
          placeholder="Type..."
          className="h-8 w-52 rounded-md border border-input bg-card px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
        />
      )}
      {kind === "Select" && (
        <select className="h-8 w-44 rounded-md border border-input bg-card px-2 text-xs">
          <option>Graphite</option>
          <option>Tokyo Night</option>
          <option>Quiet Sage</option>
        </select>
      )}
      {kind === "Tabs" && (
        <div className="inline-flex rounded-md border border-border bg-muted/60 p-0.5">
          {["Overview", "Controls", "Account"].map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setTab(i)}
              className={cn(
                "rounded px-2.5 py-1 text-[11px] transition-colors",
                tab === i ? "bg-background font-medium text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {kind === "Progress" && (
        <div className="w-56 space-y-1">
          <Progress value={72} className="h-2" />
          <div className="text-right font-mono text-[10px] text-muted-foreground">72%</div>
        </div>
      )}
      {kind === "Ring" && (
        <div className="relative h-14 w-14">
          <svg viewBox="0 0 60 60" className="h-14 w-14 -rotate-90">
            <circle cx="30" cy="30" r="24" fill="none" className="stroke-secondary" strokeWidth="5" />
            <circle cx="30" cy="30" r="24" fill="none" stroke="#6b9e78" strokeWidth="5" strokeLinecap="round" strokeDasharray={150.8} strokeDashoffset={150.8 * 0.22} />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-semibold">78%</span>
        </div>
      )}
      {kind === "Spinner" && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-foreground" />
          <span className="font-mono text-[11px]">Syncing...</span>
        </div>
      )}
      {kind === "Scene3D" && <Primitive3DMiniPreview shape="torus" />}
    </div>
  );
}

/* ── Live mini visual specimen for Style Properties (45) ────────────── */
export function PropertyMiniPreview({ property }: { property: string }) {
  const [hovered, setHovered] = React.useState(false);

  if (property === "display" || property === "columns" || property === "col-span") {
    return (
      <div className="grid grid-cols-3 gap-2 rounded-lg border border-border bg-background/70 p-3">
        <div className={cn("rounded border border-border bg-card py-2 text-center font-mono text-[10px]", property === "col-span" && "col-span-2")}>
          {property === "col-span" ? "colSpan=2" : "1"}
        </div>
        <div className="rounded border border-border bg-card py-2 text-center font-mono text-[10px]">2</div>
        {property !== "col-span" && (
          <div className="rounded border border-border bg-card py-2 text-center font-mono text-[10px]">3</div>
        )}
      </div>
    );
  }
  if (property === "direction" || property === "gap" || property === "align-main" || property === "align-cross" || property === "align-self") {
    return (
      <div
        className={cn(
          "flex rounded-lg border border-border bg-background/70 p-3 gap-2.5",
          property === "align-main" && "justify-between",
          property === "align-cross" && "items-center h-16",
          property === "align-self" && "flex-col items-start"
        )}
      >
        <div className="rounded border border-border bg-card px-2.5 py-1 font-mono text-[10px]">Alpha</div>
        <div className={cn("rounded border border-border bg-card px-2.5 py-1 font-mono text-[10px]", property === "align-self" && "self-end")}>
          Beta
        </div>
      </div>
    );
  }
  if (property === "gradient") {
    return (
      <div className="grid grid-cols-3 gap-2">
        <div className="flex h-12 items-end rounded-lg border border-border p-2 font-mono text-[9px] text-white" style={{ background: "linear-gradient(135deg,#1d2532,#4a6a8f,#9e7b48)" }}>135deg</div>
        <div className="flex h-12 items-end rounded-lg border border-border p-2 font-mono text-[9px] text-white" style={{ background: "radial-gradient(circle at 30% 35%,#2e4239,#121514)" }}>radial</div>
        <div className="flex h-12 items-end rounded-lg border border-border p-2 font-mono text-[9px] text-white" style={{ background: "conic-gradient(from 180deg,#3e5470,#496d56,#8f6f42,#3e5470)" }}>conic</div>
      </div>
    );
  }
  if (property === "glass / glass-blur") {
    return (
      <div className="relative overflow-hidden rounded-lg border border-border bg-gradient-to-r from-[#243246] via-[#1c2924] to-[#32291f] p-3">
        <div className="rounded-md border border-white/15 bg-black/40 px-3 py-2 font-mono text-[11px] text-white backdrop-blur-md">
          glass-blur: 8px over rgba()
        </div>
      </div>
    );
  }
  if (property === "pattern") {
    return (
      <div className="grid grid-cols-2 gap-2">
        <div className="qid-dots flex h-12 items-center justify-center rounded-lg border border-border bg-card font-mono text-[10px] text-muted-foreground">dots</div>
        <div className="qid-grid-pattern flex h-12 items-center justify-center rounded-lg border border-border bg-card font-mono text-[10px] text-muted-foreground">grid</div>
      </div>
    );
  }
  if (property === "shadow") {
    return (
      <div className="flex gap-3 rounded-lg border border-border bg-background/70 p-3.5">
        {["shadow-none", "shadow-sm", "shadow-md", "shadow-xl"].map((s, i) => (
          <div key={s} className={cn("flex-1 rounded-md border border-border bg-card py-2 text-center font-mono text-[10px]", s)}>
            {["none", "soft", "med", "deep"][i]}
          </div>
        ))}
      </div>
    );
  }
  if (property === "sheen") {
    return (
      <div className="rounded-lg border border-border bg-background/70 p-3">
        <div className="rounded-md border border-border bg-[#2c4460] px-3 py-2 font-mono text-[11px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
          sheen: subtle top specular edge
        </div>
      </div>
    );
  }
  if (property === "glow / glow-strength") {
    return (
      <div className="rounded-lg border border-border bg-background/70 p-3">
        <div className="rounded-md border border-[#5e81ac]/60 bg-card px-3 py-2 font-mono text-[11px] shadow-[0_0_16px_rgba(94,129,172,0.3)]">
          glow: #5e81ac soft
        </div>
      </div>
    );
  }
  if (property === "border-corner") {
    return (
      <div className="flex gap-2.5 rounded-lg border border-border bg-background/70 p-3">
        <div className="flex-1 rounded-sm border border-border bg-card py-1.5 text-center font-mono text-[10px]">sharp</div>
        <div className="flex-1 rounded-lg border border-border bg-card py-1.5 text-center font-mono text-[10px]">10px</div>
        <div className="flex-1 rounded-full border border-border bg-card py-1.5 text-center font-mono text-[10px]">pill</div>
      </div>
    );
  }
  if (property === "border-style") {
    return (
      <div className="flex gap-2.5 rounded-lg border border-border bg-background/70 p-3">
        <div className="flex-1 rounded-md border border-border bg-card py-1.5 text-center font-mono text-[10px]">solid</div>
        <div className="flex-1 rounded-md border border-dashed border-foreground/40 bg-card py-1.5 text-center font-mono text-[10px]">dashed</div>
      </div>
    );
  }
  if (property === "tracking") {
    return (
      <div className="flex items-center justify-between rounded-lg border border-border bg-background/70 px-3.5 py-2.5 text-xs">
        <span className="tracking-normal">Normal</span>
        <span className="font-mono uppercase tracking-[0.2em]">Wide Tracking</span>
      </div>
    );
  }
  if (property === "text-decoration") {
    return (
      <div className="flex items-center gap-4 rounded-lg border border-border bg-background/70 px-3.5 py-2.5 text-xs">
        <span className="underline underline-offset-4">underline</span>
        <span className="text-muted-foreground line-through">line-through</span>
      </div>
    );
  }
  if (property === "text-overflow") {
    return (
      <div className="rounded-lg border border-border bg-background/70 p-3">
        <div className="max-w-[200px] truncate rounded border border-border bg-card px-2.5 py-1 font-mono text-[11px]">
          /home/user/very-long-filename-truncated.qid
        </div>
      </div>
    );
  }
  if (property === "font-family") {
    return (
      <div className="flex items-center justify-between rounded-lg border border-border bg-background/70 px-3.5 py-2.5 text-xs">
        <span>Sans UI Label</span>
        <span className="font-mono text-[11px]">Mono 0x7AA2F7</span>
      </div>
    );
  }
  if (property === "font-weight") {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-border bg-background/70 px-3.5 py-2.5 text-xs">
        <span className="font-light">light</span>
        <span className="font-normal">regular</span>
        <span className="font-medium">medium</span>
        <span className="font-semibold">semibold</span>
        <span className="font-bold">bold</span>
      </div>
    );
  }
  if (property === "opacity") {
    return (
      <div className="flex gap-2 rounded-lg border border-border bg-background/70 p-3">
        {[1, 0.7, 0.4, 0.2].map((o) => (
          <div key={o} className="flex-1 rounded bg-foreground py-1.5 text-center font-mono text-[10px] text-background" style={{ opacity: o }}>
            {o}
          </div>
        ))}
      </div>
    );
  }
  if (property === "animate") {
    return <CurveMiniPreview curve="spring" />;
  }
  if (property === "enter / enter-speed / delay") {
    return <EnterPreviewStrip />;
  }
  if (property === "loop / loop-speed") {
    return <LoopPreviewStrip />;
  }
  if (property === "hover { ... }") {
    return (
      <div className="rounded-lg border border-border bg-background/70 p-3">
        <button
          type="button"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={cn(
            "rounded-md border px-3.5 py-1.5 font-mono text-[11px] transition-all duration-150",
            hovered
              ? "-translate-y-0.5 border-foreground/40 bg-accent text-foreground shadow-sm"
              : "border-border bg-card text-muted-foreground"
          )}
        >
          Hover me → lift: 2px
        </button>
      </div>
    );
  }
  if (property === "active { ... }") {
    return (
      <div className="rounded-lg border border-border bg-background/70 p-3">
        <button
          type="button"
          className="rounded-md border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] text-foreground transition-transform active:scale-95"
        >
          Press &amp; hold → scale: 95
        </button>
      </div>
    );
  }
  if (property === "track-color / fill-color") {
    return (
      <div className="rounded-lg border border-border bg-background/70 px-3.5 py-3">
        <Progress value={64} className="h-2" />
      </div>
    );
  }

  return null;
}
