# Mira

![Mira](cover.jpg)

Landing page and app demo for Mira, a fictional AI dating coach. Visitors try the product on the page: ask about a dry reply, swipe a match, set the tone, plan the date and debrief it.

| | |
|---|---|
| Live demo | [yohanesnickmiradating.vercel.app](https://yohanesnickmiradating.vercel.app) |
| Type | Landing page + app demo |
| Stack | TanStack Router, React, Vite, TypeScript, CSS, GSAP, Phosphor Icons |
| Design | Coming soon |
| Vercel | Project `mira-dating`, Root Directory `apps/mira-dating` |
| Local port | 3500 |

## Getting Started

Requires Node.js 22.18+ (Node 24 recommended).

```bash
npm ci
npm run dev        # http://127.0.0.1:3500
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check + production build to `dist/` |
| `npm run preview` | Preview the build |

## Features

- **Playable hero.** Ask Mira about a two-word reply, move the tone slider, then send the draft. The answer depends on the tone you picked.
- **Four playable chapters.** Swipe a daily list, rewrite one message in five tones, build a date from a vibe and a budget, and answer a one-question debrief.
- **Privacy you can see.** Small demos show what Mira reads, what waits for your tap, and what gets wiped, with a note about the person on the other side of the chat.
- **App demo (`/app`).** Ask Mira, Discover with a match moment, and Chats.
- **Motion.** The headline rises word by word, sections fade up, and the hero lights drift. A pause button stops the hero, and everything is off for `prefers-reduced-motion`.
- **Accessible controls.** Everything draggable also has buttons, sliders work from the keyboard, and focus moves on after each step.

Routes: `/`, `/app`.

## Editing

| File | Contents |
|---|---|
| `src/content.ts` | All copy, demo chats, profiles, date plans and canned replies |
| `src/App.tsx` | Landing sections, `/app` page, routes |
| `src/playable.tsx` | Hero chat, swipe deck, tone card, plan builder, debrief |
| `src/screens.tsx` | App screens (Discover, Ask Mira, Chats) and the phone frame |
| `src/chat.tsx` | Typing indicator and timers |
| `src/motion.ts` | Every GSAP animation and ScrollTrigger |
| `src/styles.css` | Design tokens, layout, breakpoints |
| `public/images/` | WebP photos and illustrations |
| `public/fonts/` | Geist with its OFL license |

## Notes

- All photos and illustrations are AI-generated and show fictional people. `image-prompts.json` has the prompts for the original set.
- The chat uses canned replies (`replies` in `src/content.ts`). Nothing is sent anywhere.
- The stories, names and prices are demo content. The page makes no claims about ratings or user counts; add them only with a source.

## QA

[`docs/design-qa.md`](docs/design-qa.md)
