# Design QA

## Visual direction

V2 is built around a vibrant, immersive JRPG companion experience. It intentionally replaces V1’s dark dashboard shell with a top game HUD and slanted active tabs, full-width festival scenery, a cutout character stage, colored gear rarity, constellation masteries, a floating-island map, illustrated quest ticket and role-colored party portraits. A bright warm paper/blue palette supports bold game art without adding gratuitous glow or decoration. Bricolage Grotesque handles headings; Inter handles functional UI.

References reviewed for interaction patterns: Genshin Impact Character Archive (character-centered showcase), Granblue Fantasy: Relink (branching mastery and varied gameplay interfaces), Guild Wars 2 Hero Panel (equipment and stats), Enka.Network and Prydwen (dense character build information). These informed the structure; assets and art direction are original.

- Original regenerated asset set: character cutout, sky-town scene, world map, four portraits, twelve item renders and eight skill icons (all individually optimized as WebP).
- Gear tiles use rarity color, visible equipped/selected states and stat comparison on selecting an unequipped compatible item. Equip triggers a short focused slot flash; reward claim has a distinct nonblocking reward toast.
- Desktop top HUD adapts to a bottom game tab bar on tablets/phones; character art and equipment remain visible.
- Keyboard, reduced motion, local state, and tap-to-equip alternative to native desktop drag remain supported.

## Regression

Run `npm run build`, start `npm run preview` in one terminal, then `npm run qa` (Chromium) or `ENGINE=webkit npm run qa` with Playwright browsers installed. Screenshots go in ignored `output/`.

The script exercises all five routes at widths 320, 390, 768, 1024 and 1440, checks missing images and viewport overflow, then exercises repeatable equip/unequip, inventory search, touch item selection on narrow screens, desktop drag in Chromium, skill unlock, quest objective progression and one-time claim, quest tracking, party invite/remove, persisted state after reload and healing. Both Chromium and Linux WebKit were used; physical iPad/iPhone/Android hardware was not available.

This is a static companion prototype. Quest objectives model progress rather than performing online gameplay. Equipping changes statistics, not the illustrative character portrait. No API, database, login or payment is involved.
