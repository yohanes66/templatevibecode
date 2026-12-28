# Maren

![Maren](cover.jpg)

Responsive beauty storefront with a shade finder, filters and a bag that persists in the browser.

| | |
|---|---|
| Live demo | https://yohanesnickmarenbotanical.vercel.app |
| Type | E-commerce storefront |
| Stack | TanStack Router, React, Vite, TypeScript, CSS, Phosphor Icons |
| Design | [Figma Community: Maren](https://www.figma.com/community/file/1688265085265846630/maren-beauty-landing-page) (free) |
| Vercel | Project `marenbotanical`, Root Directory `apps/maren-botanical` |
| Local port | 3200 |

## Getting Started

Requires Node.js 22.18+.

```bash
npm ci
npm run dev        # http://127.0.0.1:3200
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check + production build to `dist/` |
| `npm run preview` | Preview the build |
| `npm run check` | Validate catalog, shade finder, reviews, assets and bag logic |

## Features

- **Shade finder.** Pick a skin tone and a finish, see the five Cloud Tint shades on that skin, and get a suggested shade. The result is saved and reused on the product page.
- **Shop.** Category filters live in the URL, and each shade of Cloud Tint has its own link.
- **Product pages.** Texture and usage photos, key facts, what each set saves, and reviews.
- **Bag.** Add buttons turn into a stepper in place. A toast opens the bag, which shows progress to free shipping. Contents are saved in `localStorage`, and damaged or retired entries are dropped.
- **Homepage.** Weekend Glow Kit campaign, skin and body blocks, sets carousel, reviews, rewards and refills.
- **Dialogs.** Search, bag and menu return focus to the button that opened them.
- Animation is off for `prefers-reduced-motion`.

Routes: `/`, `/shop`, `/products/$slug`, `/journal`, `/journal/$slug`, `/info/$topic`.

## Editing

| File | Contents |
|---|---|
| `src/Beauty.tsx` | Homepage sections, sets carousel, reviews, footer |
| `src/ShadeFinder.tsx` | Shade finder |
| `src/shop.tsx` | Product cards, images, swatches, bag buttons |
| `src/App.tsx` | Header, dialogs, bag, shop, product, journal and info pages, routes |
| `src/content.ts` | Products, prices, shades, skin tones, reviews, articles |
| `src/styles.css` | Layout, typography, breakpoints, motion |
| `public/images/` | WebP images; `-s` files are the 640px versions for `srcset` |
| `public/fonts/` | Jost and Instrument Serif with their licenses |

## Notes

- Checkout, accounts, and newsletter sending are demo flows. No payment or personal data is sent.
- Product, skin and texture photos are AI-generated. Prices, reviews, ratings and rewards are sample content.
- The shade suggestions are sample rules, not real colour matching. Change them in `tones` in `src/content.ts`.

## QA

[`docs/design-qa.md`](docs/design-qa.md)
