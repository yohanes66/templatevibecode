// The comic layer: cut-ins, hits and big words. The drawings are in src/assets/fx.
import type { CSSProperties } from "react";
import { art, house } from "./art.ts";
import { crestInfo, heroes, type Crest, type HeroId } from "./content.ts";

export type Impact = { id: number; side: "me" | "foe"; crest: Crest; /** Who lands the last hit of an ultimate: it gets a drawing of its own. */ finisher?: HeroId; word?: string; damage: number; blocked: number };

/** Lands on top of whoever gets hit. */
export function Hit({ side, crest, finisher, word, damage, blocked }: Omit<Impact, "id">) {
  return (
    <div className="hit" data-side={side} data-heavy={!!finisher || undefined} data-quick={!word || undefined} style={{ "--crest": crestInfo[crest].color } as CSSProperties} aria-hidden="true">
      <span className="hit-art"><img src={art.fx(finisher ?? crest)} alt="" /></span>
      <span className="hit-bits">{Array.from({ length: finisher ? 18 : 12 }, (_, i) => <i key={i} style={{ "--turn": `${i * 137}deg`, "--far": `${7 + (i % 4) * 2.4}em`, "--size": `${0.5 + (i % 3) * 0.35}em` } as CSSProperties} />)}</span>
      {word && <b className="hit-word">{[...word].map((c, i) => <span key={i} style={{ "--i": i, "--tip": `${((i * 37) % 17) - 8}deg` } as CSSProperties}>{c}</span>)}</b>}
      <span className="hit-number">{blocked > 0 && <small>{blocked} blocked</small>}<b>{damage - blocked > 0 ? `−${damage - blocked}` : "0"}</b></span>
    </div>
  );
}

export type Cut = { hero: HeroId; side: "me" | "foe"; title: string; crest: Crest; all: boolean };

/** A slanted comic panel for a card, a whole page for an ultimate. */
export function CutIn({ hero, side, title, crest, all }: Cut) {
  const h = heroes[hero];
  return (
    <div className="cut" data-side={side} data-all={all || undefined} style={{ ...house(hero), "--crest": crestInfo[crest].color } as CSSProperties} aria-hidden="true">
      <div className="cut-band">
        {all ? <img className="cut-page" src={art.ultimate(hero)} alt="" /> : <>
          <i className="cut-lines" />
          <img className="cut-fx" src={art.fx(crest)} alt="" />
          <img className="cut-who" src={art.fighter(hero, crest)} alt="" />
        </>}
      </div>
      <span className="cut-title"><small>{all ? `${h.name} goes all in` : h.name}</small><b>{title}</b></span>
    </div>
  );
}
