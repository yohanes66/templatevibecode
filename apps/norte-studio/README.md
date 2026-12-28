# Norte Studio

![Norte Studio](cover.jpg)

Editorial landing page for a fashion, beauty & lifestyle studio, with a gallery for each of its four disciplines.

| | |
|---|---|
| Live demo | https://yohanesnicknorte.vercel.app |
| Type | Editorial agency landing page |
| Stack | TanStack Router, React 19, Vite 8, TypeScript, CSS |
| Design | [Figma Community: Norte](https://www.figma.com/community/file/1688202903613718549/norte-fashion-agency-landing-page) (free) |
| Vercel | Project `norte`, Root Directory `apps/norte-studio` |
| Local port | 3300 (QA: 3301) |

## Getting Started

```bash
npm ci
npm run dev        # http://127.0.0.1:3300
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check + production build to `dist/` |
| `npm run preview` | Preview the build |
| `npm run check` | Starts a QA server on port 3301 and runs browser checks through Playwright CLI (needs Node 24+, Chromium, and npm network access on the first run) |

## Features

- **Wordmark to logo.** The full-width NORTE shrinks into the top bar as you scroll.
- **Five chapters.** The bar shows the current chapter and how far along you are.
- **Services.** A photo follows the cursor over each name. Click to open its gallery. On touch screens it is an accordion.
- **Grid and list.** Two ways to browse the work, with photos and names that move between them.
- **Photo to page.** A case photo grows into the case study cover with the View Transitions API.
- **Case studies.** Aurora Skin is a full case study. The other five have a summary and a photo gallery.
- **Accessible.** Real buttons and dialogs, visible focus, and a version of every effect for `prefers-reduced-motion`.

Routes: `/`, `/work`, `/work/$slug`.

## Editing

| File | Contents |
|---|---|
| `src/content.ts` | All copy, services, cases, programs and policies |
| `src/App.tsx` | Pages, sections and routes |
| `src/parts.tsx` | Top bar, wordmark, dialog, cursor photo, gallery, footer |
| `src/styles.css` | Layout, typography, breakpoints, motion |
| `public/` | Photography and fonts |

To add a case, add an entry to `cases` in `src/content.ts`. Give it `sections` for a full story or `gallery` for a short one.

## Notes

- Brands, people, results and addresses are sample content.
- Photos are WebP under 200 KB each. The whole `public/` folder is about 3 MB.
- All three font families are self-hosted with their OFL licenses.
- Contact links use `mailto:`. Social links go to each platform's home page.

## QA

[`docs/design-qa.md`](docs/design-qa.md): what was checked, and the motion spec.
