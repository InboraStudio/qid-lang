/*
 * The code beside the animated labs. The labs light up lines by number, so keep the line numbers when you change something.
 * scripts/check.mjs puts each one into a small program and checks it: `given` names what it uses from around it.
 */
export interface LabCode {
  file: string;
  code: string;
  /** body: inside a function, inside: directly in an app, top: next to it */
  as: "body" | "inside" | "top";
  given?: string;
}

const lab = (file: string, as: LabCode["as"], given: string, code: string): LabCode => ({ file: `${file}.qid`, as, given, code: code.trim() });

export const LAB_CODE = {
  flow: lab("pricing", "top", "", `
app Pricing {
    state price = 25
    state qty = 3
    let total = price * qty
    watch total {
        badge = total >= 100 ? "Bulk" : "Standard"
    }
    state badge = "Standard"
}`),
  binary: lab("binary-search", "body", "list, target", `
let low = 0; let high = list.length - 1
while low <= high {
    let mid = floor((low + high) / 2)
    if list[mid] == target { return mid }
    else if list[mid] < target { low = mid + 1 }
    else { high = mid - 1 }
}`),
  stack: lab("stack-queue", "inside", "stack, queue", `
fn push(v) { stack.push(v) }
fn pop()   { return stack.pop() }
fn enq(v)  { queue.push(v) }
fn deq()   { let v = queue.first; queue.remove(0); return v }
// Animate them with enter="slide-up" and exit="pop"`),
  bfs: lab("breadth-first", "body", "start, next, visit", `
let queue = [start]; let seen = [start]
while queue.length > 0 {
    let u = queue.first; queue.remove(0); visit(u)
    for v in next[u] {
        if not seen.contains(v) { seen.push(v); queue.push(v) }
    }
}`),
  bubble: lab("bubble-sort", "body", "a", `
for i in range(a.length - 1) {
    for j in range(a.length - 1 - i) {
        if a[j] > a[j + 1] {
            let t = a[j]; a[j] = a[j + 1]; a[j + 1] = t
        }
    }
}   // sorted!
return a`),
  selection: lab("selection-sort", "body", "a", `
for i in range(a.length - 1) {
    let low = i
    for j in range(i + 1, a.length - 1) {
        if a[j] < a[low] { low = j }
    }
    let t = a[i]; a[i] = a[low]; a[low] = t
}`),
  insertion: lab("insertion-sort", "body", "a", `
for i in range(1, a.length - 1) {
    let key = a[i]; let j = i - 1
    while j >= 0 and a[j] > key {
        a[j + 1] = a[j]
        j -= 1
    }
    a[j + 1] = key
}`),
  merge: lab("merge-sort", "top", "", `
fn merge-sort(list) {
    if list.length < 2 { return list }
    let m = floor(list.length / 2)
    let left = merge-sort(list.slice(0, m))
    let right = merge-sort(list.slice(m))
    return merge(left, right)  // both are sorted
}
fn merge(a, b) {
    if a.length == 0 { return b }
    if b.length == 0 { return a }
    if a[0] <= b[0] { return [a[0]] + merge(a.slice(1), b) }
    return [b[0]] + merge(a, b.slice(1))
}`),
  quick: lab("quick-sort", "body", "a, lo, hi", `
// one round: smaller ones to the left of the pivot
let pivot = a[hi]; let i = lo
for j in range(lo, hi - 1) {
    if a[j] < pivot {
        let t = a[i]; a[i] = a[j]; a[j] = t; i += 1
    }
}   // then the pivot goes between them
a[hi] = a[i]; a[i] = pivot
return { list: a, at: i }`),
  linear: lab("linear-search", "body", "list, target", `
for v, i in list {
    if v == target {
        return i   // found!
    }
}   // not found:
return -1`),
  linked: lab("linked-list", "inside", "head", `
// A node is { value: 12, next: the rest }, and the end is nil
fn push-head(v) {
    // The old list becomes the rest of the new one
    head = { value: v, next: head }
}
fn add-tail(at, v) {
    return at == nil ? { value: v, next: nil } : { value: at.value, next: add-tail(at.next, v) }
}
fn pop-head() { head = head?.next }`),
  dfs: lab("depth-first", "body", "start, next, visit", `
let stack = [start]; let seen = []
while stack.length > 0 {
    let u = stack.pop()
    if seen.contains(u) { continue }
    seen.push(u); visit(u)
    for v in next[u] {
        if not seen.contains(v) { stack.push(v) }
    }
}`),
  pointers: lab("two-pointers", "body", "list, target", `
let l = 0; let r = list.length - 1
while l < r {
    let sum = list[l] + list[r]
    if sum == target { return [l, r] }
    else if sum < target { l += 1 }
    else { r -= 1 }
}`),
  bst: lab("tree-search", "body", "root, target", `
let at = root
while at != nil {
    if target == at.value { return at }
    if target < at.value {
        at = at.left    // go smaller
    } else {
        at = at.right   // go larger
    }
}`),
  inorder: lab("in-order", "top", "", `
fn in-order(n, visit) {
    if n == nil { return }
    in-order(n.left, visit)
    visit(n.value)   // sorted!
    in-order(n.right, visit)
}`),
  preorder: lab("pre-order", "top", "", `
fn pre-order(n, visit) {
    if n == nil { return }
    visit(n.value)   // root first
    pre-order(n.left, visit)
    pre-order(n.right, visit)
}`),
  postorder: lab("post-order", "top", "", `
fn post-order(n, visit) {
    if n == nil { return }
    post-order(n.left, visit)
    post-order(n.right, visit)
    visit(n.value)   // root last
}`),
  heap: lab("min-heap", "top", "", `
fn heap-push(heap, v) {
    let i = heap.length
    heap.push(v)
    while i > 0 {
        let p = floor((i - 1) / 2)
        if heap[p] <= heap[i] { break }
        let t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p
    }
    return heap
}`),
  hash: lab("hash-map", "inside", "buckets", `
fn hash(key) {   // letters to numbers
    let sum = range(key.length).map(i => "abcdefghijklmnopqrstuvwxyz".index-of(key.lower()[i]) + 97).sum()
    return sum % 5   // which bucket
}
fn put(key, v) {
    let b = hash(key)
    buckets[b].push({ key: key, value: v })   // chain
}`),
  dp: lab("fibonacci", "body", "n", `
// Every answer is kept, so none is worked out twice
let f = [0, 1]
for i in range(2, n) {
    f.push(f[i - 1] + f[i - 2])
}
return f[n]`),
  window: lab("sliding-window", "body", "list, k", `
let sum = 0; let best = 0
for v, r in list {
    sum += v                  // one more on the right
    if r >= k - 1 {
        best = max(best, sum)
        sum -= list[r - k + 1]   // one less on the left
    }
}`),
  dijkstra: lab("dijkstra", "body", "start, roads", `
let far = {}; far[start] = 0; let open = [start]
while open.length > 0 {
    let u = open.sort(t => far[t]).first; open = open.filter(t => t != u)
    for road in roads[u] {
        if far[u] + road.km < (far[road.to] ?? 1e9) {
            far[road.to] = far[u] + road.km
            open.push(road.to)
        }
    }
}`),
  maze: lab("maze", "inside", "maze, path", `
fn solve(r, c) {
    if min(r, c) < 0 or maze[r][c] == nil { return false }   // outside
    if maze[r][c] == "goal" { return true } else if maze[r][c] != "free" { return false }
    maze[r][c] = "path"
    if solve(r, c + 1) or solve(r + 1, c)
        or solve(r, c - 1) or solve(r - 1, c) {
        return true
    }
    maze[r][c] = "dead"; return false   // step back
}`),
  astar: lab("a-star", "body", "start, goal, steps, guess", `
let open = [start]; let g = {}; g[start] = 0
while open.length > 0 {
    let at = open.sort(n => g[n] + guess(n)).first
    if at == goal { return g[at] }
    open = open.filter(n => n != at)
    for n in steps(at) {
        if g[at] + 1 < (g[n] ?? 1e9) { g[n] = g[at] + 1; open.push(n) }
    }
}`),
  flood: lab("flood-fill", "body", "grid, r, c, paint", `
let queue = [[r, c]]
let old = grid[r][c]
while queue.length > 0 {
    let p = queue.first; queue.remove(0)
    if min(p[0], p[1]) >= 0 and grid[p[0]][p[1]] == old and old != paint { grid[p[0]][p[1]] = paint
        queue = queue + [[p[0] + 1, p[1]], [p[0] - 1, p[1]], [p[0], p[1] + 1], [p[0], p[1] - 1]] }
}`),
  queens: lab("queens", "top", "", `
fn place(board, row) {
    if row == 4 { return board }   // solved!
    for col in range(4) {
        if not safe(board, row, col) { continue }
        board[row] = col
        let done = place(board, row + 1); if done != nil { return done }
        board[row] = nil   // step back
    }
    return nil
}
fn safe(board, row, col) {
    for r in range(row) {
        if board[r] == col or abs(board[r] - col) == row - r { return false }
    }
    return true
}`),
  rpn: lab("rpn", "body", "tokens, stack, apply", `
for t in tokens {
    if type(t) == "a number" {
        stack.push(t)
    } else {
        let b = stack.pop(); let a = stack.pop()
        stack.push(apply(t, a, b))
    }
}
return stack.last   // the answer`),
  power: lab("fast-power", "body", "base, n", `
let result = 1
while n > 0 {
    if n % 2 == 1 { result *= base }
    base *= base        // square
    n = floor(n / 2)    // next bit
}
return result`),
  sieve: lab("primes", "body", "", `
let prime = range(0, 40).map(n => n > 1)
for p in range(2, 6) {   // 6 x 6 is the last one below 40
    if not prime[p] { continue }
    for m in range(p, floor(40 / p)) {
        prime[p * m] = false   // cross out
    }
}
return range(0, 40).filter(n => prime[n])`),
} satisfies Record<string, LabCode>;

export const labLines = (id: keyof typeof LAB_CODE) => LAB_CODE[id].code.split("\n");
