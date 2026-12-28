// The page copy quotes these totals ("9 of 15", "33 to 60"). If the sample answers change, this fails first.
import assert from 'node:assert/strict'
import { changes, platforms, questions, shareOfVoice, status, answer, trend, verdict, visibility } from '../src/data/visibility.ts'

assert.deepEqual(visibility(), { named: 9, total: 15, score: 60 })
assert.equal(visibility('last').score, 53)
assert.deepEqual(platforms.map((p) => visibility('this', p.id).score), [80, 60, 40])
assert.deepEqual(platforms.map((p) => visibility('last', p.id).score), [80, 40, 40])
assert.deepEqual(shareOfVoice().map((b) => `${b.name} ${b.share}`), ['PureGuard 35', 'Soapify 26', 'Lathera 24', 'Cleanly 15'])
assert.deepEqual(shareOfVoice('last').map((b) => `${b.name} ${b.share}`), ['PureGuard 35', 'Lathera 26', 'Soapify 24', 'Cleanly 15'])
assert.deepEqual(trend.Soapify, [33, 33, 40, 47, 53, 60])
assert.deepEqual(trend.PureGuard, [80, 80, 80, 73, 80, 80])
assert.equal(changes.this.reduce((n, c) => n + c.points, 0), 7)
assert.equal(changes.last.reduce((n, c) => n + c.points, 0), trend.Soapify[4] - trend.Soapify[3])
assert.ok(platforms.every((p) => status(answer(3, p.id)) === 'missing'), 'the problem section says 0 of 3 mention Soapify')
assert.ok(questions.every((_, q) => platforms.every((p) => !verdict(answer(q, p.id)).includes('undefined'))))
console.log('Sample data is consistent.')
