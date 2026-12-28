# Last-Line Deduper: fastest Node 22 dedup

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)

![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/a18278389449-ui/makefun-last-line-deduper/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/a18278389449-ui/makefun-last-line-deduper/reward.svg)

Keep only the last occurrence of each line, preserving the order of those
last occurrences. A single `Map` records the final index of every line
(repeated writes overwrite), then the surviving indices are sorted and the
original lines are emitted in that order — O(n log n) time, O(n) memory,
no dependencies.

## Usage

Stdin/stdout:

```sh
printf 'a\nb\na\nc\nb\n' | node main.ts
# a
# c
# b
```

File mode: if `/input/*.in` files exist, each is processed to
`/output/<name>.out` automatically.

Handles CRLF line endings, empty input, and preserves a trailing newline.
File mode takes precedence when `/input/*.in` is present; otherwise the
program reads stdin until EOF. Requires Node 22+.
