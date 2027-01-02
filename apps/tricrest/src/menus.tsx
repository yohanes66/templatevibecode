// Everything around a fight: title, choosing a fighter, camp and the result.
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { art, house } from "./art.ts";
import { arenas, beats, crestInfo, heroes, items, ladder, playable, rules, type Crest, type HeroId, type ItemId } from "./content.ts";
import { Fighter } from "./fighter.tsx";
import type { Outcome } from "./ring.tsx";
import { sfx } from "./sound.ts";
import type { Save } from "./store.ts";
import { effectText, Medal, Part } from "./ui.tsx";
import { FestiveButton } from "./parts/festive-button.tsx";
import { InventoryGrid } from "./parts/inventory-grid.tsx";
import { LevelBar } from "./parts/level-bar.tsx";
import { LootChest } from "./parts/loot-chest.tsx";
import { SlantPanels } from "./parts/slant-panels.tsx";

/** Arrow keys walk through the menu, like with a controller. */
const walk = (e: KeyboardEvent<HTMLElement>) => {
  const by = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (!by) return;
  e.preventDefault();
  const list = [...e.currentTarget.querySelectorAll<HTMLElement>("button")];
  const at = list.indexOf(document.activeElement as HTMLElement);
  list[(at + by + list.length) % list.length].focus();
  sfx("hover");
};

export function Title({ save, onPlay, onNew, onHelp, onSettings, onParts }: { save: Save; onPlay: () => void; onNew: () => void; onHelp: () => void; onSettings: () => void; onParts: () => void }) {
  const act = (fn: () => void) => () => { sfx("press"); fn(); };
  const again = save.hero && { hero: heroes[save.hero], rival: heroes[ladder(save.hero)[save.step]] };
  return (
    <main className="title">
      <img className="arena" src={art.arena("meadow")} alt="" />
      <Fighter hero={save.hero ?? "bram"} side="me" act="idle" pose="stance" />
      <Fighter hero={save.hero ? ladder(save.hero)[save.step] : "tatter"} side="foe" act="idle" pose="stance" />
      <div className="title-mid">
        <h1><img src={art.logo} alt="Tricrest" /></h1>
        <nav aria-label="Main menu" onKeyDown={walk}>
          <FestiveButton onClick={act(again ? onPlay : onNew)}>{again ? "Continue" : "Start"}</FestiveButton>
          {again && <p className="title-save">{again.hero.name}, next up {again.rival.name}</p>}
          {again && <button type="button" className="slab" onClick={act(onNew)}>New fighter</button>}
          <button type="button" className="slab" onClick={act(onHelp)}>How to play</button>
          <button type="button" className="slab" onClick={act(onSettings)}>Settings</button>
        </nav>
      </div>
      <button type="button" className="title-made" onClick={act(onParts)}>Built with Pages & Parts</button>
    </main>
  );
}

