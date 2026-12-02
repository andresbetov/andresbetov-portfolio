# Grid and glow centering

The masked grids behind the Elara/Projects glow and the Portfolio Allocation
glow now share the glow's center and track the page instead of the viewport
edge on wide screens.

- Elara/Projects: the desktop grid mask moves from `100% - 16.25rem` to
  `50% + 28.75rem`, the glow center. Tablet/mobile already used the glow center
  through the shared grid defaults. The grid background is offset by half a
  cell so a cell center lands on the glow center.
- Portfolio Allocation: the grid mask x is now `shell-left + 8.75rem`, the
  glow center, instead of a fixed `16.25rem`; the mask y moves from
  `32.655rem` to the glow center `26.375rem`. Tablet/mobile use
  `shell-left + 7.5rem / +1.25rem` and y `31.5rem / 26rem`.
- Both grids offset their background by half a cell (`3rem`, or `2.5rem` on
  mobile) so the grid pattern, not just the mask, is centered.

## Computed check at a 2273px viewport

| Element              |    Glow center | Grid mask center |   Cell center |
| :------------------- | -------------: | ---------------: | ------------: |
| Elara/Projects       | 1596.9, 1599.9 |     1596.5, 1600 |  1596.5, 1600 |
| Portfolio Allocation |  676.9, 3069.2 |    676.5, 3069.2 | 676.5, 3069.2 |

Before, the same wide viewport put the Projects grid mask at x 2013 (416px
right of the glow) and the Portfolio mask at x 260 with y 522.5 (416px left and
100.5px below the glow). At 1440 the Elara x already matched; the Portfolio y
was still 100.5px low. At 1920 both mask x values were 240px off.

No horizontal overflow at the wide viewport; no markup, anchor, or JS changes.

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

22:41:45 [types] Generated 41ms
22:41:45 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

22:41:48 [types] Generated 45ms
22:41:48 [build] output: "static"
22:41:48 [build] mode: "static"
22:41:48 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
22:41:48 [build] Collecting build info...
22:41:48 [build] ✓ Completed in 61ms.
22:41:48 [build] Building static entrypoints...
22:41:48 [vite] ✓ built in 233ms
22:41:48 [vite] ✓ built in 22ms
22:41:48 [build] Rearranging server assets...

 generating static routes
22:41:48   ├─ /index.html (+19ms)
22:41:48 ✓ Completed in 28ms.

22:41:48 [build] ✓ Completed in 356ms.
22:41:48 [build] 1 page(s) built in 423ms
22:41:48 [build] Complete!
```
