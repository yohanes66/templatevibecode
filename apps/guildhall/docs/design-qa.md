# Design QA — Guildhall Field Atlas

V3 deliberately discards the V2 dashboard composition. The field atlas is a prominent spatial interface, not decoration. A hand-engraved woodblock art direction unifies the world, character, loot, skill emblems and party standards. Alegreya provides the book-like display type, Barlow Condensed is for HUD controls, and Inter is reserved for readable functional descriptions. Vermilion flags, pine-teal ink, brass and cream carry the theme; in-menu iconography is original and functional.

References reviewed: [Genshin Impact Mobile](https://interfaceingame.com/games/genshin-impact-mobile/) (character-first equipment), [Destiny 2](https://interfaceingame.com/games/destiny-2/) (spatial destinations), [Hades](https://interfaceingame.com/games/hades/) (specific choice/reward state), and [Sunderday](https://sunderday.vercel.app/) (worldbuilding shapes UI). None of the referenced assets were copied. Game UI Database was unavailable to the web research tool.

- 34 original WebP assets (atlas, warden, portraits, inventory, mastery and navigation emblems), custom SVG seal symbols.
- Expedition loop: choose region, tactic and visible HP cost. Terrain, equipped stats, skills and companions affect cost; aggressive tactics can earn bonus gold and detours bonus XP. Animate the route, deduct HP, complete an objective, then claim cumulative rewards once. Progress persists.
- Companion standards communicate functional approach perks. Gear comparison, tap/drag equip, search, prerequisites, healing, mobile order focus and reduced motion are retained.
- Local simulation; equipping changes statistics and slots, not the illustrative character costume. No network account or real game backend.

## Regression

Run the production build and `npm run qa` in Chromium, then `ENGINE=webkit npm run qa`. The regression covers each of 5 views at 320, 390, 768, 1024 and 1440 px, images and overflow, desktop drag, touch tap, stats, repeated equip/unequip, skill unlock, expedition tactics and reward claim, tracking, party invite/remove, persistence and healing. Linux WebKit and Chromium, not physical iPad/iPhone/Android.
