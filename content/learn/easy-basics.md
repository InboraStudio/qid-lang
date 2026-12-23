---
title: Your first window
label: 1. Your first window
summary: Write a window, start it, and let it react to a click.
level: Easy
minutes: 10
order: 1
---
A `.qid` file is plain text. It says what is on the screen and what happens when someone uses it. Nothing has to be compiled: you save the file and start it.

## A program

```qid live hello.qid
app Hello {
    state count = 0

    <window title="Hello" width={420} height={220} background={surface} color={on-surface}>
        <col place="center" align="center" gap={14}>
            <text size={24} weight="semibold">Pressed {count} times</text>
            <button class="key" on-click={ count += 1 }>
                <text>Press</text>
            </button>
        </col>
    </window>
}

style key {
    background: surface-high; radius: full; padding: 10 20;
    :hover { background: surface-highest }
}
```

The window above is not a picture. It is the real `.qid` engine from Quin, running in this page. Press the button.

## Start it on Quin

Save the text as `hello.qid` and start it from the terminal.

```bash
qid run hello.qid
```

To look for mistakes without starting it:

```bash
qid check hello.qid
```

A mistake is reported with its file and line, and with a suggestion when a name is nearly right. For example, `backgroud` gives you "did you mean 'background'?".

## What each part does

`app Hello { }` is a program with ordinary windows. It runs on Quin Desktop and in Quinland. The other kind is `shell`, for panels in Quinland, and has [a lesson of its own](/learn/quinland-panels).

`state count = 0` is something that changes. Whatever shows it is drawn again by itself when it does.

Tags such as `<window>`, `<col>` and `<button>` are what you see. A tag is closed with `</col>`, or in one go with `<spacer />` when nothing goes inside.

`style key { }` is a look you can use many times. A tag takes it with `class="key"`.

## Properties

A property that is a word is written in quotes. Anything else goes between braces.

```qid
app Properties {
    <window title="Properties" width={300}>
        <text size={24} weight="bold" color={#e06c75}>Red</text>
    </window>
}
```

Words on the screen go straight between the tags, and braces put a value among them: `Pressed {count} times`. Braces hold a whole expression, so `{count * 2}` works too. To show a brace itself, write it twice: `{{`.

## Lines of code

Inside `on-click={ ... }` you write what has to happen. Put each step on a line of its own, or separate them with `;`.

```qid live steps.qid
app Steps {
    state n = 1
    state said = "Double it"

    <window title="Steps" width={420} height={200} background={surface} color={on-surface}>
        <col place="center" align="center" gap={12}>
            <text size={34} weight="bold">{n}</text>
            <button class="key" on-click={
                n = n * 2
                if n > 1000 { n = 1; said = "Again" }
            }><text>{said}</text></button>
        </col>
    </window>
}
style key { background: surface-high; radius: 12; padding: 10 18; :hover { background: surface-highest } }
```

Notes for yourself start with `//` and go on to the end of the line.
