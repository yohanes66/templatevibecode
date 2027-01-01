import { useEffect, useState } from "react";
import { heroes, items, ladder, playable, type HeroId, type ItemId } from "./content.ts";

export type Settings = { music: number; effects: number; shake: boolean; fast: boolean };
export type Save = {
  hero: HeroId | null;
  /** How many rivals of this climb are beaten. */
  step: number;
  /** How often the whole ladder was climbed. Everyone gets tougher each time. */
  crowns: number;
  xp: number;
  /** In the order of the slots. The first three are carried into the ring. */
  bag: ItemId[];
  taught: boolean;
  settings: Settings;
};

const key = "tricrest-v1";
export const fresh: Save = { hero: null, step: 0, crowns: 0, xp: 0, bag: [], taught: false, settings: { music: 0.5, effects: 0.8, shake: true, fast: false } };
export const starter = (hero: HeroId): ItemId[] => [heroes[hero].gift, "potion", "boots"];

const count = (v: unknown, max: number) => (typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(max, v)) : 0);
/** Reads what an older visit left behind and keeps only what still makes sense. */
function load(): Save {
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? "{}") as Partial<Save>;
    const hero = playable.includes(raw.hero as HeroId) ? raw.hero! : null;
    const bag = [...new Set(Array.isArray(raw.bag) ? raw.bag.filter((id) => id in items) : [])];
    const s: Partial<Settings> = raw.settings ?? {};
    return {
      hero, bag: hero && !bag.length ? starter(hero) : bag,
      step: hero ? Math.floor(count(raw.step, ladder(hero).length - 1)) : 0,
      crowns: Math.floor(count(raw.crowns, 99)), xp: Math.floor(count(raw.xp, 1e6)), taught: raw.taught === true,
      settings: {
        music: s.music === undefined ? fresh.settings.music : count(s.music, 1), effects: s.effects === undefined ? fresh.settings.effects : count(s.effects, 1),
        shake: s.shake !== false, fast: s.fast === true,
      },
    };
  } catch { return fresh; }
}

export function useSave() {
  const [save, setSave] = useState(load);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(save)); } catch { /* Private mode: the game works, it just forgets. */ } }, [save]);
  return [save, (by: Partial<Save>) => setSave((s) => ({ ...s, ...by }))] as const;
}
export const calmMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
