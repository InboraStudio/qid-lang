export interface PropRef {
  property: string;
  aliases?: string;
  values: string;
  category: "Layout" | "Surface" | "Typography" | "Border" | "Motion" | "Interaction";
  notes: string;
}

export const STYLE_PROPERTIES: PropRef[] = [
  { property: "display", aliases: "display layout", values: "box | flex | grid | none", category: "Layout", notes: "Integer layout solver mode" },
  { property: "direction", values: "row | column | col", category: "Layout", notes: "Main axis for flex containers" },
  { property: "columns", values: "1..N", category: "Layout", notes: "Column count for grid containers" },
  { property: "col-span", aliases: "grid-span, grid-column", values: "1..N", category: "Layout", notes: "Span multiple columns in a bento grid" },
  { property: "gap", aliases: "space", values: "px (e.g. 12px)", category: "Layout", notes: "Spacing between child nodes" },
  { property: "align-main", aliases: "justify, justify-content", values: "start | center | end | between | around | evenly", category: "Layout", notes: "Distribution along main axis" },
  { property: "align-cross", aliases: "align, align-items", values: "start | center | end | stretch", category: "Layout", notes: "Alignment along cross axis" },
  { property: "align-self", values: "auto | start | center | end | stretch", category: "Layout", notes: "Override parent cross alignment" },
  { property: "width / height", aliases: "min/max-width, min/max-height", values: "px | % (e.g. 100%, 420px)", category: "Layout", notes: "Stored as int16 (>0 px, <0 percent)" },
  { property: "padding", aliases: "pad, padding-x/px, padding-y/py, top/right/bottom/left", values: "1..4 px values", category: "Layout", notes: "Supports shorthand and inline/block sides" },
  { property: "margin", aliases: "margin-x/mx, margin-y/my, top/right/bottom/left", values: "px | auto", category: "Layout", notes: "margin-x: auto centers horizontally" },
  { property: "grow", aliases: "flex-grow", values: "0 | 1 | N", category: "Layout", notes: "Absorb remaining space in flex row/col" },
  { property: "flex-wrap", aliases: "wrap", values: "nowrap | wrap", category: "Layout", notes: "Wrap tag strips and chip lists" },
  { property: "overflow", values: "visible | hidden | scroll | auto", category: "Layout", notes: "Scrollable feeds with wheel support" },
  { property: "position", aliases: "left, top, right, bottom, inset, z-index/z", values: "static | relative | absolute", category: "Layout", notes: "Layered positioning inside parent" },

  { property: "background", aliases: "background-color, bg", values: "#hex | rgba() | word | var(--tok) | theme.*", category: "Surface", notes: "Solid fill or alpha glass surface" },
  { property: "gradient", aliases: "gradient-dir", values: "vertical | horizontal | 135deg | radial | conic A -> B [-> C]", category: "Surface", notes: "Supports 2-stop and 3-stop gradients" },
  { property: "glass / glass-blur", values: "dark | light, 0..16px", category: "Surface", notes: "Frosted translucent surface blur" },
  { property: "pattern", values: "none | dots | grid", category: "Surface", notes: "Subtle procedural background texture" },
  { property: "sheen", values: "none | subtle | bright", category: "Surface", notes: "Top specular highlight edge" },
  { property: "glow / glow-strength", values: "#hex [soft|medium|strong]", category: "Surface", notes: "Soft ambient edge glow" },
  { property: "shadow", values: "none | soft | medium | deep", category: "Surface", notes: "Multi-pass drop shadow preset" },
  { property: "opacity", values: "0..1 | 0..100%", category: "Surface", notes: "Node opacity multiplier" },
  { property: "track-color / fill-color", values: "#hex | theme.*", category: "Surface", notes: "Colors for slider, toggle, progress, ring" },

  { property: "border", values: "1px solid #hex", category: "Border", notes: "Shorthand width, style, and color" },
  { property: "border-width", values: "px", category: "Border", notes: "Uniform border thickness" },
  { property: "border-color", values: "#hex | word | var(--tok) | theme.*", category: "Border", notes: "Static or live theme border color" },
  { property: "border-style", values: "solid | dashed", category: "Border", notes: "Stroke style" },
  { property: "border-top/right/bottom/left", values: "<width> <#hex>", category: "Border", notes: "Per-side accent borders" },
  { property: "border-corner", aliases: "round, corner, per-corner radius", values: "sharp | soft | pill | px | 4 corners", category: "Border", notes: "Supports asymmetric radii like 16px 4px 16px 4px" },

  { property: "color", aliases: "text-color", values: "#hex | word | var(--tok) | theme.*", category: "Typography", notes: "Inherited by child text nodes" },
  { property: "font-size", aliases: "size", values: "px", category: "Typography", notes: "Base text size in pixels" },
  { property: "font-weight", aliases: "weight", values: "thin | light | regular | medium | semibold | bold | heavy", category: "Typography", notes: "Mapped to 100..900 integer weight" },
  { property: "font-family", values: "sans | mono", category: "Typography", notes: "Use mono for metrics, paths, and shortcuts" },
  { property: "text-align", values: "auto | left | center | right", category: "Typography", notes: "Horizontal text placement" },
  { property: "tracking", aliases: "letter-spacing", values: "px (int8)", category: "Typography", notes: "Fine letter spacing control" },
  { property: "text-wrap", values: "nowrap | wrap", category: "Typography", notes: "Multi-line paragraph wrapping" },
  { property: "text-overflow", values: "clip | ellipsis", category: "Typography", notes: "Single-line truncation with ellipsis" },
  { property: "line-height", values: "px", category: "Typography", notes: "Explicit vertical line spacing" },
  { property: "text-decoration", values: "none | underline | line-through", category: "Typography", notes: "Links and completed states" },

  { property: "animate", aliases: "transition", values: "<ms> <curve>", category: "Motion", notes: "9 curves including spring and bouncy" },
  { property: "enter / enter-speed / delay", aliases: "enter-ms, enter-delay", values: "fade | slide-up/down/left/right | pop", category: "Motion", notes: "Replays when <if> switches hidden -> visible" },
  { property: "loop / loop-speed", aliases: "loop-ms", values: "none | pulse | float | breathe | shimmer", category: "Motion", notes: "Continuous ambient motion loop" },

  { property: "hover { ... }", aliases: "hover-bg, hover-border, hover-color, hover-lift, hover-scale", values: "bg, border-color, color, lift, scale, glow", category: "Interaction", notes: "Declarative hover state block or inline props" },
  { property: "active { ... }", aliases: "active-bg, active-border, press-scale", values: "bg, border-color, scale", category: "Interaction", notes: "Tactile press state feedback" },
];

