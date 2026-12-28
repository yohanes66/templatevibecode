# Design QA

Checked against the Mira v2 desktop and mobile frames in Chromium and WebKit.

## Checks passed

- `npm run build`: type check and production build.
- `scripts/check-browser.js` at 1440 and 390px: hero chat by keyboard, mobile menu focus, swipe deck by drag and buttons, tone slider, date planner, debrief, in-page links, and the `/app` demo from rewrite to match.
- `/` and `/app` at 13 widths from 320 to 1920px: no horizontal overflow, clipped text, off-screen text, or text under 12px.
- Reduced motion: all content is visible and no animation keeps running.
- Images for a full scroll of the landing page: about 680 KB on desktop and 470 KB on mobile.
- Every match and chat partner is a woman. The app's user is a man.

## Not checked

Firefox, screen readers and physical devices.

## Browser check

With `npm run dev` running, from this app folder:

```sh
npx --yes --package @playwright/cli playwright-cli -s=check open http://127.0.0.1:3500 --browser=chrome
npx --yes --package @playwright/cli playwright-cli -s=check run-code --filename=scripts/check-browser.js
npx --yes --package @playwright/cli playwright-cli -s=check close
```

Repeat with `--browser=webkit` for Safari's engine.
