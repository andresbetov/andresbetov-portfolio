# Hero gap to the navbar

The space between the navigation row and the first hero line now matches the
space between the hero actions and the Projects seam: 120px on desktop, 96px
on tablet, and 80px on mobile.

The hero top padding subtracts the header’s 12px gap and 1px rule, so the
measurement is taken from the bottom of the nav row rather than from the
header border. The header rule itself therefore sits 13px above the start of
that gap.

Measured gaps:

| Viewport | Nav row → hero | Hero → Projects seam |
| :------- | -------------: | -------------------: |
| 1440px   |          120px |                120px |
| 1024px   |           96px |                 96px |
| 390px    |           80px |                 80px |

At 1440px: nav bottom 84px, hero content 204–858px, seam 978px. At 390px: nav
bottom 80px, content 160–734.3px, seam 814.3px. The hero content is centered
between the nav row and the seam at all three sizes.

This moves the hero up 13px, so the page is 13px shorter (8659 → 8646px at
1440px). The seam still sits 55px above “01 — SELECTED WORK”, and the
`#01-projects` anchor is unchanged.

## Screenshots

- `before-1440.png` — previous 120px gap measured from the header border.
- `after-1440.png` — gap now matches the bottom separation from the nav row.
- `before-390.png` / `after-390.png` — the same adjustment on mobile.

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

15:33:05 [types] Generated 85ms
15:33:05 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

15:33:11 [types] Generated 94ms
15:33:11 [build] output: "static"
15:33:11 [build] mode: "static"
15:33:11 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
15:33:11 [build] Collecting build info...
15:33:11 [build] ✓ Completed in 129ms.
15:33:11 [build] Building static entrypoints...
15:33:11 [vite] ✓ built in 384ms
15:33:11 [vite] ✓ built in 39ms
15:33:11 [build] Rearranging server assets...

 generating static routes
15:33:11   ├─ /index.html (+38ms)
15:33:11   ✓ Completed in 54ms.

15:33:11 [build] 1 page(s) built in 735ms
15:33:11 [build] Complete!
```
