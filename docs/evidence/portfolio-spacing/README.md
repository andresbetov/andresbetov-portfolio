# Portfolio to S&P 500 spacing

Removed the Portfolio Construction Engine's 40px bottom padding so the gap
between its final footnote (“Research and education instrument…”) and the
“FEATURED PROJECT · S&P 500 VOLATILITY FORECASTING” line matches the Elara to
Portfolio gap.

Measured at a desktop viewport (1819px):

| Gap                                | To meta line | To visible text |
| :--------------------------------- | -----------: | --------------: |
| Elara cards → Portfolio label      |        120px |           125px |
| Portfolio footnote → S&P 500 label |        120px |           125px |

Composition after the change: 40px next-section margin + 80px next-section top
padding. Tablet keeps both gaps at 96px (40 + 56) and mobile at 80px (40 + 40);
the visible text is 5px lower in each case.

Only `padding-block` on `.portfolio-engine` changed; no markup, anchors, or
other section spacing.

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

22:51:44 [types] Generated 42ms
22:51:44 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

22:51:47 [types] Generated 56ms
22:51:47 [build] output: "static"
22:51:47 [build] mode: "static"
22:51:47 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
22:51:47 [build] Collecting build info...
22:51:47 [build] ✓ Completed in 74ms.
22:51:47 [build] Building static entrypoints...
22:51:47 [vite] ✓ built in 251ms
22:51:47 [vite] ✓ built in 23ms
22:51:47 [build] Rearranging server assets...

 generating static routes
22:51:47   ├─ /index.html (+20ms)
22:51:47 ✓ Completed in 28ms.

22:51:47 [build] 1 page(s) built in 465ms
22:51:47 [build] Complete!
```
