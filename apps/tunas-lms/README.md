# Tunas

![Tunas](cover.jpg)

A learning app for primary school that plays like a game: follow Piko through three worlds, answer short questions, collect stars and fill Piko's bag. The app speaks Bahasa Indonesia. For anyone building a course or practice app for children, or looking for a worked example made with ready-made components.

| | |
|---|---|
| Live demo | https://tunas-lms.vercel.app |
| Type | Learning app |
| Stack | React 19, TypeScript, Vite, TanStack Router, plain CSS, Lucide |
| Components | 16 from [Pages & Parts](https://pagesandparts.web.id) |
| Vercel | Project `tunas-lms`, Root Directory `apps/tunas-lms` |
| Local port | 3700 |

## Getting Started

Requires Node.js 22.18 or newer (the check runs TypeScript directly).

```bash
npx degit yohanes66/templatevibecode/apps/tunas-lms tunas
cd tunas
npm ci
npm run dev        # http://127.0.0.1:3700
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check and production build |
| `npm run preview` | Preview the build |
| `npm run check` | Tests that every question can be answered and every picture exists |

## How it works

- **One path.** Three worlds with three levels and a chest each. The next level bounces, tap it and start.
- **Six kinds of questions.** Choose, build a sentence, match pairs, slide to a number, put in order, and swipe true or false. 36 questions in all.
- **Room for mistakes.** The first miss only asks to look again. The second one shows the answer and why. There are no lives and no clock, and a finished level always counts.
- **Rewards.** Stars open treasures, a finished world opens its chest, and everything lands in Piko's bag. Three missions a day pay themselves out.
- **Stop any time.** A level continues at the question where you left it.
- **Settings.** Name, class, light or dark, less motion, and a fresh start.

It works with touch, mouse and keyboard (`1` to `4`, `Enter`, arrow keys). `prefers-reduced-motion` is respected.

Links go straight to a screen: `#/`, `#/hadiah`, `#/profil`, `#/komponen`, `#/level/math-2`.

## Components from Pages & Parts

The app lists them at `#/komponen`, each with a copy command, and has a switch that labels them on the screen.

| Component | Where |
|---|---|
| [Setup checklist](https://pagesandparts.web.id/components/setup-list) | Missions of today |
| [Level up](https://pagesandparts.web.id/components/level-bar) | Level, also on the result |
| [Swipe deck](https://pagesandparts.web.id/components/swipe-deck) | True or false |
| [Elastic slider](https://pagesandparts.web.id/components/elastic-slider) | Slide to the answer |
| [Reorder list](https://pagesandparts.web.id/components/reorder-list) | Put in order |
| [Combo counter](https://pagesandparts.web.id/components/combo-counter) | Right answers in a row |
| [Festive button](https://pagesandparts.web.id/components/festive-button) | Start and continue |
| [Loot chest](https://pagesandparts.web.id/components/loot-chest) | The end of every world |
| [Reward track](https://pagesandparts.web.id/components/reward-track) | Treasures for stars |
| [Inventory](https://pagesandparts.web.id/components/inventory-grid) | Piko's bag |
| [Rolling number](https://pagesandparts.web.id/components/rolling-number) | Days in a row |
| [Toast stack](https://pagesandparts.web.id/components/toast-stack) | Finished missions |
| [Activity heatmap](https://pagesandparts.web.id/components/activity-heatmap) | Learning calendar |
| [Theme switch](https://pagesandparts.web.id/components/theme-switch) | Light or dark |
| [Hold to confirm](https://pagesandparts.web.id/components/hold-to-confirm) | Start over |
| [Copy button](https://pagesandparts.web.id/components/copy-button) | The list of components |

They are copies in `src/parts`. The behaviour is the same as in the gallery, the shapes are Tunas's own: the inventory is a stitched bag, the theme switch is the window of Piko's room, the slider is a stone on a path. That all happens in one block of `src/styles.css`. Where the code itself is adapted, the first line of the file says how.

## Editing

| File | Contents |
|---|---|
| `src/content.ts` | Worlds, levels, questions and treasures. No code |
| `src/store.tsx` | Progress, stars, missions and rewards |
| `src/learn.tsx` | The path and the chests |
| `src/lesson.tsx` | The six kinds of questions and the result |
| `src/rewards.tsx`, `src/profile.tsx`, `src/shell.tsx` | The other screens, header and menu |
| `src/styles.css` | The look, including the theme of the components |
| `src/assets` | WebP pictures, named as in `content.ts` |

To change a question, edit it in `content.ts` and run `npm run check`.

## Notes

- Progress is kept in `localStorage`, starting with the sample progress of a made-up child. There is no account, no server and no tracking.
- The questions are examples for about class 3 and 4, not an official curriculum. Add your own content and the privacy rules for children before real use.
- The pictures are AI-generated for this template. Piko is an original character.
- Bricolage Grotesque and Nunito are bundled under the SIL Open Font License, see `public/fonts/OFL.txt`. The code is MIT licensed.

## QA

[`docs/design-qa.md`](docs/design-qa.md)
