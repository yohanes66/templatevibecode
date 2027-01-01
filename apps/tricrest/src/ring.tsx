// One fight. The rules decide everything at once in `clash`, this file shows it beat by beat.
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Pause } from "lucide-react";
import { art, house, preload } from "./art.ts";
import { beats, crestInfo, heroes, items, rules, type Arena, type HeroId, type ItemId } from "./content.ts";
import { begin, clash, enter, next, over, power, use, type Card, type Duel, type Report, type Side } from "./rules.ts";
import { CutIn, Hit, type Cut, type Impact } from "./fx.tsx";
import { Fighter, idle, type Stand } from "./fighter.tsx";
import { music, sfx } from "./sound.ts";
import { calmMotion, type Settings } from "./store.ts";
import { effectText, Medal, Part, Triangle } from "./ui.tsx";
import { CardHand } from "./parts/card-hand.tsx";
import { ComboCounter } from "./parts/combo-counter.tsx";
import { HealthBar } from "./parts/health-bar.tsx";
import { HoldButton } from "./parts/hold-button.tsx";

export type Outcome = { won: boolean; rounds: number; health: number; /** Damage taken per crest, for the advice after a loss. */ taken: Record<string, number> };
type Props = {
  me: HeroId;
  foe: HeroId;
  arena: Arena;
  carried: ItemId[];
  extraHp: number;
  foeHp: number;
  settings: Settings;
  /** A window is open: nothing moves on and no key plays a card. */
  paused: boolean;
  onPause: () => void;
  onEnd: (o: Outcome) => void;
};
type Scene = {
  busy: boolean;
  report?: Report;
  shown: boolean;
  verdict: boolean;
  /** The cards make way for the fighters. */
  fight: boolean;
  me: Stand;
  foe: Stand;
  beat: number;
  cut?: Cut;
  hits: Impact[];
  combo: number;
  note?: { side: "me" | "foe"; text: string };
  end?: "won" | "lost";
  intro: boolean;
};
const still: Scene = { busy: false, shown: false, verdict: false, fight: false, me: idle, foe: idle, beat: 0, hits: [], combo: 0, intro: false };
const other = { me: "foe", foe: "me" } as const;

