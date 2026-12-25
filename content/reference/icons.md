---
title: Icons
summary: Browse and search all 3,967 Material Symbols icons available in .qid, with live size preview, filled variants, categories, and interactive examples.
order: 9
---
`.qid` ships the full **Material Symbols** icon font (`3,967` glyphs in both outlined and filled weights), synced directly with Quin OS. Write icon names in dash-case (for example `"volume-up"`, `"arrow-forward"`, `"check-circle"`).

## Properties

```list
name | Dash-case icon name from the Material Symbols library below
filled | Boolean flag that switches from the outlined glyph to the solid filled glyph
size | Icon size in pixels (default inherits the surrounding text size)
color | Icon tint color — use theme tokens like `primary`, `error`, or `on-surface-variant`
```

## Live icon patterns

Icons work inside rows, buttons, badges, and dynamic expressions:

```qid live icons-demo.qid
app IconsDemo {
    state liked = true
    state sz = 24
    state filled = false

    <window title="Icons" width={540} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={16}>
            <row width="fill" gap={16} align="center" justify="between" padding={16} radius={14} background={surface-low}>
                <each n in ["home", "search", "palette", "terminal", "cloud", "settings"] key={n}>
                    <icon name={n} size={sz} filled={filled} color={primary} />
                </each>
            </row>
            <row width="fill" gap={14} align="center">
                <text width={58} size={12} color={on-surface-variant}>size {floor(sz)}</text>
                <slider bind={sz} min={16} max={40} step={2} grow={1} />
                <toggle bind={filled} />
                <text size={12}>filled</text>
                <button class="like" on-click={ liked = not liked }>
                    <icon name="favorite" filled={liked} size={18} color={liked ? error : on-surface-variant} />
                    <text size={12}>{liked ? "Liked" : "Like"}</text>
                </button>
            </row>
        </col>
    </window>
}
style like { padding: 6 12; gap: 6; radius: full; background: surface-high; :hover { background: surface-highest } }
```

> tip: Click any icon below to copy its `<icon />` tag or switch copy mode to **name only** when passing icon names inside lists or records.

## Browse all 3,967 icons

```icons
```
