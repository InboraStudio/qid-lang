"use client";

import * as React from "react";
import {
  Search, Plus, X, Check, Settings, Home, Folder, File, Trash2, Edit3,
  Bell, User, Lock, Wifi, Volume2, Sun, Moon, Play, Pause, ChevronLeft,
  ChevronRight, ChevronUp, ChevronDown, Menu, Star, Heart, RefreshCw,
  Terminal, Code2, Loader2,
} from "lucide-react";
import {
  type QidAstNode,
  type QidParseResult,
  evalCondition,
  evalInterpolation,
  resolveQidColor,
  runQidAction,
} from "@/lib/qid-parser";
import { Switch, Slider, Checkbox, Progress } from "@/components/ui/inputs";
import { Scene3DPreview } from "@/components/scene3d-preview";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  search: Search, plus: Plus, close: X, check: Check, settings: Settings,
  home: Home, folder: Folder, file: File, trash: Trash2, edit: Edit3,
  bell: Bell, user: User, lock: Lock, wifi: Wifi, volume: Volume2,
  sun: Sun, moon: Moon, play: Play, pause: Pause,
  "chevron-left": ChevronLeft, "chevron-right": ChevronRight,
  "chevron-up": ChevronUp, "chevron-down": ChevronDown,
  menu: Menu, star: Star, heart: Heart, refresh: RefreshCw,
  terminal: Terminal, code: Code2,
};

export function QidVectorIcon({
  name,
  className,
  style,
}: {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} style={style} />;
}

