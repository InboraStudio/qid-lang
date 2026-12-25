---
title: Control flow
label: Control Flow
summary: Complete guide to programming logic in .qid — if / else if / else, switch-case patterns, ternary, null-coalescing, for and while loops, break, continue, recursion, and list pipelines.
order: 5
---
`.qid` combines declarative UI tags with a real programming language for logic, state updates, and algorithms. Every example on this page is checked and run by the real `.qid` engine.

## Choosing: `if`, `else if`, `else`

Inside functions, events, `watch`, `every`, and `on` blocks, use `if`, `else if`, and `else`. Parentheses around the condition are optional.

```qid
fn classify(temp) {
    if temp <= 0 {
        return "Freezing"
    } else if temp < 18 {
        return "Cool"
    } else if temp < 28 {
        return "Comfortable"
    } else {
        return "Hot"
    }
}
```

You can combine conditions with `and` / `&&`, `or` / `||`, and `not` / `!`:

```qid
fn can-publish(user, ready) {
    if user != nil and (user.admin or ready) {
        return true
    }
    return false
}
```

For switching **UI elements** instead of values, use the sibling logical tags `<if when={...}>`, `<else-if when={...}>`, and `<else>` — see [Logical tags](/reference/nodes#logical-tags).

## Switch / case in `.qid`

> note: `.qid` does **not** have a `switch` or `case` keyword. Instead, it gives you three cleaner patterns that cover every switch/case use case — and every one of them works inside expressions, functions, and live UI bindings.

### Pattern 1: `else if` chain (best for ranges and multi-step actions)

Use `else if` whenever a branch checks ranges (`>=`), multiple conditions, or runs several statements:

```qid
fn handle-key(k, count) {
    if k == "up" or k == "k" {
        return count + 1
    } else if k == "down" or k == "j" {
        return count - 1
    } else if k == "reset" or k == "r" {
        return 0
    } else {
        return count
    }
}
```

### Pattern 2: Record lookup table (closest to `switch` on values)

When mapping a fixed value (string key, status code, mode name) to a result, a **record literal indexed by `[key]`** with `??` for the `default` branch is concise, fast, and readable:

```qid
fn status-label(code) {
    let labels = {
        ok: "All systems normal",
        warn: "Check disk space",
        err: "Build failed",
        idle: "Waiting for input"
    }
    return labels[code] ?? "Unknown status"
}
```

You can store **records or functions** inside the lookup table too — effectively a full `switch` dispatch table with a `default` fallback:

```qid live switch-patterns.qid
app SwitchPatterns {
    state mode = "add"
    state a = 12
    state b = 4

    let ops = {
        add: (x, y) => x + y,
        sub: (x, y) => x - y,
        mul: (x, y) => x * y,
        div: (x, y) => y == 0 ? 0 : round(x / y * 100) / 100
    }
    let titles = {
        add: "Addition",
        sub: "Subtraction",
        mul: "Multiplication",
        div: "Division"
    }
    let symbols = { add: "+", sub: "-", mul: "×", div: "÷" }

    let fallback = (x, y) => x
    let result = (ops[mode] ?? fallback)(a, b)
    let title = titles[mode] ?? "Unknown"
    let sym = symbols[mode] ?? "?"

    <window title="Switch / case patterns" width={540} height={270} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14}>
            <row gap={8} align="center">
                <each m in ["add", "sub", "mul", "div", "other"] key={m}>
                    <button class={mode == m ? "pill active" : "pill"} on-click={ mode = m }>
                        <text size={12}>{m}</text>
                    </button>
                </each>
            </row>
            <box width="fill" grow={1} radius={14} background={surface-low} padding={18}>
                <col place="center" align="center" gap={6}>
                    <text size={13} color={on-surface-variant}>{title}</text>
                    <text size={32} weight="bold" font="mono">{a} {sym} {b} = {result}</text>
                    <text size={11} color={on-surface-variant}>Try "other" to see the ?? default branch</text>
                </col>
            </box>
            <row width="fill" gap={12} align="center">
                <text size={12} width={30}>a={floor(a)}</text>
                <slider bind={a} min={0} max={20} step={1} grow={1} />
                <text size={12} width={30}>b={floor(b)}</text>
                <slider bind={b} min={0} max={20} step={1} grow={1} />
            </row>
        </col>
    </window>
}
style pill { padding: 6 14; radius: full; background: surface-high; :hover { background: surface-highest } }
style active { background: primary; color: on-primary; :hover { background: primary } }
```

### Pattern 3: Chained ternary `? :` (best for inline tag attributes)

Use `? :` right inside a property value such as `color`, `class`, or `text`:

```qid
fn badge-tone(level) {
    return level == "error" ? "danger"
        : level == "warn" ? "caution"
        : level == "ok" ? "success"
        : "neutral"
}
```

## Null safety: `??` and `?.`

`.qid` uses `nil` to represent "nothing / missing". Two operators make handling `nil` safe without deep `if` nesting:

```list
a ?? b | Null-coalescing: evaluates to `b` when `a` is `nil`, otherwise `a`
a?.field | Safe field access: evaluates to `nil` when `a` is `nil` instead of raising an error
```

```qid
fn user-city(user) {
    return user?.address?.city ?? "Unknown city"
}
```

## `for` loops and `range()`

Loop through any list with `for item in list { ... }`, or capture both the value and its 0-based index with `for item, i in list { ... }`. Parentheses around the header (`for (x in list)`) are allowed too.

```list
for x in list { } | Visits every item in `list`
for x, i in list { } | Visits every item along with its 0-based index `i`
range(n) | Builds `[0, 1, ..., n - 1]` (exclusive end)
range(a, b) | Builds `[a, a + 1, ..., b]` (both `a` and `b` are included!)
```

> careful: `range(5)` has **5 items** (`[0, 1, 2, 3, 4]`), whereas `range(1, 5)` includes both endpoints (`[1, 2, 3, 4, 5]`). Double-check which form you need when indexing a list!

```qid
fn sum-even(nums) {
    let total = 0
    for n, i in nums {
        if i % 2 == 0 { total += n }
    }
    return total
}

fn countdown(start) {
    return range(1, start).reverse()
}
```

## `while` loops, `break`, and `continue`

Use `while` when you don't know ahead of time how many steps you need. Use `break` to exit a loop early, and `continue` to skip straight to the next iteration.

```qid
fn first-multiple(limit, step) {
    let n = step
    while n < limit {
        n += step
    }
    return n
}

fn first-positive(list) {
    for x in list {
        if x == nil or x == 0 { continue }
        if x > 0 { return x }
    }
    return nil
}

fn count-until-stop(items) {
    let seen = 0
    for item in items {
        if item == "STOP" { break }
        seen += 1
    }
    return seen
}
```

```qid live loops-demo.qid
app LoopsDemo {
    state n = 7
    state mode = "collatz"

    fn collatz(start) {
        let cur = max(1, floor(start))
        let seq = [cur]
        while cur > 1 and seq.length < 40 {
            if cur % 2 == 0 { cur = cur / 2 }
            else { cur = cur * 3 + 1 }
            seq.push(cur)
        }
        return seq
    }

    fn fib(count) {
        let seq = []
        let a = 0
        let b = 1
        for i in range(max(1, floor(count))) {
            seq.push(a)
            let next = a + b
            a = b
            b = next
        }
        return seq
    }

    fn primes(limit) {
        let out = []
        for x in range(2, max(2, floor(limit))) {
            let prime = true
            for d in range(2, floor(sqrt(x))) {
                if d < 2 { continue }
                if x % d == 0 { prime = false; break }
            }
            if prime { out.push(x) }
        }
        return out
    }

    let values = mode == "collatz" ? collatz(n) : mode == "fib" ? fib(n) : primes(n * 4)

    <window title="Loops in action" width={580} height={310} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={20} gap={14}>
            <row gap={8} align="center">
                <each m in ["collatz", "fib", "primes"] key={m}>
                    <button class={mode == m ? "pill active" : "pill"} on-click={ mode = m }><text size={12}>{m}</text></button>
                </each>
                <spacer />
                <text size={12} color={on-surface-variant}>{values.length} items</text>
            </row>
            <row width="fill" gap={10} align="center">
                <text width={70} size={12}>n = {floor(n)}</text>
                <slider bind={n} min={2} max={18} step={1} grow={1} />
            </row>
            <graph values={values} width="fill" grow={1} />
            <text font="mono" size={12} color={on-surface-variant} lines={2}>{values.join(", ")}</text>
        </col>
    </window>
}
style pill { padding: 5 12; radius: full; background: surface-high; :hover { background: surface-highest } }
style active { background: primary; color: on-primary; :hover { background: primary } }
```

## Nested loops & 2D grids

Nested `for` loops iterate cleanly over rows and columns (like tilemaps, spreadsheets, and board games). Because lists are copied by value, building a new list row-by-row guarantees zero accidental aliasing:

```qid
fn times-table(size) {
    let rows = []
    for r in range(1, size) {
        let line = []
        for c in range(1, size) {
            line.push(r * c)
        }
        rows.push(line)
    }
    return rows
}
```

## Functions, defaults, lambdas & recursion

- Functions declared **outside** `app { }` are pure helpers; functions **inside** `app { }` can read and update `state`.
- Calling a function with fewer arguments passes `nil` for the rest, so pair parameters with `??` or `=` defaults (`fn greet(name = "there")`).
- Arrow functions (lambdas) can be single-expression (`x => x * 2`) or multi-statement blocks (`(a, b) => { return a + b }`).
- Recursion works up to **200 calls deep** — enough for tree traversals, merge sort, quicksort, and backtracking!

```qid
fn fact(n) {
    if n <= 1 { return 1 }
    return n * fact(n - 1)
}

fn format-names(people, min-age = 18) {
    return people
        .filter(p => p.age >= min-age)
        .sort("age")
        .map(p => "{p.name} ({p.age})")
        .join(", ")
}
```

## Reactive control flow: `let`, `watch`, `every`, `after`

In `.qid`, you do not manually re-render after state changes:

```list
state count = 0 | Mutable variable that triggers UI updates whenever assigned
let doubled = count * 2 | Derived value that automatically stays in sync (cannot be assigned directly)
watch value { } | Runs automatically whenever `value` changes. Receives previous/new context in `event`
every 1s { } | Repeats on a timer (`200ms`, `1s`, `1min` — times are milliseconds)
after 400ms { } | Runs once after a delay (valid inside events, functions, `watch`, or `on`)
```

> tip: Lists and records in `.qid` are **value types** (copied on assignment or function call). If a function mutates a list parameter (`list.push(x)`), the caller's list is untouched unless you `return` the new list!

## Limits and safety

- **Recursion depth**: up to 200 frames before the engine stops cleanly with a line number.
- **Infinite loops**: long-running loops are stopped automatically with an error message naming the line so your app cannot freeze the desktop.
- **Division by zero**: evaluates to `0` instead of crashing.
- **Modulo `%`**: always non-negative for a positive divisor, so `(i - 1) % n` wraps backward around a circular buffer cleanly!
- **Negative indexing**: `list[-1]` reads the last item; out-of-range reads return `nil`.
