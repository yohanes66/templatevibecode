# Tricrest

![Tricrest](cover.jpg)

A card duel that plays like a console game: read what your rival holds, pick the card that beats it, and climb to King Tatter. For anyone who wants a game on their site, or a worked example of one built from ready-made components.

| | |
|---|---|
| Live demo | [Pages & Parts preview](https://pagesandparts.web.id/previews/tricrest) |
| Type | Browser game |
| Stack | React 19, TypeScript, Vite, plain CSS, Web Audio |
| Components | 12 from [Pages & Parts](https://pagesandparts.web.id) |
| Vercel | Project `tricrest`, Root Directory `apps/tricrest` |
| Local port | 3800 |

## Getting Started

Requires Node.js 22.18 or newer (the rule check runs TypeScript directly).

```bash
npx degit yohanes66/templatevibecode/apps/tricrest tricrest
cd tricrest
npm ci
npm run dev        # http://127.0.0.1:3800
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check and production build |
| `npm run preview` | Preview the build |
| `npm run check` | Tests the rules and plays thousands of fights to show the balance |

## How it plays

- **Rock, paper, scissors with cards.** Blade cuts Spell, Spell slips past Guard, Guard stops Blade. The winner hits and its effect counts. With the same crest, only the difference in power gets through.
- **Tactics over luck.** Your rival's card lies face down before you choose, and you see the crests still in their hand. Point at a card and every crest shows how it would end.
- **Sparks.** Four sparks and you can go all in: double power, a full-page comic panel and five hits. If it gets countered, half still lands.
- **Three fighters, one king.** Each has twelve cards, a trait, an ultimate, six poses, and a house with its own emblem and pattern.
- **A bag.** Three of eight items come along. They add power, armour, sparks or something to drink.
- **A ladder.** Three rivals, experience, levels and a chest after every win. Beat the king and everyone comes back stronger.
- **Sound.** Music and effects are made in the browser, without audio files. Volume, fight speed and screen shake are in the settings.

It works with mouse, touch (drag a card up or tap it) and keyboard (`1` to `4`, `Esc`), on phones in both directions. `prefers-reduced-motion` keeps every result readable without the movement.

Links go straight to a screen: `#/choose`, `#/camp`, `#/duel`, `#/settings`, `#/parts`.

## Components from Pages & Parts

The title screen has a list with a copy command for each of them, and a switch that labels them while you play.

| Component | Where |
|---|---|
| [Slanted panels](https://pagesandparts.web.id/components/slant-panels) | Choosing your fighter |
| [Festive button](https://pagesandparts.web.id/components/festive-button) | Every big button |
| [Hand of cards](https://pagesandparts.web.id/components/card-hand) | Your hand in the ring |
| [Health bar](https://pagesandparts.web.id/components/health-bar) | Both fighters |
| [Inventory](https://pagesandparts.web.id/components/inventory-grid) | Your bag |
| [Hold to confirm](https://pagesandparts.web.id/components/hold-to-confirm) | Going all in |
| [Combo counter](https://pagesandparts.web.id/components/combo-counter) | Hits of an ultimate |
| [Loot chest](https://pagesandparts.web.id/components/loot-chest) | After a win |
| [Level up](https://pagesandparts.web.id/components/level-bar) | Camp and results |
| [Elastic slider](https://pagesandparts.web.id/components/elastic-slider) | Volume |
| [Bot companion](https://pagesandparts.web.id/components/bot-companion) | How to play |
| [Copy button](https://pagesandparts.web.id/components/copy-button) | The list of components |

They are unchanged copies in `src/parts`, themed from `src/styles.css`. Only `card-hand.tsx` is adapted, and its first lines say how.

## Editing

| File | Contents |
|---|---|
| `src/content.ts` | Fighters, cards, items, arenas and the ladder. No code |
| `src/rules.ts` | How a round is decided, without anything visual |
| `src/ring.tsx` | Shows a fight beat by beat |
| `src/fighter.tsx`, `src/fx.tsx` | Poses, cut-ins and hits |
| `src/menus.tsx`, `src/sheets.tsx` | Title, choosing, camp, result and the windows |
| `src/sound.ts` | Music and effects |
| `src/styles.css` | The look, including the theme of the components |
| `src/assets` | WebP pictures, named after the ids in `content.ts` |

To add a fighter, add an entry to `heroes`, its id to `playable`, and pictures with the same names as the others: six poses, a face, six cards, an emblem, a pattern and two drawings for the ultimate.

## Notes

- Progress is kept in `localStorage`. There is no account, no server and no tracking.
- The pictures are AI-generated for this template. Names and characters are original.
- Dela Gothic One and Gabarito are bundled under the SIL Open Font License, see `public/fonts/OFL.txt`. The code is MIT licensed.

## QA

[`docs/design-qa.md`](docs/design-qa.md)
