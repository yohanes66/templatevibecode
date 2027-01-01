# Tunas design and QA

## Direction

- One clay world: Piko, scenes, patterns, treasures and even the menu icons share the same material. Each subject has its own colour, scene and pattern, and the lesson keeps them.
- The path is the home screen. Home, map, missions and collection used to be four screens with the same things, now there are three: learn, rewards, profile.
- Same behaviour, own shapes: the gallery components are a starting point and are redrawn in the material of this world.
- Festive on purpose: patterns, bunting, rays and confetti. The loud moments come after an answer, a finished level and a chest, never while a child is thinking.
- Kind to mistakes: retry first, explain after, no hearts and no countdown.

## Checked

Built app, Chromium, 1440 × 900, 900 × 1000 and 390 × 844, light and dark, no console errors and no sideways scrolling.

- Six levels played to the end, with every kind of question, wrong answers once and twice, and the numbers on the result compared with the stored progress.
- Chest, treasures, bag, missions, streak and levels. Locked levels and old links lead back to the path.
- Dragging a card, dragging a row, a wrong pair, leaving and coming back in the middle of a level.
- Keyboard only: start, choose, check, continue.
- Name, theme, less motion, hold to start over, and the labels of the components.
- `npm run check` for the content.
- Safari's engine (WebKit): the same six levels.

## Not checked

- A real phone or tablet, and a screen reader read aloud.
- Children. The questions and words deserve a test with the age they are meant for.
