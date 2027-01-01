// Everything you would want to change: fighters, cards, items and the ladder. No code in here.

export type Crest = "blade" | "guard" | "spell";
export type HeroId = "bram" | "wren" | "odile" | "tatter";
export type ItemId = "sword" | "shield" | "scroll" | "boots" | "bow" | "gem" | "potion" | "key";
export type Effect = { kind: "armor" | "heal" | "burn" | "charge" | "peek"; amount: number };

/** Every crest beats exactly one other: scissors, rock and paper in armour. */
export const beats: Record<Crest, Crest> = { blade: "spell", spell: "guard", guard: "blade" };
export const crestInfo: Record<Crest, { name: string; verb: string; color: string }> = {
  blade: { name: "Blade", verb: "cuts", color: "#ff6a2b" },
  guard: { name: "Guard", verb: "stops", color: "#3d6bff" },
  spell: { name: "Spell", verb: "slips past", color: "#ff4f8b" },
};

export type Skill = {
  /** Also the file name of the picture: src/assets/cards/<id>.webp */
  id: string;
  name: string;
  crest: Crest;
  power: number;
  /** How many of these are in the deck of twelve. */
  copies: number;
  effect?: Effect;
  /** The word in the burst when it lands. */
  sound: string;
};

export type Hero = {
  id: HeroId;
  name: string;
  role: string;
  note: string;
  color: string;
  hp: number;
  trait: { name: string; text: string };
  ultimate: string;
  gift: ItemId;
  skills: Skill[];
};

export const heroes: Record<HeroId, Hero> = {
  bram: {
    id: "bram", name: "Bram", role: "Knight", note: "Has never lost a door he was told to hold.", color: "#2f49e8", hp: 62, gift: "shield",
    trait: { name: "Steadfast", text: "Every Guard that wins leaves 4 extra armour." }, ultimate: "Kingdom come",
    skills: [
      { id: "bram-1", name: "Sunder", crest: "blade", power: 15, copies: 2, sound: "KRAKK" },
      { id: "bram-2", name: "Plume rush", crest: "blade", power: 9, copies: 2, effect: { kind: "charge", amount: 1 }, sound: "SWISH" },
      { id: "bram-3", name: "Hold the line", crest: "guard", power: 8, copies: 3, effect: { kind: "armor", amount: 7 }, sound: "KLONK" },
      { id: "bram-4", name: "Shield bash", crest: "guard", power: 14, copies: 2, sound: "BONK" },
      { id: "bram-5", name: "War horn", crest: "spell", power: 8, copies: 2, effect: { kind: "heal", amount: 7 }, sound: "TOOOT" },
      { id: "bram-6", name: "Oath flare", crest: "spell", power: 11, copies: 1, effect: { kind: "burn", amount: 2 }, sound: "FWOOM" },
    ],
  },
  wren: {
    id: "wren", name: "Wren", role: "Ranger", note: "You will not see her. That is the point.", color: "#17a673", hp: 54, gift: "bow",
    trait: { name: "On a roll", text: "Each win in a row adds 2 power to her next card, up to 6." }, ultimate: "Thousand arrows",
    skills: [
      { id: "wren-1", name: "Split arrow", crest: "blade", power: 15, copies: 2, sound: "THWIP" },
      { id: "wren-2", name: "Fox step", crest: "blade", power: 10, copies: 2, effect: { kind: "charge", amount: 1 }, sound: "ZIP" },
      { id: "wren-3", name: "Hollow log", crest: "guard", power: 9, copies: 2, effect: { kind: "armor", amount: 6 }, sound: "TOK" },
      { id: "wren-4", name: "Bramble coil", crest: "guard", power: 10, copies: 2, effect: { kind: "burn", amount: 2 }, sound: "SNAGG" },
      { id: "wren-5", name: "Hawk eye", crest: "spell", power: 9, copies: 2, effect: { kind: "peek", amount: 1 }, sound: "SKREE" },
      { id: "wren-6", name: "Spore puff", crest: "spell", power: 12, copies: 2, effect: { kind: "burn", amount: 1 }, sound: "POOF" },
    ],
  },
  odile: {
    id: "odile", name: "Odile", role: "Mage", note: "Read every book in the tower, twice.", color: "#8b5cf6", hp: 54, gift: "scroll",
    trait: { name: "Last word", text: "When two Spells meet, hers always wins." }, ultimate: "Falling sky",
    skills: [
      { id: "odile-1", name: "Staff smack", crest: "blade", power: 11, copies: 2, sound: "THUNK" },
      { id: "odile-2", name: "Comet kick", crest: "blade", power: 13, copies: 1, effect: { kind: "burn", amount: 1 }, sound: "KAPOW" },
      { id: "odile-3", name: "Hat trick", crest: "guard", power: 9, copies: 2, effect: { kind: "peek", amount: 1 }, sound: "TADAA" },
      { id: "odile-4", name: "Bubble ward", crest: "guard", power: 9, copies: 2, effect: { kind: "heal", amount: 6 }, sound: "BLOOP" },
      { id: "odile-5", name: "Star sneeze", crest: "spell", power: 16, copies: 3, sound: "ACHOO" },
      { id: "odile-6", name: "Moon needle", crest: "spell", power: 10, copies: 2, effect: { kind: "burn", amount: 2 }, sound: "SHING" },
    ],
  },
  tatter: {
    id: "tatter", name: "King Tatter", role: "The card king", note: "He made the rules. He also folds them.", color: "#e0453a", hp: 78, gift: "gem",
    trait: { name: "Poker face", text: "Two of his crests stay hidden." }, ultimate: "House always wins",
    skills: [
      { id: "tatter-1", name: "Paper cut", crest: "blade", power: 16, copies: 2, sound: "SNIKT" },
      { id: "tatter-2", name: "Royal flush", crest: "blade", power: 11, copies: 2, effect: { kind: "burn", amount: 2 }, sound: "FLAP" },
      { id: "tatter-3", name: "House of cards", crest: "guard", power: 9, copies: 2, effect: { kind: "armor", amount: 7 }, sound: "CLACK" },
      { id: "tatter-4", name: "Crumple wall", crest: "guard", power: 13, copies: 2, sound: "KRUMP" },
      { id: "tatter-5", name: "Loaded dice", crest: "spell", power: 15, copies: 2, sound: "RATTLE" },
      { id: "tatter-6", name: "Ink curse", crest: "spell", power: 10, copies: 2, effect: { kind: "charge", amount: 1 }, sound: "SPLOTCH" },
    ],
  },
};
export const playable: HeroId[] = ["bram", "wren", "odile"];

