"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/inputs";
import { Badge } from "@/components/ui/badge";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface MeshObj {
  verts: Vec3[];
  faces: number[][];
  color: [number, number, number];
  pos: Vec3;
  rot: Vec3;
  spin: Vec3;
  metal: number;
}

function hexRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function makeCube(s: number): { verts: Vec3[]; faces: number[][] } {
  const h = s * 0.5;
  const verts = [
    { x: -h, y: -h, z: -h }, { x: h, y: -h, z: -h },
    { x: h, y: h, z: -h },   { x: -h, y: h, z: -h },
    { x: -h, y: -h, z: h },  { x: h, y: -h, z: h },
    { x: h, y: h, z: h },    { x: -h, y: h, z: h },
  ];
  const faces = [
    [0, 3, 2, 1], [4, 5, 6, 7],
    [0, 1, 5, 4], [2, 3, 7, 6],
    [0, 4, 7, 3], [1, 2, 6, 5],
  ];
  return { verts, faces };
}

function makePyramid(s: number): { verts: Vec3[]; faces: number[][] } {
  const h = s * 0.55;
  const verts = [
    { x: -h, y: -h, z: -h }, { x: h, y: -h, z: -h },
    { x: h, y: -h, z: h },   { x: -h, y: -h, z: h },
    { x: 0, y: h, z: 0 },
  ];
  const faces = [
    [0, 1, 2, 3],
    [0, 4, 1], [1, 4, 2], [2, 4, 3], [3, 4, 0],
  ];
  return { verts, faces };
}

function makeDiamond(s: number): { verts: Vec3[]; faces: number[][] } {
  const h = s * 0.85;
  const r = s * 0.55;
  const verts = [
    { x: 0, y: h, z: 0 }, { x: 0, y: -h, z: 0 },
    { x: r, y: 0, z: 0 }, { x: 0, y: 0, z: r },
    { x: -r, y: 0, z: 0 }, { x: 0, y: 0, z: -r },
  ];
  const faces = [
    [0, 2, 3], [0, 3, 4], [0, 4, 5], [0, 5, 2],
    [1, 3, 2], [1, 4, 3], [1, 5, 4], [1, 2, 5],
  ];
  return { verts, faces };
}

function makeTorus(R: number, r: number, segU = 18, segV = 10): { verts: Vec3[]; faces: number[][] } {
  const verts: Vec3[] = [];
  const faces: number[][] = [];
  for (let u = 0; u < segU; u++) {
    const a = (u / segU) * Math.PI * 2;
    for (let v = 0; v < segV; v++) {
      const b = (v / segV) * Math.PI * 2;
      const x = (R + r * Math.cos(b)) * Math.cos(a);
      const y = r * Math.sin(b);
      const z = (R + r * Math.cos(b)) * Math.sin(a);
      verts.push({ x, y, z });
    }
  }
  for (let u = 0; u < segU; u++) {
    const u1 = (u + 1) % segU;
    for (let v = 0; v < segV; v++) {
      const v1 = (v + 1) % segV;
      faces.push([u * segV + v, u1 * segV + v, u1 * segV + v1, u * segV + v1]);
    }
  }
  return { verts, faces };
}

function makeSphere(rad: number, stacks = 8, slices = 12): { verts: Vec3[]; faces: number[][] } {
  const verts: Vec3[] = [];
  const faces: number[][] = [];
  for (let i = 0; i <= stacks; i++) {
    const phi = (i / stacks) * Math.PI;
    for (let j = 0; j < slices; j++) {
      const theta = (j / slices) * Math.PI * 2;
      verts.push({
        x: rad * Math.sin(phi) * Math.cos(theta),
        y: rad * Math.cos(phi),
        z: rad * Math.sin(phi) * Math.sin(theta),
      });
    }
  }
  for (let i = 0; i < stacks; i++) {
    for (let j = 0; j < slices; j++) {
      const j1 = (j + 1) % slices;
      faces.push([
        i * slices + j,
        (i + 1) * slices + j,
        (i + 1) * slices + j1,
        i * slices + j1,
      ]);
    }
  }
  return { verts, faces };
}

function makeCylinder(rad: number, h: number, seg = 12): { verts: Vec3[]; faces: number[][] } {
  const verts: Vec3[] = [];
  const faces: number[][] = [];
  const hh = h * 0.5;
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    verts.push({ x: Math.cos(a) * rad, y: -hh, z: Math.sin(a) * rad });
    verts.push({ x: Math.cos(a) * rad, y: hh, z: Math.sin(a) * rad });
  }
  const top: number[] = [];
  const bot: number[] = [];
  for (let i = 0; i < seg; i++) {
    const i1 = (i + 1) % seg;
    faces.push([i * 2, i1 * 2, i1 * 2 + 1, i * 2 + 1]);
    bot.push(i * 2);
    top.unshift(i * 2 + 1);
  }
  faces.push(top, bot);
  return { verts, faces };
}

