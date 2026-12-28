# Design QA

Checked against the Sorrel v2 desktop and mobile frames in Chromium and WebKit.

## Checks passed

- `npm run check`: images, fonts, PDF, routes, project counts, planner results, email encoding and count-up.
- `npm run build`: type check and production build.
- `scripts/check-browser.js`: slider by mouse and keyboard, material points, planner to contact form, exclusive FAQ, sector filter, next-project links, mobile menu, and scroll to a section.
- Ten pages at 15 widths from 320 to 1920px: no horizontal overflow, clipped text, text under 14px, or tap targets under 24px.
- The hero fits a 1440 × 900 screen, including the RevPAR card.
- Reduced motion: all content and final numbers are visible, and no animation is left running.

## Not checked

Firefox, screen readers and physical devices.

## Browser check

With `npm run dev` running, from this app folder:

```sh
npx --yes --package @playwright/cli playwright-cli -s=check open http://127.0.0.1:3400 --browser=chrome
npx --yes --package @playwright/cli playwright-cli -s=check run-code --filename=scripts/check-browser.js
npx --yes --package @playwright/cli playwright-cli -s=check close
```

Repeat with `--browser=webkit` for Safari's engine.
