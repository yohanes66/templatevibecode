# Norte Studio design QA

Version 2, December 2026. Reference: the v2 desktop, Aurora case study and mobile frames in Figma.

## What was checked

| Check | Result |
|---|---|
| Side-by-side with the Figma frames at 1440px and 390px | Layout, type and imagery match, apart from the deviations below |
| Horizontal overflow and clipped controls at 320, 390, 701, 768, 1024, 1280, 1440 and 1920px on all routes | None |
| Wordmark, chapter tracking, service galleries, grid and list, case to case, menu, dialogs, focus return | Pass |
| `prefers-reduced-motion` | All content visible, no animation |
| Browser console | No errors |

`npm run check` repeats most of this in Chromium. Not checked: Safari and Firefox, screen readers, and measured colour contrast.

## Deviations from Figma

- The menu, `/work`, the five short cases, and everything below the services on mobile have no Figma frame. They follow the same rules as the pages that do.
- The cursor photo stays between a row's name and the next column, so it does not cover the name you are reading.

## Motion

| Interaction | Motion | Without support or with reduced motion |
|---|---|---|
| Scroll from the top | NORTE shrinks into the bar logo | The wordmark scrolls away and the logo appears |
| Case photo click | The photo grows into the case cover (View Transitions) | Normal page change |
| Grid / List | Names and photos move to their new places (View Transitions) | Instant change |
| Service or case row hover | The photo follows the cursor, other rows dim | The photo moves without easing. Touch screens use the accordion |
| Opening paragraph | Words ink in while scrolling (CSS `view()` timeline) | Shown in full |
| Backstage and program photos | Slow drift, reveal from the bottom | Still |
