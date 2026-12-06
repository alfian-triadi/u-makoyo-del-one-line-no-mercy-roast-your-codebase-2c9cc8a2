# One Line, No Mercy: Roast Your Codebase

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/alfian-triadi/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/alfian-triadi/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

Entry for the [make.fun bounty](https://make.fun/c/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2): one line, no more than 180 characters, that roasts a messy codebase with real wit.

## The roast

> Your repo has 47 TODOs from 2019, a config called final_FINAL_v3.json, and a password still hardcoded — the only thing that ever shipped on time was the regret.

(160 characters, one line, one sentence.)

## How it works

`main.ts` (Node 22) writes the roast line to `/output/entry.txt`, validating the gate first: 1–180 characters, not only whitespace, single line. It then reads the file back and re-validates it (round-trip self-check).

```bash
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