export const NAMED_COLORS: { name: string; hex: string }[] = [
  { name: "white", hex: "#FFFFFF" },
  { name: "silver", hex: "#CBD5E1" },
  { name: "ice", hex: "#C0CAF5" },
  { name: "cream", hex: "#FEF3C7" },
  { name: "black", hex: "#000000" },
  { name: "midnight", hex: "#0D0F14" },
  { name: "obsidian", hex: "#11131C" },
  { name: "charcoal", hex: "#181818" },
  { name: "navy", hex: "#161824" },
  { name: "graphite", hex: "#24283B" },
  { name: "slate", hex: "#2F3549" },
  { name: "gray / grey", hex: "#787C99" },
  { name: "blue", hex: "#7AA2F7" },
  { name: "sky", hex: "#7DCFFF" },
  { name: "cyan", hex: "#2AC3DE" },
  { name: "teal", hex: "#14B8A6" },
  { name: "mint", hex: "#73DACA" },
  { name: "emerald", hex: "#34D399" },
  { name: "green", hex: "#9ECE6A" },
  { name: "lime", hex: "#A3E635" },
  { name: "indigo", hex: "#6366F1" },
  { name: "violet", hex: "#8B5CF6" },
  { name: "purple", hex: "#BB9AF7" },
  { name: "lavender", hex: "#CBA6F7" },
  { name: "pink", hex: "#F5C2E7" },
  { name: "rose", hex: "#FB7185" },
  { name: "red", hex: "#F7768E" },
  { name: "coral", hex: "#F87171" },
  { name: "orange", hex: "#FF9E64" },
  { name: "gold", hex: "#F59E0B" },
  { name: "amber", hex: "#FBBF24" },
  { name: "yellow", hex: "#E0AF68" },
];

export const THEME_TOKENS: { token: string; enumName: string; role: string }[] = [
  { token: "theme.surface", enumName: "QID_TOK_SURFACE", role: "Primary window or panel background" },
  { token: "theme.surface_alt", enumName: "QID_TOK_SURFACE_ALT", role: "Elevated card or secondary control surface" },
  { token: "theme.text", enumName: "QID_TOK_TEXT", role: "Primary foreground text" },
  { token: "theme.text_muted", enumName: "QID_TOK_TEXT_MUTED", role: "Subtitles, captions, and inactive labels" },
  { token: "theme.border", enumName: "QID_TOK_BORDER", role: "Hairline separators and card strokes" },
  { token: "theme.accent", enumName: "QID_TOK_ACCENT", role: "Active focus, primary buttons, and indicators" },
  { token: "theme.accent_soft", enumName: "QID_TOK_ACCENT_SOFT", role: "Tinted pill and selection background" },
  { token: "theme.hover", enumName: "QID_TOK_HOVER", role: "Hovered interactive surface tint" },
  { token: "theme.warn", enumName: "QID_TOK_WARN", role: "Caution badges and alert borders" },
];