function rotVec(v: Vec3, rx: number, ry: number, rz: number): Vec3 {
  let { x, y, z } = v;
  const cx = Math.cos(rx), sx = Math.sin(rx);
  let y1 = y * cx - z * sx;
  let z1 = y * sx + z * cx;
  y = y1; z = z1;
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x2 = x * cy + z * sy;
  const z2 = -x * sy + z * cy;
  x = x2; z = z2;
  const cz = Math.cos(rz), sz = Math.sin(rz);
  return { x: x * cz - y * sz, y: x * sz + y * cz, z };
}

function buildScene(): MeshObj[] {
  const deg = Math.PI / 180;
  return [
    { ...makeTorus(0.84, 0.28), color: hexRgb("#C89B54"), pos: { x: 0, y: 0.25, z: 0.35 }, rot: { x: 22 * deg, y: 12 * deg, z: 0 }, spin: { x: 0.35, y: 0.65, z: 0 }, metal: 0.82 },
    { ...makeSphere(0.72), color: hexRgb("#6B9E78"), pos: { x: -2.4, y: 0.0, z: 0.35 }, rot: { x: 0, y: 0, z: 0 }, spin: { x: 0, y: 0.45, z: 0 }, metal: 0.65 },
    { ...makeCube(1.05), color: hexRgb("#5E81AC"), pos: { x: 2.4, y: 0.0, z: 0.25 }, rot: { x: 18 * deg, y: 30 * deg, z: 0 }, spin: { x: 0.28, y: -0.58, z: 0.14 }, metal: 0.55 },
    { ...makeDiamond(0.62), color: hexRgb("#B8C4D4"), pos: { x: 0, y: 1.55, z: 0.15 }, rot: { x: 0, y: 0, z: 0 }, spin: { x: 0, y: 1.15, z: 0 }, metal: 0.95 },
    { ...makePyramid(0.95), color: hexRgb("#9B8269"), pos: { x: -1.7, y: -0.55, z: -2.05 }, rot: { x: 0, y: 0, z: 0 }, spin: { x: 0, y: -0.4, z: 0 }, metal: 0.35 },
    { ...makeCylinder(0.45, 0.95), color: hexRgb("#5A837B"), pos: { x: 1.9, y: -0.55, z: -2.1 }, rot: { x: 0, y: 0, z: 8 * deg }, spin: { x: 0.18, y: 0.35, z: 0 }, metal: 0.55 },
  ];
}

