# QA results

Measured on 23 December 2026, on the production build served under `/Flowworks/`, the same path as on GitHub Pages.

| Check | Result |
|---|---|
| `npm run typecheck` | No errors |
| `npm run lint` (with accessibility rules) | No errors |
| `npm test` | 24 of 24 passed |
| `npm run qa:flow` | 20 of 20 passed: form errors, full 12-second run, unclear message, skip, tabs by keyboard, calculator, copy, FAQ, reduced motion |
| axe, after a finished run, 1280 and 360 px | No violations |
| `npm run qa:shots` at 360, 768, 1280, 1920 px | No sideways overflow, no console errors, every title revealed |

## Lighthouse (mobile preset, median of 5 runs)
| Performance | Accessibility | Best practices | SEO |
|---|---|---|---|
| 100 | 100 | 100 | 100 |

First and largest contentful paint 0.9 s, blocking time 0 ms, layout shift 0, 250 KiB in total.

## Published site
https://georgemahari.github.io/Flowworks/, checked on 23 December 2026: `qa:flow` 20 of 20 passed, no overflow or console errors at the four widths. Lighthouse mobile, median of 3 runs: 99, 100, 100, 100.

To repeat it, set `SITE` to the address before running a `qa:` script.

## Found in the screenshots and fixed
- Selected states and the summary bar were black: Tailwind reads `bg-current` as `currentColor`. The colour is now called `signal`.
- Section titles could stay hidden after a fast scroll.
- Two "Sound familiar?" scenes overlapped on desktop.
- The tick touched the title in the simulator nodes on desktop.
- Header and hero were not aligned with the sections below.

## Not tested
- Safari, Firefox and physical phones. All checks ran in Chrome on Windows.
- A real screen reader.
