# Elara tech-stack separators

Changed the Elara technology stack in `JourneyDiagram.astro` from full-height
cell borders to the short, centered separator style already used by the
Portfolio Construction Engine and S&P 500 stacks. This applies to desktop,
tablet, and mobile.

- Desktop/tablet: each adjacent cell gets a 1px × 1rem separator centered on
  the cell boundary; the stack keeps its 1px border and gains the reference
  1px padding.
- Mobile: the 2-column grid shows the short separator on even cells and keeps
  the full-width row border; the full-height column borders were removed.
- The tech-stack labels, dots, gaps, ordering, and the rest of the Elara
  diagram are unchanged.

| Viewport | Before                         | After                         |
| :------: | :----------------------------- | :---------------------------- |
|   1440   | `elara-stack-before-1440.webp` | `elara-stack-after-1440.webp` |
|   768    | `elara-stack-before-768.webp`  | `elara-stack-after-768.webp`  |
|   390    | `elara-stack-before-390.webp`  | `elara-stack-after-390.webp`  |
|   375    | `elara-stack-before-375.webp`  | `elara-stack-after-375.webp`  |

## Browser checks

- Separators compute as `1px` wide × `1rem` high, centered at 50% on the cell
  boundary; cells have `border-inline-start: 0`.
- At 320/390 the grid cells 3 and 4 keep the 1px top row border.
- No horizontal overflow at 320, 375, 390, 768, or 1440
  (`documentElement.scrollWidth === innerWidth`).
- No markup, ID, anchor, or JS changes.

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

22:11:54 [types] Generated 40ms
22:11:54 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

22:11:57 [types] Generated 44ms
22:11:57 [build] output: "static"
22:11:57 [build] mode: "static"
22:11:57 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
22:11:57 [build] Collecting build info...
22:11:57 [build] ✓ Completed in 62ms.
22:11:57 [build] Building static entrypoints...
22:11:57 [vite] ✓ built in 231ms
22:11:57 [vite] ✓ built in 23ms
22:11:57 [build] Rearranging server assets...

 generating static routes
22:11:57   ├─ /index.html (+20ms)
22:11:57 ✓ Completed in 28ms.

22:11:57 [build] 1 page(s) built in 420ms
22:11:57 [build] Complete!
```