const looks: Record<string, { color: string; pattern: "rays" | "dots" | "rings" }> = {
  bram: { color: "#ff3d7f", pattern: "rays" }, wren: { color: "#ffb400", pattern: "dots" }, odile: { color: "#3a3aff", pattern: "rings" },
};
export function Select({ onPick, onBack }: { onPick: (id: HeroId) => void; onBack: () => void }) {
  const [on, setOn] = useState<HeroId | null>(null);
  const h = on && heroes[on];
  const footer = useRef<HTMLElement>(null);
  // The footer can wrap differently for each hero, font size and viewport.
  // Reserve its actual space instead of letting it cover the fighter's label.
  useLayoutEffect(() => {
    const el = footer.current;
    if (!el) return;
    const screen = el.parentElement!;
    const reserve = () => {
      const css = getComputedStyle(el);
      const gap = 2.2 * parseFloat(css.fontSize); // includes the overhanging emblem
      screen.style.setProperty("--footer-space", `${Math.ceil(el.offsetHeight + parseFloat(css.bottom) + gap)}px`);
    };
    reserve();
    const observer = new ResizeObserver(reserve);
    observer.observe(el);
    window.addEventListener("resize", reserve);
    return () => { observer.disconnect(); window.removeEventListener("resize", reserve); };
  }, [on]);
  return (
    <main className="select" style={Object.fromEntries(playable.map((id, i) => [`--house-${i + 1}`, `url("${art.pattern(id)}")`]))}>
      <Part slug="slant-panels">
        <SlantPanels label="Choose your fighter" hover={false} grow={1.7} slant={6} onOpen={(i) => { sfx("whoosh", 0.6); setOn(playable[i]); }}
          panels={playable.map((id) => ({ name: heroes[id].name, role: heroes[id].role, note: heroes[id].note, image: art.fighter(id, id === on ? "win" : "stance"), ...looks[id] }))} />
      </Part>
      <header><button type="button" className="round" aria-label="Back to the menu" onClick={() => { sfx("press"); onBack(); }}><ArrowLeft /></button><h1>Choose your fighter</h1></header>
      <footer ref={footer} data-on={!!h || undefined}>
        {h ? (
          <>
            <div className="select-info" key={h.id}>
              <img className="emblem" src={art.emblem(h.id)} alt="" />
              <p><b>{h.trait.name}</b>{h.trait.text}</p>
              <dl><div><dt>Health</dt><dd>{h.hp}</dd></div>{(["blade", "guard", "spell"] as Crest[]).map((c) => <div key={c}><dt><Medal crest={c} /></dt><dd>{h.skills.filter((k) => k.crest === c).reduce((n, k) => n + k.copies, 0)}</dd></div>)}</dl>
            </div>
            <Part slug="festive-button"><FestiveButton onClick={() => { sfx("press"); onPick(h.id); }}>Fight as {h.name}</FestiveButton></Part>
          </>
        ) : <p className="select-hint">Three fighters, three ways to win. Pick one.</p>}
      </footer>
    </main>
  );
}

export const levelOf = (xp: number) => Math.floor(xp / rules.xpPerLevel) + 1;
export const bonusHp = (xp: number) => (levelOf(xp) - 1) * rules.hpPerLevel;
export const rivalHp = (crowns: number) => crowns * 10;

export function Camp({ save, onBag, onFight, onBack }: { save: Save & { hero: HeroId }; onBag: (bag: ItemId[]) => void; onFight: () => void; onBack: () => void }) {
  const me = heroes[save.hero], road = ladder(save.hero), arena = arenas[save.step], rival = heroes[road[save.step]];
  const carried = save.bag.slice(0, rules.carry);
  const plus = (id: ItemId) => (carried.includes(id) ? 3 : 0);
  const stats: [string, number, number][] = [["Health", me.hp + bonusHp(save.xp), bonusHp(save.xp)], ["Blade", plus("sword"), plus("sword")], ["Guard", plus("shield"), plus("shield")], ["Spell", plus("scroll"), plus("scroll")], ["Sparks", carried.includes("gem") ? 2 : 0, carried.includes("gem") ? 2 : 0]];
  // The part keeps its own slots after this, so it only gets the order you came in with.
  const [start] = useState(save.bag);
  return (
    <main className="camp">
      <img className="arena" src={art.arena(arena.id)} alt="" />
      <header>
        <button type="button" className="round" aria-label="Back to the menu" onClick={() => { sfx("press"); onBack(); }}><ArrowLeft /></button>
        <ol className="road" aria-label="Your rivals">
          {road.map((id, i) => <li key={id} data-state={i < save.step ? "done" : i === save.step ? "now" : "next"}><img src={art.face(id)} alt={`${heroes[id].name}${i < save.step ? ", beaten" : ""}`} /></li>)}
        </ol>
      </header>

      <section className="rival" aria-label="Next rival">
        <Fighter hero={rival.id} side="foe" act="idle" pose="stance" />
        <div className="rival-card" style={house(rival.id)}>
          <span className="rival-flag"><img className="emblem" src={art.emblem(rival.id)} alt="" /></span>
          <small>{arena.name}</small>
          <h1>{rival.name}</h1>
          <p>{rival.note}</p>
          <ul>
            <li><b>{rival.trait.name}</b>{rival.trait.text}</li>
            {arena.hidden > 0 && rival.id !== "tatter" && <li><b>Careful</b>Keeps {arena.hidden} crest hidden.</li>}
            {arena.kit.length > 0 && <li className="rival-kit"><b>Carries</b>{arena.kit.map((id) => <span key={id}><img src={art.item(id)} alt={items[id].name} title={`${items[id].name}: ${items[id].note}`} />{items[id].note}</span>)}</li>}
          </ul>
        </div>
      </section>

      <section className="pack" aria-label={`${me.name}, your fighter`}>
        <Part slug="level-bar"><LevelBar xp={save.xp} perLevel={rules.xpPerLevel} /></Part>
        <div className="pack-bag">
          <Part slug="inventory-grid">
            <InventoryGrid label="Bag" columns={3} rows={3} items={start.map((id) => ({ ...items[id], image: art.item(id) }))} onChange={(slots) => {
              sfx("play");
              // Empty slots in the top row stay empty in the picture, but the next thing in line moves up when you return.
              onBag(slots.filter((id): id is ItemId => id !== null));
            }} />
          </Part>
          <div className="pack-side" style={house(save.hero)}>
            <p>The top row goes into the ring with you. Drag to swap.</p>
            <img className="emblem" src={art.emblem(save.hero)} alt="" />
            <dl>{stats.map(([name, value, extra]) => <div key={name} data-up={extra > 0 || undefined}><dt>{name}</dt><dd>{name === "Health" ? value : `+${value}`}</dd></div>)}</dl>
          </div>
        </div>
        <details className="deck">
          <summary>Your twelve cards</summary>
          <ul>{me.skills.map((k) => <li key={k.id}><Medal crest={k.crest} /><img src={art.card(k.id)} alt="" /><b>{k.name}</b><span>{k.power}</span><small>{effectText(k.effect)}, {k.copies}×</small></li>)}</ul>
        </details>
        <Part slug="festive-button"><FestiveButton color="#ff6a2b" textColor="#160b2e" onClick={() => { sfx("ultimate", 0.6); onFight(); }}>Fight {rival.name}</FestiveButton></Part>
      </section>
    </main>
  );
}

