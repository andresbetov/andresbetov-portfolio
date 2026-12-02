# Hero particle field width

The hero star/particle field is now bounded to the 1440px page composition
instead of repeating across the whole viewport. When the page is zoomed out,
stars no longer paint in the empty gutters beyond the composition.

`.page-atmosphere-particles` is now `min(90rem, 100%)` wide and centered, so it
matches the atmosphere glows and orbit canvas. It still repeats vertically
(`repeat-y`) and fades into the Featured area at the same height. Below 1440px
the layer stays full-width and crops the same centered slice as before.

Measured at a 2400px viewport:

| State  | Particle layer        | Screen coverage |
| :----- | :-------------------- | :-------------- |
| Before | 2400px wide, `repeat` | full width      |
| After  | 1440px wide, centered | 480–1920px      |

The atmosphere canvas measures 480–1920px at the same viewport, so both layers
now share the same composition bounds. Mobile and 1440px look unchanged; the
field is only clipped where it previously ran beyond the page composition.

## Screenshots

- `before-2400.png` — particles spread across the full 2400px viewport.
- `after-2400.png` — particles stop at the 1440px composition edges.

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

12:00:02 [types] Generated 91ms
12:00:02 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

12:00:08 [types] Generated 91ms
12:00:08 [build] output: "static"
12:00:08 [build] mode: "static"
12:00:08 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
12:00:08 [build] Collecting build info...
12:00:08 [build] ✓ Completed in 126ms.
12:00:08 [build] Building static entrypoints...
12:00:08 [vite] ✓ built in 439ms
12:00:09 [vite] ✓ built in 42ms
12:00:09 [build] Rearranging server assets...

 generating static routes
12:00:09   ├─ /index.html (+40ms)
12:00:09 ✓ Completed in 60ms.

12:00:09 [build] ✓ Completed in 658ms.
12:00:09 [build] 1 page(s) built in 797ms
12:00:09 [build] Complete!
```
