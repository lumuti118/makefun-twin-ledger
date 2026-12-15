# THE TWIN LEDGER — 12 plates, 96 differences, 3 modes, 1 lying picture

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lumuti118/makefun-twin-ledger/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/lumuti118/makefun-twin-ledger/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Vesper & Vale print every picture twice. One of the twins always lies.
You are the shop's spotter: compare the two plates side by side, click
every difference, and write it into the Twin Ledger before the ink dries.

## The counted ledger

- **12 hand-drawn plates** (all art is code on canvas, no images):
  Harbor Dawn, Night Market, Clockwork Station, The Greenhouse,
  Mountain Post, Bakery Window, The Observatory, The Aquarium,
  Circus Yard, Library Nook, Desert Caravan, Vesper's Workshop.
- **96 differences in all** — 7, 7, 8, 7, 8, 8, 8, 8, 8, 9, 9, 9 per
  plate. Every find is named in the ledger strip ("the lighthouse lamp
  turned green"), so the counter, the markers and the book always agree.
- **3 modes**: Story (a drying-ink timer per plate), Zen (no timer,
  no penalty), Rush (60 seconds, every wrong stamp burns 5 more).
- **Consequences**: a wrong click stamps a red X, costs 50 points and
  5 seconds, and breaks your streak. A hint rings one unfound lie but
  costs 150 points and caps the plate at 2 stars. Three wrong stamps
  in a row blot the plate with ink for 4 seconds.
- **Scoring**: 100 per find, +25 per streak step, time bonus, star
  rating per plate, campaign total across all 12 plates.

## How to play

- Click either picture where the twins disagree. Found lies get a
  brass ring on both plates.
- `H` hint (-150) · `P` pause · `R` restart plate · `M` next mode ·
  `←`/`→` change plate · `Space` start / next plate · `S` sound.
- The big counter always says how many lies remain on the plate.

## Run it

Static files, no build step, no network: serve `game/` with any static
server (`node serve.ts`, then open the printed address) or open
`game/index.html` in desktop Chrome.

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies
`game/` and `screenshots/` to the output and writes `dossier.json`.

MIT licensed. Original art, names and code; no libraries.
