# Portfolio Construction Engine tech stack on tablet

The Portfolio Construction Engine stack now matches Elara and the S&P 500 on
tablet: cells keep their natural width, stay grouped at the left of the pill,
and the remaining pill width stays empty. Previously the five cells were
stretched across the full pill.

The cell padding is reduced to 10px between 768px and 1199px so the longer
Portfolio labels still fit inside the 630px pill at the 768px boundary. The
1200px–1439px layout keeps the distributed cells, and the mobile two-column
grid is unchanged.

Measured:

| Viewport | Pill width | Cells total | Empty pill space |
| :------- | ---------: | ----------: | ---------------: |
| 768px    |      630px |     607.2px |           22.8px |
| 1024px   |      886px |     607.2px |          278.8px |

`scrollWidth` stays at the viewport width at both sizes. The 1200px and 1366px
checks keep `flex: 1 1 auto` and distribute the cells as before; the mobile
grid stays at two 152px columns.

## Screenshots

- `before-1024.png` — cells distributed across the full pill.
- `after-1024.png` — cells grouped at the left with the remaining space empty.
- `after-768.png` — tablet boundary, with all five labels fitting inside 630px.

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

15:04:57 [types] Generated 87ms
15:04:57 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

15:05:03 [types] Generated 92ms
15:05:03 [build] output: "static"
15:05:03 [build] mode: "static"
15:05:03 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
15:05:03 [build] Collecting build info...
15:05:03 [build] ✓ Completed in 123ms.
15:05:03 [build] Building static entrypoints...
15:05:03 [vite] ✓ built in 383ms
15:05:03 [vite] ✓ built in 39ms
15:05:03 [build] Rearranging server assets...

 generating static routes
15:05:03   ├─ /index.html (+38ms)
15:05:03 ✓ Completed in 54ms.

15:05:03 [build] 1 page(s) built in 723ms
15:05:03 [build] Complete!
```
