# Last-Line Deduper: fastest Node 22 dedup

[![bounty](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/a18278389449-ui/makefun-last-line-deduper/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/a18278389449-ui/makefun-last-line-deduper/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

Reads many lines and prints each distinct line once, keeping only its
**last** occurrence, in the order those last occurrences appear.

Example:

```text
input        output
-----        ------
apple        apple
banana  ->   cherry
apple        banana
cherry
banana
```

The last occurrences are `apple` (line 3), `cherry` (line 4) and
`banana` (line 5), so the output order is `apple`, `cherry`, `banana`.

## How it works

One reverse pass over the lines with a `Set`: scanning from the end, the
first time a line is seen is its last occurrence in the input. Collected
lines are reversed back and joined once. That is O(n) average time, a
single hash lookup per line (detected via `Set` size change), no sorting,
and no per-line output writes. Plain-LF input takes a branch-free fast
path; CRLF input is normalized so `a\r` and `a` count as the same line.
Internal empty lines are real lines and are deduplicated like any other;
a trailing newline does not create an extra empty line.

## Usage

Node 22, no dependencies:

```sh
node main.ts < input.txt > output.txt
```

If `/input` contains `*.in` files, each one is processed to the matching
`/output/*.out` file instead of using stdin/stdout.
