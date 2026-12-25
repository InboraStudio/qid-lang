// Builds AI-ready Markdown knowledge packs straight from content/ and programs/ so docs never drift.
import { writeFile } from "node:fs/promises";
import path from "node:path";

const SITE = "https://qid-lang.vercel.app";

/** Turn custom ```list fences into crisp Markdown tables and expand ```live fences with real .qid code. */
export function toCleanMarkdown(raw, programs) {
  const body = raw.replace(/^---\n[\s\S]*?\n---\n/, "");
  const out = [];
  const lines = body.split("\n");
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith("```list")) {
      const rows = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) {
        if (!lines[i].trim()) continue;
        const idx = lines[i].indexOf(" | ");
        if (idx > -1) {
          rows.push([lines[i].slice(0, idx).trim(), lines[i].slice(idx + 3).trim()]);
        }
      }
      i++;
      if (rows.length) {
        out.push("| Name | Description |");
        out.push("| --- | --- |");
        for (const [k, v] of rows) out.push(`| \`${k}\` | ${v.replaceAll("|", "\\|")} |`);
      }
    } else if (l.startsWith("```live ")) {
      const id = l.slice(8).trim();
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) {}
      i++;
      const code = programs[`${id}.qid`];
      if (code) {
        out.push(`\`\`\`qid ${id.split("/").pop()}.qid`);
        out.push(code.trimEnd());
        out.push("```");
      }
    } else if (l.startsWith("```gallery")) {
      const items = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) {
        if (!lines[i].trim()) continue;
        const [src, title, caption] = lines[i].split(" | ").map((s) => s.trim());
        items.push(`- **${title}** (${SITE}${src})${caption ? `: ${caption}` : ""}`);
      }
      i++;
      if (items.length) out.push(items.join("\n"));
    } else if (l.startsWith("```icons")) {
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) {}
      i++;
      out.push(
        `> Icon font: **3,967 Material Symbols** (outlined + \`filled\`), dash-case names (e.g. \`home\`, \`search\`, \`settings\`, \`volume-up\`, \`arrow-forward\`, \`check-circle\`, \`favorite\`, \`star\`, \`bolt\`, \`palette\`, \`terminal\`, \`folder\`, \`file-open\`, \`cloud\`, \`lock\`, \`wifi\`, \`battery-full\`). Browse/search live at ${SITE}/reference/icons.`
      );
    } else if (l.startsWith("```qid live ")) {
      const name = l.slice(12).trim() || "example.qid";
      out.push(`\`\`\`qid ${name}`);
      i++;
    } else if (l.startsWith("```qid part")) {
      out.push("```qid");
      i++;
    } else {
      out.push(l);
      i++;
    }
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

