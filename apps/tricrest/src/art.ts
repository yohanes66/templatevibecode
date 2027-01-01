import type { CSSProperties } from "react";
import { heroes, type HeroId, type ItemId } from "./content.ts";

const files = import.meta.glob<string>("./assets/**/*.webp", { eager: true, query: "?url", import: "default" });
const at = (path: string) => files[`./assets/${path}.webp`] ?? "";

export type Pose = "stance" | "blade" | "guard" | "spell" | "hurt" | "win";
export const poses: Pose[] = ["stance", "blade", "guard", "spell", "hurt", "win"];
export const art = {
  fighter: (hero: HeroId, pose: Pose) => at(`fighters/${hero}-${pose}`),
  face: (hero: HeroId) => at(`fighters/${hero}-face`),
  emblem: (hero: HeroId) => at(`houses/${hero}-emblem`),
  pattern: (hero: HeroId) => at(`houses/${hero}-pattern`),
  card: (skill: string) => at(`cards/${skill}`),
  crest: (crest: string) => at(`cards/crest-${crest}`),
  /** A hit, by crest, or by fighter for the last hit of an ultimate. */
  fx: (name: string) => at(`fx/${name}`),
  ultimate: (hero: HeroId) => at(`fx/ult-${hero}`),
  item: (item: ItemId) => at(`items/${item}`),
  bot: (pose: string) => at(`bot/bot-${pose}`),
  arena: (id: string) => at(`arenas/${id}`),
  logo: at("logo"),
  chest: [at("chest-closed"), at("chest-open")] as const,
};

/** The colour and the pattern of a fighter's house, for `var(--hero)` and `var(--pattern)` in the styles. */
export const house = (hero: HeroId) => ({ "--hero": heroes[hero].color, "--pattern": `url("${art.pattern(hero)}")` }) as CSSProperties;

/** Fetches the pictures of a fight before it starts, so no pose appears late. */
export const preload = (fighters: HeroId[], arena: string) =>
  Promise.all([art.arena(arena), ...["blade", "guard", "spell"].map(art.fx), ...fighters.flatMap((h) => [art.ultimate(h), art.fx(h), art.emblem(h), ...poses.map((p) => art.fighter(h, p))])].map((src) => {
    const img = new Image();
    img.src = src;
    return img.decode().catch(() => undefined);
  }));
