"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { RotateCcw } from "lucide-react";
import { QidProgram, keyOf, type QidProblem } from "@/lib/qid-engine";
import { cn } from "@/lib/utils";

const CURSORS = ["default", "pointer", "text", "grab", "move"];

export interface QidLiveProps {
  source: string;
  name?: string;
  files?: Record<string, string>;
  /** the size of the pretend screen for a shell */
  width?: number;
  height?: number;
  className?: string;
  /** what it asked the desktop for, and what it printed */
  onSay?: (line: string) => void;
  onProblems?: (p: QidProblem[]) => void;
}

/** A .qid program that runs: the engine draws into a canvas, and the canvas passes on the pointer and the keys. */
export function QidLive({ source, name = "program.qid", files, width = 960, height = 540, className, onSay, onProblems }: QidLiveProps) {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const program = React.useRef<QidProgram | null>(null);
  const wake = React.useRef<() => void>(() => {});
  const calls = React.useRef({ onSay, onProblems, dark });
  calls.current = { onSay, onProblems, dark };
  const [near, setNear] = React.useState(false);
  const [round, setRound] = React.useState(0);
  const [size, setSize] = React.useState<{ w: number; h: number } | null>(null);
  const [problems, setProblems] = React.useState<QidProblem[]>([]);
  const [failed, setFailed] = React.useState("");

  // It starts when it comes near the screen, and rests while it is away.
  const seen = React.useRef(false);
  React.useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const watch = new IntersectionObserver(([e]) => {
      seen.current = e.isIntersecting;
      if (e.isIntersecting) { setNear(true); wake.current(); }
    }, { rootMargin: "200px" });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  React.useEffect(() => {
    if (!near) return;
    let gone = false;
    let frame = 0;
    let timer = 0;
    const found: QidProblem[] = [];
    const tell = () => { if (!gone) { setProblems([...found]); calls.current.onProblems?.([...found]); } };

    QidProgram.start({
      source, name, files, width, height, dark: calls.current.dark,
      onPrint: (l) => calls.current.onSay?.(l),
      onAsked: (l) => calls.current.onSay?.(`asked for ${l}`),
      onCursor: (k) => { if (canvas.current) canvas.current.style.cursor = CURSORS[k] ?? "default"; },
      onProblem: (p) => { if (found.length < 20) found.push(p); if (program.current) tell(); },
    }).then((p) => {
      if (gone) return;
      setFailed("");
      // A program with a mistake does not take the place of one that works.
      if (!p.ok) { tell(); return; }
      program.current = p;
      tell();
      setSize({ w: p.width, h: p.height });
      const ctx = canvas.current?.getContext("2d");
      const tick = () => {
        frame = 0;
        window.clearTimeout(timer);
        if (gone || !ctx || !canvas.current || !seen.current || document.hidden) return;
        const t = performance.now();
        const did = p.step(t);
        if (did & 2) {
          if (canvas.current.width !== p.width || canvas.current.height !== p.height) { canvas.current.width = p.width; canvas.current.height = p.height; }
          ctx.putImageData(new ImageData(p.pixels(), p.width, p.height), 0, 0);
        }
        if (did & 4 || p.crashed) { calls.current.onSay?.("the program has ended"); return; }
        if (did & 1) frame = requestAnimationFrame(tick);
        else timer = window.setTimeout(go, Math.min(p.next(performance.now()), 60000));
      };
      const go = () => { if (!frame && !gone) frame = requestAnimationFrame(tick); };
      wake.current = go;
      go();
    }, (e: Error) => { if (!gone) setFailed(e.message); });

    const back = () => wake.current();
    document.addEventListener("visibilitychange", back);
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", back);
      wake.current = () => {};
      program.current = null;
    };
  }, [near, round, source, name, files, width, height]);

  React.useEffect(() => { program.current?.setDark(dark); wake.current(); }, [dark]);

  const to = (e: { clientX: number; clientY: number }) => {
    const p = program.current, c = canvas.current;
    if (!p || !c) return null;
    const r = c.getBoundingClientRect();
    p.move(((e.clientX - r.left) * p.width) / r.width, ((e.clientY - r.top) * p.height) / r.height);
    wake.current();
    return p;
  };
  const mods = (e: React.PointerEvent) => (e.shiftKey ? 1 : 0) | (e.ctrlKey || e.metaKey ? 2 : 0) | (e.altKey ? 4 : 0);
  const button = (e: React.PointerEvent) => (e.button === 1 ? 3 : e.button === 2 ? 2 : 1);

  // React listens to the wheel passively, and this has to be able to keep the page still.
  React.useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (document.activeElement !== el || !to(e)) return;
      e.preventDefault();
      program.current?.wheel(e.deltaMode ? -e.deltaY / 3 : -e.deltaY / 100);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);

  return (
    <div className={cn("group/live relative flex min-h-[120px] items-center justify-center overflow-hidden", className)}>
      <canvas
        ref={canvas}
        tabIndex={0}
        width={size?.w ?? width}
        height={size?.h ?? height}
        aria-label={`${name}, running. Click it to use it with the keyboard.`}
        className="block h-auto max-w-full touch-pan-y rounded-lg outline-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground/30"
        style={{ visibility: size ? "visible" : "hidden" }}
        onPointerMove={(e) => to(e)}
        onPointerLeave={() => { program.current?.leave(); wake.current(); }}
        onPointerDown={(e) => {
          const p = to(e);
          if (!p) return;
          e.currentTarget.focus({ preventScroll: true });
          e.currentTarget.setPointerCapture(e.pointerId);
          p.button(button(e), true, mods(e));
          wake.current();
        }}
        onPointerUp={(e) => { to(e)?.button(button(e), false, mods(e)); wake.current(); }}
        onPointerCancel={() => { program.current?.button(1, false); program.current?.leave(); wake.current(); }}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          const k = keyOf(e);
          // Tab leaves, and the browser keeps its own shortcuts.
          if (!k || !program.current || ((e.ctrlKey || e.metaKey) && !"acvxz".includes(e.key.toLowerCase()))) return;
          e.preventDefault();
          program.current.key(k[0], k[1]);
          wake.current();
        }}
      />
      {!size && !problems.length && !failed && <span className="absolute text-xs text-muted-foreground">Starting...</span>}
      {failed && <span className="absolute px-6 text-center text-xs text-muted-foreground">The engine could not be loaded ({failed}).</span>}
      {!size && problems.length > 0 && (
        <span className="absolute px-6 text-center font-mono text-xs text-muted-foreground">
          line {problems[0].line}: {problems[0].message}
        </span>
      )}
      {size && (
        <button
          type="button"
          aria-label="Start again"
          title="Start again"
          onClick={() => { setSize(null); setRound((r) => r + 1); }}
          className="absolute right-2 top-2 rounded-md border border-border bg-card/90 p-1.5 text-muted-foreground opacity-0 transition-opacity hover:text-foreground focus:opacity-100 group-hover/live:opacity-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
