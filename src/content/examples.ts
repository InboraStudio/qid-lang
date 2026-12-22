export interface QidExample {
  id: string;
  title: string;
  filename: string;
  level: "Easy" | "Medium" | "Hard" | "Expert";
  summary: string;
  tags: string[];
  previewId: "hello" | "tokens" | "control" | "motion" | "scene3d" | "notes" | "bar";
  source: string;
  emittedC: string;
}

export const QID_EXAMPLES: QidExample[] = [
  {
    id: "hello-hybrid",
    title: "Hello Hybrid",
    filename: "hello_hybrid.qid",
    level: "Easy",
    summary: "Starter template blending nested .class rules, JSX markup, reactive watch, and right-click reset.",
    tags: ["Hybrid", "watch", "onRightClick", "glass-blur"],
    previewId: "hello",
    source: `.app {
    width: 540px;
    height: 410px;
    background: #111113;
    pattern: dots;
    padding: 24px;

    .card {
        background: rgba(24, 24, 28, 0.82);
        glass: dark;
        glass-blur: 6px;
        border: 1px solid #2E3038;
        border-left: 3px #5E81AC;
        border-corner: 18px 18px 6px 18px;
        padding: 26px;
        space: 12px;
        enter: pop;
        animate: 360ms spring;
    }

    .title { color: #F2F2F4; font-size: 24px; font-weight: semibold; }
    .meta  { color: #A8C0DC; font-size: 11px; font-family: mono; }
    .btn   { background: #E4E4E7; color: #111113; round: 8px; padding: 8px 18px; }
}

window main() {
    string name = "Tony Parker";
    string status = "Press Enter or right-click Like to reset";
    int likes = 0;

    watch likes {
        if (likes == 0) status = "Counter reset to 0";
        else status = "Updated — {likes} like(s) for {name}";
    }

    return (
        <window class="app" title="Hello QID" alignMain="center" alignCross="center">
            <card class="card" width="440px" alignMain="center" alignCross="center">
                <circle width="42px" height="42px" bg="#282A30" color="#E4E4E7">TP</circle>
                <heading class="title">I am {name}.</heading>
                <input value={name} placeholder="Type name..." width="270px" onSubmit={likes = likes + 1} />
                <row space="10px" alignMain="center">
                    <button class="btn" onClick={inc(likes)} onRightClick={likes = 0}>Like  {likes}</button>
                    <button bg="#222227" border="1px solid #35353D" color="#D4D4D8" round="8px" onClick={likes = 0}>Reset</button>
                </row>
                <text class="meta">{status}</text>
            </card>
        </window>
    );
}`,
    emittedC: `/* Flattened by qidc — zero runtime CSS parser */
static qid_app_t g_app;
static char s_name[QID_MAX_TEXT] = "Tony Parker";
static char s_status[QID_MAX_TEXT] = "Press Enter or right-click Like to reset";
static int32_t s_likes = 0;

static void watch_likes(void) {
    if (s_likes == 0)
        qid_str_set(s_status, sizeof(s_status), "Counter reset to 0");
    else
        snprintf(s_status, sizeof(s_status), "Updated — %d like(s) for %s", s_likes, s_name);
}

static void on_click_like(void *ctx, int32_t id) {
    (void)ctx; (void)id;
    qid_inc(s_likes);
    watch_likes();
    qid_mark_dirty(&g_app, (1u << 0));
}`,
  },
  {
    id: "v5-showcase",
    title: "Tokens & Bento Grid",
    filename: "v5_showcase.qid",
    level: "Medium",
    summary: "QID v5 showcase with design tokens, var(), hover/active blocks, @media breakpoints, and colSpan grid.",
    tags: ["tokens", "var()", "@media", "colSpan", "tabs"],
    previewId: "tokens",
    source: `tokens {
    --bg: #0D0F14;
    --surface: #161824;
    --border: #2F3549;
    --text: #C0CAF5;
    --accent: #7AA2F7;
}

.bento {
    display: grid;
    columns: 3;
    gap: 12px;
}

.panel {
    background: var(--surface);
    border: 1px solid var(--border);
    round: 14px;
    padding: 18px;
    hover {
        border-color: var(--accent);
        lift: 1px;
    }
}

@media (max-width: 580px) {
    .bento { columns: 1; }
}

window main() {
    int tab = 0;
    int theme_idx = 0;
    return (
        <window bg="var(--bg)" title="QID v5 Studio">
            <tabs options="Overview|Controls|Account" value={tab} />
            <if when={tab == 0}>
                <grid class="bento">
                    <card class="panel" colSpan="2">
                        <icon name="search" size="16px" color="var(--accent)" />
                        <select options="Graphite|Tokyo Night|Catppuccin|Minimal" value={theme_idx} />
                    </card>
                    <card class="panel">
                        <img src="/etc/wall.png" fit="cover" corner="10px" />
                    </card>
                </grid>
            </if>
        </window>
    );
}`,
    emittedC: `static void on_media_resize(qid_app_t *app, int32_t w, int32_t h) {
    (void)h;
    int32_t cols = (w <= 580) ? 1 : 3;
    if (app->nodes[n_bento].style.grid_cols != cols) {
        app->nodes[n_bento].style.grid_cols = (uint8_t)cols;
        app->layout_dirty = 1;
    }
}`,
  },
  {
    id: "control-center",
    title: "Control Center",
    filename: "control_center.qid",
    level: "Medium",
    summary: "Quick settings panel with glass surfaces, ring gauge, switches, sliders, and conditional status pill.",
    tags: ["toggle", "slider", "ring", "glass-blur"],
    previewId: "control",
    source: `window main() {
    int wifi = 1;
    int bt = 0;
    int dnd = 0;
    int vol = 72;
    int bright = 85;
    int battery = 88;
    string vol_lbl = "72% (active)";

    watch vol {
        if (vol == 0) vol_lbl = "0% (muted)";
        else vol_lbl = "{vol}% (active)";
    }

    return (
        <window class="cc" title="Control Center">
            <row width="100%" alignCross="center">
                <text class="title">Control Center</text>
                <spacer />
                <if when={dnd == 1}><badge class="pill-dnd">QUIET</badge></if>
                <else><badge class="pill">ONLINE</badge></else>
            </row>
            <card class="card">
                <ring value={battery} max="100" width="64px" height="64px"
                      fill="#6B9E78" animate="320ms spring">{battery}%</ring>
                <progress value={battery} max="100" fill="#6B9E78" />
            </card>
            <card class="card">
                <toggle checked={wifi} fill="#5E81AC" />
                <toggle checked={bt} fill="#5E81AC" />
                <toggle checked={dnd} fill="#C89B54" />
                <slider value={vol} min="0" max="100" fill="#5E81AC" />
                <slider value={bright} min="0" max="100" fill="#C89B54" />
            </card>
        </window>
    );
}`,
    emittedC: `static void on_change_vol(void *ctx, int32_t id, int32_t val) {
    (void)ctx; (void)id;
    s_vol = qid_clamp_v(val, 0, 100);
    if (s_vol == 0)
        qid_str_set(s_vol_lbl, sizeof(s_vol_lbl), "0% (muted)");
    else
        snprintf(s_vol_lbl, sizeof(s_vol_lbl), "%d%% (active)", s_vol);
    qid_mark_dirty(&g_app, (1u << 3));
}`,
  },
  {
    id: "motion-demo",
    title: "Motion Engine Lab",
    filename: "motion_demo.qid",
    level: "Hard",
    summary: "Damped springs, bouncy switches, staggered enter transitions, and continuous ambient loops with 0% idle CPU.",
    tags: ["spring", "bouncy", "enter", "loop", "hover-lift"],
    previewId: "motion",
    source: `.card-1 {
    enter: slide-up;
    delay: 50ms;
    animate: 380ms spring;
    hover-lift: 3px;
}
.card-3 {
    enter: pop;
    delay: 190ms;
    animate: 420ms bouncy;
    hover-lift: 3px;
}
.live-dot {
    loop: pulse;
    loop-speed: 1800ms;
}
.meta-badge {
    loop: shimmer;
    loop-speed: 2400ms;
}

window main() {
    int power = 72;
    int enabled = 1;
    int panel = 0;
    return (
        <window class="stage" title="Motion Engine">
            <ring value={power} max="100" animate="360ms spring">{power}%</ring>
            <toggle checked={enabled} animate="260ms bouncy" />
            <slider value={power} min="0" max="100" animate="200ms spring" />
            <if when={panel == 1}>
                <card class="callout">Entrance replayed on show!</card>
            </if>
        </window>
    );
}`,
    emittedC: `/* libqid.a damped spring stepper wakes only when motion_live != 0 */
void qid_motion_step(qid_app_t *app, uint32_t dt_ms) {
    /* ease curves: linear, ease-out, ease-in-out, smooth, spring, bouncy */
    /* updates node->off_x, off_y, scale_fx, fade_a, shimmer_a */
    /* returns app->motion_live = 0 at rest -> 0% idle CPU */
}`,
  },
  {
    id: "scene3d",
    title: "Declarative 3D Scene",
    filename: "scene3d.qid",
    level: "Hard",
    summary: "Six lit metallic primitives in a Z-buffered viewport with orbit camera drag, scroll zoom, and wireframe mode.",
    tags: ["scene3d", "torus", "orbit", "wireframe"],
    previewId: "scene3d",
    source: `window main() {
    bool show_grid = true;
    bool wire = false;
    bool auto_spin = true;

    return (
        <window class="shell" title="QID 3D Scene">
            <scene3d class="viewport" grid={show_grid} wireframe={wire}
                     autoOrbit={auto_spin} camera="14, 21, 7.1">
                <torus    color="#C89B54" size="1.08" pos="0.0, 0.30, 0.35"     spin="22, 42, 0"  metal="0.82" />
                <sphere   color="#6B9E78" size="0.96" pos="-2.45, 0.0, 0.35"    spin="0, 28, 0"   metal="0.65" />
                <cube     color="#5E81AC" size="1.10" pos="2.45, 0.0, 0.25"     spin="18, -36, 8" metal="0.55" />
                <diamond  color="#B8C4D4" size="0.66" pos="0.0, 1.58, 0.15"     spin="0, 68, 0"   metal="0.95" />
                <pyramid  color="#9B8269" size="0.98" pos="-1.75, -0.58, -2.15" spin="0, -24, 0"  metal="0.35" />
                <cylinder color="#5A837B" size="0.88" pos="1.95, -0.60, -2.25"  spin="10, 20, 0"  metal="0.55" />
            </scene3d>
            <row class="bar">
                <toggle checked={show_grid} /> <text>Grid</text>
                <toggle checked={wire} />      <text>Wireframe</text>
                <toggle checked={auto_spin} /> <text>Auto Orbit</text>
            </row>
        </window>
    );
}`,
    emittedC: `int32_t sid = qid_3d_scene_add(&g_app, n_viewport);
qid_3d_scene_cam(&g_app, sid, 14.0f, 21.0f, 7.1f);
qid_3d_scene_flags(&g_app, sid, 1, 0, 1, 1);

int32_t o0 = qid_3d_obj_add(&g_app, sid, QID_3D_TORUS, 0xC89B54u);
qid_3d_obj_pos(&g_app, o0, 0.0f, 0.30f, 0.35f);
qid_3d_obj_spin(&g_app, o0, 22.0f, 42.0f, 0.0f);
qid_3d_obj_metal(&g_app, o0, 0.82f);`,
  },
  {
    id: "notes-app",
    title: "Single-File Notes App",
    filename: "notes_app.qid",
    level: "Expert",
    summary: "Complete app with dynamic lists, scrollable feed, dual timers, file I/O, clipboard, and desktop notifications.",
    tags: ["list", "<each>", "every", "save_file", "notify"],
    previewId: "notes",
    source: `window main() {
    string note = "Ship QID dynamic lists & glass blur";
    list notes = ["Single-file QID backend + UI", "Press Enter to add + save"];
    int saves = 0;
    int up = 0;

    onStart {
        up = uptime();
        if (file_exists("/tmp/qid_note.txt"))
            load_file("/tmp/qid_note.txt", note);
    }

    every 1s { up = uptime(); }

    action save_note() {
        save_file("/tmp/qid_note.txt", note);
        push(notes, note);
        inc(saves);
        notify("QID Notes", "Saved to /tmp/qid_note.txt");
    }

    return (
        <window class="shell" title="QID Notes">
            <input value={note} onSubmit={save_note()} />
            <button onClick={save_note()}>Add + Save</button>
            <col class="feed">
                <each item in notes max="8" gap="6px">
                    <row class="note-row">
                        <circle width="7px" height="7px" bg="#6B9E78" />
                        <text class="note-txt">{item}</text>
                    </row>
                </each>
            </col>
        </window>
    );
}`,
    emittedC: `static void action_save_note(void) {
    qid_file_write("/tmp/qid_note.txt", s_note);
    qid_list_push(&s_notes, s_note);
    qid_inc(s_saves);
    qid_notify("QID Notes", "Saved to /tmp/qid_note.txt");
    qid_mark_dirty(&g_app, 0xFFu);
}`,
  },
  {
    id: "quinland-bar",
    title: "QuinLand Top Bar",
    filename: "bar.qid",
    level: "Expert",
    summary: "CSS-block layer-shell bar with extern C callbacks, exclusive zone, and `for i in 1..6` workspace pills.",
    tags: ["layer", "extern fn", "for..in", "bar"],
    previewId: "bar",
    source: `import "widgets.qid"

extern fn bar_ws(int idx)
extern fn bar_toggle_layout(void)
extern fn bar_go_quin(void)

layer "QuinLand Bar" {
    role: bar
    anchor: top
    exclusive zone: 36px
    tick: "bar_tick"
    style {
        width: 1280px
        height: 36px
        display: flex
        direction: row
        align main: between
        align cross: center
        background color: #0E1019
    }

    Row {
        for i in 1..6 {
            WsPill(id: "ws_{i}", label: "{i}", on click: { bar_ws({i}); })
        }
    }
    Text { id: "active_title", value: "Ready" }
    Row {
        BarChip(id: "layout_btn", label: "DWINDLE", on click: { bar_toggle_layout(); })
        Text { id: "clock", value: "00:00" }
    }
}`,
    emittedC: `/* Registers a Wayland-style layer surface via SYS_SHELL_LAYER (592) */
g_app.layer.is_layer = 1;
g_app.layer.role = QL_ROLE_BAR;
g_app.layer.anchor = QL_ANCHOR_TOP;
g_app.layer.exclusive_zone = 36;
g_app.on_tick = bar_tick;`,
  },
];
