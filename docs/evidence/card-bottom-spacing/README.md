# Experience and Education card-bottom spacing

The distance from the bottom edge of the Experience card and the last
Education card (Universidad El Bosque) to the next section seam now matches
the spacing above the cards: 120px on desktop, 96px on tablet, and 80px on
mobile.

This is controlled by the section bottom padding:

- Experience: `7.5rem` desktop, `6rem` tablet, `5rem` mobile.
- Education: `7.5rem` desktop, `6rem` tablet, `5rem` mobile.

At the measured tablet viewport (938px), the Experience card bottom to the
Education seam and the El Bosque card bottom to the Footer seam are both
96px. Desktop and mobile resolve to 120px and 80px respectively from the same
declarations. Card internals, the top spacing, copy, and anchors are unchanged.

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

23:01:08 [types] Generated 41ms
23:01:08 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

23:01:11 [types] Generated 65ms
23:01:11 [build] output: "static"
23:01:11 [build] mode: "static"
23:01:11 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
23:01:11 [build] Collecting build info...
23:01:11 [build] ✓ Completed in 85ms.
23:01:11 [build] Building static entrypoints...
23:01:11 [vite] ✓ built in 250ms
23:01:11 [vite] ✓ built in 25ms
23:01:11 [build] Rearranging server assets...

 generating static routes
23:01:11   ├─ /index.html (+21ms)
23:01:11 ✓ Completed in 30ms.

23:01:11 [build] 1 page(s) built in 476ms.
23:01:11 [build] Complete!
```
