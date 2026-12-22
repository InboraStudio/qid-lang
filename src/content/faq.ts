export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Language" | "Performance" | "Workflow" | "Ecosystem";
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "what-is-qid",
    category: "Language",
    question: "What is QID (.qid)?",
    answer:
      "QID (Quin Interface Design) is a human-readable declarative programming and UI design language created by Inbora Studio for Quin OS and the QuinLand tiling session. It lets you describe layout, design tokens, reactive state, motion curves, 3D scenes, and OS shell surfaces in a single .qid file that compiles ahead-of-time into native C99.",
  },
  {
    id: "uses-js-or-vm",
    category: "Performance",
    question: "Does QID run JavaScript, a virtual DOM, or a browser engine?",
    answer:
      "No. QID has zero JavaScript VM, zero runtime CSS parser, and zero virtual DOM diffing. The qidc compiler parses styles, flattens nested classes, resolves friendly keywords, and emits a flat C99 node graph (up to 256 nodes in qid_app_t) linked directly against libqid.a for native Ring-3 execution.",
  },
  {
    id: "three-syntax-styles",
    category: "Language",
    question: "Which syntax styles does QID support?",
    answer:
      "QID supports three interoperable syntax styles that all compile to the same native C99 output: CSS-block style (ideal for QuinLand shell surfaces like bars and notification daemons), JSX/React style (compact inline props and interpolation), and the recommended Hybrid style (JSX markup paired with nested .class design blocks and tokens).",
  },
  {
    id: "how-to-compile",
    category: "Workflow",
    question: "How do I check, inspect, and build a .qid file?",
    answer:
      "Use the qidc command-line compiler: run `qidc check app.qid` to validate syntax and types, `qidc emit app.qid -o app.gen.c` to inspect the generated C99 source, and `qidc build app.qid -o app.elf` to compile a standalone native executable. Inside Quin OS, opening a .qid file launches Quin Studio with live preview.",
  },
  {
    id: "declarative-3d",
    category: "Language",
    question: "Can QID build interactive 3D scenes without shaders or matrices?",
    answer:
      "Yes. QID ships a built-in declarative `<scene3d>` node backed by a software Z-buffered rasterizer (`qid_3d.c`) with near-plane clipping. Eight primitives are built in — cube, sphere, pyramid, cone, cylinder, torus, diamond, and plane — with pos, rot, spin, metal, orbit camera drag, scroll-wheel zoom, grid, and wireframe toggles.",
  },
  {
    id: "single-file-apps",
    category: "Ecosystem",
    question: "Can a single .qid file handle file I/O, timers, and OS actions?",
    answer:
      "Yes. QID includes a built-in OS standard library (`save_file`, `load_file`, `file_exists`, `dir_count`, `copy`, `paste`, `notify`, `launch`, `open_windows`, `uptime`, `switch_ws`, `switch_session`) plus `onStart`, `every` timers, `watch` effects, and `list` + `<each>`. For custom low-level systems code, use `extern fn` to call C functions directly.",
  },
  {
    id: "quinland-shell",
    category: "Ecosystem",
    question: "How does QID integrate with QuinLand?",
    answer:
      "QuinLand starts cleanly with no default menu bar, dock, or titlebars. Developers author bars, launchers, and notification daemons using `layer` blocks (`role`, `anchor`, `exclusive zone`, `nocapture`, `claim notify`) backed by SYS_SHELL_CTL (591), SYS_SHELL_LAYER (592), and SYS_SHELL_EVENT (593), and can package themes or bars into signed `.qpk` bundles.",
  },
  {
    id: "responsive-layout",
    category: "Language",
    question: "Does QID support design tokens and responsive layouts?",
    answer:
      "Yes. QID v5 adds `tokens { --bg: ... }` with `var(--token)` lookup, live runtime `theme.*` tokens (`theme.surface`, `theme.text`, `theme.accent`, etc.), `hover { }` and `active { }` state blocks, integer Flex and Grid layout with `colSpan`, and `@media (max-width: ...)` rules wired to the runtime `on_media` hook.",
  },
];
