export interface ItemGuide {
  example: string;
  tip: string;
}

export const PROP_GUIDES: Record<string, ItemGuide> = {
  display: {
    example: `.grid { display: grid; columns: 3; gap: 12px; }`,
    tip: "Use display: none to hide a node without freeing its slot — great for instant toggles.",
  },
  direction: {
    example: `.toolbar { display: flex; direction: row; gap: 8px; }`,
    tip: "Switch direction from row to col inside @media (max-width: 580px) for clean mobile/narrow layouts.",
  },
  columns: {
    example: `.bento { display: grid; columns: 3; gap: 12px; }`,
    tip: "Pair columns: 3 with colSpan=\"2\" on a hero card to get an instant bento dashboard.",
  },
  "col-span": {
    example: `<card class="panel" colSpan="2">Wide feature tile</card>`,
    tip: "In CSS-block style use col-span: 2; in JSX use colSpan=\"2\" — both flatten to grid_col_span.",
  },
  gap: {
    example: `<col space="10px"><text>A</text><text>B</text></col>`,
    tip: "space and gap are identical aliases. Prefer space for friendly readable code.",
  },
  "align-main": {
    example: `.header { direction: row; align-main: between; }`,
    tip: "Use align-main: between with two children to pin title left and badge right with zero Spacer.",
  },
  "align-cross": {
    example: `.row { direction: row; align-cross: center; }`,
    tip: "Always pair icons and text inside a row with alignCross=\"center\" so glyphs line up vertically.",
  },
  "align-self": {
    example: `.cta { align-self: end; }`,
    tip: "Handy for pinning one button to the right inside a vertical column without adding wrapper rows.",
  },
  "width / height": {
    example: `.card { width: 100%; max-width: 480px; height: 220px; }`,
    tip: "Percentage values are stored negative internally (-100 = 100%) so QID never needs float math.",
  },
  padding: {
    example: `.btn { padding-x: 16px; padding-y: 8px; }`,
    tip: "padding-x/y (or px/py) keeps pill buttons crisp without repeating four numbers.",
  },
  margin: {
    example: `.centered { width: 420px; margin-x: auto; }`,
    tip: "Prefer gap inside flex/grid parents over bottom margins — resizing stays much more predictable.",
  },
  grow: {
    example: `<input grow="1" placeholder="Search..." /><button>Go</button>`,
    tip: "Put grow=\"1\" on an input or feed inside a row/col so it absorbs every spare pixel cleanly.",
  },
  "flex-wrap": {
    example: `.tags { display: flex; flex-wrap: wrap; gap: 6px; }`,
    tip: "Combine wrap with <badge> chips to build clean auto-wrapping filter tag strips.",
  },
  overflow: {
    example: `.feed { height: 140px; overflow: scroll; gap: 6px; }`,
    tip: "Scroll containers handle mouse-wheel events automatically in libqid.a.",
  },
  position: {
    example: `.dot { position: absolute; top: 8px; right: 8px; z-index: 2; }`,
    tip: "Great for notification counters anchored to the corner of a card or icon button.",
  },
  background: {
    example: `.card { background: var(--surface); }\n.alt { bg: obsidian; }`,
    tip: "Mix rgba() backgrounds with glass: dark and glass-blur: 6px for frosted translucent panels.",
  },
  gradient: {
    example: `.banner { gradient: 135deg #1d2532 -> #4a6a8f -> #9e7b48; }`,
    tip: "QID supports 2-stop, 3-stop linear, radial, and conic sweep gradients directly on CPU.",
  },
  "glass / glass-blur": {
    example: `.panel { bg: rgba(20, 20, 24, 0.78); glass: dark; glass-blur: 8px; }`,
    tip: "Always pair glass with a semi-transparent rgba() background so the blurred desktop shows through.",
  },
  pattern: {
    example: `.stage { background: #111113; pattern: dots; }`,
    tip: "Subtle dots or grid textures give flat dark canvases crisp editorial depth for zero asset cost.",
  },
  sheen: {
    example: `.primary-btn { gradient: horizontal #4d6c91 -> #5e81ac; sheen: subtle; }`,
    tip: "sheen adds a razor-thin specular top highlight that makes buttons feel tactile without loud shadows.",
  },
  "glow / glow-strength": {
    example: `.status-card { border: 1px solid #3a4b61; glow: #5e81ac soft; }`,
    tip: "Keep glow soft and low-opacity on dark obsidian backgrounds so it reads calm, not neon.",
  },
  shadow: {
    example: `.card { shadow: soft; }`,
    tip: "In dark mode pair shadow: soft with a 1px hairline border — shadows alone disappear on black.",
  },
  opacity: {
    example: `.disabled-row { opacity: 0.45; }`,
    tip: "Opacity multiplies downward through fade animations too, keeping enter transitions smooth.",
  },
  "track-color / fill-color": {
    example: `<slider value={vol} track="#26262c" fill="#5e81ac" />`,
    tip: "Match track color slightly lighter than the card surface so the unfilled rail stays legible.",
  },
  border: {
    example: `.card { border: 1px solid #27272e; }`,
    tip: "Uniform 1px borders feel sharper and more timeless than thick colored accent stripes.",
  },
  "border-width": {
    example: `.pill { border-width: 1px; border-color: var(--border); }`,
    tip: "Use border-width: 0px on solid primary buttons to keep silhouette crisp.",
  },
  "border-color": {
    example: `.card { border-color: theme.border; }`,
    tip: "Binding to theme.border lets your app adapt instantly when Quin OS switches light/dark mode.",
  },
  "border-style": {
    example: `.dropzone { border: 1px dashed #343640; }`,
    tip: "Dashed borders communicate empty states and drag-drop zones clearly.",
  },
  "border-top/right/bottom/left": {
    example: `.sep { border-bottom: 1px #24242a; }`,
    tip: "Per-side 1px borders are super clean for table rows, headers, and bottom toolbars.",
  },
  "border-corner": {
    example: `.chip { round: pill; }\n.card { border-corner: 14px; }`,
    tip: "Supports friendly words (`sharp`, `soft`, `pill`), single px, or 4 per-corner radii.",
  },
  color: {
    example: `.shell { color: var(--text); }`,
    tip: "Text color inherits downward — set it once on .shell or <window> to avoid repeating it.",
  },
  "font-size": {
    example: `<heading size="22px">Settings</heading>`,
    tip: "Keep body labels at 12–13px, metadata at 10–11px, and titles at 20–24px for crisp hierarchy.",
  },
  "font-weight": {
    example: `.title { font-weight: semibold; }`,
    tip: "Prefer semibold over bold for UI headings on dark backgrounds — it stays cleaner and sharper.",
  },
  "font-family": {
    example: `.metric { font-family: mono; font-size: 11px; }`,
    tip: "Use mono for numbers, counters, file paths, keyboard shortcuts, and compiler diagnostics.",
  },
  "text-align": {
    example: `.num-col { text-align: right; }`,
    tip: "Right-align live numeric counters so width shifts don't jitter neighboring labels.",
  },
  tracking: {
    example: `.eyebrow { font-size: 10px; tracking: 1px; }`,
    tip: "1px letter spacing makes small uppercase section headers immediately easier to scan.",
  },
  "text-wrap": {
    example: `.body { text-wrap: wrap; line-height: 18px; }`,
    tip: "Always pair text-wrap: wrap with explicit line-height on multi-line help text.",
  },
  "text-overflow": {
    example: `.path { text-overflow: ellipsis; }`,
    tip: "Essential for file managers, window titles, and note feeds with dynamic user text.",
  },
  "line-height": {
    example: `.desc { font-size: 13px; line-height: 20px; }`,
    tip: "A ratio around 1.45×–1.55× font size gives optimal reading comfort.",
  },
  "text-decoration": {
    example: `.done { text-decoration: line-through; color: gray; }`,
    tip: "Use line-through for completed tasks and underline for clickable text links.",
  },
  animate: {
    example: `.panel { animate: 260ms spring; }`,
    tip: "200–320ms feels responsive and physical; anything over 450ms starts to feel sluggish.",
  },
  "enter / enter-speed / delay": {
    example: `.card { enter: slide-up; enter-speed: 280ms; delay: 60ms; }`,
    tip: "Stagger delay by 40–60ms across sibling grid cards for a calm waterfall entrance.",
  },
  "loop / loop-speed": {
    example: `.live-dot { loop: pulse; loop-speed: 1800ms; }`,
    tip: "Use loops sparingly (one live indicator dot or spinner) so the workspace stays calm.",
  },
  "hover { ... }": {
    example: `.btn { hover { bg: #24252d; border-color: #3f4250; lift: 1px; } }`,
    tip: "A subtle 1px lift + slight border brighten gives instant polish without flashy motion.",
  },
  "active { ... }": {
    example: `.btn { active { bg: #191a20; scale: 97; } }`,
    tip: "Press scale 96–97% makes native buttons feel physically spring-loaded.",
  },
};

