# Design QA

## Visual direction

Guildhall is an original dark-fantasy companion, rather than a corporate dashboard reskinned as a game. A portrait-driven camp, item paintings, custom skill paintings, cartographic map, and fellowship portraits share pine, ink and bronze tones. Newsreader is reserved for character, world and section titles; Inter handles functional text.

- Art is generated and reviewed for consistency, then cropped to individual items/skills and compressed to WebP. Full character faces and feet are visible in the loadout; overview crops retain the face. The tracked beacon quest has a dedicated location illustration.
- Desktop sidebar collapses to an icon rail on tablets and a bottom tab bar on phones. Dense two-column layouts become single-column; narrow quest cards and skill nodes adapt without horizontal page overflow.
- Equipment has meaningful rarity and selected/equipped states; mobile uses selection + Equip rather than relying on hovering or native HTML drag. Native desktop drag is an additional path.
- All controls use semantic buttons; focus outlines, labels, reduced-motion rules and a visible status message are included.

## Regression

Run `npm run build`, start `npm run preview` in one terminal, then `npm run qa` (Chromium) or `ENGINE=webkit npm run qa` with Playwright browsers installed. Screenshots go in ignored `output/`.

The script exercises all five routes at widths 320, 390, 768, 1024 and 1440, checks missing images and viewport overflow, then exercises repeatable equip/unequip, inventory search, touch item selection on narrow screens, desktop drag in Chromium, skill unlock, quest objective progression and one-time claim, quest tracking, party invite/remove, persisted state after reload and healing. Both Chromium and Linux WebKit were used; physical iPad/iPhone/Android hardware was not available.

This is a static companion prototype. Quest objectives model progress rather than performing online gameplay. Equipping changes statistics, not the illustrative character portrait. No API, database, login or payment is involved.
