# Tricrest design and QA

## Art direction

Sculpted clay characters and places under a layer of printed comic: thick ink `#160b2e`, gold `#ffc21a`, halftone dots and one colour per crest (Blade orange, Guard blue, Spell pink). The clay is the world, the flat comic drawing is what happens in it. Every house has an emblem and a pattern. They are on the costume, the card backs, the intro, the camp and the floor under a fighter who goes all in.

Dela Gothic One is for names, numbers and impact words, Gabarito for everything you read. The gallery components keep their behaviour and get ink lines and hard shadows from `src/styles.css`.

## Motion

A blow is a sequence: cards, verdict, cut-in, squash, lunge with two ghosts, one white frame, drawing and word, knock-back, number. Fighters change pose instead of moving one picture around. An ultimate shows a full page, lands five times and counts the hits. A tap during the show makes it run three times faster. Animation uses transforms and opacity.

With `prefers-reduced-motion` the lunge, ghosts, particles and screen shake are gone. The verdict, panel, drawing and numbers stay for the same time without moving.

## Checked

- `npm run build`, and `npm run check`: rules and balance over thousands of simulated fights. Someone who reads the crests wins 71 to 89% against the other heroes and about 55% against the king. Someone who plays anything wins 61 to 73% and 42 to 47%.
- Title, settings, how to play, components list, choosing, camp, intro, ring, pause, knock-out, result and chest at 1440 × 900, 820 × 1180, 390 × 844 and 844 × 390. No sideways scrolling and no console errors.
- Whole fights by keyboard, by tapping and by dragging with touch, with every card accepted. In Chromium on desktop and phone sizes, and in WebKit at phone size.
- Ultimates from both sides, on desktop and phone.
- Every arena at phone and tablet size: the fighters stand on the floor.

## Known limits

- Tested in emulated phone sizes, not on a physical device.
- Sound needs a first tap or key, because browsers do not start audio by themselves.
- An item you find is kept until you start over. There is no shop and no way to drop one.
