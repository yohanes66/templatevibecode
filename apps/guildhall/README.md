# Guildhall

![Guildhall RPG companion](cover.jpg)

A colorful sky-island RPG companion for managing an original adventurer, assembling a loadout, building skills, tracking quests and recruiting a party.

| | |
|---|---|
| Live demo | Review pending; Pages & Parts publication is not yet approved |
| Type | Game companion dashboard |
| Stack | React 19, TypeScript, Vite, CSS, Lucide |
| Design | Original illustration assets, bespoke visual system, self-hosted fonts |
| Vercel | Root Directory `apps/guildhall`; Vite preset, `npm run build`, output `dist` |
| Local port | 3800 |

## Getting Started

Requires Node.js 22.12+ (Node.js 24 recommended).

```bash
npm ci
npm run dev        # http://127.0.0.1:3800
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check and production build |
| `npm run preview` | Preview the build |

## Features

- Camp overview with health, XP, live loadout stats, tracked quest, stash and party.
- Equipment: pick or drag gear into compatible slots; equip/unequip updates character stats. Tap/select and Equip work without drag on touch.
- Filter, search and sort inventory; consume tonics to restore health.
- Skill tree with prerequisites, spendable points and locked/learned states.
- Illustrated world map with quest journal, tracking, objectives, XP and one-time gold rewards.
- Recruit and remove companions; the main character remains party leader.
- Browser-local progress across reloads and explicit reset; no backend or third-party requests.
- Responsive navigation and layouts, keyboard-operable controls, reduced-motion support.

Routes: `/#camp`, `/#loadout`, `/#skills`, `/#quests`, `/#party`. Hash navigation also works under a nested static preview path.

## Editing

| File | Contents |
|---|---|
| `src/content.ts` | Items, slots, quests, skill definitions, party data |
| `src/main.tsx` | Application state, components, interactions |
| `src/styles.css` | Responsive design, typography, visual tokens and animation |
| `public/art/` | Original generated character, region, gear, skill, festival scenery and party illustrations, optimized WebP |

## Notes

- Fictional game companion with local deterministic demo data; no real game account or online play. The portrait is illustrative (equipping changes stats/slots, not the rendered character costume). Quest completion is simulated.
- Original artwork was generated for this template, selected and cropped into optimized individual assets; no external game branding or third-party imagery.
- Inter and Bricolage Grotesque are OFL fonts bundled by Fontsource. Source code is MIT licensed.
- Includes no services, API keys or network dependencies after the page is served.

## QA

See [design QA](docs/design-qa.md).

To run the browser regression script, start the app in one terminal, then run `npx playwright install chromium webkit` and `npm run qa` in another. Set `ENGINE=webkit` for the WebKit run, or `PREVIEW_URL` to use an existing hosted build.
