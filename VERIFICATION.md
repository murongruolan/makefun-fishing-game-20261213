# Glasswater Almanac · v3.0

Release checks on 2026-12-14 CST, Node 24.22.0, desktop Chromium.

## Gameplay

`node --test tests/engine.test.mjs` passed **20/20**. Tests cover the three
retrieve paths and bite rates, early and missed strikes, the perfect hookset,
migration of earlier saves, tackle, tides, receipts and a complete trophy
catch in each of eight waters.

`node tests/browser.mjs` ran at 1280×800. It tested quick travel, keyboard
and mouse cadence selection, a live cast, nibble, perfect Space hookset, a fight
guided by the dock's prompts, a counted catch and a reload. No console or
page errors, external or failed requests, or native form widgets.

## Real captures

Each JPEG matched a second capture after navigation. Canvas text bounds
did not overlap. The fight cover is byte-identical to v2.0 and passed the
water-panel and DOM checks. The live bite test found no panels or text in
open water: the float glints and the hookset prompt stays on the top rail.

| Scene | JPEG bytes |
| --- | ---: |
| Golden Dusk · hooked marlin | 226823 |
| Coastal waters · tide clock and feeding windows | 221292 |
| Harbor shop · travel cards | 219761 |
| Weigh-in · receipts and almanac | 225563 |

The kit produced the 768×642 judge sheet. A separate 1536×1284 contact
sheet uses the four original captures. Neither sheet is in the entry.

## Packaging

Two runs of `node main.ts` with distinct output folders followed by
`node tests/release.mjs out ../tools/build-v3_0-repeat` confirmed:

- 81 JavaScript modules and one HTML file, 151144 bytes total. All 82
  sources are present in full (157105 of 163840 dossier text bytes).
  The first 15 static imports retain their
  DFS order; the 1248-byte outline fits the entry files and first nine.
- Identical dossier SHA-256:
  `046431d349b37bf8509a739046fbd5b68deefe196fd0b8031741ccf46accdfae`.
- Vendor file matches the kit byte for byte:
  `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.
- Official offline precommit check: **17 passed, 0 failed**, 6 skipped,
  5 checked at submission; 99.8% authored from two named sessions.

For the committed check, build to `out` before running
`makefun.mjs check --transcripts ../transcripts_v3_0.tar.gz` with
`MAKEFUN_OFFLINE=1`. The CLI skips the dossier size check without the
local build. A local check is not a server submission or grade.