const CORE_SYSTEM_PROMPT = `# QID (.qid) — Complete AI Knowledge Pack

> Give this file to any AI assistant (ChatGPT, Claude, Gemini, Cursor, Copilot, etc.) so it can teach, explain, debug, and write accurate \`.qid\` programs and Quinland shells on the first try.
> Source of truth: ${SITE} · Repository: https://github.com/InboraStudio/qid-lang

## Strict rules for AI assistants (read first!)

When writing or explaining \`.qid\`, **follow every rule below strictly**:

1. **\`.qid\` is NOT HTML, CSS, React, JSX, JavaScript, Python, or Rust.** Never emit \`<div>\`, \`<span>\`, \`<p>\`, \`<h1>\`, \`className=\`, \`onClick=\`, \`const \`, \`function \`, \`return <tag>\`, \`style={{}}\`, or CSS selectors like \`.card { ... }\` with a leading dot unless using QID's own \`style name { ... }\` syntax.
2. **Every file has exactly one top-level \`app Name { ... }\` or \`shell Name { ... }\`.** Helper \`fn\`, \`style\`, \`component\`, and \`use "file.qid"\` can sit alongside it in any order.
3. **Wrap UI in \`<window title="..." width={...} height={...}>\` (for \`app\`) or \`<surface edge="...">\` (for \`shell\`).**
4. **Attributes:** words go in quotes (\`align="center"\`), expressions/numbers/variables/color tokens go in braces (\`gap={12}\`, \`background={surface-low}\`), booleans can stand alone (\`filled\`, \`clip\`, \`glass\`, \`wrap\`, \`disabled\`, \`password\`, \`autofocus\`).
5. **Events use \`on-*\` with braces (statements, NOT arrow functions):** \`on-click={ count += 1 }\`. Inside events, \`event\` holds \`x\`, \`y\`, \`window-x\`, \`window-y\`, \`key\`, \`value\`, \`delta\`, \`shift\`, \`ctrl\`, \`alt\`, \`typing\`.
6. **NO \`switch\` or \`case\` keyword exists in \`.qid\`.** Never write \`switch (x) { case ... }\`. Use \`if / else if / else\`, chained ternary \`a ? b : c ? d : e\`, or a **record lookup table** \`{ a: 1, b: 2 }[key] ?? default\`.
7. **NO \`padding\` animation:** \`animate\` supports \`all layout x y width height opacity scale rotate radius background color border value\` — NOT \`padding\` or \`margin\`. Animate \`layout\` instead.
8. **Dashes are valid in identifiers:** \`on-surface\`, \`my-count\`, \`first-name\`. Therefore **subtraction ALWAYS needs spaces:** \`a - b\`, never \`a-b\`.
9. **Lists and records are value types (copied on assign/call).** A function that calls \`list.push(x)\` on a parameter does NOT mutate the caller's list — return the modified list instead.
10. **Logical tags:**
    - \`<if when={cond}>...</if>\`, \`<else-if when={cond}>...</else-if>\`, \`<else>...</else>\` must be **direct sibling tags** inside the same parent.
    - \`<each item in list key={item.id}>...</each>\` or \`<each item, i in list key={item.id}>...</each>\`. Never use index \`i\` as \`key\` for dynamic lists that add/remove/reorder items.
    - \`<slot />\` is ONLY valid inside a \`component Name(...) { ... }\`. A component starts with a Capital letter and must have **exactly one outer tag**.
11. **Dynamic border syntax:** \`border={outline}\`, \`border="2 outline"\`, or \`border={on ? "2 primary" : "1 outline"}\` (or string interpolation inside braces: \`border={"{floor(w)} primary"}\`). Never put \`{var}\` inside plain quoted \`border="..."\`.
12. **\`range()\` trap:** \`range(n)\` is \`[0..n-1]\` (exclusive end), while \`range(a, b)\` is \`[a..b]\` (**inclusive** of both endpoints!).
13. **\`%\` modulo** is always non-negative for positive divisors, so \`(i - 1) % n\` wraps cleanly backward. Division by zero returns \`0\`. Recursion limit is 200.
14. **Always prefer theme-aware color tokens** (\`surface\`, \`surface-low\`, \`surface-mid\`, \`surface-high\`, \`surface-highest\`, \`primary\`, \`on-primary\`, \`primary-container\`, \`on-primary-container\`, \`secondary\`, \`tertiary\`, \`error\`, \`on-surface\`, \`on-surface-variant\`, \`outline\`, \`outline-variant\`) so UIs follow light/dark mode and wallpaper automatically.
15. **Icons:** Use Material Symbols dash-case names (3,967 glyphs, e.g. \`<icon name="volume-up" size={20} filled color={primary} />\`).
16. **Only real tags:** \`row col box grid scroll text icon image input slider toggle progress ring spacer divider button preview graph corner surface popover window if else else-if each slot\`.
17. **Only real properties:** \`width height min-width max-width min-height max-height grow padding margin gap columns align justify place wrap x y background color opacity shape wave floating moves radius border shadow scale rotate clip visible cursor glass size weight font lines text-align line-height tracking text name filled src fit value min max step track thickness from sweep bind placeholder password autofocus select disabled window values drag hint open edge layer reserve focus blur side title animate enter exit scroll-to class id key in when\`. (Aliases: \`bg\`, \`w\`, \`h\`, \`font-size\`, \`font-weight\`, \`font-family\`, \`border-radius\`, \`round\`, \`space\`, \`text-color\`, \`checked\`, \`cond\`, \`test\`.)
18. **Only real events:** \`on-click on-right-click on-middle-click on-double-click on-press on-release on-enter on-leave on-scroll on-drag on-drop on-key on-change on-submit on-dismiss on-start on-resize\`.
19. **Only real style pseudo-states:** \`:hover :pressed :focus :disabled :dropping\`.
20. **Only real motion curves:** \`linear ease ease-in ease-out ease-in-out emphasized emphasized-in emphasized-out standard spring bouncy curve(a, b, c, d)\`.
21. **Only real \`enter\`/\`exit\` transitions:** \`fade slide-up slide-down slide-left slide-right pop slide scale none\`.
22. **Only real \`shape\` values:** \`none cookie cookie9 cookie7 cookie6 cookie4 flower clover pentagon hexagon squircle\`.
23. **Only real \`shadow\` values:** \`none control card popup window\`.`;