function getStyleObj(
  node: QidAstNode,
  parsed: QidParseResult,
  stateMap: Record<string, number | string | boolean | string[]>
): React.CSSProperties {
  const merged: Record<string, string> = {};
  const clsList = (node.attrs.class || "").split(/\s+/).filter(Boolean);
  for (const c of clsList) {
    Object.assign(merged, parsed.classes[c] || {});
  }

  const pick = (...keys: string[]): string | undefined => {
    for (const k of keys) {
      if (node.attrs[k] !== undefined) return node.attrs[k];
    }
    for (const k of keys) {
      if (merged[k] !== undefined) return merged[k];
    }
    return undefined;
  };

  const style: React.CSSProperties = {};

  const bgRaw = pick("bg", "background", "background-color");
  const bg = resolveQidColor(bgRaw, parsed.tokens);
  if (bg && !bg.startsWith("{")) style.backgroundColor = bg;

  const grad = pick("gradient");
  if (grad) {
    const stops = [...grad.matchAll(/#[0-9a-fA-F]{3,8}/g)].map((m) => m[0]);
    if (stops.length >= 2) {
      if (grad.includes("radial")) style.backgroundImage = `radial-gradient(circle at 30% 35%, ${stops.join(", ")})`;
      else if (grad.includes("conic")) style.backgroundImage = `conic-gradient(from 180deg, ${stops.join(", ")})`;
      else if (grad.includes("horizontal")) style.backgroundImage = `linear-gradient(90deg, ${stops.join(", ")})`;
      else style.backgroundImage = `linear-gradient(135deg, ${stops.join(", ")})`;
    }
  }

  const color = resolveQidColor(pick("color", "text-color"), parsed.tokens);
  if (color && !color.startsWith("{")) style.color = color;

  const pad = pick("padding", "pad");
  if (pad) style.padding = pad;
  const px = pick("padding-x", "px");
  if (px) { style.paddingLeft = px; style.paddingRight = px; }
  const py = pick("padding-y", "py");
  if (py) { style.paddingTop = py; style.paddingBottom = py; }

  const round = pick("round", "corner", "border-corner");
  if (round) {
    if (round === "pill") style.borderRadius = "9999px";
    else if (round === "soft") style.borderRadius = "10px";
    else if (round === "sharp") style.borderRadius = "2px";
    else style.borderRadius = round;
  }

  const border = pick("border");
  if (border) {
    const parts = border.split(/\s+/);
    if (parts.length >= 3) {
      const bc = resolveQidColor(parts.slice(2).join(" "), parsed.tokens) || "#2a2a32";
      style.border = `${parts[0]} ${parts[1]} ${bc}`;
    } else {
      style.border = border;
    }
  } else {
    const bw = pick("border-width", "borderWidth");
    const bc = resolveQidColor(pick("border-color", "borderColor"), parsed.tokens);
    if (bw || bc) style.border = `${bw || "1px"} solid ${bc || "#27272e"}`;
  }

  const gap = pick("gap", "space");
  if (gap) style.gap = gap;

  const fs = pick("font-size", "size");
  if (fs && ["text", "heading", "h1", "h2", "p", "label", "badge", "button", "btn"].includes(node.tag)) {
    style.fontSize = fs;
  }
  const fw = pick("font-weight", "weight");
  if (fw) {
    const map: Record<string, number> = {
      thin: 200, light: 300, normal: 400, regular: 400,
      medium: 500, semibold: 600, bold: 700, heavy: 800,
    };
    style.fontWeight = map[fw] || (parseInt(fw, 10) || 400);
  }
  if (pick("font-family", "fontFamily") === "mono") {
    style.fontFamily = "var(--font-mono), monospace";
  }

  const dir = pick("direction");
  if (dir === "row") style.flexDirection = "row";
  else if (dir === "col" || dir === "column") style.flexDirection = "column";

  const alignMain = pick("align-main", "alignMain", "justify");
  const mainMap: Record<string, string> = {
    start: "flex-start", center: "center", end: "flex-end",
    between: "space-between", around: "space-around", evenly: "space-evenly",
  };
  if (alignMain && mainMap[alignMain]) style.justifyContent = mainMap[alignMain];

  const alignCross = pick("align-cross", "alignCross", "align");
  const crossMap: Record<string, string> = {
    start: "flex-start", center: "center", end: "flex-end", stretch: "stretch",
  };
  if (alignCross && crossMap[alignCross]) style.alignItems = crossMap[alignCross];

  const w = pick("width");
  if (w && node.tag !== "window") style.maxWidth = w.endsWith("%") ? w : `min(100%, ${w})`;
  const h = pick("height");
  if (h && node.tag !== "window" && !["input", "button", "progress", "circle"].includes(node.tag)) {
    style.minHeight = h;
  }
  if (node.tag === "circle") {
    style.width = w || "40px";
    style.height = h || w || "40px";
  }

  const span = pick("col-span", "colSpan");
  if (span) style.gridColumn = `span ${parseInt(span, 10) || 1} / span ${parseInt(span, 10) || 1}`;

  const cols = pick("columns");
  if (cols && node.tag === "grid") {
    style.gridTemplateColumns = `repeat(${Math.max(1, parseInt(cols, 10) || 2)}, minmax(0, 1fr))`;
  }

  if (pick("grow", "flex-grow")) style.flex = 1;
  if (pick("overflow") === "scroll") { style.overflowY = "auto"; style.maxHeight = "160px"; }
  if (pick("pattern") === "dots") {
    style.backgroundImage = "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)";
    style.backgroundSize = "16px 16px";
  }
  if (pick("pattern") === "grid") {
    style.backgroundImage =
      "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)";
    style.backgroundSize = "18px 18px";
  }
  if (pick("text-decoration") === "line-through") style.textDecoration = "line-through";
  if (pick("text-decoration") === "underline") style.textDecoration = "underline";
  if (pick("tracking")) style.letterSpacing = pick("tracking");

  const showIf = node.attrs.showIf;
  if (showIf && !evalCondition(showIf, stateMap)) style.display = "none";

  return style;
}

function bindVarName(attrVal: string | undefined): string | null {
  if (!attrVal) return null;
  const m = attrVal.match(/^\{([a-zA-Z_][a-zA-Z0-9_]*)\}$/);
  return m ? m[1] : null;
}

export function QidLiveRunner({
  parsed,
  stateMap,
  setStateMap,
}: {
  parsed: QidParseResult;
  stateMap: Record<string, number | string | boolean | string[]>;
  setStateMap: React.Dispatch<
    React.SetStateAction<Record<string, number | string | boolean | string[]>>
  >;
}) {
  const renderNode = (
    node: QidAstNode | string,
    key: React.Key,
    extraVars: Record<string, number | string | boolean | string[]> = {}
  ): React.ReactNode => {
    const scope = { ...stateMap, ...extraVars };
    if (typeof node === "string") {
      return <React.Fragment key={key}>{evalInterpolation(node, scope)}</React.Fragment>;
    }

    const st = getStyleObj(node, parsed, scope);
    if (st.display === "none") return null;
    const tag = node.tag;

    if (tag === "if") {
      const ok = node.attrs.when ? evalCondition(node.attrs.when, scope) : true;
      return ok ? (
        <React.Fragment key={key}>
          {node.children.map((c, idx) => renderNode(c, idx, extraVars))}
        </React.Fragment>
      ) : null;
    }

    if (tag === "else") {
      return null;
    }

    if (tag === "each") {
      const listName = node.attrs.in || "";
      const arr = Array.isArray(scope[listName]) ? (scope[listName] as string[]) : [];
      const max = parseInt(node.attrs.max || "12", 10);
      return (
        <div key={key} className="flex flex-col gap-1.5" style={st}>
          {arr.slice(0, max).map((item, idx) => (
            <React.Fragment key={idx}>
              {node.children.map((c, ci) =>
                renderNode(c, `${idx}-${ci}`, { ...extraVars, [node.attrs.item || "item"]: item })
              )}
            </React.Fragment>
          ))}
        </div>
      );
    }

    const renderChildrenWithElse = (children: (QidAstNode | string)[]) => {
      const out: React.ReactNode[] = [];
      let lastIfResult: boolean | null = null;
      children.forEach((child, idx) => {
        if (typeof child !== "string" && child.tag === "if") {
          const ok = child.attrs.when ? evalCondition(child.attrs.when, scope) : true;
          lastIfResult = ok;
          if (ok) out.push(<React.Fragment key={idx}>{renderChildrenWithElse(child.children)}</React.Fragment>);
        } else if (typeof child !== "string" && child.tag === "else") {
          if (lastIfResult === false) {
            out.push(<React.Fragment key={idx}>{renderChildrenWithElse(child.children)}</React.Fragment>);
          }
          lastIfResult = null;
        } else {
          lastIfResult = null;
          out.push(renderNode(child, idx, extraVars));
        }
      });
      return out;
    };

    if (tag === "window") {
      return (
        <div
          key={key}
          className="flex min-h-[260px] flex-col gap-3 rounded-lg border border-[#24242a] bg-[#0e0e11] p-5 text-zinc-100"
          style={st}
        >
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "card") {
      return (
        <div
          key={key}
          className="flex flex-col gap-2.5 rounded-xl border border-[#27272e] bg-[#141418] p-4"
          style={st}
        >
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "row") {
      return (
        <div key={key} className="flex flex-row flex-wrap items-center gap-2" style={st}>
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "col" || tag === "column" || tag === "box" || tag === "div") {
      return (
        <div key={key} className="flex flex-col gap-2" style={st}>
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "grid") {
      const cols = parseInt(node.attrs.columns || "0", 10);
      return (
        <div
          key={key}
          className="grid gap-3"
          style={{
            gridTemplateColumns: cols > 0 ? `repeat(${cols}, minmax(0, 1fr))` : st.gridTemplateColumns || "repeat(2, minmax(0, 1fr))",
            ...st,
          }}
        >
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "heading" || tag === "h1" || tag === "h2") {
      return (
        <div
          key={key}
          className="text-lg font-semibold tracking-tight text-zinc-100"
          style={st}
        >
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "text" || tag === "p" || tag === "label") {
      return (
        <div
          key={key}
          className="text-xs leading-relaxed text-zinc-300"
          style={st}
          onContextMenu={
            node.attrs.onRightClick
              ? (e) => {
                  e.preventDefault();
                  setStateMap((prev) => runQidAction(node.attrs.onRightClick, prev));
                }
              : undefined
          }
        >
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "badge" || tag === "chip" || tag === "pill") {
      return (
        <span
          key={key}
          className="inline-flex w-fit items-center rounded-full border border-[#2d3038] bg-[#1a1c22] px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-200"
          style={st}
        >
          {renderChildrenWithElse(node.children)}
        </span>
      );
    }

    if (tag === "circle" || tag === "avatar" || tag === "dot") {
      return (
        <div
          key={key}
          className="flex shrink-0 items-center justify-center rounded-full border border-[#343640] bg-[#1f2128] font-mono text-xs font-semibold text-zinc-100"
          style={st}
        >
          {renderChildrenWithElse(node.children)}
        </div>
      );
    }

    if (tag === "divider" || tag === "hr") {
      return <div key={key} className="my-1 h-px w-full bg-[#24242b]" />;
    }

    if (tag === "spacer" || tag === "flex") {
      return <div key={key} className="flex-1" />;
    }

    if (tag === "icon") {
      return (
        <QidVectorIcon
          key={key}
          name={node.attrs.name || "code"}
          className="h-4 w-4 shrink-0 text-zinc-200"
          style={{
            width: node.attrs.size || "16px",
            height: node.attrs.size || "16px",
            color: resolveQidColor(node.attrs.color, parsed.tokens),
          }}
        />
      );
    }

    if (tag === "spinner" || tag === "loader") {
      return <Loader2 key={key} className="h-4 w-4 animate-spin text-[#93b0cb]" />;
    }

    if (tag === "button" || tag === "btn") {
      const disabled = node.attrs.disabled ? evalCondition(node.attrs.disabled, scope) : false;
      return (
        <button
          key={key}
          type="button"
          disabled={disabled}
          onClick={() => {
            if (node.attrs.onClick) setStateMap((prev) => runQidAction(node.attrs.onClick, prev));
          }}
          onContextMenu={
            node.attrs.onRightClick
              ? (e) => {
                  e.preventDefault();
                  setStateMap((prev) => runQidAction(node.attrs.onRightClick, prev));
                }
              : undefined
          }
          className={cn(
            "inline-flex w-fit items-center justify-center rounded-md border border-[#32343d] bg-[#1f2027] px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition-transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-40"
          )}
          style={st}
        >
          {renderChildrenWithElse(node.children)}
        </button>
      );
    }

    if (tag === "input" || tag === "textbox") {
      const vName = bindVarName(node.attrs.value);
      const val = vName ? String(scope[vName] ?? "") : "";
      return (
        <input
          key={key}
          type={node.attrs.type === "password" ? "password" : "text"}
          value={val}
          placeholder={node.attrs.placeholder || ""}
          onChange={(e) => {
            const v = e.target.value;
            if (vName) setStateMap((prev) => ({ ...prev, [vName]: v }));
            if (node.attrs.onText) setStateMap((prev) => runQidAction(node.attrs.onText, prev));
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && node.attrs.onSubmit) {
              setStateMap((prev) => runQidAction(node.attrs.onSubmit, prev));
            }
          }}
          className="h-8 w-full max-w-xs rounded-md border border-[#2d3039] bg-[#0a0a0d] px-2.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500"
          style={st}
        />
      );
    }

    if (tag === "toggle" || tag === "switch") {
      const vName = bindVarName(node.attrs.checked);
      const checked = vName ? Boolean(scope[vName]) : false;
      return (
        <Switch
          key={key}
          checked={checked}
          onCheckedChange={(c) => {
            if (vName) setStateMap((prev) => ({ ...prev, [vName]: typeof prev[vName] === "boolean" ? c : c ? 1 : 0 }));
          }}
        />
      );
    }

    if (tag === "checkbox" || tag === "check") {
      const vName = bindVarName(node.attrs.checked);
      const checked = vName ? Boolean(scope[vName]) : false;
      return (
        <label key={key} className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-200">
          <Checkbox
            checked={checked}
            onCheckedChange={(c) => {
              if (vName) setStateMap((prev) => ({ ...prev, [vName]: Boolean(c) }));
            }}
          />
          <span>{node.attrs.label || ""}</span>
        </label>
      );
    }

    if (tag === "slider" || tag === "range") {
      const vName = bindVarName(node.attrs.value);
      const num = vName ? Number(scope[vName] || 0) : 50;
      const min = parseInt(node.attrs.min || "0", 10);
      const max = parseInt(node.attrs.max || "100", 10);
      return (
        <Slider
          key={key}
          value={[Math.max(min, Math.min(max, num))]}
          min={min}
          max={max}
          onValueChange={(vals) => {
            if (vName) setStateMap((prev) => ({ ...prev, [vName]: vals[0] }));
          }}
          className="my-1"
        />
      );
    }

    if (tag === "progress" || tag === "bar") {
      const vName = bindVarName(node.attrs.value);
      const val = vName ? Number(scope[vName] || 0) : parseInt(node.attrs.value || "50", 10);
      const max = parseInt(node.attrs.max || "100", 10) || 100;
      return <Progress key={key} value={(val / max) * 100} className="h-2" />;
    }

    if (tag === "ring" || tag === "gauge") {
      const vName = bindVarName(node.attrs.value);
      const val = vName ? Number(scope[vName] || 0) : parseInt(node.attrs.value || "70", 10);
      const max = parseInt(node.attrs.max || "100", 10) || 100;
      const pct = Math.max(0, Math.min(100, (val / max) * 100));
      const r = 24;
      const circ = 2 * Math.PI * r;
      const fill = resolveQidColor(node.attrs.fill, parsed.tokens) || "#6b9e78";
      return (
        <div key={key} className="relative h-14 w-14 shrink-0">
          <svg viewBox="0 0 60 60" className="h-14 w-14 -rotate-90">
            <circle cx="30" cy="30" r={r} fill="none" stroke="#25252b" strokeWidth="5" />
            <circle
              cx="30"
              cy="30"
              r={r}
              fill="none"
              stroke={fill}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - pct / 100)}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-semibold text-zinc-100">
            {node.children.length > 0 ? renderChildrenWithElse(node.children) : `${Math.round(pct)}%`}
          </span>
        </div>
      );
    }

    if (tag === "tabs" || tag === "segmented") {
      const opts = (node.attrs.options || "Tab 1|Tab 2").split("|");
      const vName = bindVarName(node.attrs.value);
      const idx = vName ? Number(scope[vName] || 0) : 0;
      return (
        <div key={key} className="inline-flex w-fit items-center gap-0.5 rounded-md border border-[#282930] bg-[#0b0b0e] p-0.5">
          {opts.map((opt, i) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                if (vName) setStateMap((prev) => ({ ...prev, [vName]: i }));
              }}
              className={cn(
                "rounded px-2.5 py-1 text-[11px] transition-colors",
                i === idx ? "bg-[#22232a] font-medium text-zinc-100" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      );
    }

    if (tag === "select" || tag === "dropdown") {
      const opts = (node.attrs.options || "Option A|Option B").split("|");
      const vName = bindVarName(node.attrs.value);
      const idx = vName ? Number(scope[vName] || 0) : 0;
      return (
        <select
          key={key}
          value={idx}
          onChange={(e) => {
            if (vName) setStateMap((prev) => ({ ...prev, [vName]: parseInt(e.target.value, 10) }));
          }}
          className="h-8 rounded-md border border-[#2d3039] bg-[#0c0c10] px-2.5 text-xs text-zinc-100 focus:outline-none"
          style={st}
        >
          {opts.map((opt, i) => (
            <option key={opt} value={i}>{opt}</option>
          ))}
        </select>
      );
    }

    if (tag === "img" || tag === "image") {
      return (
        <div
          key={key}
          className="flex h-20 w-full items-center justify-center rounded-lg border border-[#2a2b34] bg-gradient-to-br from-[#191d28] via-[#12141c] to-[#1a1f1c] font-mono text-[10px] text-zinc-400"
          style={st}
        >
          {node.attrs.src || "image"}
        </div>
      );
    }

    if (tag === "scene3d") {
      return <Scene3DPreview key={key} compact />;
    }

    return (
      <div key={key} style={st}>
        {renderChildrenWithElse(node.children)}
      </div>
    );
  };

  if (!parsed.root) {
    return (
      <div className="rounded-lg border border-[#27272e] bg-[#0d0d10] p-6 text-center text-xs text-zinc-400">
        Edit the JSX <code className="font-mono text-zinc-200">window main()</code> block to see live preview here.
      </div>
    );
  }

  return <>{renderNode(parsed.root, "root")}</>;
}