export interface NodeRef {
  kind: string;
  tags: string;
  enumName: string;
  description: string;
  group: "Layout" | "Content" | "Controls" | "Visual & 3D";
}

export const NODE_KINDS: NodeRef[] = [
  { kind: "Box", tags: "<window>, <layer>, <box>, <container>, <div>", enumName: "QID_NODE_BOX", description: "Generic container or root surface", group: "Layout" },
  { kind: "Card", tags: "<card>", enumName: "QID_NODE_CARD", description: "Elevated panel with border, padding, and shadow defaults", group: "Layout" },
  { kind: "Row", tags: "<row>", enumName: "QID_NODE_ROW", description: "Horizontal flex container shorthand", group: "Layout" },
  { kind: "Col", tags: "<col>, <column>", enumName: "QID_NODE_COL", description: "Vertical flex container shorthand", group: "Layout" },
  { kind: "Grid", tags: "<grid>", enumName: "QID_NODE_GRID", description: "Multi-column grid supporting colSpan children", group: "Layout" },
  { kind: "Spacer", tags: "<spacer>, <flex>", enumName: "QID_NODE_SPACER", description: "Flexible filler pushing siblings apart", group: "Layout" },
  { kind: "Divider", tags: "<divider>, <hr>", enumName: "QID_NODE_DIVIDER", description: "Hairline horizontal or vertical rule", group: "Layout" },

  { kind: "Text", tags: "<text>, <heading>, <h1>, <h2>, <p>, <label>", enumName: "QID_NODE_TEXT", description: "Text label with interpolation, wrap, or ellipsis", group: "Content" },
  { kind: "Badge", tags: "<badge>, <chip>, <pill>", enumName: "QID_NODE_BADGE", description: "Compact status indicator or rounded label", group: "Content" },
  { kind: "Circle", tags: "<circle>, <dot>, <avatar>", enumName: "QID_NODE_CIRCLE", description: "Round monogram, status dot, or avatar node", group: "Content" },
  { kind: "Icon", tags: "<icon name=\"...\">", enumName: "QID_NODE_ICON", description: "Built-in crisp vector icon (29 glyphs)", group: "Visual & 3D" },
  { kind: "Image", tags: "<img>, <image fit=\"cover|contain|fill\">", enumName: "QID_NODE_IMAGE", description: "Cached raster image surface", group: "Visual & 3D" },

  { kind: "Button", tags: "<button>, <btn>", enumName: "QID_NODE_BUTTON", description: "Clickable action button with hover/active states", group: "Controls" },
  { kind: "Toggle", tags: "<toggle>, <switch>", enumName: "QID_NODE_TOGGLE", description: "Animated boolean switch with spring thumb", group: "Controls" },
  { kind: "Checkbox", tags: "<checkbox>, <check>", enumName: "QID_NODE_CHECKBOX", description: "Boolean checkbox with integrated label", group: "Controls" },
  { kind: "Slider", tags: "<slider>, <range>", enumName: "QID_NODE_SLIDER", description: "Draggable numeric range input (min/max)", group: "Controls" },
  { kind: "Input", tags: "<input>, <textbox> (type=\"password\")", enumName: "QID_NODE_INPUT", description: "Text field with placeholder, onText, and onSubmit", group: "Controls" },
  { kind: "Select", tags: "<select>, <dropdown>", enumName: "QID_NODE_SELECT", description: "Pipe-delimited option picker bound to int index", group: "Controls" },
  { kind: "Tabs", tags: "<tabs>, <segmented>", enumName: "QID_NODE_TABS", description: "Segmented tab bar driving conditional <if> views", group: "Controls" },

  { kind: "Progress", tags: "<progress>, <bar>", enumName: "QID_NODE_PROGRESS", description: "Linear animated fill bar", group: "Visual & 3D" },
  { kind: "Ring", tags: "<ring>, <gauge>", enumName: "QID_NODE_RING", description: "Circular gauge with centered label and spring settle", group: "Visual & 3D" },
  { kind: "Spinner", tags: "<spinner>, <loader>", enumName: "QID_NODE_SPINNER", description: "Animated activity indicator", group: "Visual & 3D" },
  { kind: "Scene3D", tags: "<scene3d>", enumName: "QID_NODE_SCENE3D", description: "Software Z-buffered 3D viewport with orbit & zoom", group: "Visual & 3D" },
];

