# Party Lines

A three-minute political alignment quiz. Eighteen two-way scenarios, then a map of where you land.

**Live:** https://mrfyda.github.io/party-lines/

## What it does

- 18 short scenarios (6 economic, 6 social, 6 state power). Each gives two answers of equal length; pick the one closer to your view.
- Three axes: **economic** (left ↔ right), **social** (progressive ↔ conservative), **state power** (less state ↔ more state).
- Result: your dot on a 7×7 map (position = economic × social, dot size = state power), one of 9 types, three axis bars, a share link and a PNG card.
- The live preview dot appears halfway through; labels and the type come only at the end.
- No account, no server, no cookies, no analytics. A shared link holds only the three scores (`#s=XYZ`, digits 0–6).

## Files

| file | purpose |
|---|---|
| `index.html` | The quiz, scoring, map, emblems, result screen, PNG export (vanilla JS + inline SVG) |
| `data.js` | 18 scenarios, 9 types, score labels |
| `how-it-works.html` | The open method: axes, formula, all 18 scenarios with their poles, 9 types, limits |

Static site, no build step. Open `index.html` locally or deploy the folder to any static host (GitHub Pages serves `main` / root).

## Method in brief

Each answer gives +1 or −1 to one side of its axis. Axis score = mean × 100, giving one of −100, −67, −33, 0, +33, +67, +100. Types are the 9 regions of the map (4 corners, 4 edge midpoints, centre). Full details on the **How this works** page.

## Editing scenarios

Edit `data.js`, keep: 6 per axis, equal word counts for A and B, 3 positive / 3 negative poles placed as A per axis. Plain English (ASD-STE100 style), country-neutral, no names.

## Note

It is a game, not a validated instrument — each axis is only 6 dilemmas. Fonts load from Google Fonts with local serif/sans fallbacks.