const BASE_USAGE_PRIMER = `## From zero: base usage examples

### 1. Minimal app (Hello + counter)
\`\`\`qid hello.qid
app Hello {
    state count = 0

    <window title="Hello" width={360} height={220} background={surface} color={on-surface}>
        <col place="center" align="center" gap={12}>
            <text size={24} weight="bold">Count: {count}</text>
            <button class="btn" on-click={ count += 1 }>
                <icon name="add" size={18} />
                <text>Add one</text>
            </button>
        </col>
    </window>
}

style btn {
    padding: 8 18; gap: 6; radius: full; background: primary; color: on-primary
    :hover { opacity: 0.9 }
    :pressed { scale: 0.96 }
}
\`\`\`

### 2. Variables, derived values (\`let\`), and types
\`\`\`qid
app TypesDemo {
    state count = 3              // mutable number
    state price = 12.5           // float
    state label = "Apples"       // string (supports "{count} {label}")
    state active = true          // bool
    state empty = nil            // nothing (alias: null)
    state items = [1, 2, 3]      // list (value type)
    state user = { name: "Ada", role: "admin" } // record (value type)
    let total = count * price    // reactive derived value (read-only!)

    <window title="Types" width={360} height={180} background={surface} color={on-surface}>
        <col padding={20} gap={8}>
            <text weight="semibold">{count} × {label}</text>
            <text color={on-surface-variant}>Total: {total} ({user?.name ?? "Guest"})</text>
        </col>
    </window>
}
\`\`\`

### 3. \`if / else if / else\`, ternary \`? :\`, and null safety (\`??\`, \`?.\`)
\`\`\`qid
fn grade(score) {
    if score >= 90 { return "A" }
    else if score >= 75 { return "B" }
    else if score >= 50 { return "C" }
    else { return "F" }
}

fn greeting(user) {
    let name = user?.name ?? "Guest"
    return user?.admin ? "Welcome back, admin {name}" : "Hello, {name}"
}
\`\`\`

### 4. Switch / case in \`.qid\` (3 idiomatic patterns — NO \`switch\` keyword!)
\`\`\`qid
// Pattern A: record lookup table (value dispatch + ?? default)
fn status-color(status) {
    let map = { ok: "green", warn: "amber", err: "red" }
    return map[status] ?? "gray"
}

// Pattern B: function dispatch table
fn apply-op(op, a, b) {
    let ops = {
        add: (x, y) => x + y,
        sub: (x, y) => x - y,
        mul: (x, y) => x * y
    }
    let fallback = (x, y) => x
    return (ops[op] ?? fallback)(a, b)
}

// Pattern C: else if chain (best for ranges or multi-line statements)
fn handle-key(k, n) {
    if k == "up" { return n + 1 }
    else if k == "down" { return n - 1 }
    else if k == "reset" { return 0 }
    else { return n }
}
\`\`\`

### 5. Loops: \`for\`, \`for item, i\`, \`range()\`, \`while\`, \`break\`, \`continue\`
\`\`\`qid
fn loop-examples() {
    let sum = 0
    for x in [10, 20, 30] { sum += x }        // 60

    let indexed = []
    for x, i in ["a", "b", "c"] {
        indexed.push("{i}:{x}")               // ["0:a", "1:b", "2:c"]
    }

    let zero-to-four = range(5)               // [0, 1, 2, 3, 4] (exclusive)
    let one-to-five = range(1, 5)             // [1, 2, 3, 4, 5] (inclusive!)

    let n = 1
    while n < 100 { n *= 2 }                  // 128

    let first-big = nil
    for v in [2, 0, 5, 12, 3] {
        if v == 0 { continue }                // skip 0
        if v >= 10 { first-big = v; break }   // stop early at 12
    }
    return first-big
}
\`\`\`

### 6. Logical tags inside UI: \`<if>\`, \`<else-if>\`, \`<else>\`, \`<each>\`, \`<slot />\`
\`\`\`qid logical.qid
app LogicalDemo {
    state tab = "list"
    state items = [{ id: 1, name: "One" }, { id: 2, name: "Two" }]

    <window title="Logical tags" width={400} height={240} background={surface} color={on-surface}>
        <col padding={16} gap={12}>
            <row gap={8}>
                <button on-click={ tab = "list" }><text>List</text></button>
                <button on-click={ tab = "empty" }><text>Empty</text></button>
            </row>
            <if when={tab == "list"}>
                <col gap={6}>
                    <each item, i in items key={item.id}>
                        <Card title="#{i + 1}"><text>{item.name}</text></Card>
                    </each>
                </col>
            </if>
            <else-if when={tab == "empty"}>
                <text color={on-surface-variant}>Nothing to show.</text>
            </else-if>
            <else>
                <text>Fallback branch</text>
            </else>
        </col>
    </window>
}

component Card(title) {
    <row padding={10} gap={10} radius={10} background={surface-low} align="center">
        <text weight="semibold">{title}</text>
        <slot />
    </row>
}
\`\`\`

### 7. Functions, lambdas, recursion, and list pipelines
\`\`\`qid
fn fact(n) {
    if n <= 1 { return 1 }
    return n * fact(n - 1)
}

fn adult-names(people, min-age = 18) {
    return people
        .filter(p => p.age >= min-age)
        .sort("age")
        .map(p => p.name)
        .join(", ")
}
\`\`\`

### 8. Reactive timers & persistence (\`watch\`, \`every\`, \`after\`, \`save\`, \`load\`)
\`\`\`qid reactive.qid
app ReactiveDemo {
    state ticks = 0
    state note = load("note", "")

    every 1s { ticks += 1 }
    watch note { save("note", note) }

    <window title="Reactive" width={400} height={180} background={surface} color={on-surface}>
        <col padding={18} gap={10}>
            <input bind={note} placeholder="Auto-saved note" padding="8 12" radius={10} background={surface-low} />
            <text size={12} color={on-surface-variant}>Open {ticks}s</text>
        </col>
    </window>
}
\`\`\``;