export const VECTOR_ICONS: string[] = [
  "search", "plus", "close", "check", "settings", "home",
  "folder", "file", "trash", "edit", "bell", "user",
  "lock", "wifi", "volume", "sun", "moon", "play",
  "pause", "chevron-left", "chevron-right", "chevron-up", "chevron-down", "menu",
  "star", "heart", "refresh", "terminal", "code",
];

export const PRIMITIVES_3D: { shape: string; aliases: string; enumName: string; props: string }[] = [
  { shape: "cube", aliases: "Cube, Box3D, ObjCube", enumName: "QID_3D_CUBE", props: "color, size, pos, rot, spin, metal, wire" },
  { shape: "sphere", aliases: "Sphere, Ball, ObjSphere", enumName: "QID_3D_SPHERE", props: "color, size, pos, rot, spin, metal, wire" },
  { shape: "pyramid", aliases: "Pyramid, ObjPyramid", enumName: "QID_3D_PYRAMID", props: "color, size, pos, rot, spin, metal, wire" },
  { shape: "cone", aliases: "Cone, ObjCone", enumName: "QID_3D_CONE", props: "color, size, pos, rot, spin, metal, wire" },
  { shape: "cylinder", aliases: "Cylinder, Tube, ObjCylinder", enumName: "QID_3D_CYLINDER", props: "color, size, pos, rot, spin, metal, wire" },
  { shape: "torus", aliases: "Torus, Donut, ObjTorus", enumName: "QID_3D_TORUS", props: "color, size, pos, rot, spin, metal, wire" },
  { shape: "diamond", aliases: "Diamond, Gem, Octa, ObjDiamond", enumName: "QID_3D_DIAMOND", props: "color, size, pos, rot, spin, metal, wire" },
  { shape: "plane", aliases: "Plane, Floor, ObjPlane", enumName: "QID_3D_PLANE", props: "color, size, pos, rot, spin, metal, wire" },
];

export const MOTION_SPEC = {
  curves: [
    { name: "none", enumName: "QID_ANIM_NONE", feel: "Instant snap with zero interpolation" },
    { name: "linear", enumName: "QID_ANIM_LINEAR", feel: "Constant speed from start to end" },
    { name: "ease", enumName: "QID_ANIM_EASE", feel: "Balanced standard acceleration curve" },
    { name: "ease-in", enumName: "QID_ANIM_EASE_IN", feel: "Slow start, crisp exit" },
    { name: "ease-out", enumName: "QID_ANIM_EASE_OUT", feel: "Fast start, soft landing" },
    { name: "ease-in-out", enumName: "QID_ANIM_EASE_IN_OUT", feel: "Symmetric slow-fast-slow" },
    { name: "smooth", enumName: "QID_ANIM_SMOOTH", feel: "Refined deceleration for panels and bars" },
    { name: "spring", enumName: "QID_ANIM_SPRING", feel: "Under-damped physical settle" },
    { name: "bouncy", enumName: "QID_ANIM_BOUNCY", feel: "Lively overshoot for switches and pops" },
  ],
  enters: [
    "fade", "slide-up", "slide-down", "slide-left", "slide-right", "pop",
  ],
  loops: [
    { name: "pulse", effect: "Subtle opacity beat for live indicators" },
    { name: "float", effect: "Gentle vertical drift for hero marks" },
    { name: "breathe", effect: "Calm scale oscillation" },
    { name: "shimmer", effect: "Ambient accent border glow cycle" },
  ],
};

export interface BuiltinRef {
  signature: string;
  group: "State & Math" | "Lists" | "Strings" | "File I/O" | "OS & Shell";
  mapsTo: string;
  description: string;
}

