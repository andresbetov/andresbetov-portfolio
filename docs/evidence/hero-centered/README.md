# Hero centered between the nav and the Projects seam

The hero content is now vertically centered between the navigation and the
Projects section seam, with a substantially larger gap below the actions. The
line that starts “Engineering Projects” sits 120px below the hero content on
desktop, and the same amount is added above the content.

| Viewport | Space above content | Space below content | Seam top |
| :------- | ------------------: | ------------------: | -------: |
| Desktop  |               120px |               120px |    991px |
| Tablet   |                96px |                96px |    837px |
| Mobile   |                80px |                80px |  827.3px |

Measured at 1440px: nav bottom 97px, hero content 217–871px, Projects seam
991px. At 390px: nav bottom 93px, content 173–747.3px, seam 827.3px. In both
cases the top and bottom gaps match exactly, so the block is centered.

The hero now owns the padding (5rem mobile, 6rem tablet, 7.5rem desktop) instead
of splitting it between the section and `.hero-content`. This adds 151px to the
page at 1440px (8508 → 8659px) and 80px at 390px (14415 → 14495px). The seam
still sits 55px above the “01 — SELECTED WORK” indicator, and the `#01-projects`
anchor still lands with 48px above it.

## Screenshots

- `before-1440.png` — tight hero with the seam visible near the fold.
- `after-1440.png` — centered hero with the larger gap and the seam below the
  first viewport.
- `before-390.png` / `after-390.png` — the same change on mobile.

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

15:16:19 [types] Generated 86ms
15:16:19 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

15:16:25 [types] Generated 93ms
15:16:25 [build] output: "static"
15:16:25 [build] mode: "static"
15:16:25 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
15:16:25 [build] Collecting build info...
15:16:25 [build] ✓ Completed in 129ms.
15:16:25 [build] Building static entrypoints...
15:16:25 [vite] ✓ built in 412ms
15:16:25 [vite] ✓ built in 43ms
15:16:25 [build] Rearranging server assets...

 generating static routes
15:16:26   ├─ /index.html (+39ms)
15:16:26   ✓ Completed in 57ms.

15:16:26 [build] 1 page(s) built in 766ms
15:16:26 [build] Complete!
```
