# Glasswater Almanac · v1.0

Local release checks, 2026-12-14 CST. No submission or push.

- Node 24.22.0: `node --test tests/engine.test.mjs` — 14/14 passed,
  including a cast-to-sale trophy run in each of the eight waters.
- Headless Chromium, 1280×800: `node tests/browser.mjs` — live cast, strike,
  dock-guided fight, first receipt and reload passed. Zero console or page
  errors, external or failed requests, native form controls or text collisions.
  The only sea-canvas text in the cover is on the 36px depth pile.
- Two captures per view matched byte for byte. JPEG bytes in filename order:
  224146, 220720, 223418, 220537. No screenshot post-processing.
- Two independent `MAKEFUN_OUTPUT_DIR` builds matched. Dossier SHA-256:
  `7e8eb0fd49144e18d27c21b7fb3ed853d967fe03a0e63941e05a7bc2a4be7416`.
  `node tests/release.mjs <first> <second>` checked 77 full sources
  (138077 bytes), no truncation, and the first 15 imports in DFS order.
  The kit and repository vendor file match byte for byte:
  `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.
- Official offline `makefun.mjs check --worktree --transcripts ../transcripts_v1_0.tar.gz`:
  **17 passed, 0 failed**, 6 skipped, 5 checked at submission.
  Two explicitly named sessions, 99.8% authored. This is not a server grade.

## Kit view

The 768×642 sheet leaves a 1248-byte outline budget, not a fixed heading
count. The kit's `viewText` output matched the text in `dossierJudgeView`:

```text
[An outline of the entry's source: each file's heading and its declarations, bodies and comments left out. The image: its 4 screenshots on one sheet, the cover on top, the rest below in order.]
## Game

Source files: 77 (138077 bytes)
Totals: 93 files and directories (138077 bytes)

## Sources

### game/index.html (50 lines, 1570 bytes)
### game/src/main.js (52 lines, 2020 bytes)
### game/src/rules/spots-tides-and-times-matter.js (56 lines, 2151 bytes)
### game/src/rules/gear-changes-cast-depth-and-drag.js (60 lines, 2054 bytes)
### game/src/rules/read-fish-runs-and-leaps-not-mashing.js (64 lines, 2191 bytes)
### game/src/feel/bite-ripple-reads-in-the-frame.js (59 lines, 2009 bytes)
### game/src/feel/curved-line-tension-and-rod-bend.js (67 lines, 2042 bytes)
### game/src/feel/catch-lands-with-visible-weight.js (60 lines, 2039 bytes)
### game/src/depth/catalogue-of-56-fish-species.js (75 lines, 2160 bytes)
### game/src/depth/eight-waters-and-four-day-phases.js (67 lines, 2314 bytes)
### game/src/depth/twenty-four-rods-reels-lines-lures.js (70 lines, 2212 bytes)
[Cut at 1248 bytes: 66 file headings, 257 declaration lines and 138077 bytes of source left out.]
```
