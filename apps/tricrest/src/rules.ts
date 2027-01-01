// The game itself, without a screen. Every function takes a state and gives back a new one.
import { beats, heroes, rules, type Crest, type HeroId, type ItemId, type Skill } from "./content.ts";

export type Card = Skill & { uid: string };
export type Side = {
  hero: HeroId;
  hp: number;
  max: number;
  armor: number;
  /** Rounds left on fire. */
  burn: number;
  charge: number;
  /** Wins in a row. */
  streak: number;
  /** Has hit at least once, for the bow. */
  drawn: boolean;
  items: ItemId[];
  used: ItemId[];
  hand: Card[];
  deck: Card[];
  pile: Card[];
};
export type Duel = {
  round: number;
  me: Side;
  foe: Side;
  /** What the other side has already put down for this round. */
  plan: { uid: string; all: boolean };
  /** You can see that card. */
  peek: boolean;
  /** How many crests the other side keeps to itself, from the right. */
  hidden: number;
  /** 0 thinks it through, 1 just plays something. */
  calm: number;
};
export type Blow = { side: "me" | "foe"; card: Card; damage: number; blocked: number; all: boolean; clean: boolean };
export type Report = {
  mine: Card;
  theirs: Card;
  /** Nobody gets through when the crests and the powers are both the same. */
  result: "me" | "foe" | "tie";
  same: boolean;
  blow?: Blow;
  /** The half hit that an ultimate still lands after it was countered. */
  echo?: Blow;
  burned: { me: number; foe: number };
};
export type Random = () => number;

export const shuffle = <T,>(list: T[], random: Random): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
};
const fill = (s: Side, random: Random): Side => {
  const hand = [...s.hand];
  let { deck, pile } = s;
  while (hand.length < rules.hand) {
    if (!deck.length) { deck = shuffle(pile, random); pile = []; }
    hand.push(deck[0]);
    deck = deck.slice(1);
  }
  return { ...s, hand, deck, pile };
};
export const enter = (hero: HeroId, items: ItemId[], extraHp: number, random: Random): Side => {
  const max = heroes[hero].hp + extraHp;
  const deck = shuffle(heroes[hero].skills.flatMap((k) => Array.from({ length: k.copies }, (_, i) => ({ ...k, uid: `${k.id}-${i}` }))), random);
  return fill({ hero, hp: max, max, armor: 0, burn: 0, charge: items.includes("gem") ? 2 : 0, streak: 0, drawn: false, items, used: [], hand: [], deck, pile: [] }, random);
};

const gear: Partial<Record<ItemId, Crest>> = { sword: "blade", shield: "guard", scroll: "spell" };
/** What is printed on the card once everything you carry is counted. */
export const power = (s: Side, card: Pick<Skill, "crest" | "power">, all = false) => {
  const extra = s.items.reduce((sum, id) => sum + (gear[id] === card.crest ? 3 : 0), 0) + (s.hero === "wren" ? Math.min(s.streak, rules.maxStreak) * 2 : 0);
  return (card.power + extra) * (all ? 2 : 1);
};

type Play = { card: Pick<Skill, "crest" | "power">; all: boolean };
/** Who hits, and how hard, before armour. */
export function compare(a: Side, pa: Play, b: Side, pb: Play): { winner: "a" | "b" | "tie"; same: boolean; damage: number; echo: number } {
  const same = pa.card.crest === pb.card.crest;
  const forA = power(a, pa.card, pa.all), forB = power(b, pb.card, pb.all);
  const first = (s: Side) => (s.items.includes("bow") && !s.drawn ? 7 : 0);
  if (!same) {
    const aWins = beats[pa.card.crest] === pb.card.crest;
    const [win, lose, play, hit] = aWins ? [a, b, pb, forA] : [b, a, pa, forB];
    return { winner: aWins ? "a" : "b", same, damage: hit + first(win), echo: play.all ? Math.round(power(lose, play.card) / 2) : 0 };
  }
  const boots = (s: Side) => (s.items.includes("boots") ? 4 : 0);
  let gap = forA + boots(a) - forB - boots(b);
  const last = (s: Side, other: Side) => pa.card.crest === "spell" && s.hero === "odile" && other.hero !== "odile";
  if (last(a, b)) gap = Math.max(gap, 5);
  if (last(b, a)) gap = Math.min(gap, -5);
  if (!gap) return { winner: "tie", same, damage: 0, echo: 0 };
  return { winner: gap > 0 ? "a" : "b", same, damage: Math.abs(gap) + first(gap > 0 ? a : b), echo: 0 };
}

/**
 * How the other side picks. It knows your crests but not your powers, the same as you know about it.
 * Both sides keep answering each other on paper until the answers settle, which gives the odds no one can exploit.
 */
