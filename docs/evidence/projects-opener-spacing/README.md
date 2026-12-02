# Projects opener to Elara spacing

The space between the horizontal rule after “ENGINEERING PROJECTS” (the line
next to “3 FEATURED PROJECTS”) and the “FEATURED PROJECT · ELARA” line now
matches the established section gaps: 120px to the Elara meta line and 125px
to its visible text on desktop, 96/101 on tablet, and 80/85 on mobile.

The measurement is taken from the 1px horizontal rule center. At the desktop
check viewport, the rule center is at y 1168.61; the Elara meta top is at
1288.61 (120px) and the visible label top at 1293.61 (125px).

`.elara` now uses `margin-block-start: 7rem` on desktop, `5.5rem` from 768 to
1199px, and `4.5rem` below 768. The older `2.5rem`/`2rem` overrides were
removed so the gap is not reduced at those breakpoints.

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

22:56:47 [types] Generated 50ms
22:56:47 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

22:56:50 [types] Generated 48ms
22:56:50 [build] output: "static"
22:56:50 [build] mode: "static"
22:56:50 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
22:56:50 [build] Collecting build info...
22:56:50 [build] ✓ Completed in 66ms.
22:56:51 [build] Building static entrypoints...
22:56:51 [vite] ✓ built in 265ms
22:56:51 [vite] ✓ built in 27ms
22:56:51 [build] Rearranging server assets...

 generating static routes
22:56:51   ├─ /index.html (+24ms)
22:56:51 ✓ Completed in 35ms.

22:56:51 [build] 1 page(s) built in 479ms.
22:56:51 [build] Complete!
```
