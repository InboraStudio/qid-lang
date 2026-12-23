---
title: From the first version of QID
label: Moving from the first version
summary: What changed since QID v5, and how to rewrite an older file.
order: 90
---
Until Alpha 2.4 this site described the first version of the language: `window main() { return (...) }`, with `tokens` and types, compiled to C99 by `qidc`. The language has been written anew. A file now runs as it is, and one program can be a whole desktop.

Your older files still work. A file without `shell` or `app` is in the first version, and `qidc` compiles it as before.

## What became what

```list
window main() { return (...) } | `app Name { <window> ... </window> }`
layer "Bar" { role: bar } | `shell Name { <surface edge="top"> ... </surface> }`
int n = 0;  string s = ""; | `state n = 0` and `state s = ""`, without a type or a semicolon
derived total = a * b; | `let total = a * b`
.card { } | `style card { }`
tokens { --bg: ... } and var(--bg) | the colour names: `surface`, `primary`, `on-surface`
hover { } and active { } | `:hover { }` and `:pressed { }`
onClick={inc(n)} | `on-click={ n += 1 }`
action save_it() { } | `fn save-it() { }`
onStart { } | `on start { }`
<heading>, <subtext>, <badge> | `<text size={24} weight="bold">`, or a component of your own
<vstack>, <hstack>, <card> | `<col>`, `<row>` and a `style`
for i in 1..6 { } | `<each i in range(1, 6) key={i}>`
round: 14px | `radius: 14`
claim notify | `on notification { }`
switch_ws(n) | `workspaces.go(n)`
save_file(p, t) and load_file(p) | `write-file(p, t)` and `read-file(p)`, or `files.` for whole folders
qidc check, qidc build | `qid check` and `qid run`; `qidc emit` when you want C
```

## What is not there any more

- `scene3d` and its shapes. Files that use them need the first version.
- `extern fn`, which called C. A program that needs C is linked the other way around: `qidc emit` gives you C to build into yours.
- The CSS-block way of writing. There is one way now.

## The same program twice

```qid before.qid
window main() {
    int likes = 0;
    return (
        <window title="Likes">
            <card class="card">
                <heading>Likes {likes}</heading>
                <button onClick={inc(likes)}>+1</button>
            </card>
        </window>
    );
}
```

```qid live after.qid
app Likes {
    state likes = 0

    <window title="Likes" width={360} height={180} background={surface} color={on-surface}>
        <col class="card">
            <text size={24} weight="bold">Likes {likes}</text>
            <button class="key" on-click={ likes += 1 }><text>+1</text></button>
        </col>
    </window>
}
style card { place: center; align: center; padding: 20; gap: 12; radius: 16; background: surface-low }
style key { padding: 8 18; radius: full; background: surface-high; :hover { background: surface-highest } }
```
