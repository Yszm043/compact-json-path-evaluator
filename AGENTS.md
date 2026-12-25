# Compact JSON Path Evaluator — build brief

You are building the entry for make.fun's **Compact JSON Path Evaluator** bounty
(slug `u-anhtan7d123-compact-json-path-evaluator-2ec262c0`, $24.97 pot, 5 paid places).
Build the whole entry yourself, in this repository, right now. Time is short (about 30 minutes).

## Deliverables (repo root)
- `main.ts` — the program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network).
- `LICENSE` — MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` — a few lines: what it does and how to run it.
- `.makefun/owner.json` — exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`
Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, test with grade-local (or run the program), commit and push.

## Program contract
- Runs as `node main.ts`. Reads the test input from the directory in env `MAKEFUN_INPUT_DIR` (fallback `/input`): the only file there, `<id>.in`. Writes the answer to the directory in env `MAKEFUN_OUTPUT_DIR` (fallback `/output`) as `<id>.out` (same basename, `.out` extension). Always write the output file, even when the answer is empty.
- Input: line 1 is a dot-separated path (e.g. `a.b.c`); every following line is one JSON object (a record). UTF-8, LF line ends, LF after every line, at most 6 MiB, no line over 64 KiB.
- For each record, write one line: the compact JSON value at that path, or `null` if the record has no value there.
- Path: cut at every `.`; each piece is one object key, matched exactly (no case folding, no trimming, no Unicode normalisation). A key may contain spaces, quotes, backslashes, digits. A key that itself holds a dot can never be reached. A path never indexes into an array. Keys like `constructor`, `__proto__`, `toString`, `length` are ordinary keys: only an own key the record itself holds counts.
- If a key leads to an array, string, number, true, false or null and the path has more keys, the record has no value at the path.
- `null` is printed both when the value is missing and when it is null. Every other value prints as itself, including `0`, `false`, `""`, `[]` and `{}`.
- Compact JSON value: the `JSON.stringify(value)` form — no whitespace, object keys in the record's order, arrays keep order, strings with standard JSON escapes only (`\"` `\` `\b` `\f` `\n` `\r` `\t`, other control chars as `\u00xx` lower-case, every other character as itself including `/`, non-ASCII, emoji, U+2028, U+2029). Numbers print as `JSON.stringify` prints them (shortest round-trip; integers up to 2^53-1 exact). No object inside a printed value has a key made only of digits, so `JSON.stringify` preserves key order.
- Answer compared line by line, one line per record in order. A test may hold no record: the answer is empty (still write the output file).
- Time cap 2 seconds per test (wall time, interpreter start included); 1 CPU, 1024 MB; each run twice, both runs must write the same bytes.

## How to test (run these yourself, from this repo)
```
KIT="C:/Users/12863/.capy/work/mf/kit-u-anhtan7d123-compact-json-path-evaluator-2ec262c0/u-anhtan7d123-compact-json-path-evaluator-2ec262c0-kit"
NODE="C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe"
"$NODE" "$KIT/cli/makefun.mjs" grade-local --kit "$KIT" --bot . --driver process
```
It must pass all 7 public examples (ex1..ex6, p1-practice) within the 2s cap. Also test edge cases yourself: `__proto__` keys, keys with dots, deep paths, arrays/strings before the last key, escapes, U+2028, empty input.

## Steps
1. Write `main.ts` (complete, correct, fast), `LICENSE`, `README.md`, `.makefun/owner.json`.
2. Run grade-local; fix anything that fails.
3. Improve `main.ts` once more (performance/robustness) and re-run grade-local until all 7 pass.
4. `git add -A && git commit -m "..." && git push -u origin main`