export function Ring({ me, foe, arena, carried, extraHp, foeHp, settings, paused, onPause, onEnd }: Props) {
  const [duel, setDuel] = useState<Duel>(() => begin(enter(me, carried, extraHp, Math.random), enter(foe, arena.kit, foeHp, Math.random), arena.hidden, arena.calm, Math.random));
  // The bars lag behind the rules until the blow has landed.
  const [view, setView] = useState<{ me: Side; foe: Side }>({ me: duel.me, foe: duel.foe });
  const [scene, setScene] = useState<Scene>({ ...still, busy: true, intro: true });
  const [armed, setArmed] = useState(false);
  const [looked, setLooked] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  const rush = useRef(false);
  const halt = useRef(paused);
  halt.current = paused;
  const keys = useRef(false);
  const taken = useRef<Record<string, number>>({});
  const show = (by: Partial<Scene>) => alive.current && setScene((s) => ({ ...s, ...by }));

  /** Time in the ring. It stands still while paused, and a tap during the show makes it run faster. */
  const wait = (ms: number) => new Promise<void>((done) => {
    let left = ms, last = performance.now();
    const tick = (now: number) => {
      if (!alive.current) return;
      if (!halt.current) left -= (now - last) * (rush.current ? 3 : settings.fast ? 1.8 : 1);
      last = now;
      if (left <= 0) done(); else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const shake = (size: number) => {
    if (!settings.shake || calmMotion()) return;
    world.current?.animate({ translate: [[0, 0], [-1, 0.5], [0.9, -0.6], [-0.6, -0.3], [0.4, 0.3], [0, 0]].map(([x, y]) => `${x * size}px ${y * size}px`) }, { duration: 340, easing: "ease-out" });
  };

  useEffect(() => {
    alive.current = true;
    music(foe === "tatter" ? "boss" : "battle");
    (async () => {
      await preload([me, foe], arena.id);
      await wait(1500);
      sfx("deal");
      show({ busy: false, intro: false });
    })();
    return () => { alive.current = false; };
  }, []);

  const play = async (uid: string) => {
    if (scene.busy || paused) return;
    const all = armed && duel.me.charge >= rules.charge;
    const { duel: after, report } = clash(duel, uid, all);
    const { mine, theirs, result, blow, echo } = report;
    rush.current = false;
    sfx("play");
    setLooked(null);
    show({ busy: true, report });
    await wait(430);
    sfx("flip");
    show({ shown: true });
    await wait(420);
    show({ verdict: true });
    await wait(620);

    show({ verdict: false, fight: true });
    let sides = { me: duel.me, foe: duel.foe };
    /** One fighter hits the other. An ultimate lands five times, and the last one does the most. */
    const strike = async (b: NonNullable<typeof blow>, half = false) => {
      const to = other[b.side], big = b.all && !half, count = big ? 5 : 1;
      const hero = b.side === "me" ? me : foe;
      if (!half) {
        sfx(big ? "ultimate" : "whoosh");
        show({ cut: { hero, side: b.side, title: big ? heroes[hero].ultimate : b.card.name, crest: b.card.crest, all: big } });
        await wait(big ? 1500 : 820);
      }
      show({ cut: undefined, [b.side]: { act: "ready", pose: "stance" } });
      await wait(150);
      const start = sides[to], loss = start.hp - Math.max(0, start.hp - b.damage + b.blocked);
      for (let i = 1; i <= count; i++) {
        const lastOne = i === count, part = lastOne ? 1 : (i / count) * 0.7;
        setScene((s) => ({ ...s, beat: s.beat + 1, [b.side]: { act: "strike", pose: b.card.crest } }));
        await wait(i === 1 ? 110 : 40);
        sides = { ...sides, [to]: { ...start, armor: start.armor - b.blocked, hp: start.hp - Math.round(loss * part) } };
        setView(sides);
        const id = performance.now();
        setScene((s) => ({ ...s, beat: s.beat + 1, combo: big ? i : 0, [to]: { act: "hurt", pose: "hurt" }, hits: [...s.hits.slice(-3), { id, side: to, crest: b.card.crest, word: lastOne ? b.card.sound : undefined, damage: lastOne ? b.damage : Math.round(b.damage * part), blocked: lastOne ? b.blocked : 0, finisher: big && lastOne ? hero : undefined }] }));
        sfx(b.card.crest, lastOne ? 0.8 + b.damage / 20 : 0.7);
        if (lastOne && loss) sfx("hurt", 0.7 + b.damage / 30);
        shake(lastOne ? 5 + b.damage * 0.5 : 5);
        await wait(lastOne ? 720 : 130);
      }
      if (to === "me") taken.current[b.card.crest] = (taken.current[b.card.crest] ?? 0) + loss;
      show({ combo: 0, [b.side]: idle, [to]: sides[to].hp > 0 ? idle : { act: "down", pose: "hurt" } });
    };

    if (!blow) {
      // Both lunge, both bounce.
      setScene((s) => ({ ...s, beat: s.beat + 1, me: { act: "strike", pose: mine.crest }, foe: { act: "strike", pose: theirs.crest } }));
      sfx("clash");
      shake(8);
      await wait(560);
      show({ me: idle, foe: idle });
    } else {
      if (!blow.clean) {
        setScene((s) => ({ ...s, beat: s.beat + 1, me: { act: "strike", pose: mine.crest }, foe: { act: "strike", pose: theirs.crest } }));
        sfx("clash");
        shake(5);
        await wait(380);
        show({ me: idle, foe: idle });
        await wait(120);
      }
      await strike(blow);
      if (blow.clean && blow.card.effect) {
        const kind = blow.card.effect.kind;
        if (kind !== "peek" || result === "me") { sfx(kind === "peek" ? "ready" : kind); show({ note: { side: kind === "burn" ? other[blow.side] : blow.side, text: effectText(blow.card.effect) } }); }
      }
      if (echo) { await wait(200); await strike(echo, true); }
    }
    // Everything else the round did: armour, healing, sparks and fire.
    const gained = after.me.charge === rules.charge && duel.me.charge < rules.charge;
    if (report.burned.me || report.burned.foe) {
      await wait(260);
      sfx("burn");
      for (const s of ["me", "foe"] as const) if (report.burned[s]) show({ note: { side: s, text: `Burn −${report.burned[s]}` } });
    }
    taken.current.burn = (taken.current.burn ?? 0) + report.burned.me;
    if (!alive.current) return;
    setView({ me: after.me, foe: after.foe });
    if (gained) sfx("ready"); else if (after.me.charge > duel.me.charge) sfx("charge");
    const line = report.same ? (result === "tie" ? "Same crest, same power. Nothing gets through." : `Same crest, ${result === "me" ? "you are" : `${heroes[foe].name} is`} stronger.`) : `${crestInfo[(result === "me" ? mine : theirs).crest].name} beats ${crestInfo[(result === "me" ? theirs : mine).crest].name}.`;
    setSaid(`You played ${mine.name}, ${heroes[foe].name} played ${theirs.name}. ${line} ${blow ? `${result === "me" ? heroes[foe].name : "You"} lost ${blow.damage - blow.blocked} health.` : ""} You have ${after.me.hp}, ${heroes[foe].name} has ${after.foe.hp}.`);

    const end = over(after);
    if (end) {
      await wait(260);
      sfx("ko");
      music(null);
      shake(16);
      show({ end, combo: 0, hits: [], [end === "won" ? "foe" : "me"]: { act: "down", pose: "hurt" } });
      await wait(700);
      show({ [end === "won" ? "me" : "foe"]: { act: "win", pose: "win" } });
      await wait(1700);
      if (alive.current) onEnd({ won: end === "won", rounds: after.round, health: after.me.hp / after.me.max, taken: taken.current });
      return;
    }
    await wait(460);
    if (!alive.current) return;
    sfx("deal");
    setArmed(false);
    setDuel(next(after, Math.random));
    setScene((s) => ({ ...still, beat: s.beat }));
  };

  const spend = (id: ItemId) => {
    if (scene.busy || duel.me.used.includes(id)) return;
    const d = use(duel, id, Math.random);
    sfx(id === "potion" ? "heal" : "deal");
    setDuel(d);
    setView({ me: d.me, foe: d.foe });
    setLooked(null);
  };

  const turn = `${duel.round}-${duel.me.used.join()}`;
  const ready = !scene.busy && !paused;
  useEffect(() => {
    if (!ready) return;
    // The card that had the focus is gone, so the keyboard would start at the top of the page again.
    if (keys.current) stage.current?.querySelector<HTMLElement>(".hand > button:enabled")?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.key === "Escape") { e.preventDefault(); onPause(); }
      const card = duel.me.hand[+e.key - 1];
      if (card) { keys.current = true; play(card.uid); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  const cards = useMemo(() => duel.me.hand.map((c) => ({ id: c.uid, name: c.name, power: power(duel.me, c, armed), text: effectText(c.effect), image: art.card(c.id), color: crestInfo[c.crest].color, crest: <Medal crest={c.crest} />, crestName: crestInfo[c.crest].name })), [duel.me, armed]);
  const point = (e: PointerEvent | React.FocusEvent) => setLooked((e.target as HTMLElement).closest<HTMLElement>("[data-card]")?.dataset.card ?? null);
  const mineNow = scene.busy ? undefined : duel.me.hand.find((c) => c.uid === looked);
  const fate = (c: Card) => !mineNow ? undefined : c.crest === mineNow.crest ? "same" : beats[mineNow.crest] === c.crest ? "win" : "lose";
  const openCrests = rules.hand - duel.hidden;
  const planned = duel.foe.hand.find((c) => c.uid === duel.plan.uid)!;
  const faceUp = scene.shown || duel.peek;
  const full = duel.me.charge >= rules.charge;
  const useful = duel.me.items.filter((id) => items[id].use);

  return (
    <main className="ring" ref={stage} data-busy={scene.busy || undefined} data-cut={!!scene.cut || undefined} data-armed={armed || undefined} data-fight={scene.fight || undefined} data-end={scene.end} data-intro={scene.intro || undefined}
      onPointerDown={() => { keys.current = false; if (scene.busy && !scene.end && !scene.intro) rush.current = true; }} onKeyDown={() => { keys.current = true; }}>
      <h1 className="sr">{heroes[me].name} against {heroes[foe].name}, {arena.name}</h1>
      <div className="world" ref={world}>
        <img className="arena" src={art.arena(arena.id)} alt="" />
        <Fighter hero={foe} side="foe" {...scene.foe} beat={scene.beat} armor={view.foe.armor > 0} burning={view.foe.burn > 0} lit={duel.plan.all} />
        <Fighter hero={me} side="me" {...scene.me} beat={scene.beat} armor={view.me.armor > 0} burning={view.me.burn > 0} lit={armed} />
        {scene.hits.map(({ id, ...h }) => <Hit key={id} {...h} />)}
        {scene.note && <span className="note" data-side={scene.note.side} key={`${duel.round}${scene.note.text}`}>{scene.note.text}</span>}
      </div>

      <header className="hud">
        {(["me", "foe"] as const).map((s) => (
          <section key={s} className={`hud-${s}`} aria-label={heroes[s === "me" ? me : foe].name}>
            <img className="emblem" src={art.emblem(s === "me" ? me : foe)} alt="" />
            <Part slug="health-bar"><HealthBar name={heroes[s === "me" ? me : foe].name} value={view[s].hp} max={view[s].max} image={art.face(s === "me" ? me : foe)} /></Part>
            <div className="hud-row">
              <span className="pips" role="img" aria-label={`${view[s].charge} of ${rules.charge} sparks`} data-full={view[s].charge >= rules.charge || undefined}>{Array.from({ length: rules.charge }, (_, i) => <i key={i} data-on={i < view[s].charge || undefined} />)}</span>
              {view[s].armor > 0 && <span className="chip chip-armor" key={`a${view[s].armor}`}>Armour {view[s].armor}</span>}
              {view[s].burn > 0 && <span className="chip chip-burn" key={`b${view[s].burn}`}>Burn {view[s].burn}</span>}
              {s === "foe" && duel.plan.all && !scene.busy && <span className="chip chip-all">All in</span>}
              {s === "me" && me === "wren" && view.me.streak > 0 && <span className="chip chip-roll" key={`s${view.me.streak}`}>Roll +{Math.min(view.me.streak, rules.maxStreak) * 2}</span>}
            </div>
          </section>
        ))}
        <div className="hud-mid">
          <p className="round-no"><small>Round</small><b key={duel.round}>{duel.round}</b></p>
          <button type="button" className="round" aria-label="Pause" onClick={() => { sfx("press"); onPause(); }}><Pause /></button>
        </div>
      </header>

      <section className="holds" aria-label={`Crests ${heroes[foe].name} holds`}>
        <span>{heroes[foe].name.replace(" ", "\u00a0")} holds</span>
        <ul key={duel.round}>
          {duel.foe.hand.map((c, i) => i < openCrests
            ? <li key={c.uid} data-fate={fate(c)} style={{ "--i": i } as CSSProperties}><Medal crest={c.crest} /></li>
            : <li key={c.uid} style={{ "--i": i } as CSSProperties}><Medal crest="hidden" /></li>)}
        </ul>
      </section>

      <div className="table" data-shown={faceUp || undefined} data-peek={(duel.peek && !scene.report) || undefined}>
        <div className="foe-card" key={duel.round}>
          <span className="foe-back" style={house(foe)}><img src={art.emblem(foe)} alt="" /></span>
          <span className="foe-front" style={{ "--card": crestInfo[planned.crest].color } as CSSProperties}>
            {faceUp && <span className="hand-card"><i>{power(duel.foe, planned, duel.plan.all)}</i><span className="hand-crest"><Medal crest={planned.crest} /></span><img src={art.card(planned.id)} alt="" /><b>{planned.name}</b><small>{effectText(planned.effect)}</small></span>}
          </span>
        </div>
      </div>
      {scene.verdict && scene.report && <Verdict report={scene.report} foe={heroes[foe].name} />}

      <div className="deal" onPointerOver={point} onPointerDown={point} onPointerLeave={() => setLooked(null)} onPointerUp={(e) => e.pointerType !== "mouse" && setLooked(null)} onFocus={point} onBlur={() => setLooked(null)}>
        {!scene.intro && <Part slug="card-hand"><CardHand key={turn} cards={cards} onPlay={play} fan={7} lift={1.6} locked={scene.busy || paused} hint="Drop a card here" /></Part>}
      </div>

      <aside className="kit" aria-label="Your bag">
        {useful.map((id) => {
          const spent = duel.me.used.includes(id);
          return <button key={id} type="button" disabled={spent || scene.busy} data-spent={spent || undefined} onClick={() => spend(id)} title={items[id].use}><img src={art.item(id)} alt="" /><span>{items[id].name}<small>{spent ? "Used" : items[id].use}</small></span></button>;
        })}
      </aside>
      <aside className="guide" aria-label="What beats what"><Triangle /></aside>

      <div className="allin" data-full={full || undefined}>
        {armed
          ? <button type="button" className="allin-on" onClick={() => { sfx("press"); setArmed(false); }} disabled={scene.busy}><b>{heroes[me].ultimate}</b><small>Your next card hits twice as hard</small></button>
          : full && <Part slug="hold-to-confirm"><HoldButton key={turn} holding="Keep holding" done="All in!" duration={650} radius={14} onConfirm={() => { if (scene.busy) return; sfx("ready", 1.4); setArmed(true); }}>Hold to go all in</HoldButton></Part>}
      </div>

      {scene.combo > 0 && <Part slug="combo-counter" className="combo-spot"><ComboSpot hits={scene.combo} /></Part>}
      {scene.cut && <CutIn {...scene.cut} />}
      {scene.intro && (
        <div className="versus" aria-hidden="true">
          {[me, foe].map((h) => <section key={h} style={house(h)}><img className="emblem" src={art.emblem(h)} alt="" /><img src={art.fighter(h, "stance")} alt="" /><b>{heroes[h].name}</b></section>)}
          <i>vs</i><small>{arena.name}</small>
        </div>
      )}
      {scene.end && <div className="ko" data-end={scene.end} aria-hidden="true"><b>{scene.end === "won" ? "K.O." : "Down!"}</b></div>}
      <p className="sr" role="status">{said}</p>
    </main>
  );
}

const grades: [number, string, string][] = [[1, "Hit", "#8fd0ff"], [3, "Combo", "#ffc21a"], [5, "All in!", "#ff6a2b"]];
/** The part counts up from its first number, so it has to start at zero. */
function ComboSpot({ hits }: { hits: number }) {
  const [seen, setSeen] = useState(0);
  useEffect(() => setSeen(hits), [hits]);
  return <ComboCounter hits={seen} grades={grades} time={1200} />;
}

function Verdict({ report, foe }: { report: Report; foe: string }) {
  const { result, same, mine, theirs } = report;
  const win = result === "foe" ? theirs : mine, lose = result === "foe" ? mine : theirs;
  return (
    <p className="verdict" data-result={result}>
      <b>{result === "tie" ? "Dead even" : same ? (result === "me" ? "You are stronger" : `${foe} is stronger`) : `${crestInfo[win.crest].name} ${crestInfo[win.crest].verb} ${crestInfo[lose.crest].name}`}</b>
    </p>
  );
}
