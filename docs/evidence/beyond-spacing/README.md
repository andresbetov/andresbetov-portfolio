# Beyond the featured work spacing

The space above and below the “Beyond the featured work” card now matches:
120px on desktop, 96px on tablet, and 80px on mobile. Below, the measurement is
taken from the bottom edge of the last perceptible stacked card (the far
`.beyond-layer` effect), not from the stack container.

Measured at a desktop viewport (1819px):

| Gap                                       | Measured |
| :---------------------------------------- | -------: |
| S&P 500 last card → Beyond card top       |    120px |
| Far Beyond layer bottom → Experience seam |    120px |

`.beyond` now uses `24px / 76px` margins on desktop, `56px / 52px` on tablet,
and `40px / 36px` on mobile. The bottom gap also includes the 4px between the
far layer and the stack bottom plus the 40px Projects section bottom padding;
the top gap includes the S&P 500 bottom padding. No card internals, copy, or
anchors changed.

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

23:05:02 [types] Generated 49ms
23:05:02 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

23:05:05 [types] Generated 47ms
23:05:05 [build] output: "static"
23:05:05 [build] mode: "static"
23:05:05 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
23:05:05 [build] Collecting build info...
23:05:05 [build] ✓ Completed in 66ms.
23:05:05 [build] Building static entrypoints...
23:05:05 [vite] ✓ built in 266ms
23:05:05 [vite] ✓ built in 24ms
23:05:05 [build] Rearranging server assets...

 generating static routes
23:05:05   ├─ /index.html (+22ms)
23:05:05 ✓ Completed in 31ms.

23:05:05 [build] 1 page(s) built in 475ms.
23:05:05 [build] Complete!
```
