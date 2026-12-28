# Design QA

Checked against the Maren v2 desktop and mobile frames in Chromium and WebKit.

## Checks passed

- `npm run check`: bag recovery, shade finder rules, catalog links, set prices, reviews and images.
- `npm run build`: type check and production build.
- `scripts/check-browser.js`: every skin tone and its suggested shade, arrow keys, fast carousel clicks, saved result, shade links, bag stepper and toast, category filters with the Back button, and all 32 internal pages.
- Eight pages at 14 widths from 320 to 1920px: no horizontal overflow, clipped text, text under 13px, or tap targets under 24px.
- Reduced motion: all content is visible and no animation is left running.
- Images for a full scroll of the homepage: about 1.0 MB on desktop and 0.9 MB on mobile.

## Not checked

Firefox, screen readers and physical devices.

## Browser check

With `npm run dev` running, from this app folder:

```sh
npx --yes --package @playwright/cli playwright-cli -s=check open http://127.0.0.1:3200 --browser=chrome
npx --yes --package @playwright/cli playwright-cli -s=check run-code --filename=scripts/check-browser.js
npx --yes --package @playwright/cli playwright-cli -s=check close
```

Repeat with `--browser=webkit` for Safari's engine.
