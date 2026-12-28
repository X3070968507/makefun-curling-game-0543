# makefun-curling-game-0543

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/X3070968507/makefun-curling-game-0543/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/X3070968507/makefun-curling-game-0543/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**Aurora Sheet Curling** — a complete top-down curling game under aurora lights.
You skip AURORA against the AI team EMBER over 4, 6 or 8 ends, eight stones a
side per end. Aim with the mouse along a live curl-predicted dotted line, set
curl with A/D or the wheel, hold to charge power and release to throw, then
sweep (hold Space or the mouse) to polish the ice ahead of your stone — less
friction, less curl, and a visible brush trail behind the broom. Stone-stone
collisions, takeouts, guards, hog-line and back-line rules, closest-stone end
scoring, the hammer passing to the team that did not score, a house-zoom
inset, three AI difficulties (club / pro / champion) that draw, guard and
take out, synthesized WebAudio sound (release whoosh, granite clack, sweeping,
score chimes), pause/mute, and full keyboard play. Static and fully offline:
no network requests, no external files.

## Run it

Open `game/index.html` in desktop Chrome — that is all. Or build the
make.fun dossier the way the grader does (Node 22.18+):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes
`out/dossier.json` with the vendored make.fun library.

## Controls

- Mouse: aim · hold to charge power · release to throw · hold while sliding to sweep
- A / D or mouse wheel: curl · Arrow keys: aim · Enter: throw at set power
- Space: charge / sweep · P: pause · M: mute · R: menu · 1/2/3: AI level · E: ends

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
