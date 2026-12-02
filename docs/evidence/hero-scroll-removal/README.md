# Hero scroll cue removal

The hero no longer renders the “SCROLL ↓ 01 SELECTED WORK” line. The whole
`.hero-scroll` row is gone, including its node, rule, and label, along with its
responsive margins.

- Removed the `.hero-scroll*` markup and styles from `Hero.astro`.
- Removed the now-unused `scrollCue` value from `data/hero.ts`.
- The Projects section seam remains the separator above “01 — SELECTED WORK”.
- The hero keeps its normal bottom padding: 45px on desktop and 40px on mobile
  between the action buttons and the section boundary.

Page heights drop accordingly: 8568px → 8508px at 1440px (60px less) and
14478px → 14415px at 390px (63px less). The Projects indicator is still the
`#01-projects` anchor target and keeps its 55px seam gap.

## Screenshots

- `before-1440.png` — hero scroll cue above the Projects seam.
- `after-1440.png` — same region with only the Projects seam.
- `after-390.png` — mobile hero without the scroll cue.

## Verification

```text
> andresbetov-portfolio@0.0.0 verify
> npm run format:check && npm run lint && npm run stylelint && npm run check && npm run build


> andresbetov-portfolio@0.0.0 format:check
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> andresbetov-portfolio@0.0.0 lint
> eslint .


> andresbetov-portfolio@0.0.0 stylelint
> stylelint "src/**/*.{css,astro}"


> andresbetov-portfolio@0.0.0 check
> astro check

15:10:24 [types] Generated 86ms
15:10:24 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

15:10:29 [types] Generated 92ms
15:10:29 [build] output: "static"
15:10:29 [build] mode: "static"
15:10:29 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
15:10:29 [build] Collecting build info...
15:10:29 [build] ✓ Completed in 123ms.
15:10:29 [build] Building static entrypoints...
15:10:30 [vite] ✓ built in 389ms
15:10:30 [vite] ✓ built in 40ms
15:10:30 [build] Rearranging server assets...

 generating static routes
15:10:30   ├─ /index.html (+41ms)
15:10:30   ✓ Completed in 58ms.

15:10:30 [build] 1 page(s) built in 728ms
15:10:30 [build] Complete!
```