export const NODE_GUIDES: Record<string, ItemGuide> = {
  Box: { example: `<box pad="12px" bg="#121216"><text>Inside box</text></box>`, tip: "Default invisible layout wrapper — also maps to <window>, <layer>, and <div>." },
  Card: { example: `<card pad="18px" space="10px" round="12px">\n  <heading>Panel</heading>\n</card>`, tip: "Pre-styled container with sensible border, padding, and shadow defaults." },
  Row: { example: `<row gap="8px" alignCross="center">\n  <icon name="search" />\n  <text>Find</text>\n</row>`, tip: "Horizontal flex shorthand — keeps toolbars, headers, and action bars concise." },
  Col: { example: `<col space="6px">\n  <text>Title</text>\n  <text color="gray">Subtitle</text>\n</col>`, tip: "Vertical flex shorthand — great inside rows for title + caption stacks." },
  Grid: { example: `<grid columns="3" gap="12px">\n  <card colSpan="2">Main</card>\n  <card>Side</card>\n</grid>`, tip: "Combine with @media (max-width: 580px) { .grid { columns: 1; } } for auto-reflow." },
  Spacer: { example: `<row><text>Left</text><spacer /><badge>Right</badge></row>`, tip: "Zero-overhead filler that pushes siblings to opposite ends of a row or column." },
  Divider: { example: `<col><text>Section A</text><divider /><text>Section B</text></col>`, tip: "Renders a crisp 1px rule using the active theme border token." },
  Text: { example: `<heading size="20px">Welcome, {user}</heading>`, tip: "h1, h2, heading, p, label, and text all compile to QID_NODE_TEXT — style drives size." },
  Badge: { example: `<badge bg="#161f19" color="#8fb89a" round="pill">LIVE</badge>`, tip: "Great for build status, counts, keyboard hints, and category tags." },
  Circle: { example: `<circle width="36px" height="36px" bg="#22242b">IN</circle>`, tip: "Works as both an 8px live status dot and a 40px monogram avatar." },
  Icon: { example: `<icon name="terminal" size="16px" color="#93b0cb" />`, tip: "All 29 glyphs are vector-drawn inside libqid.a — crisp at every size, zero PNG assets." },
  Image: { example: `<img src="/etc/wall.png" fit="cover" width="200px" height="110px" round="10px" />`, tip: "Cached internally so redraws never re-decode the PNG from disk." },
  Button: { example: `<button onClick={inc(count)} onRightClick={count = 0}>Count: {count}</button>`, tip: "Buttons support both left-click (onClick) and right-click (onRightClick) actions." },
  Toggle: { example: `<toggle checked={wifi} fill="#5e81ac" animate="240ms bouncy" />`, tip: "Automatically flips bool or 0/1 int state with a spring-animated thumb." },
  Checkbox: { example: `<checkbox checked={auto_save} label="Enable auto-save" />`, tip: "Bundles clickable label hit-testing directly so users don't have to hit the tiny box." },
  Slider: { example: `<slider value={vol} min="0" max="100" fill="#5e81ac" />`, tip: "Supports drag tracking and watch blocks so volume labels update smoothly every pixel." },
  Input: { example: `<input value={secret} type="password" placeholder="Passphrase..." />`, tip: "type=\"password\" masks glyphs visually while preserving the real string state." },
  Select: { example: `<select options="Graphite|Tokyo|Sage" value={theme_idx} />`, tip: "Pipe-delimited options bind directly to a 0-based integer index." },
  Tabs: { example: `<tabs options="Overview|Controls|Account" value={tab} />`, tip: "Pair with <if when={tab == 0}>...</if> for instant multi-page windows with zero router." },
  Progress: { example: `<progress value={battery} max="100" height="7px" fill="#6b9e78" />`, tip: "Updates smoothly via anim_val interpolation — zero jagged jumps." },
  Ring: { example: `<ring value={cpu} max="100" width="68px" height="68px">{cpu}%</ring>`, tip: "Circular spring gauge ideal for battery, RAM, CPU, and quota dashboards." },
  Spinner: { example: `<spinner size="18px" showIf={syncing} />`, tip: "Gate with showIf={busy} so motion_live drops to 0 (0% idle CPU) when done." },
  Scene3D: { example: `<scene3d grid={true} wireframe={false} autoOrbit={true}>\n  <torus color="#c89b54" spin="20, 40, 0" />\n</scene3d>`, tip: "Drag to orbit and scroll to zoom automatically — no camera math needed." },
};

