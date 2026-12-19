# Boost X, 19 December round

[![make.fun · boost-x-daily-20261219-2000](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261219-2000/thesablengkw/boost-x-daily-20261219-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261219-2000/thesablengkw/boost-x-daily-20261219-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)

Four quote posts from @yerimkdgam3, each answering a different fresh
@makefunai post (Git City, Scribbble, FootballGPT and AI Renamer), with
the pool posts liked and the likes kept until results are out. The
bounty page is https://make.fun/bounty/boost-x-daily-20261219-2000/ and
make.fun itself lives at https://make.fun.

`POSTS.json` carries the four post addresses. `main.ts` checks the list
parses, then copies it to the output folder for the grader; nothing the
program prints is scored, the posts themselves are the entry.

Run locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