const won = (health: number) => (health === 1 ? "Spotless" : health > 0.6 ? "Clear win" : health > 0.25 ? "Well fought" : "By a hair");

export function Result({ hero, rival, arena, out, xpBefore, xpAfter, loot, crowned, onNext, onMenu }: { hero: HeroId; rival: HeroId; arena: string; out: Outcome; xpBefore: number; xpAfter: number; loot: ItemId | null; crowned: boolean; onNext: () => void; onMenu: () => void }) {
  const [xp, setXp] = useState(xpBefore);
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    head.current?.focus({ preventScroll: true });
    sfx(out.won ? "win" : "lose");
    const timer = setTimeout(() => setXp(xpAfter), 900);
    return () => clearTimeout(timer);
  }, []);
  const worst = (["blade", "guard", "spell"] as Crest[]).sort((a, b) => (out.taken[b] ?? 0) - (out.taken[a] ?? 0))[0];
  const answer = (Object.keys(beats) as Crest[]).find((c) => beats[c] === worst)!;
  return (
    <main className="result" data-won={out.won || undefined}>
      <img className="arena" src={art.arena(arena)} alt="" />
      <div className="result-who"><Fighter hero={hero} side="me" act={out.won ? "win" : "down"} pose={out.won ? "win" : "hurt"} /></div>
      <section>
        <h1 ref={head} tabIndex={-1}>{crowned ? "The crown is yours" : out.won ? won(out.health) : "Knocked out"}</h1>
        <p>{crowned ? "King Tatter folds. The ladder starts again, and everyone trained while you were busy." : out.won ? `${heroes[rival].name} is down after ${out.rounds} rounds.` : `Most of it came from ${crestInfo[worst].name} cards. ${crestInfo[answer].name} beats ${crestInfo[worst].name}, so save one for when they hold many.`}</p>
        {out.won && loot && <Part slug="loot-chest"><LootChest closed={art.chest[0]} opened={art.chest[1]} rise={9} onOpen={() => sfx("chest")} rewards={[{ name: items[loot].name, rarity: items[loot].note, image: art.item(loot), color: items[loot].color }]} /></Part>}
        <Part slug="level-bar"><LevelBar xp={xp} perLevel={rules.xpPerLevel} onLevel={() => sfx("level")} /></Part>
        <nav>
          <Part slug="festive-button"><FestiveButton onClick={() => { sfx("press"); onNext(); }}>{out.won ? "To the camp" : "Try again"}</FestiveButton></Part>
          <button type="button" className="slab" onClick={() => { sfx("press"); onMenu(); }}>Main menu</button>
        </nav>
      </section>
    </main>
  );
}
