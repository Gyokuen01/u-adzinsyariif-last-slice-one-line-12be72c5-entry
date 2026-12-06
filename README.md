# Last Slice, One Line

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/Node-%3E%3D22.18-brightgreen.svg)](https://nodejs.org/)
[![make.fun](https://img.shields.io/badge/make.fun-Last%20Slice%2C%20One%20Line-blue.svg)](https://make.fun/c/u-adzinsyariif-last-slice-one-line-12be72c5)

Entry for the make.fun competition **Last Slice, One Line**
(`u-adzinsyariif-last-slice-one-line-12be72c5`, $2 prize pool).

## The line

> The fridge light comes on, four faces look in, four faces leave — I'm the slice everybody wants and nobody dares to take.

One line, 121 characters, in the voice of the last slice of pizza left in
the box that nobody took. The joke turns on the politeness standoff: every
face at the fridge wants the slice, so nobody dares to be the one who takes
it — the most wanted slice in the box, left behind out of respect.

## How it runs

`main.ts` (Node 22.18+) writes the line to `/output/entry.txt` and
validates it first: a single line, 1–140 characters, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
