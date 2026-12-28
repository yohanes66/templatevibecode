# Sorrel Studio

![Sorrel Studio](cover.jpg)

Responsive company profile template for an interior and hospitality design studio.

| | |
|---|---|
| Live demo | https://yohanesnicksorrel.vercel.app |
| Type | Company profile |
| Stack | TanStack Router, React, Vite, TypeScript, CSS |
| Design | [Figma Community: Sorrel](https://www.figma.com/community/file/1688204741451715618/sorrel-company-profile) (free) |
| Vercel | Project `sorrel-studio`, Root Directory `apps/sorrel-studio` |
| Local port | 3400 |

## Getting Started

Requires Node.js 22.18+ (Node 24 recommended).

```bash
npm ci
npm run dev        # http://127.0.0.1:3400
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check + production build to `dist/` |
| `npm run preview` | Preview the build |
| `npm run check` | Validate content, assets, routes and planner logic |

## Features

- **Before/after hero.** Drag anywhere on the photo, or use the arrow keys. The RevPAR figure follows the slider. Three points on the photo open material cards.
- **Projects with results.** Every project card has its own slider, a headline number and a next-project link. `/projects` adds a sector filter that lives in the URL and a list of selected work.
- **Kaia House Hotel case study.** Photo chapters, six material samples and a floor plan with separate guest and staff routes.
- **Services on a timeline.** Six services drawn across the four project phases.
- **Project planner.** Space, size and state give a starting package, duration and cost. The answer carries over to the contact form.
- **Company pages.** Journal with four articles, contact, press, privacy and 404, plus a four-page company profile PDF (1.4 MB).
- Count-up numbers and image reveals on scroll, all off for `prefers-reduced-motion`.

Routes: `/`, `/projects`, `/projects/$slug`, `/journal`, `/journal/$slug`, `/contact`, `/press`, `/privacy`.

## Editing

| File | Contents |
|---|---|
| `src/content.ts` | Projects, services, packages, planner rules, team, articles, FAQ |
| `src/Home.tsx` | Homepage sections, planner, material points |
| `src/Projects.tsx` | Project cards, index, project pages, Kaia chapters |
| `src/FloorPlan.tsx` | Kaia floor plan (SVG) |
| `src/ui.tsx` | Photo, buttons, before/after slider, count-up |
| `src/App.tsx` | Header, footer, other pages, routes |
| `src/styles.css` | Design tokens, layout, breakpoints, motion |
| `public/images/` | WebP images; `-s` files are the 800px versions for `srcset` |
| `public/fonts/` | Archivo, Geist, and Pinyon Script with their OFL licenses |

To regenerate the PDF after editing its content, install `reportlab` in your Python environment and run `python3 scripts/create-profile.py`.

## Notes

- The photos are AI-generated, including the Kaia House Hotel set. The `*-before.webp` files are before-renovation concepts, not real renovation photos, and are labelled that way on the site. `image-prompts.json` has the prompts for the Teduh, Lantai Tiga and Rumah Kebun before views.
- Planner prices and durations are sample figures. Change them in `models` and `recommend` in `src/content.ts`.
- The contact form only prepares a `mailto:` draft in the visitor's email app. Nothing is sent or stored.
- Company names, metrics, contact details, article bodies, and social links are demo content. Replace them before using this for a real business.
- Four projects have their own page. The other names on `/projects` are text-only sample entries.
- `vercel.json` adds SPA rewrites for project and article deep links.

## QA

[`docs/design-qa.md`](docs/design-qa.md)
