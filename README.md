# Boost make.fun's newest posts on X — entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/WM-LGTM/makefun-boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/WM-LGTM/makefun-boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261221-2000):
four quote posts from [@waim3e6g](https://x.com/waim3e6g), each answering a
different recent post by [@makefunai](https://x.com/makefunai), with each
answered post liked from the same account.

`POSTS.json` lists the four post addresses. `main.ts` validates that list
(1–4 unique X post addresses) and copies it to the output directory:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Scoring is by make.fun from the posts' engagement on X
(likes + 2 × reposts + 2 × quotes). MIT licensed; see `LICENSE`.