export const BUILTINS: BuiltinRef[] = [
  { signature: "toggle(x)", group: "State & Math", mapsTo: "qid_toggle", description: "Flip a bool or 0/1 int state variable" },
  { signature: "inc(x) / dec(x)", group: "State & Math", mapsTo: "qid_inc / qid_dec", description: "Increment or decrement numeric state" },
  { signature: "cycle(x, max)", group: "State & Math", mapsTo: "qid_cycle", description: "Wrap integer state through 0..max-1" },
  { signature: "set(x, val)", group: "State & Math", mapsTo: "qid_set", description: "Assign value with reactive dirty tracking" },
  { signature: "clamp(x, lo, hi)", group: "State & Math", mapsTo: "qid_clamp_v", description: "Constrain number within [lo, hi]" },
  { signature: "min(a, b) / max(a, b) / abs(a)", group: "State & Math", mapsTo: "qid_min / qid_max / qid_abs", description: "Integer math helpers" },

  { signature: "push(list, item)", group: "Lists", mapsTo: "list push helper", description: "Append a string item to a dynamic list" },
  { signature: "pop(list)", group: "Lists", mapsTo: "list pop helper", description: "Remove the last item from a list" },
  { signature: "remove(list, idx)", group: "Lists", mapsTo: "list remove helper", description: "Remove item at specific index" },
  { signature: "clear(list)", group: "Lists", mapsTo: "list clear helper", description: "Empty all elements from a list" },
  { signature: "len(list)", group: "Lists", mapsTo: "list count", description: "Return current number of items" },

  { signature: "str_eq(a, b)", group: "Strings", mapsTo: "qid_str_eq", description: "Compare two strings for equality" },
  { signature: "str_has(hay, needle)", group: "Strings", mapsTo: "qid_str_has", description: "Check substring containment" },
  { signature: "str_len(s)", group: "Strings", mapsTo: "qid_str_len", description: "Return byte length of string" },

  { signature: "load_file(path, dst)", group: "File I/O", mapsTo: "qid_file_read", description: "Read file text directly into a string state" },
  { signature: "save_file(path, text)", group: "File I/O", mapsTo: "qid_file_write", description: "Persist string text to filesystem" },
  { signature: "file_exists(path)", group: "File I/O", mapsTo: "qid_file_exists", description: "Return 1 if file exists, 0 otherwise" },
  { signature: "dir_count(dir)", group: "File I/O", mapsTo: "qid_file_count", description: "Count entries inside a directory" },

  { signature: "notify(title, body)", group: "OS & Shell", mapsTo: "qid_notify", description: "Dispatch a native notification toast" },
  { signature: "launch(path)", group: "OS & Shell", mapsTo: "qid_app_launch", description: "Launch an executable binary (e.g. /bin/terminal.elf)" },
  { signature: "copy(text) / paste(dst)", group: "OS & Shell", mapsTo: "qid_clip_set / qid_clip_get", description: "Read and write the system clipboard" },
  { signature: "open_windows()", group: "OS & Shell", mapsTo: "qid_win_count", description: "Query number of open compositor windows" },
  { signature: "uptime() / now_ms()", group: "OS & Shell", mapsTo: "qid_uptime_sec / qid_time_ms", description: "Read OS uptime in seconds or monotonic ms" },
  { signature: "switch_ws(n)", group: "OS & Shell", mapsTo: "qid_ws_switch", description: "Switch active QuinLand workspace (0..7)" },
  { signature: "switch_session(name)", group: "OS & Shell", mapsTo: "qid_set_session", description: "Toggle between quin and quinland sessions" },
  { signature: "quit()", group: "OS & Shell", mapsTo: "qid_quit(&g_app)", description: "Close the running application window cleanly" },
];

export const CLI_COMMANDS = [
  { cmd: "qidc check app.qid", purpose: "Validate syntax, tokens, components, and state bindings" },
  { cmd: "qidc emit app.qid -o app.gen.c", purpose: "Output readable generated C99 source code" },
  { cmd: "qidc build app.qid -o app.elf", purpose: "Compile and link a native x86_64 Ring-3 executable" },
  { cmd: "qctl.elf shell status", purpose: "Inspect active QuinLand session, layout, gaps, and workspaces" },
  { cmd: "qctl.elf shell session quinland|quin", purpose: "Switch between QuinLand tiling shell and Quin Desktop" },
  { cmd: "qctl.elf shell layout float|dwindle|master", purpose: "Change compositor tiling mode live" },
  { cmd: "qctl.elf shell gaps <inner> <outer>", purpose: "Adjust window inner and outer spacing" },
  { cmd: "qctl.elf shell border <w> <r> <act> <inact>", purpose: "Set border width, corner radius, and focus colors" },
  { cmd: "qctl.elf shell anim <slot> <ms> <curve>", purpose: "Configure compositor animations" },
  { cmd: "qctl.elf shell preset <name>", purpose: "Apply tokyo-night, catppuccin-mocha, or minimal-pure" },
  { cmd: "python3 tools/pack-quinland.py", purpose: "Bundle shell configs and .qid apps into signed .qpk packs" },
];
