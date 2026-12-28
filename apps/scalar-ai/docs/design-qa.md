# Scalar.ai design QA

Version 2, December 2026. Reference: the v2 desktop, dashboard and mobile frames in Figma.

## What was checked

| Check | Result |
|---|---|
| Side-by-side with the Figma frames at 1440px and 390px | Layout, type and imagery match, apart from the deviations below |
| Horizontal overflow and clipped controls at 320, 390, 768, 1024, 1280, 1440 and 1920px on `/`, `/dashboard`, `/case-study` | None |
| Simulator, answer matrix, dialog focus return, citation trace, chart hover, yearly pricing, brand form, dashboard views, mobile menu | Pass |
| `npm run check`: scores, matrix cells and weekly change come from the same data | Pass |
| `prefers-reduced-motion` | All content visible, no animation |
| Browser console | No errors |

Not checked: screen readers, and measured colour contrast.

## Deviations from Figma

- The share of voice card has a Last week / This week switch.
- The brand field says "Your brand name" so it fits on small phones.
- `/case-study` has no Figma frame. It is built from the page's own components.

## Motion

| Interaction | Motion |
|---|---|
| Platform or question change | Score counts to its new value, answer fades in |
| Citation hover | The line between a claim and its source lights up |
| Scroll | Sections reveal once |
| Reduced motion | All of the above is off |
