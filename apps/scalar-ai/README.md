# Scalar.ai

![Scalar.ai](cover.jpg)

SaaS landing page for Scalar.ai, an AI visibility platform that helps brands show up in search engines, generative AI answers, and answer engines (SEO, GEO, AEO).

| | |
|---|---|
| Live demo | https://yohanesnickscalar.vercel.app |
| Type | SaaS marketing website |
| Stack | TanStack Start (React 19, SSR), Vite, TypeScript, plain CSS |
| Design | [Figma Community: Scalar](https://www.figma.com/community/file/1688200935581515789/scalar-a-saas-landing-page-concept-for-an-ai-visibility-platform-that-helps-brandsaas-landing-page) (free) |
| Vercel | Project `scalar.ai`, Root Directory `apps/scalar-ai` |
| Local port | 3000 |

## Getting Started

```bash
npm ci
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build (Nitro output in `.output/`) |
| `npm run preview` | Preview the build |
| `npm run check` | Checks the sample data: every score, matrix cell and chart point agree |
| `npm run generate-routes` | Regenerate `src/routeTree.gen.ts` |

## Features

- **Working product demo.** The hero is a real simulator: pick ChatGPT, Gemini or Claude, pick a question, and the answer, sources and visibility score change with it.
- **One dataset.** The hero, answer matrix, share of voice, case study chart and dashboard all read `src/data/visibility.ts`. Change an answer there and every number follows.
- **Interactive features.** Answer matrix with a dialog per cell, citation trace that links claims to sources, share of voice by week, and a six-week trend chart.
- **Dashboard.** `/dashboard` has overview, questions, sources, competitors and settings views, with a period switch.
- **Image-led.** Canyon photography with a text pattern behind the hero, problem, case study and closing sections.
- **Accessible.** Keyboard-friendly tabs and dialogs. `prefers-reduced-motion` turns off all animation.

Section order (`src/routes/index.tsx`): `Hero` → `Problem` → `Features` → `CaseStudy` → `Pricing` → `Reviews` → `Cta` → `Footer`.

Routes: `/`, `/dashboard`, `/case-study`.

## Editing

| File | Contents |
|---|---|
| `src/data/visibility.ts` | Brands, questions, answers, sources and weeks behind every number |
| `src/data/content.ts` | Repeated copy: pricing, plan features, reviews, social links |
| `src/sections/` | One file per section; one-off copy (headings, hero) lives here |
| `src/components/` | `Simulator`, `Matrix`, `CitationTrace`, `ShareOfVoice`, `TrendChart`, `Answer`, `Score`, `Header`, `Logo` |
| `src/lib/motion.ts` | Reveal on scroll and pointer tracking |
| `src/routes/` | `__root` (head/meta), `index`, `dashboard` and `case-study` |
| `src/styles/global.css` | All styling |
| `public/` | `icons/`, `images/` and `logos/` |

`src/routeTree.gen.ts` is generated. Don't edit it by hand.

## Notes

- All brands, answers and scores are sample data. The page does not call any AI service, and the brand form only opens the sample dashboard.
- Icons: Phosphor Icons plus SVGs exported from Figma. Fonts: Inter 3.19 (`@fontsource`) and Satoshi (Fontshare).
- The Vercel framework preset is set in `vercel.json` (`tanstack-start`).
- Vercel blocks deploys when `@tanstack/react-start` has a known vulnerability. If a deploy fails with "Vulnerable TanStack Start package", run `npm update @tanstack/react-start @tanstack/react-router`.

## QA

[`docs/design-qa.md`](docs/design-qa.md)
