# Mobile footer email

Mobile-only footer email update: the address is larger, the email link and its
underline span the full content width, and the external-link icon sits at the
right end of that line. Tablet and desktop are unchanged.

The label is sized from the available link width (`100cqi` minus the 1.5rem
icon and 0.5rem gap, divided by the measured 11.4em address width) with a
1.75rem cap. The link is now `inline-size: 100%` and the label keeps `flex: 1`,
which pushes the icon to the right edge.

| Viewport | Before                          | After                          |
| :------: | :------------------------------ | :----------------------------- |
|   1440   | `footer-email-before-1440.webp` | `footer-email-after-1440.webp` |
|   768    | `footer-email-before-768.webp`  | `footer-email-after-768.webp`  |
|   390    | `footer-email-before-390.webp`  | `footer-email-after-390.webp`  |
|   375    | `footer-email-before-375.webp`  | `footer-email-after-375.webp`  |
|   320    | `footer-email-before-320.webp`  | `footer-email-after-320.webp`  |

## Measurements

| Viewport | Font before -> after | Link before -> after | Icon right | Underline |
| :------: | :------------------- | :------------------- | ---------: | :-------- |
|   390    | 26 -> 27.8947px      | 326.58 -> 350px      |        370 | full      |
|   375    | 25.125 -> 26.5789px  | 316.48 -> 335px      |        355 | full      |
|   320    | 21.44 -> 21.7544px   | 274.89 -> 280px      |        300 | full      |
|   768    | 44px unchanged       | 688px unchanged      |        728 | unchanged |
|   1440   | 44px unchanged       | 579.38px unchanged   |     699.38 | unchanged |

No horizontal overflow at 320, 360, 375, 390, 430, 767, 768, 1024, 1199, 1200,
or 1440 (`documentElement.scrollWidth === innerWidth`). No markup or JS
changes.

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

22:21:28 [types] Generated 46ms
22:21:28 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

22:21:31 [types] Generated 49ms
22:21:31 [build] output: "static"
22:21:31 [build] mode: "static"
22:21:31 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
22:21:31 [build] Collecting build info...
22:21:31 [build] ✓ Completed in 70ms.
22:21:31 [build] Building static entrypoints...
22:21:31 [vite] ✓ built in 252ms
22:21:31 [vite] ✓ built in 24ms
22:21:31 [build] Rearranging server assets...

 generating static routes
22:21:31   ├─ /index.html (+30ms)
22:21:31 ✓ Completed in 39ms.

22:21:31 [build] 1 page(s) built in 462ms
22:21:31 [build] Complete!
```
