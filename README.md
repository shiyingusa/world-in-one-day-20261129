# world-in-one-day-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/shiyingusa/world-in-one-day-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/shiyingusa/world-in-one-day-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

The World in One Day sums up Sunday 29 November 2026's world news in a single 1024×1024 image: a broadsheet poster led by Spain's snap election — the People's Party winning 134 seats, Vox 53, Pedro Sanchez conceding after eight years, on record turnout of about 80% — with the Los Angeles earthquake aftershocks, Myanmar air raids, Pakistan sending troops to Saudi Arabia, Zelenskyy's warning of a Russian attack on Ukraine's power grid, the U.S. Air Force Cloud One breach, Taiwan's nuclear referendum, Black Friday sales, and Mike Love's death, plus a "By the numbers" strip. Every story was checked against wire / major-outlet reporting from that day (Reuters, AP, CNN).

`main.ts` (Node, standard library only) copies `entry.png` to the output folder as `entry.png`. No network, no build step, deterministic: two runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=4yvngmf0&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