export const BUILTIN_GUIDES: Record<string, ItemGuide> = {
  "toggle(x)": { example: `<button onClick={toggle(dark)}>Theme</button>`, tip: "Works identically on both bool and 0/1 int variables." },
  "inc(x) / dec(x)": { example: `<button onClick={inc(likes)}>+1</button>`, tip: "Cleaner shorthand for likes = likes + 1 inside tight JSX attributes." },
  "cycle(x, max)": { example: `<button onClick={cycle(mode, 3)}>Next Mode</button>`, tip: "Wraps 0 → 1 → 2 → 0 automatically — great for view switchers." },
  "set(x, val)": { example: `onClick={set(status, "Saved")}`, tip: "Always marks the dependent nodes dirty so the UI repaints immediately." },
  "clamp(x, lo, hi)": { example: `vol = clamp(vol + 10, 0, 100);`, tip: "Prevents sliders or progress bars from overflowing 0..100 bounds." },
  "min(a, b) / max(a, b) / abs(a)": { example: `gap = max(4, gap - 2);`, tip: "Compiles straight to branchless inline C helpers." },
  "push(list, item)": { example: `action add() { push(notes, note); }`, tip: "Automatically triggers <each item in notes> to add a new row." },
  "pop(list)": { example: `<button onClick={pop(notes)}>Undo Last</button>`, tip: "Safe on empty lists — never crashes or underflows." },
  "remove(list, idx)": { example: `remove(notes, 0);`, tip: "Use inside a row action to let users delete a specific entry." },
  "clear(list)": { example: `<button onClick={clear(notes)}>Clear All</button>`, tip: "Resets count to 0 cleanly without reallocating the buffer." },
  "len(list)": { example: `<text>{len(notes)} saved notes</text>`, tip: "Works both inside {interpolation} and conditional <if when={len(notes) > 0}>." },
  "str_eq(a, b)": { example: `if (str_eq(role, "admin")) show_tools = 1;`, tip: "Safe null-checked equality helper — never use == for C strings." },
  "str_has(hay, needle)": { example: `if (str_has(note, "TODO")) flagged = 1;`, tip: "Super handy for lightweight live search filtering." },
  "str_len(s)": { example: `if (str_len(name) == 0) name = "Guest";`, tip: "Returns byte count of any string state variable." },
  "load_file(path, dst)": { example: `onStart { load_file("/tmp/note.txt", note); }`, tip: "Check file_exists(path) first to keep default text when no file exists yet." },
  "save_file(path, text)": { example: `save_file("/tmp/note.txt", note);`, tip: "Writes directly to the Quin OS filesystem — zero C boilerplate." },
  "file_exists(path)": { example: `if (file_exists("/etc/shell.json")) load();`, tip: "Returns 1 if readable on disk, 0 otherwise." },
  "dir_count(dir)": { example: `files = dir_count("/home/user/qid-demo");`, tip: "Quick way to show folder badges in launchers and file managers." },
  "notify(title, body)": { example: `notify("QID Notes", "Saved your note");`, tip: "If notifyd.qid is running with claim notify: true, your custom daemon renders it!" },
  "launch(path)": { example: `<button onClick={launch("/bin/terminal.elf")}>Terminal</button>`, tip: "Spawns any Ring-3 ELF binary straight from your QID button." },
  "copy(text) / paste(dst)": { example: `copy(note); // or paste(note);`, tip: "Shares the exact same system clipboard accessed by Super+V." },
  "open_windows()": { example: `every 2s { wins = open_windows(); }`, tip: "Poll every 1–2s to build live window count badges in status bars." },
  "uptime() / now_ms()": { example: `every 1s { up = uptime(); }`, tip: "Use now_ms() for elapsed benchmarks and uptime() for clock/status tiles." },
  "switch_ws(n)": { example: `for i in 1..6 { WsPill(on click: { switch_ws({i}); }) }`, tip: "Targets QuinLand workspaces 0..7 through SYS_SHELL_CTL (591)." },
  "switch_session(name)": { example: `switch_session("quin");`, tip: "Same action as Super+Shift+E — safely returns to Quin Desktop." },
  "quit()": { example: `onKey("Escape") { quit(); }`, tip: "Closes the window cleanly and unregisters any active layer-shell surface." },
};
