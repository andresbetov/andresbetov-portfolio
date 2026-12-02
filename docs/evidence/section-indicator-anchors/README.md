# Section indicator anchors

The internal section links now target the section indicators (the
“01 — SELECTED WORK” style eyebrow), not the H2 titles.

- Navigation hrefs: `#01-projects`, `#02-experience`, `#03-education`,
  `#04-contact`.
- Each eyebrow has the matching id and `data-nav-focus-target`; the H2 ids
  (`projects-title`, `experience`, `education`, `contact`) remain for
  `aria-labelledby`.
- The footer nav keeps excluding Contact and uses the same hrefs.

## Browser matrix

| Link             | Focused element   |             Target top |
| :--------------- | :---------------- | ---------------------: |
| `#01-projects`   | `P#01-projects`   |                    0px |
| `#02-experience` | `P#02-experience` |                  0.4px |
| `#03-education`  | `P#03-education`  |                    0px |
| `#04-contact`    | `P#04-contact`    | 380.6px (document end) |

The footer `#02-experience` link also focuses `P#02-experience`. The programmatic
focus is on the indicator, with the heading immediately below it; the old H2
ids are untouched.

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

07:55:41 [types] Generated 48ms
07:55:41 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

07:55:44 [types] Generated 50ms
07:55:44 [build] output: "static"
07:55:44 [build] mode: "static"
07:55:44 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
07:55:44 [build] Collecting build info...
07:55:44 [build] ✓ Completed in 68ms.
07:55:44 [build] Building static entrypoints...
07:55:44 [vite] ✓ built in 320ms
07:55:44 [vite] ✓ built in 29ms
07:55:44 [build] Rearranging server assets...

 generating static routes
07:55:44   ├─ /index.html (+24ms)
07:55:44 ✓ Completed in 36ms.

07:55:44 [build] 1 page(s) built in 558ms.
07:55:44 [build] Complete!
```
