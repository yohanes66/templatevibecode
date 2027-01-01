// Run with `npm run check`. Tests the rules, then plays a few thousand duels to see if the game is fair.
import assert from "node:assert/strict";
import { arenas, heroes, ladder, playable, rules } from "../src/content.ts";
import { begin, clash, compare, enter, next, odds, over, use } from "../src/rules.ts";

let seed = 7;
const random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const side = (hero, items = [], extra = 0) => enter(hero, items, extra, random);
const play = (crest, power = 10, all = false) => ({ card: { crest, power }, all });
const duel = (me, foe, mine, theirs, plan = {}) => {
  const d = begin(me, foe, 0, 0, random);
  const card = (c, uid) => ({ id: uid, name: uid, copies: 1, sound: "", uid, ...c });
  return { ...d, me: { ...d.me, hand: [card(mine, "m"), ...d.me.hand.slice(1)] }, foe: { ...d.foe, hand: [card(theirs, "t"), ...d.foe.hand.slice(1)] }, plan: { uid: "t", all: false, ...plan } };
};

for (const h of Object.values(heroes)) assert.equal(h.skills.reduce((n, k) => n + k.copies, 0), 12, `${h.name} needs 12 cards`);

// The triangle, both ways round.
const a = side("bram"), b = side("wren");
for (const [win, lose] of [["blade", "spell"], ["spell", "guard"], ["guard", "blade"]]) {
  assert.equal(compare(a, play(win), b, play(lose)).winner, "a");
  assert.equal(compare(a, play(lose), b, play(win)).winner, "b");
}
// The same crest: only the difference gets through.
assert.deepEqual(compare(a, play("blade", 15), b, play("blade", 9)), { winner: "a", same: true, damage: 6, echo: 0 });
assert.equal(compare(a, play("blade"), b, play("blade")).winner, "tie");
assert.equal(compare(side("odile"), play("spell", 2), b, play("spell", 20)).winner, "a");
// Items and ultimates.
assert.equal(compare(side("bram", ["sword"]), play("blade", 10), b, play("spell")).damage, 13);
assert.equal(compare(side("bram", ["bow"]), play("blade", 10, true), b, play("spell")).damage, 27);
assert.equal(compare(a, play("blade", 10, true), b, play("guard")).echo, 5);
assert.equal(side("bram", ["gem"]).charge, 2);

{ // Armour soaks it up first, then health.
  const { duel: d, report } = clash(duel(a, { ...b, armor: 4 }, { crest: "blade", power: 10 }, { crest: "spell", power: 10 }), "m", false);
  assert.equal(report.blow.blocked, 4); assert.equal(d.foe.hp, b.max - 6); assert.equal(d.foe.armor, 0);
  assert.equal(d.me.charge, 1); assert.equal(d.foe.charge, 1); assert.equal(d.me.hand.length, 3);
  assert.equal(next(d, random).me.hand.length, rules.hand);
}
{ // Fire lasts as long as the card says, and an ultimate empties the meter.
  let { duel: d } = clash(duel({ ...a, charge: 4 }, b, { crest: "spell", power: 5, effect: { kind: "burn", amount: 2 } }, { crest: "guard", power: 10 }), "m", true);
  assert.equal(d.foe.hp, b.max - 10 - rules.burn); assert.equal(d.foe.burn, 1); assert.equal(d.me.charge, 1);
}
{ // Once means once.
  const hurt = duel({ ...side("bram", ["potion"]), hp: 10 }, b, { crest: "blade", power: 1 }, { crest: "blade", power: 1 });
  const once = use(hurt, "potion", random);
  assert.equal(once.me.hp, 26); assert.equal(use(once, "potion", random), once); assert.equal(use(hurt, "key", random), hurt);
}
{ // Facing three of a kind, the best answer is mostly the crest that beats it.
  const hand = (...crests) => crests.map((crest, i) => ({ crest, power: 11, uid: `${i}` }));
  const mix = odds({ ...a, hand: hand("blade", "guard", "spell", "blade") }, false, { ...b, hand: hand("spell", "spell", "spell", "blade") });
  assert.ok(mix[0] + mix[3] > 0.5, `mix ${mix}`);
  assert.ok(Math.abs(mix.reduce((x, y) => x + y) - 1) < 1e-9);
}

// Two players: one that never looks, one that answers the crests that are on show.
const styles = {
  careless: (d) => d.me.hand[Math.floor(random() * d.me.hand.length)].uid,
  tactical: (d) => {
    const seen = d.peek ? d.foe.hand.filter((c) => c.uid === d.plan.uid) : d.foe.hand.slice(0, rules.hand - d.hidden);
    const all = d.me.charge >= rules.charge;
    const score = d.me.hand.map((card) => seen.reduce((sum, c) => { const r = compare(d.me, { card, all }, d.foe, { card: { crest: c.crest, power: 11 }, all: d.plan.all }); return sum + (r.winner === "a" ? r.damage : -r.damage); }, 0) + random() * 6);
    return d.me.hand[score.indexOf(Math.max(...score))].uid;
  },
};
const games = 400, table = [];
for (const [style, pick] of Object.entries(styles)) for (const hero of playable) ladder(hero).forEach((rival, step) => {
  let won = 0, rounds = 0;
  for (let g = 0; g < games; g++) {
    const kit = [heroes[hero].gift, "potion", ...["boots", "gem"].slice(0, step)].slice(0, rules.carry);
    let d = begin(side(hero, kit, step * rules.hpPerLevel), side(rival, arenas[step].kit), arenas[step].hidden, arenas[step].calm, random);
    while (!over(d)) {
      if (d.me.hp < d.me.max - 20) d = use(d, "potion", random);
      d = clash(d, pick(d), d.me.charge >= rules.charge).duel;
      assert.ok(d.me.hp >= 0 && d.foe.hp >= 0 && d.me.hp <= d.me.max);
      if (!over(d)) d = next(d, random);
      assert.ok(d.round < 60, "a duel should end");
    }
    won += over(d) === "won"; rounds += d.round;
  }
  table.push({ style, hero, rival, won: `${Math.round((won / games) * 100)}%`, rounds: +(rounds / games).toFixed(1) });
});
console.table(table);
const rate = (style, rival) => { const rows = table.filter((r) => r.style === style && (!rival || r.rival === rival)); return rows.reduce((s, r) => s + parseInt(r.won), 0) / rows.length; };
assert.ok(rate("tactical") > rate("careless") + 8, "looking at the crests has to pay off");
assert.ok(rate("tactical", "tatter") > 35 && rate("tactical", "tatter") < 75, "the last fight is hard but possible");
console.log("Rules hold.");