const QUICK_CHEATSHEET_TABLES = `## Complete quick reference

### Top-level declarations
- \`app Name { ... }\` — windowed program (runs on both Quin OS desktops)
- \`shell Name { ... }\` — desktop shell panels for Quinland
- \`component Name(a, b = default) { ... }\` — reusable tag (capitalized name, exactly 1 outer tag, supports \`<slot />\`)
- \`style name { prop: val; :hover { ... } }\` — reusable style block applied via \`class="name"\`
- \`fn name(a, b) { ... }\` — helper function (inside \`app\`/\`shell\` to read/write \`state\`)
- \`use "other.qid"\` — include components, styles, and functions from same folder

### Inside \`app\`, \`shell\`, or \`component\`
- \`state x = val\` — reactive mutable state
- \`let y = expr\` — reactive derived value (cannot be reassigned)
- \`fn f() { ... }\` — function with access to local \`state\`
- \`watch x { ... }\` — runs when \`x\` changes
- \`every 1s { ... }\` — repeating timer (\`ms\`, \`s\`, \`min\`)
- \`on start { ... }\`, \`on stop { ... }\`, \`on theme { ... }\`
- \`on notification { ... }\`, \`on shortcut("super+e") { ... }\` (shell only)

### All 27 tags
- **Layout:** \`row\`, \`col\`, \`box\`, \`grid\`, \`scroll\`, \`spacer\`
- **Display:** \`text\`, \`icon\`, \`image\`, \`progress\`, \`ring\`, \`graph\`, \`divider\`, \`corner\`, \`preview\`
- **Controls:** \`button\`, \`input\`, \`slider\`, \`toggle\`
- **Outer shells:** \`window\`, \`surface\`, \`popover\`
- **Logical:** \`if\`, \`else-if\`, \`else\`, \`each\`, \`slot\`

### All properties (grouped)
- **Size & spacing:** \`width\`, \`height\`, \`min-width\`, \`max-width\`, \`min-height\`, \`max-height\`, \`grow\`, \`padding\` (1–4 vals), \`margin\` (1–4 vals), \`gap\`
- **Placement:** \`align\` (\`start center end stretch\`), \`justify\` (\`start center end between around\`), \`place\` (\`top-left top top-right left center right bottom-left bottom bottom-right\`), \`columns\`, \`wrap\`, \`x\`, \`y\`
- **Looks:** \`background\` (color or \`gradient(deg, c1, c2, ...)\`), \`color\`, \`opacity\` (0–1), \`radius\` (1–4 vals or \`"full"\`), \`border\`, \`shadow\` (\`none control card popup window\`), \`shape\` (\`none cookie cookie9 cookie7 cookie6 cookie4 flower clover pentagon hexagon squircle\`), \`clip\`, \`scale\`, \`rotate\`, \`visible\`, \`cursor\` (\`arrow hand text grab move\`), \`class\`
- **Typography & icons:** \`size\`, \`weight\` (\`normal medium semibold bold extrabold\` or 400–800), \`font\` (\`ui mono\`), \`lines\`, \`text-align\` (\`start center end\`), \`line-height\`, \`tracking\`, \`text\`, \`name\`, \`filled\`
- **Media & controls:** \`src\`, \`fit\` (\`cover contain fill\`), \`value\`, \`bind\`, \`min\`, \`max\`, \`step\`, \`track\`, \`thickness\`, \`from\`, \`sweep\`, \`wave\`, \`values\`, \`placeholder\`, \`hint\`, \`password\`, \`autofocus\`, \`select\` (\`none all name\`), \`disabled\`, \`drag\`, \`scroll-to\`, \`window\`
- **Panels & windows:** \`title\`, \`floating\`, \`moves\`, \`open\`, \`edge\` (\`top bottom left right none\`), \`reserve\`, \`layer\` (\`background bottom top overlay\`), \`focus\` (\`never click take\`), \`glass\`, \`blur\`, \`side\` (\`above below left right\`)
- **Motion:** \`animate\`, \`enter\`, \`exit\`
- **Language:** \`when\`, \`in\`, \`key\`, \`id\`
- **Aliases:** \`bg\`→\`background\`, \`w\`→\`width\`, \`h\`→\`height\`, \`font-size\`→\`size\`, \`font-weight\`→\`weight\`, \`font-family\`→\`font\`, \`border-radius\`/\`round\`→\`radius\`, \`space\`→\`gap\`, \`text-color\`→\`color\`, \`checked\`→\`value\`, \`cond\`/\`test\`→\`when\`

### Events, states, colors, motion
- **Events:** \`on-click\`, \`on-double-click\`, \`on-right-click\`, \`on-middle-click\`, \`on-press\`, \`on-release\`, \`on-enter\`, \`on-leave\`, \`on-scroll\`, \`on-drag\`, \`on-drop\`, \`on-key\`, \`on-change\`, \`on-submit\`, \`on-dismiss\`, \`on-start\`, \`on-resize\`
- **\`event\` fields:** \`event.x\`, \`event.y\`, \`event.window-x\`, \`event.window-y\`, \`event.shift\`, \`event.ctrl\`, \`event.alt\`, \`event.typing\`, \`event.value\`, \`event.delta\`, \`event.key\`
- **Style states:** \`:hover\`, \`:pressed\`, \`:focus\`, \`:disabled\`, \`:dropping\`
- **Color tokens:** \`primary\`, \`secondary\`, \`tertiary\`, \`error\` (+ \`on-*\` and \`*-container\` / \`on-*-container\`), \`surface\`, \`surface-low\`, \`surface-mid\`, \`surface-high\`, \`surface-highest\`, \`on-surface\`, \`on-surface-variant\`, \`outline\`, \`outline-variant\`, \`inverse-surface\`, \`on-inverse-surface\`. Helpers: \`alpha(c, a)\`, \`mix(a, b, t)\`, \`rgb(r,g,b)\`, \`rgba(r,g,b,a)\`, \`readable(c)\`, \`gradient(deg, a, b, ...)\`
- **Animatable:** \`all\`, \`layout\`, \`x\`, \`y\`, \`width\`, \`height\`, \`opacity\`, \`scale\`, \`rotate\`, \`radius\`, \`background\`, \`color\`, \`border\`, \`value\`
- **Curves:** \`linear\`, \`ease\`, \`ease-in\`, \`ease-out\`, \`ease-in-out\`, \`standard\`, \`emphasized\`, \`emphasized-in\`, \`emphasized-out\`, \`spring\`, \`bouncy\`, \`curve(a, b, c, d)\`
- **Enter/Exit:** \`fade\`, \`slide-up\`, \`slide-down\`, \`slide-left\`, \`slide-right\`, \`pop\`, \`slide\`, \`scale\`, \`none\`

### Built-in functions
- **Math:** \`round\`, \`floor\`, \`ceil\`, \`abs\`, \`min\`, \`max\`, \`clamp\`, \`sqrt\`, \`sin\`, \`cos\`, \`random\`, \`range\`, \`mix\`, \`calc\`, \`number\`
- **Text:** \`text\`, \`.length\`, \`.upper()\`, \`.lower()\`, \`.trim()\`, \`.split()\`, \`.contains()\`, \`.starts-with()\`, \`.ends-with()\`, \`.index-of()\`, \`.replace()\`, \`.slice()\`, \`pad\`, \`duration\`, \`size\`, \`format\`
- **List:** \`.length\`, \`.first\`, \`.last\`, \`.push()\`, \`.pop()\`, \`.insert()\`, \`.remove()\`, \`.clear()\`, \`.map()\`, \`.filter()\`, \`.find()\`, \`.any()\`, \`.contains()\`, \`.index-of()\`, \`.sort()\`, \`.reverse()\`, \`.slice()\`, \`.sum()\`, \`.join()\`, \`search\`, \`a + b\`
- **Record:** \`r.key\`, \`r[k]\`, \`r.keys()\`
- **System:** \`save\`, \`load\`, \`launch\`, \`open\`, \`web-search\`, \`notify\`, \`copy\`, \`paste\`, \`arguments\`, \`now\`, \`type\`, \`print\`, \`quit\`, \`read-file\`, \`write-file\`, \`list-files\``;

