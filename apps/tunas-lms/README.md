# Tunas — Learning Adventure

![Tunas dashboard](cover.jpg)

An original, playful Bahasa Indonesia elementary-school LMS template. Children explore three learning worlds with Piko the explorer, complete age-appropriate exercises, and celebrate learning milestones. The app stores fictional demo progress locally without authentication, analytics, advertising, or network-based student data.

| | |
|---|---|
| Type | Learning management / educational game |
| Live demo | [Pages & Parts preview](https://pagesandparts.yohanesnico50.workers.dev/previews/tunas) |
| Stack | React 19, TypeScript, Vite, TanStack Router, Bricolage Grotesque, Nunito, Lucide |
| Vercel | Project `tunas-lms`, Root Directory `apps/tunas-lms` |
| Local port | 3700 |

## Quick start

Requires Node.js 22+ (tested on Node.js 24).

```bash
npx degit yohanes66/templatevibecode/apps/tunas-lms tunas
cd tunas
npm ci
npm run dev
```

- `npm run build`: type-check and production build.
- `npm run preview`: serve the build on port 3700.

## Learning workflows

- Home: interactive mascot greeting, recommended next lesson, subject cards and a daily mission snapshot.
- Explore: three subject worlds (Mathematics, Indonesian, Science), each with three lessons and a progression path. Each first level is available; later levels unlock after passing the previous lesson.
- Learn: an intro to each topic, **34 original questions**, multiple-choice, sentence-building, and matching exercises, helpful explanations, draft recovery after interruption, and an animated result with stars and XP.
- Missions: three local daily challenges, progress and claimable 15-XP rewards.
- Collection: six achievable badges, learning totals and progress.
- Profile: a fictional display name, grade label, theme and reduced-motion options, demo reset.
- Responsive navigation, keyboard-usable controls, accessible feedback, and optional reduced motion.

The sample curriculum focuses on basic grade 3–4 concepts, not a complete official curriculum. No real student information is required. The class setting is a profile label rather than a claim of comprehensive curriculum coverage.

## Editing

- `src/content.ts`: original subjects, lessons, prompts, options, correct answers and explanations.
- `src/store.tsx`: progress, scores, reward rules, badges and demo persistence.
- `src/pages.tsx`, `src/lesson.tsx`, `src/shell.tsx`: screens and interactions.
- `src/styles.css`: light/dark tokens, spacing, button materials and CSS keyframe motion.
- `src/assets/`: original AI-generated, optimized WebP illustrations (six consistent Piko poses and six subject/reward objects); no third-party branded mascot or protected assets.

Nunito is bundled under SIL Open Font License; see `public/fonts/OFL.txt`. The app code is MIT licensed. Replace fictional data and build appropriate privacy, guardian/teacher controls, curriculum validation, secure storage and authentication before use with real students.

## Deployment

Select Vite and set Vercel's Root Directory to `apps/tunas-lms`, build command `npm run build`, output directory `dist`. Hash routing also supports static subdirectory hosting. The gallery preview in Pages & Parts is a self-contained copy of the production build.
