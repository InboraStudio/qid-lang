---
title: Start from zero
label: 1. Start from zero
summary: Never written a single line of code? Learn what a program is, how variables and types work, and read your first .qid app line by line.
level: Easy
minutes: 12
order: 1
---
If you have **never coded before**, you are in the exact right place. You do not need math degrees, scary terminals, or prior experience with another language.

## What is a program?

Think of a program like a **recipe card** for a computer:
1. It remembers a few pieces of information (like your name, or a score).
2. It describes what should appear on the screen (words, buttons, boxes).
3. It says what to do when someone clicks, types, or drags.

In `.qid`, all three live together in one plain-text file ending in `.qid`. Save the file and run `qid run file.qid` — there is no complicated setup or compile step.

## Variables: labeled boxes that remember values

A **variable** is just a box with a name written on the front. Inside a `.qid` program, you make a variable that can change using the word `state`:

```qid part
state name = "Ada"
state age = 20
state ready = true
state note = nil
```

Read those four lines out loud:
- Make a box called `name` and put the text `"Ada"` inside.
- Make a box called `age` and put the number `20` inside.
- Make a box called `ready` and put `true` (yes) inside.
- Make a box called `note` and leave it empty (`nil` means "nothing yet").

## The four basic kinds of values (types)

Every piece of data in `.qid` has a kind (called a **type**):

```list
Number | Whole or decimal numbers: `0`, `42`, `3.14`, `-10`. No quotes around them
Text | Words, letters, or symbols inside double quotes: `"Hello"`, `"Ada"`, `"42"`
Boolean | Only two values exist: `true` (yes / on) or `false` (no / off)
nil | Means "nothing here yet" or "empty" (you can also write `null`)
```

> tip: `"42"` (in quotes) is **text**, while `42` (no quotes) is a **number**. You can multiply `42 * 2` to get `84`, whereas `"Hi " + "there"` joins two texts into `"Hi there"`.

Try typing your name below — notice how the screen updates **automatically** the instant the value inside the `name` box changes:

```qid live greeter.qid
app Greeter {
    state name = ""

    <window title="Your first variable" width={480} height={220} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={24} gap={14} justify="center">
            <text size={24} weight="semibold">Hello, {name == "" ? "friend" : name}!</text>
            <input bind={name} width="fill" placeholder="Type your name here..." padding="10 14" radius={12} background={surface-low} />
            <text size={12} color={on-surface-variant}>The word you type lives inside the state box called "name".</text>
        </col>
    </window>
}
```

## Doing math and combining text

You can combine boxes using familiar symbols:
- `+` adds numbers (`5 + 3` → `8`) or joins text (`"Hi " + "Ada"` → `"Hi Ada"`)
- `-` subtracts numbers (**always leave spaces around `-`**, like `10 - 3`!)
- `*` multiplies (`4 * 5` → `20`)
- `/` divides (`10 / 2` → `5`; dividing by `0` safely gives `0` instead of crashing)
- `%` gives the remainder after dividing (`10 % 3` → `1`)

To drop any value inside text on screen, wrap its name in curly braces `{ }`:

```qid live mini-math.qid
app MiniMath {
    state a = 6
    state b = 4

    <window title="Math and expressions" width={500} height={250} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={12}>
            <row width="fill" gap={12} align="center">
                <text width={56} font="mono">a = {floor(a)}</text>
                <slider bind={a} min={0} max={20} step={1} grow={1} />
            </row>
            <row width="fill" gap={12} align="center">
                <text width={56} font="mono">b = {floor(b)}</text>
                <slider bind={b} min={1} max={20} step={1} grow={1} />
            </row>
            <row width="fill" gap={8} justify="between" padding={14} radius={12} background={surface-low}>
                <col align="center"><text size={11} color={on-surface-variant}>a + b</text><text font="mono" size={18} weight="bold">{floor(a + b)}</text></col>
                <col align="center"><text size={11} color={on-surface-variant}>a - b</text><text font="mono" size={18} weight="bold">{floor(a - b)}</text></col>
                <col align="center"><text size={11} color={on-surface-variant}>a * b</text><text font="mono" size={18} weight="bold">{floor(a * b)}</text></col>
                <col align="center"><text size={11} color={on-surface-variant}>a % b</text><text font="mono" size={18} weight="bold">{floor(a % b)}</text></col>
            </row>
        </col>
    </window>
}
```

## Reading error messages without panicking

Every programmer makes typos — even people with 20 years of experience. When `.qid` finds a mistake, it refuses to start broken code and tells you **exactly three things**:
1. The **file name** and **line number**.
2. **What** looks wrong.
3. A **suggestion** when your spelling is close — for example, typing `backgroud` prints: `there is no property 'backgroud'; did you mean 'background'?`

## Reading a tiny `.qid` app line by line

Look at every single line of this program:

```qid live boxes.qid
app Boxes {
    // 1. A variable (box) that starts at 0
    state apples = 0

    // 2. A window that holds everything visible on screen
    <window title="Apples" width={420} height={210} background={surface} color={on-surface}>
        // 3. Stack the inside items vertically, centered
        <col place="center" align="center" gap={12}>
            <text size={26} weight="bold">{apples} apples</text>
            <row gap={8}>
                <button class="btn" on-click={ apples += 1 }><text>Add 1</text></button>
                <button class="btn" on-click={ apples = 0 }><text>Reset</text></button>
            </row>
        </col>
    </window>
}

// 4. A reusable look named "btn"
style btn { padding: 8 16; radius: full; background: surface-high; :hover { background: surface-highest } }
```

Lines starting with `//` are **comments** — notes for humans that the computer ignores completely.

> tip: **Try changing this!** Click *Change it in the playground* above and try three tiny experiments: change `apples += 1` to `apples += 5`, add a third button for `apples -= 1`, and change `"apples"` to `"stars"`.
