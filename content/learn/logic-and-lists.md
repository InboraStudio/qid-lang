---
title: Functions, lists and loops
label: 8. Functions & lists
summary: The part of the language that works things out, up to writing your own algorithms.
level: Medium
minutes: 20
order: 8
---
## Functions

```qid
fn area(width, height) {
    return width * height
}

fn greet(name) { return "Hello {name ?? "there"}" }
```

A function goes next to the `app`, or inside it when it has to change its `state`. One that is given fewer values than it has names for gets `nil` for the rest.

## Choosing and repeating

```qid
fn grade(points) {
    if points >= 80 { return "good" }
    else if points >= 50 { return "fine" }
    return points == nil ? "no points" : "again"
}

fn first-power-above(limit) {
    let n = 1
    while n <= limit { n *= 2 }
    return n
}

fn total(list) {
    let sum = 0
    for v in list { sum += v }
    return sum
}
```

`for v, i in list` also gives the number, counting from 0. `range(5)` is `[0, 1, 2, 3, 4]`, and `range(2, 5)` is `[2, 3, 4, 5]`: with two numbers, the last one is included. `break` leaves a loop and `continue` goes on with the next round.

Use `and`, `or` and `not`. `a ?? b` is `b` when `a` is nil, and `a?.name` is nil when `a` is.

Need `switch`/`case`? `.qid` uses `else if` chains or record lookup tables (`{ ok: "Done", err: "Failed" }[status] ?? "Unknown"`). See the full [Control flow reference](/reference/control-flow) for every branching and loop pattern.

## Lists

```qid live lists.qid
app Lists {
    let people = [{ name: "Ada", age: 36 }, { name: "Linus", age: 54 }, { name: "Grace", age: 85 }]
    let lines = [
        ["people.length", people.length],
        ["people.first.name", people.first.name],
        ["people[-1].name", people[-1].name],
        ["people.map(p => p.age)", people.map(p => p.age)],
        ["people.filter(p => p.age > 50).length", people.filter(p => p.age > 50).length],
        ["people.sort(\"age\").last.name", people.sort("age").last.name],
        ["people.map(p => p.age).sum()", people.map(p => p.age).sum()],
        ["[3, 1, 2].sort().reverse()", [3, 1, 2].sort().reverse()],
        ["[1, 2] + [3]", [1, 2] + [3]]
    ]

    <window title="Lists" width={640} height={330} background={surface} color={on-surface}>
        <col width="fill" padding={20} gap={10}>
            <each l in lines key={l[0]}>
                <row width="fill"><text font="mono" size={13} color={on-surface-variant}>{l[0]}</text><spacer /><text font="mono" size={13}>{text(l[1])}</text></row>
            </each>
        </col>
    </window>
}
```

`[-1]` counts from the end. Asking for a number the list does not have gives `nil`, but setting one is a mistake: use `push` to add. [Everything a list can do](/reference/builtins).

## Records

`{ name: "Ada", age: 36 }` is a record. Read it with `person.name`, or with `person[field]` when the name is in a value. Set it the same way: a name it did not have is added. `person.keys()` is the list of its names.

> note: A list or a record is a value, like a number. `let b = a` gives you a copy, and a function that changes a list it was given does not change yours. Hand the new one back with `return`.

This makes many things simple. To keep every step of a sort, push the list itself: each entry stays as it was at that moment.

## A whole algorithm

This one sorts a list and keeps every step, so that you can walk through them. All the labs on this site are made this way.

```qid live bubble.qid
app Bubble {
    let steps = sort([42, 17, 63, 8, 51, 29])
    state at = 0

    <window title="Bubble sort" width={520} height={300} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={16}>
            <row width="fill" grow={1} gap={8} align="end">
                <each v, i in steps[at].list key={v}>
                    <box grow={1} height={v * 2.6} radius={8} animate="layout 250ms emphasized, background 150ms"
                         background={i == steps[at].i or i == steps[at].i + 1 ? primary : surface-highest}>
                        <text place="bottom" margin={6} size={13} color={i == steps[at].i or i == steps[at].i + 1 ? on-primary : on-surface}>{v}</text>
                    </box>
                </each>
            </row>
            <row width="fill" gap={14}><slider bind={at} max={steps.length - 1} step={1} grow={1} /><text font="mono" size={13}>{at} / {steps.length - 1}</text></row>
        </col>
    </window>
}

fn sort(list) {
    let steps = [{ list: list, i: -2 }]
    for end in range(1, list.length - 1).reverse() {
        for i in range(end) {
            if list[i] > list[i + 1] {
                let t = list[i]
                list[i] = list[i + 1]
                list[i + 1] = t
            }
            steps.push({ list: list, i: i })
        }
    }
    steps.push({ list: list, i: -2 })
    return steps
}
```

More of these are in the [algorithm lab](/logic-lab): sorting, trees, graphs, dynamic programming and backtracking, each with its full source.

## Limits

A function can call itself 200 deep, and one that goes on for too long is stopped with a message that names the line. Dividing by 0 gives 0, and `%` is never negative for a positive divisor, so `(i - 1) % n` goes around a ring in both directions.

> tip: **Try changing this!** Open `bubble.qid`, add two more numbers to `[42, 17, 63, 8, 51, 29]`, and change `list[i] > list[i + 1]` to `<` to watch it sort from largest to smallest!
