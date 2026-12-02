# Hero particle field width

The hero star/particle field spans the 1440px page composition plus one full
composition width on each side. That keeps the ambient field across wide
viewports without repeating stars endlessly when zoomed far out.

`.page-atmosphere-particles` is now 270rem (3 × 90rem) wide, centered on the
composition with its central tile aligned to the 1440px canvas. The 1440px
particle image repeats across that area and tiles vertically, fading into the
Featured area at the same height. Below 1440px the visible crop is unchanged.

Measured at a 5200px viewport:

| State  | Particle layer        | Screen coverage |
| :----- | :-------------------- | :-------------- |
| Before | 1440px wide, centered | 1880–3320px     |
| After  | 4320px wide, centered | 440–4760px      |

The extension is 1440px (100% of the composition width) on each side. At a
1819px viewport the layer spans −1250px to 3070px, so it fills the screen; at
extreme zoom-out it still stops at the extended bounds. The layer does not add
horizontal scroll (`scrollWidth` stays at the viewport width). At 1440px and
390px the rendering is unchanged.

## Screenshots

- `before-5200.png` — particles limited to the 1440px composition.
- `after-5200.png` — particles extended 100% of the composition width per side.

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

12:04:53 [types] Generated 101ms
12:04:53 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

12:04:59 [types] Generated 105ms
12:04:59 [build] output: "static"
12:04:59 [build] mode: "static"
12:04:59 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
12:04:59 [build] Collecting build info...
12:04:59 [build] ✓ Completed in 138ms.
12:04:59 [build] Building static entrypoints...
12:05:00 [vite] ✓ built in 426ms
12:05:00 [vite] ✓ built in 43ms
12:05:00 [build] Rearranging server assets...

 generating static routes
12:05:00   ├─ /index.html (+42ms)
12:05:00 ✓ Completed in 62ms.

12:05:00 [build] ✓ Completed in 648ms.
12:05:00 [build] 1 page(s) built in 798ms
12:05:00 [build] Complete!
```
