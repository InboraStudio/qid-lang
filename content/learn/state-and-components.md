---
title: State and components
label: 6. State & components
summary: Keep what changes in one place, work the rest out from it, and make tags of your own.
level: Medium
minutes: 20
order: 6
---
## What changes, and what follows

`state` is something you change. `let` is worked out from other values and follows them. You never tell the screen to draw again.

```qid live prices.qid
app Prices {
    state price = 25
    state count = 3
    let total = price * count
    let kind = total >= 100 ? "Large order" : "Small order"

    <window title="Prices" width={460} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={24} gap={18}>
            <row width="fill" gap={14}><text width={90}>Price {price}</text><slider bind={price} min={1} max={50} step={1} grow={1} /></row>
            <row width="fill" gap={14}><text width={90}>Count {count}</text><slider bind={count} min={1} max={10} step={1} grow={1} /></row>
            <spacer />
            <text size={30} weight="bold">{total}</text>
            <text color={on-surface-variant}>{kind}</text>
        </col>
    </window>
}
```

`bind={price}` ties the slider to the state in both directions. It works for `input`, `slider` and `toggle`.

## When something has to happen

- `watch total { }` runs when that value has changed.
- `every 1s { }` runs again and again.
- `after 200ms { }` runs once, later. You write it inside another block or function.
- `on start { }` runs when the program begins, and `on stop { }` when it ends.

```qid live watch.qid
app Watch {
    state seconds = 0
    state words = ""
    state saved = true

    every 1s { seconds += 1 }

    watch words {
        saved = false
        let mine = words
        after 800ms { if mine == words { saved = true } }
    }

    <window title="Watch" width={460} height={200} background={surface} color={on-surface}>
        <col width="fill" padding={24} gap={12}>
            <input bind={words} width="fill" background={surface-low} radius={12} padding="12 14" placeholder="Type something" />
            <text color={on-surface-variant}>{saved ? "Saved" : "Not saved yet"}, open for {seconds} seconds</text>
        </col>
    </window>
}
```

## Keeping something for the next time

`save("name", value)` keeps a value and `load("name", otherwise)` reads it. A list or a record can be kept too.

```live apps/tasks
```

## Sometimes, and many times

`<if when={...}>` shows something only when it is true. `<else-if when={...}>` and `<else>` can follow it.

`<each x in list key={x.id}>` repeats what is inside for every item. With `<each x, i in list>` you also get its number, counting from 0. The `key` tells items apart. With a good one, an item keeps its place in an animation when the list changes.

> careful: Do not use the number `i` as the key of a list that items can leave. The next item would then take the place of the one that left, and the wrong one fades away.

## A tag of your own

A component is a tag you make once and use often. The names between the brackets are what it can be given.

```qid live cards.qid
app Cards {
    state night = false
    state loud = 60

    <window title="Cards" width={420} height={300} background={surface} color={on-surface}>
        <col padding={18} gap={12} width="fill">
            <Card title="Light" icon="dark-mode"><toggle bind={night} /><text>{night ? "Night" : "Day"}</text></Card>
            <Card title="Sound" icon="volume-up"><slider bind={loud} max={100} width={200} /><text>{floor(loud)}%</text></Card>
        </col>
    </window>
}

component Card(title, icon) {
    <row width="fill" padding={16} gap={14} align="center" background={surface-low} radius={16}>
        <icon name={icon} />
        <col gap={6} grow={1}>
            <text size={13} color={on-surface-variant}>{title}</text>
            <row gap={12} align="center"><slot /></row>
        </col>
    </row>
}
```

`<slot />` is the place for whatever is written between the tags where the component is used. A component begins with a capital letter and has one outer tag. It can have its own `state`, `let`, `fn` and `watch`, and each use of it has its own.

## Telling the one who uses it

A component does not change what it was given. It is given a function instead, and calls it.

```qid live tabs.qid
app Pages {
    state page = "Files"

    <window title="Pages" width={420} height={200} background={surface} color={on-surface}>
        <col padding={18} gap={18}>
            <Tabs names={["Files", "Music", "Notes"]} here={page} pick={name => { page = name }} />
            <text size={26} weight="semibold">{page}</text>
        </col>
    </window>
}

component Tabs(names, here, pick) {
    <row gap={4}>
        <each name in names key={name}>
            <button class={name == here ? "tab chosen" : "tab"} on-click={ pick(name) }><text>{name}</text></button>
        </each>
    </row>
}
style tab { radius: full; padding: 7 16; :hover { background: surface-high } }
style chosen { background: on-surface; color: surface; :hover { background: on-surface } }
```

`name => { ... }` is a function without a name. One that is given nothing is `() => { ... }`.

## More than one file

Put components, styles and functions in a second file and bring them in with `use "parts.qid"` at the top. All files of a program are in one folder.

## Three things that go wrong

A name between the brackets hides a function with the same name. In a component with a parameter `open`, `open("notes.txt")` no longer opens a file. Call the parameter `shown` instead.

Something that comes and goes with `<if>` cannot be the only thing in a component. Put it in a `box` or `col`.

A name may have a dash in it, so `a-b` is one name. A subtraction needs spaces: `a - b`.

> tip: **Try changing this!** Open `cards.qid`, add a third `<Card title="Brightness" icon="brightness-6">` with a slider, and reuse the exact same `Card` component without duplicating its layout!