const AI_CHECKLIST = `## Final checklist before answering with \`.qid\` code

- [ ] One \`app Name { ... }\` or \`shell Name { ... }\` at top level.
- [ ] All UI inside \`<window>\` (for \`app\`) or \`<surface>\` (for \`shell\`).
- [ ] No HTML (\`div\`, \`span\`, \`p\`), no React (\`className\`, \`onClick\`), no JS (\`const\`, \`function\`).
- [ ] No \`switch\` / \`case\` — use \`if / else if / else\`, record lookup \`{ ... }[key] ?? default\`, or ternary \`? :\`.
- [ ] Spaces around \`-\` when subtracting (\`a - b\`).
- [ ] \`<else-if>\` / \`<else>\` sit immediately after \`<if>\` inside the same parent.
- [ ] \`<each x in list key={x.id}>\` uses a stable \`key\`, never the index \`i\` for dynamic lists.
- [ ] \`animate\` only names valid properties (use \`layout\`, never \`padding\` or \`margin\`).
- [ ] Colors use theme tokens (\`surface\`, \`primary\`, \`on-surface\`, etc.) instead of hardcoded dark hex values.
- [ ] Icons use valid dash-case Material Symbols names.`;

const statsOf = (text) => ({
  bytes: Buffer.byteLength(text, "utf8"),
  lines: text.split("\n").length,
  words: text.split(/\s+/).filter(Boolean).length,
  tokens: Math.round(text.length / 4),
});

