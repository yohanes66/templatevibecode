import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { arenas, items, ladder, rules, type HeroId, type ItemId } from "./content.ts";
import { bonusHp, Camp, Result, rivalHp, Select, Title } from "./menus.tsx";
import { Ring, type Outcome } from "./ring.tsx";
import { HelpSheet, PartsSheet, PauseSheet, SettingsSheet } from "./sheets.tsx";
import { music, setVolume, sfx, unlock } from "./sound.ts";
import { fresh, starter, useSave } from "./store.ts";
import "./styles.css";

type Screen = "title" | "select" | "camp" | "ring" | "result";
type Open = "help" | "settings" | "parts" | "pause" | null;
/** Links straight to a screen, like #/camp. */
const links: Record<string, [Screen, Open]> = { "#/": ["title", null], "#/choose": ["select", null], "#/camp": ["camp", null], "#/duel": ["ring", null], "#/settings": ["title", "settings"], "#/parts": ["title", "parts"] };
type Last = { out: Outcome; rival: HeroId; arena: string; before: number; after: number; loot: ItemId | null; crowned: boolean };

function App() {
  const [save, set] = useSave();
  const [screen, setScreen] = useState<Screen>("title");
  const [open, setOpen] = useState<Open>(null);
  const [labels, setLabels] = useState(false);
  const [last, setLast] = useState<Last | null>(null);
  const { settings } = save;

  const hero = useRef(save.hero);
  hero.current = save.hero;
  useEffect(() => {
    const jump = () => {
      const to = links[location.hash];
      if (!to) return;
      // Gone from the address again, so the same link works twice.
      history.replaceState(null, "", location.pathname + location.search);
      if (!hero.current) set({ hero: "bram", bag: starter("bram") });
      setScreen(to[0]);
      setOpen(to[1]);
    };
    jump();
    addEventListener("hashchange", jump);
    return () => removeEventListener("hashchange", jump);
  }, []);
  useEffect(() => setVolume(settings), [settings]);
  useEffect(() => { if (screen !== "ring") music("menu"); }, [screen]);
  useEffect(() => {
    // Browsers only allow sound after the first touch or key.
    const on = () => unlock();
    const hover = (e: PointerEvent) => { if (e.pointerType === "mouse" && (e.target as Element).closest?.(".slab, .festive, .plain")) sfx("hover"); };
    addEventListener("pointerdown", on);
    addEventListener("keydown", on);
    document.addEventListener("pointerenter", hover, true);
    return () => { removeEventListener("pointerdown", on); removeEventListener("keydown", on); document.removeEventListener("pointerenter", hover, true); };
  }, []);

  const pick = (hero: HeroId) => {
    // A new fighter climbs from the start, but keeps the level and everything found so far.
    set({ hero, step: 0, bag: [...new Set([...starter(hero), ...save.bag])] });
    setScreen("camp");
  };
  const fight = () => { if (save.taught) setScreen("ring"); else setOpen("help"); };
  const finish = (out: Outcome) => {
    const hero = save.hero!, road = ladder(hero), crowned = out.won && save.step === road.length - 1;
    const missing = (Object.keys(items) as ItemId[]).filter((id) => !save.bag.includes(id));
    const loot = out.won && missing.length ? missing[Math.floor(Math.random() * missing.length)] : null;
    const after = save.xp + (out.won ? 160 + save.step * 60 + Math.round(out.health * 60) : 50);
    setLast({ out, rival: road[save.step], arena: arenas[save.step].id, before: save.xp, after, loot, crowned });
    set({ xp: after, bag: loot ? [...save.bag, loot] : save.bag, step: crowned ? 0 : save.step + (out.won ? 1 : 0), crowns: save.crowns + (crowned ? 1 : 0) });
    setScreen("result");
  };
  const closeHelp = () => {
    setOpen(screen === "ring" ? "pause" : null);
    if (!save.taught) { set({ taught: true }); if (screen === "camp") setScreen("ring"); }
  };
  const back = () => setOpen(screen === "ring" ? "pause" : null);

  return (
    <div className="app" data-labels={labels || undefined} data-screen={screen}>
      {screen === "title" && <Title save={save} onPlay={() => setScreen("camp")} onNew={() => setScreen("select")} onHelp={() => setOpen("help")} onSettings={() => setOpen("settings")} onParts={() => setOpen("parts")} />}
      {screen === "select" && <Select onPick={pick} onBack={() => setScreen("title")} />}
      {screen === "camp" && save.hero && <Camp save={{ ...save, hero: save.hero }} onBag={(bag) => set({ bag })} onFight={fight} onBack={() => setScreen("title")} />}
      {screen === "ring" && save.hero && <Ring me={save.hero} foe={ladder(save.hero)[save.step]} arena={arenas[save.step]} carried={save.bag.slice(0, rules.carry)} extraHp={bonusHp(save.xp)} foeHp={rivalHp(save.crowns)} settings={settings} paused={open !== null} onPause={() => setOpen("pause")} onEnd={finish} />}
      {screen === "result" && last && save.hero && <Result hero={save.hero} rival={last.rival} arena={last.arena} out={last.out} xpBefore={last.before} xpAfter={last.after} loot={last.loot} crowned={last.crowned} onNext={() => setScreen("camp")} onMenu={() => setScreen("title")} />}
      {screen !== "title" && <button type="button" className="made" onClick={() => { sfx("press"); setOpen("parts"); }}>Built with Pages & Parts</button>}

      <PauseSheet open={open === "pause"} onClose={() => setOpen((o) => (o === "pause" ? null : o))} onSettings={() => setOpen("settings")} onHelp={() => setOpen("help")} onLeave={() => { setOpen(null); setScreen("camp"); }} />
      <SettingsSheet open={open === "settings"} onClose={() => { if (open === "settings") back(); }} settings={settings} onChange={(s) => set({ settings: s })} onReset={screen === "title" ? () => { set({ ...fresh, settings }); setOpen(null); } : undefined} />
      <HelpSheet open={open === "help"} onClose={() => { if (open === "help") closeHelp(); }} go={save.taught ? "Got it" : screen === "camp" ? "Fight!" : "Got it"} />
      <PartsSheet open={open === "parts"} onClose={() => { if (open === "parts") setOpen(null); }} labels={labels} onLabels={setLabels} />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
