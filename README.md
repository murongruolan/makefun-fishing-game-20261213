# Glasswater Almanac

[![Make the best fishing game](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
![Rank](https://make.fun/badge/best-fishing-game-20261213-1200/murongruolan/makefun-fishing-game-20261213/rank.svg)
![Reward](https://make.fun/badge/best-fishing-game-20261213-1200/murongruolan/makefun-fishing-game-20261213/reward.svg)

An illustrated, offline fishing game for desktop Chrome. From this directory
run `node serve.ts` (Node 22.18+) and open http://localhost:8080. Any static
server rooted at `game/` works. No install, build, account or CDN is needed.

## First drift

Tap the water or **R** for a full cast. Hold, then release for a shorter toss.
Use **1–4** to rig a lure before casting. Adjust depth with **↑ ↓** or the
wheel; twitch with **Space**. Click once when the float plunges. **Esc**
retrieves the line or closes a page.

Follow the fish, not a click counter:

- **A / D** counter a run in the opposite direction. **W** lifts over snags.
- Release the reel and give **Space** or right-button slack on shakes and leaps.
- Hold **R** or the left button on tired glides. **Q / E** adjust drag.
  Reel within 45–78% tension. Overload snaps the line.

**M** scouts eight waters. Select a fish to see its lure and best watch.
**N** advances time; at night it settles the day. **B** compares 24 items
and shows three fishmonger orders. Choose a slot before fitting a new lure.
The first matching sale earns 1.5×. **L** opens the receipts and illustrated
56-species guide. **S** toggles synthesized sound.

The browser saves landed fish, daily progress and tackle locally, not mid-cast.
The four stills in `shots.json` open a fixed journal checkpoint with the
same renderers and sale rules as live play, without touching the local save.

## Reproduce

- `node --test tests/engine.test.mjs` runs the simulation checks.
- `node tests/browser.mjs` uses local Playwright and Chromium; set
  `PLAYWRIGHT_PATH` and `CHROME_BIN` if they are not in the default locations.
- Set `MAKEFUN_OUTPUT_DIR` to an empty folder, then run `node main.ts`.
  Only the playable files, real screenshots and official dossier are packaged.

Canvas illustration, fish designs, names and Web Audio effects are original.
MIT license. See [verification](VERIFICATION.md) for release checks.
