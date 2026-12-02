# Projects section seam

The Projects section now opens with the same yellow section seam used by
Experience and Education. The seam sits at the section boundary and keeps the
same line-to-indicator distance as `03 — CREDENTIALS`:

| Viewport | Seam → indicator | Seam top    |
| :------- | ---------------: | :---------- |
| Desktop  |             55px | `3.4375rem` |
| Tablet   |           41.5px | `2.5938rem` |
| Mobile   |             33px | `2.0625rem` |

The Projects top padding was reduced from 80px to 55px on desktop (and the
matching tablet/mobile values) so the seam can sit at the true section top
without changing the 55px line-to-title distance. The Projects opener moves up
25px at desktop; the page is 25px shorter (8593px → 8568px at 1440px). Nothing
below the Projects opener changes.

Measured at 1819px:

| Section    | Seam top | Indicator top |  Gap |
| :--------- | -------: | ------------: | ---: |
| Projects   |    900px |         955px | 55px |
| Experience |   5592px |        5647px | 55px |
| Education  |   6593px |        6648px | 55px |

## Screenshots

- `before-1440.png` — hero scroll cue into Projects without the seam.
- `after-1440.png` — same crop with the seam at the section boundary.
- `after-390.png` — mobile seam at the matching 33px distance.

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

12:33:28 [types] Generated 90ms
12:33:28 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

12:33:33 [types] Generated 92ms
12:33:33 [build] output: "static"
12:33:33 [build] mode: "static"
12:33:33 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
12:33:33 [build] Collecting build info...
12:33:33 [build] ✓ Completed in 123ms.
12:33:33 [build] Building static entrypoints...
12:33:34 [vite] ✓ built in 395ms
12:33:34 [vite] ✓ built in 40ms
12:33:34 [build] Rearranging server assets...

 generating static routes
12:33:34   ├─ /index.html (+40ms)
12:33:34 ✓ Completed in 57ms.

12:33:34 [build] ✓ Completed in 600ms.
12:33:34 [build] 1 page(s) built in 734ms
12:33:34 [build] Complete!
```