export async function buildKnowledgePacks({ root, docs, index, programs }) {
  const order = ["reference", "learn", "quinland"];
  const sectionTitles = {
    reference: "Reference",
    learn: "Lessons",
    quinland: "Quinland",
  };

  // Compact cheat sheet (ideal for pasting directly into system prompts / small context windows)
  const cheatsheet = [
    CORE_SYSTEM_PROMPT,
    QUICK_CHEATSHEET_TABLES,
    BASE_USAGE_PRIMER,
    AI_CHECKLIST,
  ].join("\n\n---\n\n") + "\n";

  // Complete 101% knowledge pack (every doc page, clean tables, all live examples, core apps + shells + algorithms)
  const docSections = index
    .filter((d) => d.slug !== "first-version" && d.slug !== "index")
    .sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section) || a.order - b.order)
    .map((d) => {
      const clean = toCleanMarkdown(docs[`${d.section}/${d.slug}.md`], programs);
      return `## [${sectionTitles[d.section]}] ${d.title}\n\n> ${d.summary}\n> Online: ${SITE}${d.href}\n\n${clean}`;
    });

  const featuredApps = Object.entries(programs)
    .filter(([f]) => !f.startsWith("dsa/"))
    .map(([f, code]) => `### Program: \`${f}\`\n\n\`\`\`qid ${f.split("/").pop()}\n${code.trimEnd()}\n\`\`\``);

  const dsaPrograms = Object.entries(programs)
    .filter(([f]) => f.startsWith("dsa/") && !f.endsWith("lab.qid"))
    .map(([f, code]) => `### Algorithm: \`${f.slice(4)}\`\n\n\`\`\`qid ${f.slice(4)}\n${code.trimEnd()}\n\`\`\``);

  const complete = [
    CORE_SYSTEM_PROMPT,
    BASE_USAGE_PRIMER,
    QUICK_CHEATSHEET_TABLES,
    "# Full Language Reference, Lessons & Quinland Guides\n\n" + docSections.join("\n\n---\n\n"),
    "# Complete Working Programs (Apps & Shells)\n\n" + featuredApps.join("\n\n"),
    "# Algorithm Reference Implementations (`.qid`)\n\n" + dsaPrograms.join("\n\n"),
    AI_CHECKLIST,
  ].join("\n\n---\n\n") + "\n";

  await writeFile(path.join(root, "public/qid-ai-cheatsheet.md"), cheatsheet);
  await writeFile(path.join(root, "public/qid-complete-knowledge.md"), complete);

  const stats = {
    complete: statsOf(complete),
    cheatsheet: statsOf(cheatsheet),
    docPages: index.filter((d) => d.slug !== "first-version").length,
    programs: featuredApps.length + dsaPrograms.length,
    tags: 27,
    icons: 3967,
  };

  await writeFile(
    path.join(root, "src/content/knowledge-stats.gen.ts"),
    `// Made by scripts/knowledge.mjs. Do not edit by hand.\nexport const KNOWLEDGE_STATS = ${JSON.stringify(stats, null, 1)} as const;\n`
  );

  return stats;
}