export type Item = { id: ItemId; name: string; note: string; color: string; use?: string };
export const items: Record<ItemId, Item> = {
  sword: { id: "sword", name: "Tidebreaker", note: "Blade cards +3", color: "#ff6a2b" },
  shield: { id: "shield", name: "Round oak", note: "Guard cards +3", color: "#3d6bff" },
  scroll: { id: "scroll", name: "Old map", note: "Spell cards +3", color: "#ff4f8b" },
  boots: { id: "boots", name: "Quiet boots", note: "+4 when crests match", color: "#ffc21a" },
  bow: { id: "bow", name: "Long shot", note: "First hit +7", color: "#17a673" },
  gem: { id: "gem", name: "Heart of Oma", note: "Start with 2 sparks", color: "#5fd6ac" },
  potion: { id: "potion", name: "Night bottle", note: "Once: heal 16", color: "#ff7fb0", use: "Drink, heals 16" },
  key: { id: "key", name: "Cellar key", note: "Once: new hand", color: "#f0b429", use: "Draw a new hand" },
};

export type Arena = { id: string; name: string; /** Crests the rival keeps to itself. */ hidden: number; /** From 0, thinks it through, to 1, plays anything. */ calm: number; /** What the rival carries. */ kit: ItemId[] };
/** The order you meet them in. Your own hero is skipped. */
export const arenas = [
  { id: "meadow", name: "Pennant meadow", hidden: 0, calm: 0.55, kit: [] },
  { id: "tower", name: "Library roof", hidden: 1, calm: 0.25, kit: ["boots"] },
  { id: "court", name: "The folded court", hidden: 2, calm: 0, kit: ["gem", "sword"] },
] satisfies Arena[];
export const ladder = (me: HeroId): HeroId[] => [...playable.filter((id) => id !== me), "tatter"];

export const rules = { hand: 4, charge: 4, burn: 3, carry: 3, xpPerLevel: 300, hpPerLevel: 3, heal: 16, maxStreak: 3 };
