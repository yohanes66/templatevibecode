import type { CSSProperties } from "react";
import { art, house, poses, type Pose } from "./art.ts";
import { type HeroId } from "./content.ts";

/** A wide pose is drawn smaller to fit its picture. This makes the heads the same size again. */
const grow: Partial<Record<HeroId, Partial<Record<Pose, number>>>> = {
  bram: { blade: 1.3, hurt: 1.08, win: 1.08 }, wren: { blade: 1.08, hurt: 1.04, win: 1.08 }, odile: { blade: 1.24, hurt: 1.14, spell: 1.08, win: 1.1 },
  tatter: { stance: 1.08, blade: 1.2, guard: 1.1, spell: 1.12, hurt: 1.2, win: 1.14 },
};

/** What the body does. The pose is the picture that goes with it. */
export type Act = "idle" | "ready" | "strike" | "hurt" | "win" | "down";
export type Stand = { act: Act; pose: Pose };
export const idle: Stand = { act: "idle", pose: "stance" };

export function Fighter({ hero, side, act, pose, beat = 0, armor = false, burning = false, lit = false }: { hero: HeroId; side: "me" | "foe"; beat?: number; armor?: boolean; burning?: boolean; lit?: boolean } & Stand) {
  return (
    <div className="fighter" data-side={side} data-act={act} data-armor={armor || undefined} data-burning={burning || undefined} data-lit={lit || undefined} style={house(hero)}>
      <i className="fighter-shadow" />
      {lit && <img className="fighter-seal" src={art.emblem(hero)} alt="" />}
      <div className="fighter-turn">
        {/* Two fading copies follow the lunge. A new beat starts them again. */}
        {act === "strike" && [1, 2].map((i) => <img key={`${beat}-${i}`} className="fighter-ghost" src={art.fighter(hero, pose)} alt="" style={{ "--i": i, scale: grow[hero]?.[pose] } as CSSProperties} />)}
        <div className="fighter-body" key={act === "hurt" ? beat : 0}>
          {poses.map((p) => <img key={p} src={art.fighter(hero, p)} alt="" data-on={p === pose || undefined} draggable={false} style={{ scale: grow[hero]?.[p] }} />)}
        </div>
        {burning && <span className="fighter-fire" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</span>}
        {armor && <i className="fighter-plate" />}
      </div>
    </div>
  );
}