export function odds(self: Side, all: boolean, against: Side): number[] {
  const mine = self.hand.map((card) => ({ card, all }));
  const yours = against.hand.map((c) => ({ card: { crest: c.crest, power: 11 }, all: false }));
  const worth = mine.map((m) => yours.map((y) => { const r = compare(self, m, against, y); return r.winner === "a" ? r.damage : r.winner === "b" ? r.echo - r.damage : 0; }));
  const mineFor = mine.map(() => 0), yoursFor = yours.map(() => 0), count = mine.map(() => 0);
  for (let i = 0, a = 0; i < 400; i++) {
    count[a]++;
    worth[a].forEach((v, j) => (yoursFor[j] += v));
    const b = yoursFor.indexOf(Math.min(...yoursFor));
    worth.forEach((row, j) => (mineFor[j] += row[b]));
    a = mineFor.indexOf(Math.max(...mineFor));
  }
  return count.map((n) => n / 400);
}
const choose = (self: Side, against: Side, calm: number, random: Random): Duel["plan"] => {
  const all = self.charge >= rules.charge && random() < 0.6;
  const chance = odds(self, all, against).map((p) => p * (1 - calm) + calm / self.hand.length);
  let at = random();
  const i = chance.findIndex((p) => (at -= p) < 0);
  return { uid: self.hand[i < 0 ? 0 : i].uid, all };
};

export const begin = (me: Side, foe: Side, hidden: number, calm: number, random: Random): Duel => ({ round: 1, me, foe, hidden, calm, peek: false, plan: choose(foe, me, calm, random) });

const hurt = (s: Side, damage: number): [Side, number] => {
  const blocked = Math.min(s.armor, damage);
  return [{ ...s, armor: s.armor - blocked, hp: Math.max(0, s.hp - damage + blocked) }, blocked];
};
const charge = (s: Side, by: number): Side => ({ ...s, charge: Math.min(rules.charge, s.charge + by) });

/** Both cards turn over. The next hand is not dealt yet, `next` does that. */
export function clash(d: Duel, uid: string, all: boolean): { duel: Duel; report: Report } {
  const mine = d.me.hand.find((c) => c.uid === uid)!, theirs = d.foe.hand.find((c) => c.uid === d.plan.uid)!;
  const r = compare(d.me, { card: mine, all }, d.foe, { card: theirs, all: d.plan.all });
  const put = (s: Side, card: Card, spent: boolean): Side => ({ ...s, charge: spent ? 0 : s.charge, hand: s.hand.filter((c) => c !== card), pile: [...s.pile, card] });
  const sides = { me: put(d.me, mine, all), foe: put(d.foe, theirs, d.plan.all) };
  const result = r.winner === "a" ? "me" : r.winner === "b" ? "foe" : "tie";
  const report: Report = { mine, theirs, result, same: r.same, burned: { me: 0, foe: 0 } };
  let peek = false;

  if (result !== "tie") {
    const other = result === "me" ? "foe" : "me";
    const card = result === "me" ? mine : theirs, answer = result === "me" ? theirs : mine;
    const allIn = result === "me" ? all : d.plan.all;
    let win = sides[result], lose = sides[other], blocked: number;
    [lose, blocked] = hurt(lose, r.damage);
    report.blow = { side: result, card, damage: r.damage, blocked, all: allIn, clean: !r.same };
    win = { ...win, drawn: true, streak: win.streak + 1 };
    lose = { ...lose, streak: 0 };
    if (!r.same) {
      const e = card.effect;
      if (e?.kind === "armor") win.armor += e.amount;
      if (e?.kind === "heal") win.hp = Math.min(win.max, win.hp + e.amount);
      if (e?.kind === "burn") lose.burn = Math.max(lose.burn, e.amount);
      if (e?.kind === "peek" && result === "me") peek = true;
      if (win.hero === "bram" && card.crest === "guard") win.armor += 4;
      win = charge(win, 1 + (e?.kind === "charge" ? e.amount : 0));
      lose = charge(lose, 1);
    }
    if (r.echo && lose.hp > 0) {
      [win, blocked] = hurt(win, r.echo);
      report.echo = { side: other, card: answer, damage: r.echo, blocked, all: true, clean: false };
    }
    sides[result] = win;
    sides[other] = lose;
  }
  // Fire goes straight through armour. It can not finish you when the other side is already down.
  for (const key of ["me", "foe"] as const) {
    const s = sides[key];
    if (!s.burn || !sides.me.hp || !sides.foe.hp) continue;
    report.burned[key] = Math.min(s.hp, rules.burn);
    sides[key] = { ...s, burn: s.burn - 1, hp: s.hp - report.burned[key] };
  }
  return { duel: { ...d, ...sides, peek }, report };
}

/** Draw back to a full hand and let the other side choose again. */
export const next = (d: Duel, random: Random): Duel => {
  const me = fill(d.me, random), foe = fill(d.foe, random);
  return { ...d, round: d.round + 1, me, foe, plan: choose(foe, me, d.calm, random) };
};

/** Things from the bag that you use yourself, once per fight. */
export function use(d: Duel, item: ItemId, random: Random): Duel {
  if (!d.me.items.includes(item) || d.me.used.includes(item)) return d;
  const me = { ...d.me, used: [...d.me.used, item] };
  if (item === "potion") me.hp = Math.min(me.max, me.hp + rules.heal);
  if (item === "key") return { ...d, me: fill({ ...me, hand: [], pile: [...me.pile, ...me.hand] }, random) };
  return { ...d, me };
}
/** Out of a knock-out there is always a winner: both down counts for you. */
export const over = (d: Duel): "won" | "lost" | null => (d.foe.hp <= 0 ? "won" : d.me.hp <= 0 ? "lost" : null);
