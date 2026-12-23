---
title: Colours
summary: The names that follow the wallpaper, in light and in dark, and how to make other colours.
order: 6
---
Use these names and your program fits every wallpaper, in light and in dark. A new wallpaper changes them smoothly.

```qid live roles.qid
app Roles {
    <window title="Colours" width={700} height={430} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={18} gap={10}>
            <each g in [
                [["primary", primary, on-primary], ["primary-container", primary-container, on-primary-container]],
                [["secondary", secondary, on-secondary], ["secondary-container", secondary-container, on-secondary-container]],
                [["tertiary", tertiary, on-tertiary], ["tertiary-container", tertiary-container, on-tertiary-container]],
                [["error", error, on-error], ["error-container", error-container, on-error-container]],
                [["surface-low", surface-low, on-surface], ["surface-mid", surface-mid, on-surface], ["surface-high", surface-high, on-surface], ["surface-highest", surface-highest, on-surface]],
                [["outline", outline, surface], ["outline-variant", outline-variant, on-surface], ["inverse-surface", inverse-surface, on-inverse-surface]]
            ] key={g[0][0]}>
                <row width="fill" grow={1} gap={10}>
                    <each c in g key={c[0]}><box grow={1} height="fill" radius={12} background={c[1]}><text place="center" size={13} color={c[2]}>{c[0]}</text></box></each>
                </row>
            </each>
        </col>
    </window>
}
```

## The names

```list
primary | the main colour of the wallpaper. For what matters most
secondary, tertiary | calmer, and a different one, for the rest
error | something is wrong, or cannot be undone
primary-container | a quiet form, for chips and chosen items. Also for the other three
surface | behind everything
surface-low, surface-mid, surface-high, surface-highest | cards and fields, each a step further from it
on-surface | text on any surface
on-surface-variant | text that matters less
outline, outline-variant | borders and lines, clear and faint
inverse-surface, on-inverse-surface | the other way around, for a hint that has to stand out
on-primary, on-primary-container | text on `primary` and its container. Every colour has these two
```

## Your own

```list
#1e1e24, #1e1e24cc | red, green, blue, and how solid it is
rgb(30, 30, 36) | the same with numbers up to 255
rgba(30, 30, 36, 0.8) | with how solid it is, up to 1
alpha(colour, 0.5) | the same colour, see-through
mix(a, b, 0.5) | between two. `0` is `a`, `1` is `b`
readable(colour) | black or white, whichever can be read on it
gradient(90, a, b) | from `a` to `b` at an angle, for `background`. More colours can follow
```
