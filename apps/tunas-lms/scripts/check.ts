// Checks that every question can be answered and that every picture exists. Run with: npm run check
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { lessons, lessonsOf, subjects, treasures } from '../src/content.ts'

const picture = (name: string) => assert(existsSync(new URL(`../src/assets/${name}.webp`, import.meta.url)), `no picture ${name}`)
const same = (a: string[], b: string[], at: string) => assert.deepEqual([...a].sort(), [...b].sort(), at)

for (const s of subjects) {
  assert.deepEqual(lessonsOf(s.id).map((l) => l.number), [1, 2, 3], s.id)
  assert(treasures.some((t) => t.id === s.prize), s.prize)
  for (const name of [s.helper, s.prop, `scene-${s.id}`, `pattern-${s.id}`]) picture(name)
}
treasures.forEach((t) => picture(t.image))
assert(Math.max(...treasures.map((t) => t.stars)) <= lessons.length * 3, 'a treasure needs more stars than there are')

let count = 0
for (const l of lessons) {
  l.story?.forEach((_, i) => picture(`story-${i + 1}`))
  l.questions.forEach((q, i) => {
    const at = `${l.id}, question ${i + 1}`; count++
    if (q.type === 'choice') assert(q.options[q.answer] && new Set(q.options).size === q.options.length, at)
    if (q.type === 'order') same(q.words, q.answer, at)
    if (q.type === 'match') assert(new Set(q.pairs.flat()).size === q.pairs.length * 2, at)
    if (q.type === 'slide') assert(q.min < q.answer && q.answer <= q.max, at)
    if (q.type === 'sort') { same(q.items.map((x) => x.id), q.answer, at); assert.notDeepEqual(q.items.map((x) => x.id), q.answer, `${at} is already in order`); q.items.forEach((x) => x.image && picture(x.image)) }
    if (q.type === 'swipe') { q.cards.forEach((c) => picture(c.image)); assert(q.cards.some((c) => c.right) && q.cards.some((c) => !c.right), at) }
  })
}
console.log(`${lessons.length} lessons, ${count} questions, all fine`)
