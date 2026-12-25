---
title: Dynamic programming & backtracking
label: 16. DP & backtracking
summary: Solve optimization and puzzle problems systematically with bottom-up DP tables, Kadane's algorithm, backtracking (try, recurse, undo), and string/math techniques.
level: Hard
minutes: 25
order: 16
---
These are the two "boss-level" problem-solving paradigms — and both follow a tiny, learnable blueprint.

## Dynamic Programming (DP): remember, don't recompute

When naive recursion solves the **exact same subproblem** over and over (like `fib(5)` recomputing `fib(3)` twice and `fib(2)` three times), save each answer in a table and build from `0` up to `n`!

The **3-step DP recipe**:
1. **Define the table**: what does `dp[i]` mean in plain English?
2. **Base case**: fill in `dp[0]` (the smallest obvious answer).
3. **Transition**: write the formula for `dp[i]` using earlier answers.

### Live DP demo: Minimum Coins (Coin Change)

Given coins `[1, 3, 4]`, what is the fewest coins needed to make `amount`? Watch every cell `dp[i]` build on the earlier cells:

```qid live dp-coins.qid
app CoinChangeDP {
    state target = 10
    let coins = [1, 3, 4]

    fn build-table(amount) {
        let big = 999
        let dp = [0]
        for a in range(1, floor(amount)) {
            let best = big
            for c in coins {
                if a - c >= 0 and dp[a - c] + 1 < best {
                    best = dp[a - c] + 1
                }
            }
            dp.push(best)
        }
        return dp
    }

    let table = build-table(target)
    let answer = table.last

    <window title="Bottom-up DP: minimum coins [1, 3, 4]" width={580} height={260} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row width="fill" gap={12} align="center">
                <text width={92} size={13}>Target = {floor(target)}</text>
                <slider bind={target} min={1} max={12} step={1} grow={1} />
                <text font="mono" size={13} weight="bold" color={primary}>Min coins: {answer}</text>
            </row>
            <row gap={6} wrap justify="center" padding={14} radius={12} background={surface-low}>
                <each val, i in table key={i}>
                    <col width={38} padding="6 4" align="center" radius={8} background={i == floor(target) ? primary : surface-high}>
                        <text size={10} color={i == floor(target) ? on-primary : on-surface-variant}>{i}</text>
                        <text font="mono" size={14} weight="bold" color={i == floor(target) ? on-primary : on-surface}>{val}</text>
                    </col>
                </each>
            </row>
            <text text-align="center" size={12} color={on-surface-variant}>Notice greedy picks 4+1+1 (3 coins) for 6, while DP finds 3+3 (2 coins)!</text>
        </col>
    </window>
}
```

## Kadane's algorithm (`O(n)` DP in 4 lines)

To find the maximum sum of any contiguous slice (even with negative numbers!), at each element decide: **extend the current streak**, or **start fresh here**?

```qid live kadane-demo.qid
app KadaneDemo {
    state mode = 0
    let sets = [
        [-2, 1, -3, 4, -1, 2, 1, -5, 4],
        [5, -2, 3, -8, 6, 4, -1, 2],
        [-5, -2, -8, -1, -4]
    ]
    let arr = sets[mode]

    fn solve(list) {
        let cur = list[0]
        let best = list[0]
        let start = 0; let best-s = 0; let best-e = 0
        for i in range(1, list.length - 1) {
            if list[i] > cur + list[i] { cur = list[i]; start = i }
            else { cur = cur + list[i] }
            if cur > best { best = cur; best-s = start; best-e = i }
        }
        return { best: best, s: best-s, e: best-e }
    }

    let ans = solve(arr)

    <window title="Kadane's max subarray" width={560} height={240} background={surface} color={on-surface}>
        <col width="fill" height="fill" padding={22} gap={14} justify="center">
            <row gap={8} align="center">
                <each i in [0, 1, 2] key={i}>
                    <button class={mode == i ? "pill on" : "pill"} on-click={ mode = i }><text size={12}>Example {i + 1}</text></button>
                </each>
                <spacer />
                <text font="mono" size={13} weight="bold" color={primary}>Max sum: {ans.best}</text>
            </row>
            <row gap={6} justify="center">
                <each v, i in arr key={i}>
                    <box width={48} height={52} radius={10} animate="background 180ms emphasized"
                         background={i >= ans.s and i <= ans.e ? primary : surface-low}>
                        <text place="center" font="mono" size={16} weight="bold"
                              color={i >= ans.s and i <= ans.e ? on-primary : on-surface}>{v}</text>
                    </box>
                </each>
            </row>
        </col>
    </window>
}
style pill { padding: 5 12; radius: full; background: surface-high }
style on { background: primary; color: on-primary }
```

## Backtracking: try → recurse → undo

For puzzles where you search through choices (mazes, Sudoku, N-Queens, subsets):

```qid part
fn subsets(nums, i, chosen, out) {
    if i == nums.length { out.push(chosen); return out }
    out = subsets(nums, i + 1, chosen, out)               // skip nums[i]
    out = subsets(nums, i + 1, chosen + [nums[i]], out)   // take nums[i]
    return out
}
```

Because lists in `.qid` are **value types**, passing `chosen + [nums[i]]` never corrupts the earlier branch!

## Recommended practice ladder in the Algorithm Lab

- **Warm-up (DP & Arrays)**: [Fibonacci DP](/logic-lab?lab=dp) · [Kadane](/logic-lab?lab=kadane) · [0/1 Knapsack](/logic-lab?lab=knapsack) · [Edit Distance](/logic-lab?lab=edit-distance)
- **Backtracking & Puzzles**: [Subsets](/logic-lab?lab=subsets) · [N-Queens](/logic-lab?lab=queens) · [Maze Solving](/logic-lab?lab=maze) · [Game of Life](/logic-lab?lab=game-of-life)
- **Strings, Math & Sorting**: [KMP String Match](/logic-lab?lab=kmp) · [Prime Sieve](/logic-lab?lab=sieve) · [Fast Power](/logic-lab?lab=power) · [RPN Calculator](/logic-lab?lab=rpn) · [Radix Sort](/logic-lab?lab=radix-sort)
