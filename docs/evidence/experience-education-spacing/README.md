# Experience and Education opener-to-card spacing

The gap from the horizontal rule after “INDUSTRY EXPERIENCE” and “ACADEMIC
FOUNDATION” to the content card now matches the established section separation.

Measured at a desktop viewport (1819px), from the 1px rule center to the card
top:

| Section             | Rule center → card | Rule bottom → card |
| :------------------ | -----------------: | -----------------: |
| Industry Experience |              120px |              112px |
| Academic Foundation |              120px |              112px |

The content gap is now `7rem` on desktop, `5.5rem` from 768 to 1199px, and
`4.5rem` below 768 for both sections. That gives 120/96/80px from the rule
center to the card top and 112/88/72px from the rule block bottom.

The change is limited to the `.experience-content` and `.education-content`
gaps; card internals, section backgrounds, anchors, and copy are unchanged.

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

22:58:29 [types] Generated 40ms
22:58:29 [check] Getting diagnostics for Astro files in /home/andres/Projects/andresbetov-portfolio...
Result (51 files):
- 0 errors
- 0 warnings
- 0 hints


> andresbetov-portfolio@0.0.0 build
> astro build

22:58:32 [types] Generated 51ms
22:58:32 [build] output: "static"
22:58:32 [build] mode: "static"
22:58:32 [build] directory: /home/andres/Projects/andresbetov-portfolio/dist/
22:58:32 [build] Collecting build info...
22:58:32 [build] ✓ Completed in 67ms.
22:58:32 [build] Building static entrypoints...
22:58:33 [vite] ✓ built in 235ms
22:58:33 [vite] ✓ built in 22ms
22:58:33 [build] Rearranging server assets...

 generating static routes
22:58:33   ├─ /index.html (+23ms)
22:58:33 ✓ Completed in 34ms.

22:58:33 [build] 1 page(s) built in 440ms.
22:58:33 [build] Complete!
```
