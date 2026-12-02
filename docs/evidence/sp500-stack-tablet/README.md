# S&P 500 tech stack on tablet

On tablet the S&P 500 tech stack now matches Elara: the cells keep their
natural width, stay grouped at the left of the pill, and the remaining pill
width stays empty. Previously the five cells were stretched across the full
width with `flex: 1 1 auto`.

The tablet override (`768px–1199px`) no longer changes the cell flex or
padding. The pill itself still fills the row, exactly like Elara's tablet
stack. The 1200px–1439px and mobile layouts are unchanged.

Measured:

| Viewport | Pill width | Cells total | Empty pill space |
| :------- | ---------: | ----------: | ---------------: |
| 768px    |      630px |     515.2px |          114.8px |
| 1024px   |      886px |     515.2px |          370.8px |

At 1024px Elara's four cells total 491.4px inside the same 886px pill, so both
projects now use the same compact, left-aligned stack. `scrollWidth` stays at
the viewport width at both sizes.

## Screenshots

- `before-1024.png` — cells distributed across the full pill.
- `after-1024.png` — cells grouped at the left with the remaining space empty.
- `after-768.png` — tablet boundary, where the compact cells still fit.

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

14:59:18 [types] Generated 87ms
14:59:18 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

14:59:24 [types] Generated 98ms
14:59:24 [build] output: "static"
14:59:24 [build] mode: "static"
14:59:24 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
14:59:24 [build] Collecting build info...
14:59:24 [build] ✓ Completed in 131ms.
14:59:24 [build] Building static entrypoints...
14:59:25 [vite] ✓ built in 467ms
14:59:25 [vite] ✓ built in 50ms
14:59:25 [build] Rearranging server assets...

 generating static routes
14:59:25   ├─ /index.html (+42ms)
14:59:25 ✓ Completed in 60ms.

14:59:25 [build] 1 page(s) built in 837ms
14:59:25 [build] Complete!
```
