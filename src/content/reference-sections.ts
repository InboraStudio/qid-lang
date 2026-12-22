export const REF_SECTIONS = [
  { slug: "properties", title: "Properties", count: "45", desc: "Layout, surface, border, typography, motion, and interaction properties with live visual specimens." },
  { slug: "nodes", title: "Nodes & Widgets", count: "23", desc: "Every built-in UI node grouped by Layout, Content, Controls, and Visual & 3D." },
  { slug: "colors", title: "Colors & Tokens", count: "32 + 9", desc: "Live OS theme.* tokens plus all friendly named color words with click-to-copy hex swatches." },
  { slug: "motion", title: "Motion & 3D", count: "9 + 8", desc: "Interactive easing curve runners, entrance transitions, ambient loops, and rotating 3D primitives." },
  { slug: "icons", title: "Vector Icons", count: "29", desc: "All resolution-independent built-in vector glyphs with live preview and snippet copy." },
  { slug: "builtins", title: "Built-in Functions", count: "26", desc: "State, math, lists, strings, file I/O, clipboard, notifications, and OS shell helpers." },
  { slug: "cli", title: "CLI & Shell", count: "11", desc: "qidc compiler, qctl shell compositor controls, and .qpk packager commands." },
] as const;

export type RefSectionSlug = (typeof REF_SECTIONS)[number]["slug"];
