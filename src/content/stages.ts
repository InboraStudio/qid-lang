export interface StageSection {
  id: string;
  heading: string;
  body: string[];
  callout?: {
    kind: "info" | "tip" | "warning" | "compiler";
    title: string;
    body: string;
  };
  code?: {
    filename: string;
    lang: "qid" | "c" | "bash";
    content: string;
  };
  bullets?: string[];
}

export interface LearningStage {
  slug: string;
  number: number;
  title: string;
  shortTitle: string;
  level: "Easy" | "Medium" | "Medium+" | "Hard" | "Hard+" | "Expert";
  duration: string;
  tldr: string;
  description: string;
  previewId: "hello" | "tokens" | "control" | "motion" | "scene3d" | "notes" | "bar";
  workflowFocus: string[];
  concepts: string[];
  sections: StageSection[];
  emittedPreview: {
    filename: string;
    content: string;
    caption: string;
  };
}

export const LEARNING_STAGES: LearningStage[] = [
  {
    slug: "easy-basics",
    number: 1,
    title: "First Window & Three Syntax Styles",
    shortTitle: "First Window",
    level: "Easy",
    duration: "5 min",
    tldr: "QID lets you write your first native window in under 25 lines using CSS-block, JSX, or Hybrid (.class + JSX) syntax — all compiling to the exact same C99 output.",
    description:
      "Learn QID syntax from zero: build your first window, interpolate variables with {name}, pick between CSS-block, JSX, and Hybrid styles, and use friendly color, corner, and shadow words.",
    previewId: "hello",
    workflowFocus: ["author", "parse", "emit"],
    concepts: ["window main()", "Hybrid .class + JSX", "Friendly words", "{interpolation}", "qidc check"],
    sections: [
      {
        id: "hello-window",
        heading: "Your first .qid window",
        body: [
          "Every QID application lives inside a `.qid` file with a `window main()` entrypoint (or a `layer` block for OS shell surfaces). Variables declared above `return (...)` become reactive native state automatically.",
          "Wrap any variable name in `{braces}` inside text or attribute expressions to bind it directly to the node graph — no hooks, no setters, no virtual DOM.",
        ],
        code: {
          filename: "hello.qid",
          lang: "qid",
          content: `window main() {
    string name = "Inbora";
    int likes = 0;

    return (
        <window title="Hello QID" width="480px" height="300px"
                bg="obsidian" alignMain="center" alignCross="center">
            <card width="380px" round="14px" pad="24px" space="12px"
                  bg="navy" border="1px solid slate" alignCross="center">
                <heading color="ice" size="24px">Hello, {name}.</heading>
                <text color="gray" size="13px">Compiled straight to native C99.</text>
                <button bg="blue" color="midnight" round="8px"
                        onClick={inc(likes)}>Like {likes}</button>
            </card>
        </window>
    );
}`,
        },
        callout: {
          kind: "tip",
          title: "Recommended style: Hybrid (.class + JSX)",
          body: "Inline JSX attributes are great for prototypes, while Hybrid style keeps layout readable by putting styling inside nested `.class` blocks and structure inside JSX.",
        },
      },
      {
        id: "three-styles",
        heading: "Three syntax styles, one compiler",
        body: [
          "All three QID styles compile through `qidc` to the exact same flat `qid_app_t` node graph. Mix or choose whichever fits the file you are writing:",
        ],
        bullets: [
          "CSS-block style (`bar.qid`, `notifyd.qid`) — ideal for OS shell surfaces, `for i in 1..6` loops, and `extern fn` bindings.",
          "JSX / React style (`tony.qid`) — concise inline markup for tiny demos and single-card tools.",
          "Hybrid style (`hello_hybrid.qid`, `v5_showcase.qid`) — nested `.class` design rules + clean JSX tree. Best for real applications.",
        ],
      },
      {
        id: "friendly-words",
        heading: "Friendly words instead of magic numbers",
        body: [
          "QID resolves human-readable words at compile time so you stay fast without memorizing hex codes or enum constants.",
        ],
        code: {
          filename: "words.qid",
          lang: "qid",
          content: `.card {
    background: charcoal;     // #181818
    color: white;             // #FFFFFF
    round: pill;              // or soft | sharp | 12px
    shadow: soft;             // none | soft | medium | deep
    font-weight: semibold;    // thin..heavy
    pad: 18px;                // alias for padding
    space: 10px;              // alias for gap
}`,
        },
      },
    ],
    emittedPreview: {
      filename: "hello.gen.c",
      caption: "Every friendly word and class rule is resolved before C compilation starts.",
      content: `static qid_app_t g_app;
static char s_name[QID_MAX_TEXT] = "Inbora";
static int32_t s_likes = 0;

/* node[2] Heading: "Hello, Inbora." */
/* node[4] Button:  bg=0x7AA2F7, corner=8, on_click -> qid_inc(s_likes) */`,
    },
  },
  {
    slug: "design-and-layout",
    number: 2,
    title: "Design System, Tokens & Responsive Layout",
    shortTitle: "Design & Layout",
    level: "Medium",
    duration: "8 min",
    tldr: "Define design tokens once with `tokens { --surface: ... }` or live `theme.*` tokens, arrange UI with integer Flex & Bento Grid layouts, craft glass/gradient surfaces, and adapt widths via `@media`.",
    description:
      "Master QID v5 styling: design tokens and var(), live OS theme tokens, nested .class selectors, Flex/Grid with colSpan, gradients, glass blur, per-side borders, and @media breakpoints.",
    previewId: "tokens",
    workflowFocus: ["flatten", "emit"],
    concepts: ["tokens & var()", "theme.*", "Flex & Grid", "colSpan", "gradients & glass", "@media"],
    sections: [
      {
        id: "tokens",
        heading: "Design tokens & live theme tokens",
        body: [
          "Static design tokens live in a top-level `tokens { ... }` block and are substituted anywhere with `var(--name)` at compile time.",
          "When your app should automatically follow Quin OS light/dark mode switches at runtime, use `theme.*` tokens (`theme.surface`, `theme.surface_alt`, `theme.text`, `theme.text_muted`, `theme.border`, `theme.accent`, `theme.hover`, `theme.warn`).",
        ],
        code: {
          filename: "tokens.qid",
          lang: "qid",
          content: `tokens {
    --bg: #08080A;
    --surface: #111114;
    --border: #232328;
    --text: #ECECEF;
    --accent: #7AA2F7;
}

.panel {
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text);
    padding-x: 20px;
    padding-y: 16px;
    border-corner: 16px 4px 16px 4px;
    border-left: 3px #5E81AC;
    shadow: soft;
}`,
        },
      },
      {
        id: "surfaces",
        heading: "Surfaces: gradients, glass blur, patterns & glow",
        body: [
          "QID's software compositor renders multi-stop linear, radial, and conic gradients, subtle dot or grid background textures, frosted `glass-blur` over `rgba()`, top specular `sheen`, and soft ambient `glow` with zero GPU shader setup.",
        ],
        code: {
          filename: "surfaces.qid",
          lang: "qid",
          content: `.hero-surface {
    gradient: 135deg #1D2532 -> #4A6A8F -> #9E7B48;
    sheen: subtle;
}
.radial-card {
    gradient: radial #2E4239 -> #121514;
}
.glass-panel {
    background: rgba(20, 20, 24, 0.78);
    glass: dark;
    glass-blur: 8px;
    pattern: dots;
    glow: #5E81AC soft;
}`,
        },
      },
      {
        id: "bento-media",
        heading: "Bento grids & @media responsive breakpoints",
        body: [
          "Combine `display: grid`, `columns: 3`, and `colSpan=\"2\"` to create bento dashboards. Add `@media (max-width: 580px)` rules to reflow columns or direction whenever the user resizes the window.",
        ],
        code: {
          filename: "responsive.qid",
          lang: "qid",
          content: `.bento { display: grid; columns: 3; gap: 12px; }

@media (max-width: 580px) {
    .header-row { direction: col; align-cross: start; }
    .bento { columns: 1; }
}`,
        },
        callout: {
          kind: "compiler",
          title: "Real resize reflow — zero polling",
          body: "qidc compiles `@media` rules into `app->on_media(app, w, h)`, which runs strictly when window dimensions change.",
        },
      },
    ],
    emittedPreview: {
      filename: "responsive.gen.c",
      caption: "@media queries become direct integer threshold checks inside on_media.",
      content: `static void on_media_hook(qid_app_t *app, int32_t w, int32_t h) {
    (void)h;
    if (w <= 580) {
        app->nodes[n_header].style.direction = QID_DIR_COL;
        app->nodes[n_bento].style.grid_cols = 1;
    } else {
        app->nodes[n_header].style.direction = QID_DIR_ROW;
        app->nodes[n_bento].style.grid_cols = 3;
    }
}`,
    },
  },
  {
    slug: "state-and-components",
    number: 3,
    title: "Reactive State, Events & Reusable Components",
    shortTitle: "State & Components",
    level: "Medium+",
    duration: "10 min",
    tldr: "Declare typed state, react to changes with `watch`, handle clicks/keys/submits cleanly, render dynamic collections with `list` + `<each>`, and extract reusable `component` blocks with `<slot />`.",
    description:
      "Write interactive logic without boilerplate: typed state variables, watch effects, conditional rendering (<if>/<else>), dynamic lists, event handlers, keyboard shortcuts, and isolated-state components.",
    previewId: "control",
    workflowFocus: ["parse", "flatten", "emit"],
    concepts: ["int/string/bool/list", "watch", "onClick/onKey", "<if>/<else>", "<each>", "component + <slot />"],
    sections: [
      {
        id: "state-watch",
        heading: "State variables, watch & built-in verbs",
        body: [
          "Supported state types include `int`, `string`/`text`, `bool`, `float`, `double`, `color`, `derived`/`computed`, and `list`. Pair state with concise mutation helpers (`toggle`, `inc`, `dec`, `cycle`, `set`, `clamp`) and `watch` blocks for derived UI strings or alerts.",
        ],
        code: {
          filename: "reactive.qid",
          lang: "qid",
          content: `window main() {
    int vol = 72;
    bool muted = false;
    string label = "72% (active)";

    watch vol {
        if (vol == 0) label = "0% (muted)";
        else label = "{vol}% (active)";
    }

    onKey("Ctrl+M") { toggle(muted); }
    onKey("Escape") { quit(); }
}`,
        },
      },
      {
        id: "components",
        heading: "Reusable components with props, local state & <slot />",
        body: [
          "Place shared components in a library file like `widgets.qid` and bring them into any app with `import \"widgets.qid\"`. Components can accept typed props with default values, wrap arbitrary child content via `<slot />`, and even maintain isolated local state per instance.",
        ],
        code: {
          filename: "widgets.qid",
          lang: "qid",
          content: `component GlassCard(title: text = "Panel") {
    return (
        <card width="100%" bg="rgba(24,24,28,0.78)" glass="dark"
              border="1px solid #2F333E" round="14px" pad="14px" space="8px">
            <text size="11px" weight="semibold" color="#8E93A0">{title}</text>
            <slot />
        </card>
    );
}

component LocalCounter(label: text = "Counter") {
    int count = 0; // isolated per instance!
    return (
        <row alignCross="center" space="8px">
            <text>{label}: {count}</text>
            <button onClick={dec(count)}>-</button>
            <button onClick={inc(count)}>+</button>
        </row>
    );
}`,
        },
      },
      {
        id: "events-control",
        heading: "Conditionals, lists & input events",
        body: [
          "Use `<if when={...}>` and `<else>` for conditional branches — QID toggles visibility and even replays `enter:` transitions when a branch re-appears. Bind dynamic lists using `<each item in notes max=\"8\">`.",
        ],
        bullets: [
          "`onClick` and `onRightClick` (`onContextMenu`) for tactile button and badge actions.",
          "`onChange` for sliders, toggles, checkboxes, selects, and segmented tabs.",
          "`onSubmit` (`onEnter`) and `onText` (`onInput`) for live search and note forms.",
          "`onKey(\"Ctrl+S\")` for global window shortcuts.",
        ],
      },
    ],
    emittedPreview: {
      filename: "widgets.gen.c",
      caption: "Component instances are expanded at compile time with unique state prefixes.",
      content: `/* Instance 1 of LocalCounter */
static int32_t s_c1_count = 0;
/* Instance 2 of LocalCounter */
static int32_t s_c2_count = 0;
/* Zero heap allocations, zero component registry overhead */`,
    },
  },
  {
    slug: "widgets-and-motion",
    number: 4,
    title: "23-Node Widget Kit & Fluid Motion Engine",
    shortTitle: "Widgets & Motion",
    level: "Hard",
    duration: "9 min",
    tldr: "Ship crisp interactive apps with 23 native node kinds, 29 built-in vector icons, damped spring physics, 9 easing curves, staggered entrances, and continuous ambient loops that drop to 0% CPU at rest.",
    description:
      "Explore every built-in widget in libqid.a plus QID's fluid motion system: animate curves, enter transitions, delay staggering, pulse/float/breathe/shimmer loops, and hover/active micro-interactions.",
    previewId: "motion",
    workflowFocus: ["link", "run"],
    concepts: ["23 node kinds", "29 vector icons", "9 easing curves", "enter + delay", "loop", "hover/active blocks"],
    sections: [
      {
        id: "modern-widgets",
        heading: "Built-in widgets & 29 vector icons",
        body: [
          "QID v4/v5 includes controls commonly missing from lightweight toolkits: segmented `<tabs>`, `<select>` dropdowns, `<checkbox>`, `<spinner>`, masked password inputs (`type=\"password\"`), `<ring>` gauges, `<progress>` bars, cached `<img>` nodes with `cover`/`contain`/`fill`, and 29 resolution-independent vector `<icon>` glyphs.",
        ],
        code: {
          filename: "controls.qid",
          lang: "qid",
          content: `<tabs options="Overview|Controls|Account" value={tab} />
<row gap="10px" alignCross="center">
    <icon name="lock" size="16px" color="var(--accent)" />
    <input value={secret} type="password" placeholder="Passphrase..." />
    <spinner size="18px" showIf={sync_on} />
</row>
<select options="Graphite|Tokyo Night|Catppuccin|Minimal" value={theme_idx} />
<checkbox checked={auto_save} label="Auto-save preferences" />`,
        },
      },
      {
        id: "motion-engine",
        heading: "Damped springs, entrances & ambient loops",
        body: [
          "Motion properties compile directly to packed integer fields inside `qid_style_t`. When every active spring and entrance settles, `app->motion_live` drops to `0` so your app consumes zero idle CPU.",
        ],
        code: {
          filename: "motion.qid",
          lang: "qid",
          content: `.card {
    enter: slide-up;
    delay: 120ms;
    animate: 380ms spring;
    hover {
        border-color: #7AA2F7;
        lift: 3px;
    }
    active {
        scale: 97;
    }
}
.live-dot   { loop: pulse;   loop-speed: 1800ms; }
.monogram   { loop: float;   loop-speed: 2800ms; }
.status-tag { loop: shimmer; loop-speed: 2400ms; }`,
        },
        callout: {
          kind: "info",
          title: "Available curves",
          body: "`none`, `linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`, `smooth`, `spring` (under-damped physical settle), and `bouncy` (playful overshoot).",
        },
      },
    ],
    emittedPreview: {
      filename: "motion.gen.c",
      caption: "Animations execute as integer fixed-point math inside qid_motion_step().",
      content: `app.nodes[n_card].style.enter_kind     = QID_ENTER_SLIDE_UP;
app.nodes[n_card].style.enter_delay_ms = 120;
app.nodes[n_card].style.anim_curve     = QID_ANIM_SPRING;
app.nodes[n_card].style.anim_ms        = 380;
app.nodes[n_card].style.hover_lift     = 3;
app.nodes[n_card].style.press_scale    = 97;`,
    },
  },
  {
    slug: "declarative-3d",
    number: 5,
    title: "Declarative 3D Scenes with Zero Shaders",
    shortTitle: "Declarative 3D",
    level: "Hard+",
    duration: "7 min",
    tldr: "Embed interactive Z-buffered 3D viewports right inside any layout with `<scene3d>`. Declare shapes with position, rotation, continuous spin, and metalness — drag to orbit and scroll to zoom out of the box.",
    description:
      "Build native 3D scenes in pure QID without matrices, GLSL, or external engines. Covers camera setup, 8 primitives, lighting/metalness, wireframe, grid, and reactive toggle bindings.",
    previewId: "scene3d",
    workflowFocus: ["author", "link", "run"],
    concepts: ["<scene3d>", "8 primitives", "orbit camera", "wheel zoom", "wireframe & grid", "qid_3d.c"],
    sections: [
      {
        id: "scene3d-basics",
        heading: "Zero matrices, zero boilerplate",
        body: [
          "The built-in `qid_3d.c` rasterizer supports up to 4 concurrent 3D scenes and 32 objects per app (`QID_MAX_SCENES = 4`, `QID_MAX_3D_OBJS = 32`). It runs purely in software with near-plane clipping and a Z-buffer, so it works everywhere Quin OS boots — even without GPU passthrough.",
        ],
        code: {
          filename: "scene3d.qid",
          lang: "qid",
          content: `<scene3d class="viewport" grid={show_grid} wireframe={wire}
         autoOrbit={auto_spin} camera="14, 21, 7.1">
    <torus    color="#C89B54" size="1.08" pos="0.0, 0.30, 0.35"     spin="22, 42, 0"  metal="0.82" />
    <sphere   color="#6B9E78" size="0.96" pos="-2.45, 0.0, 0.35"    spin="0, 28, 0"   metal="0.65" />
    <cube     color="#5E81AC" size="1.10" pos="2.45, 0.0, 0.25"     spin="18, -36, 8" metal="0.55" />
    <diamond  color="#B8C4D4" size="0.66" pos="0.0, 1.58, 0.15"     spin="0, 68, 0"   metal="0.95" />
    <pyramid  color="#9B8269" size="0.98" pos="-1.75, -0.58, -2.15" spin="0, -24, 0"  metal="0.35" />
    <cylinder color="#5A837B" size="0.88" pos="1.95, -0.60, -2.25"  spin="10, 20, 0"  metal="0.55" />
</scene3d>`,
        },
        callout: {
          kind: "tip",
          title: "Try the live 3D viewport below",
          body: "Drag inside the preview canvas to orbit, scroll to zoom, and toggle Grid, Wireframe, and Auto Orbit — modeled directly after `examples/qid-demo/scene3d.qid`.",
        },
      },
      {
        id: "primitives",
        heading: "All 8 built-in primitives",
        body: [
          "Every primitive accepts `color`, `size` (or scale), `pos=\"x, y, z\"`, `rot=\"rx, ry, rz\"`, `spin=\"vx, vy, vz\"` (degrees/second), `metal` (`0.0..1.0`), and `wire`.",
        ],
        bullets: [
          "Primary solids: `cube` (`box3d`), `sphere` (`ball`), `pyramid`, `cone`, `cylinder` (`tube`).",
          "Hero geometry: `torus` (`donut`), `diamond` (`gem`, `octa`), and `plane` (`floor`).",
        ],
      },
    ],
    emittedPreview: {
      filename: "scene3d.gen.c",
      caption: "Each JSX shape tag emits direct calls to qid_3d_obj_* during app init.",
      content: `int32_t sid = qid_3d_scene_add(&g_app, n_view);
qid_3d_scene_cam(&g_app, sid, 14.0f, 21.0f, 7.1f);
qid_3d_scene_flags(&g_app, sid, s_show_grid, s_wire, 1, s_auto_spin);

int32_t torus = qid_3d_obj_add(&g_app, sid, QID_3D_TORUS, 0xC89B54u);
qid_3d_obj_pos(&g_app, torus, 0.0f, 0.30f, 0.35f);
qid_3d_obj_spin(&g_app, torus, 22.0f, 42.0f, 0.0f);
qid_3d_obj_metal(&g_app, torus, 0.82f);`,
    },
  },
  {
    slug: "os-shell-and-ffi",
    number: 6,
    title: "Full-Stack Single-File Apps, Shell Layers & C FFI",
    shortTitle: "OS Shell & FFI",
    level: "Expert",
    duration: "12 min",
    tldr: "Build full desktop apps in one `.qid` file with built-in file I/O, clipboard, timers, notifications, and app launching — or craft QuinLand status bars and daemons with `layer` surfaces and `extern fn` C callbacks.",
    description:
      "Go end-to-end into native systems UI: single-file OS stdlib, `onStart` & `every` timers, `extern fn` C interop, QuinLand `layer` shell surfaces, `for i in 1..6` loops, syscalls 591–593, and `.qpk` packaging.",
    previewId: "notes",
    workflowFocus: ["author", "emit", "link", "run"],
    concepts: ["save_file/load_file", "every timers", "layer surfaces", "extern fn", "SYS_SHELL_*", ".qpk packs"],
    sections: [
      {
        id: "single-file-stdlib",
        heading: "Single-file apps with the built-in OS stdlib",
        body: [
          "As demonstrated in `notes_app.qid`, QID can read and write files, count directories, copy/paste via the clipboard, fire desktop notifications, launch binaries, poll window counts, and run multiple independent `every` timers without writing a single line of `.c` glue.",
        ],
        code: {
          filename: "notes_excerpt.qid",
          lang: "qid",
          content: `onStart {
    demo_files = dir_count("/home/user/qid-demo");
    if (file_exists("/tmp/qid_note.txt"))
        load_file("/tmp/qid_note.txt", note);
}

every 1s { up = uptime(); }
every 2s { wins = open_windows(); }

action save_note() {
    save_file("/tmp/qid_note.txt", note);
    push(notes, note);
    inc(saves);
    notify("QID Notes", "Saved /tmp/qid_note.txt");
}`,
        },
      },
      {
        id: "layer-shell",
        heading: "QuinLand layer-shell surfaces & C FFI",
        body: [
          "Out of the box, QuinLand launches clean — no menu bar, no dock, no titlebars. Build custom status bars, launchers, and notification daemons by switching `window` to `layer`, assigning `role`, `anchor`, and `exclusive zone`, and linking low-level C handlers with `extern fn`.",
        ],
        code: {
          filename: "notifyd.qid",
          lang: "qid",
          content: `extern fn notify_dismiss(void)

layer "QuinLand Notify" {
    role: notify
    anchor: top
    nocapture: true
    claim notify: true
    tick: "notify_tick"
    style {
        width: 360px
        height: 86px
        border corner: 14px
        background color: #161822
        animate: 180ms spring
    }
    Text { id: "nt_title", value: "QuinLand Ready" }
    Button(label: "x", on click: { notify_dismiss(); })
}`,
        },
        callout: {
          kind: "warning",
          title: "Syscall ABI & Packaging",
          body: "Layer surfaces register via `SYS_SHELL_LAYER (592)`, compositor events stream via `SYS_SHELL_EVENT (593)`, and shell configuration runs via `SYS_SHELL_CTL (591)`. Package distributable themes/bars with `python3 tools/pack-quinland.py`.",
        },
      },
    ],
    emittedPreview: {
      filename: "notifyd.gen.c",
      caption: "extern fn symbols link straight into the final native ELF binary.",
      content: `extern void notify_dismiss(void);
extern void notify_tick(qid_app_t *app);

g_app.layer.is_layer     = 1;
g_app.layer.role         = QL_ROLE_NOTIFY;
g_app.layer.anchor       = QL_ANCHOR_TOP;
g_app.layer.nocapture    = 1;
g_app.layer.claim_notify = 1;
g_app.on_tick            = notify_tick;`,
    },
  },
];
