# Page-wide particles

The hero star field now runs behind the whole page instead of fading out after
the Featured area. Stars are visible in Projects, Experience, and Education,
and they stay behind every card, glow, grid, and other visual layer. The Footer
is excluded: its opaque gradient covers the particle layer, so no stars appear
in the contact or legal area.

## Implementation

- `.page-atmosphere` no longer carries the vertical mask.
- The Hero glows moved into `.page-atmosphere-glows`, which keeps the original
  fade near the Featured seam. Glows still bleed past the 1440px composition.
- `.page-atmosphere-particles` now uses `inset-block: 0`, so the field covers
  the full page height. Its width is still 270rem (the 1440px composition plus
  100% on each side).
- The obsolete `.projects-particles` continuation layer was removed; the global
  field now crosses that seam continuously.
- The Footer already paints an opaque `--color-surface-footer-*` gradient over
  the atmosphere, which is what keeps its area star-free.

## Checks

| Check                       | Result                                                                                                                  |
| :-------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| Footer covers the particles | Hiding `.page-atmosphere-particles` changes 0 footer pixels at 1819px and 390px.                                        |
| No horizontal overflow      | `scrollWidth === innerWidth` at 1440px (8593px tall page) and 390px (14478px tall page).                                |
| Stars behind content        | Particle layer stays at `z-index: 0`; `.page-main` keeps `z-index: 1`, so cards, grids, glows, and text paint above it. |
| Hero glows unchanged        | The glow mask and 1440px canvas positions are unchanged.                                                                |

## Screenshots

- `before-full-1440.png` — full page before; particles faded out after the Hero.
- `after-full-1440.png` — full page with stars through all main sections.
- `after-experience-1440.png` — mid-page crop showing stars around the Beyond
  card and Experience opener.
- `after-footer-1440.png` — footer crop with no stars.
- `after-experience-390.png` and `after-footer-390.png` — same checks on mobile.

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

12:16:09 [types] Generated 89ms
12:16:09 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

12:16:14 [types] Generated 102ms
12:16:14 [build] output: "static"
12:16:14 [build] mode: "static"
12:16:14 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
12:16:14 [build] Collecting build info...
12:16:14 [build] ✓ Completed in 134ms.
12:16:14 [build] Building static entrypoints...
12:16:15 [vite] ✓ built in 393ms
12:16:15 [vite] ✓ built in 40ms
12:16:15 [build] Rearranging server assets...

 generating static routes
12:16:15   ├─ /index.html (+36ms)
12:16:15 ✓ Completed in 53ms.

12:16:15 [build] ✓ Completed in 596ms.
12:16:15 [build] 1 page(s) built in 742ms
12:16:15 [build] Complete!
```