export function Scene3DPreview({ compact = false }: { compact?: boolean }) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const [showGrid, setShowGrid] = React.useState(true);
  const [wireframe, setWireframe] = React.useState(false);
  const [autoOrbit, setAutoOrbit] = React.useState(true);

  const stateRef = React.useRef({
    yaw: 0.25,
    pitch: 0.36,
    dist: 7.4,
    drag: false,
    lx: 0,
    ly: 0,
    showGrid: true,
    wireframe: false,
    autoOrbit: true,
    isLight: false,
  });

  React.useEffect(() => {
    stateRef.current.showGrid = showGrid;
    stateRef.current.wireframe = wireframe;
    stateRef.current.autoOrbit = autoOrbit;
    stateRef.current.isLight = isLight;
  }, [showGrid, wireframe, autoOrbit, isLight]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const objs = buildScene();
    let raf = 0;
    let last = performance.now();
    const light = { x: 0.48, y: 0.72, z: 0.5 };
    const lLen = Math.hypot(light.x, light.y, light.z);
    light.x /= lLen; light.y /= lLen; light.z /= lLen;

    const project = (p: Vec3, w: number, h: number): { x: number; y: number; z: number } | null => {
      const s = stateRef.current;
      const cy = Math.cos(s.yaw), sy = Math.sin(s.yaw);
      const cp = Math.cos(s.pitch), sp = Math.sin(s.pitch);
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp + s.dist;
      if (z2 < 0.4) return null;
      const fov = Math.min(w, h) * 0.92;
      return { x: w * 0.5 + (x1 * fov) / z2, y: h * 0.52 - (y2 * fov) / z2, z: z2 };
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const s = stateRef.current;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, Math.floor(rect.width));
      const h = Math.max(180, Math.floor(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (s.autoOrbit && !s.drag) {
        s.yaw += dt * 0.24;
      }

      ctx.fillStyle = s.isLight ? "#f4f2ed" : "#08080b";
      ctx.fillRect(0, 0, w, h);

      if (s.showGrid) {
        ctx.strokeStyle = s.isLight ? "rgba(24,24,27,0.10)" : "rgba(255,255,255,0.065)";
        ctx.lineWidth = 1;
        const gy = -1.25;
        for (let i = -4; i <= 4; i++) {
          const a = project({ x: i, y: gy, z: -4 }, w, h);
          const b = project({ x: i, y: gy, z: 4 }, w, h);
          if (a && b) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
          const c = project({ x: -4, y: gy, z: i }, w, h);
          const d = project({ x: 4, y: gy, z: i }, w, h);
          if (c && d) {
            ctx.beginPath();
            ctx.moveTo(c.x, c.y);
            ctx.lineTo(d.x, d.y);
            ctx.stroke();
          }
        }
      }

      type Poly = {
        pts: { x: number; y: number }[];
        depth: number;
        fill: string;
        stroke: string;
      };
      const polys: Poly[] = [];

      for (const obj of objs) {
        obj.rot.x += obj.spin.x * dt;
        obj.rot.y += obj.spin.y * dt;
        obj.rot.z += obj.spin.z * dt;

        const worldVerts = obj.verts.map((v) => {
          const r = rotVec(v, obj.rot.x, obj.rot.y, obj.rot.z);
          return { x: r.x + obj.pos.x, y: r.y + obj.pos.y, z: r.z + obj.pos.z };
        });

        for (const face of obj.faces) {
          const projected: { x: number; y: number; z: number }[] = [];
          let valid = true;
          let depth = 0;
          for (const idx of face) {
            const p = project(worldVerts[idx], w, h);
            if (!p) { valid = false; break; }
            projected.push(p);
            depth += p.z;
          }
          if (!valid || projected.length < 3) continue;

          const a = worldVerts[face[0]];
          const b = worldVerts[face[1]];
          const c = worldVerts[face[2]];
          const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z;
          const vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
          let nx = uy * vz - uz * vy;
          let ny = uz * vx - ux * vz;
          let nz = ux * vy - uy * vx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          nx /= nLen; ny /= nLen; nz /= nLen;

          const ndl = Math.abs(nx * light.x + ny * light.y + nz * light.z);
          const shade = 0.24 + ndl * (0.62 + obj.metal * 0.24);
          const spec = Math.pow(ndl, 6) * obj.metal * 55;
          const r = Math.min(255, Math.round(obj.color[0] * shade + spec));
          const g = Math.min(255, Math.round(obj.color[1] * shade + spec));
          const bl = Math.min(255, Math.round(obj.color[2] * shade + spec));

          polys.push({
            pts: projected,
            depth: depth / projected.length,
            fill: `rgb(${r},${g},${bl})`,
            stroke: s.wireframe
              ? `rgba(${obj.color[0]},${obj.color[1]},${obj.color[2]},0.85)`
              : `rgba(${Math.min(255, r + 18)},${Math.min(255, g + 18)},${Math.min(255, bl + 18)},0.25)`,
          });
        }
      }

      polys.sort((a, b) => b.depth - a.depth);
      for (const poly of polys) {
        ctx.beginPath();
        ctx.moveTo(poly.pts[0].x, poly.pts[0].y);
        for (let i = 1; i < poly.pts.length; i++) ctx.lineTo(poly.pts[i].x, poly.pts[i].y);
        ctx.closePath();
        if (!s.wireframe) {
          ctx.fillStyle = poly.fill;
          ctx.fill();
        }
        ctx.strokeStyle = poly.stroke;
        ctx.lineWidth = s.wireframe ? 0.9 : 0.6;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[#f4f2ed] dark:bg-[#0b0b0e]">
      <div className="flex items-center justify-between border-b border-border/80 bg-[#eceae4] px-3.5 py-2 dark:bg-[#0f0f13]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#6b9e78]" />
          <span className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300">scene3d.qid</span>
        </div>
        <Badge variant="muted">6 Primitives</Badge>
      </div>
      <div
        className={compact ? "relative h-60 w-full cursor-grab active:cursor-grabbing" : "relative h-80 w-full cursor-grab active:cursor-grabbing"}
        onPointerDown={(e) => {
          stateRef.current.drag = true;
          stateRef.current.lx = e.clientX;
          stateRef.current.ly = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!stateRef.current.drag) return;
          const dx = e.clientX - stateRef.current.lx;
          const dy = e.clientY - stateRef.current.ly;
          stateRef.current.lx = e.clientX;
          stateRef.current.ly = e.clientY;
          stateRef.current.yaw += dx * 0.008;
          stateRef.current.pitch = Math.max(-1.0, Math.min(1.2, stateRef.current.pitch + dy * 0.008));
        }}
        onPointerUp={() => { stateRef.current.drag = false; }}
        onWheel={(e) => {
          e.preventDefault();
          stateRef.current.dist = Math.max(4.2, Math.min(12, stateRef.current.dist + e.deltaY * 0.004));
        }}
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        <span className="pointer-events-none absolute bottom-2.5 right-3 rounded bg-background/80 px-2 py-0.5 font-mono text-[10px] text-muted-foreground border border-border/60">
          Drag to orbit · Scroll to zoom
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t border-border/80 bg-[#eceae4] px-3.5 py-2.5 text-xs text-zinc-700 dark:bg-[#0f0f13] dark:text-zinc-300">
        <label className="flex items-center gap-2 cursor-pointer">
          <Switch checked={showGrid} onCheckedChange={setShowGrid} />
          <span>Grid</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <Switch checked={wireframe} onCheckedChange={setWireframe} />
          <span>Wireframe</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <Switch checked={autoOrbit} onCheckedChange={setAutoOrbit} />
          <span>Auto Orbit</span>
        </label>
      </div>
    </div>
  );
}
