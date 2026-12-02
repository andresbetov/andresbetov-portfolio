# Elara ambient glow visibility

The blue ambient glow behind the Elara/Projects grid now uses the same
visibility treatment as the S&P 500 section glow:

- radial gradient from 16% tier color to transparent at 70%
- 4rem blur
- unchanged 40rem × 28.75rem box, position, and z-order behind the grid

The hue stays Elara blue (`--color-tier-edge`); the S&P 500 uses its violet
tier color. Computed styles at the same viewport:

| Glow           | Background image                                      | Filter       | Size      |
| :------------- | :---------------------------------------------------- | :----------- | :-------- |
| Elara/Projects | radial `srgb(0.482 0.608 1 / 0.16)` → transparent 70% | `blur(64px)` | 640 × 460 |
| S&P 500        | radial `srgb(0.722 0.608 1 / 0.16)` → transparent 70% | `blur(64px)` | 640 × 460 |

No horizontal overflow; no markup, anchor, or JS changes.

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

22:33:11 [types] Generated 41ms
22:33:11 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

22:33:14 [types] Generated 44ms
22:33:14 [build] output: "static"
22:33:14 [build] mode: "static"
22:33:14 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
22:33:14 [build] Collecting build info...
22:33:14 [build] ✓ Completed in 62ms.
22:33:14 [build] Building static entrypoints...
22:33:14 [vite] ✓ built in 235ms
22:33:14 [vite] ✓ built in 22ms
22:33:14 [build] Rearranging server assets...

 generating static routes
22:33:14   ├─ /index.html (+19ms)
22:33:14 ✓ Completed in 28ms.

22:33:14 [build] 1 page(s) built in 426ms
22:33:14 [build] Complete!
```
