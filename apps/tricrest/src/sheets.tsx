// The windows that can open on top of any screen.
import { useState } from "react";
import { art } from "./art.ts";
import { rules } from "./content.ts";
import { sfx } from "./sound.ts";
import type { Settings } from "./store.ts";
import { gallery, Medal, Part, parts, Sheet, Triangle } from "./ui.tsx";
import { BotCompanion } from "./parts/bot-companion.tsx";
import { CopyButton } from "./parts/copy-button.tsx";
import { ElasticSlider } from "./parts/elastic-slider.tsx";
import { FestiveButton } from "./parts/festive-button.tsx";

type Box = { open: boolean; onClose: () => void };
const percent = (v: number) => `${v}%`;

function Choice({ label, options, value, onChange }: { label: string; options: [string, boolean][]; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      {options.map(([text, v]) => (
        <label key={text}><input type="radio" name={label} checked={value === v} onChange={() => { sfx("press"); onChange(v); }} /><span>{text}</span></label>
      ))}
    </fieldset>
  );
}

export function SettingsSheet({ open, onClose, settings, onChange, onReset }: Box & { settings: Settings; onChange: (s: Settings) => void; onReset?: () => void }) {
  const [sure, setSure] = useState(false);
  const set = (by: Partial<Settings>) => onChange({ ...settings, ...by });
  return (
    <Sheet title="Settings" open={open} onClose={() => { setSure(false); onClose(); }}>
      <div className="settings">
        <Part slug="elastic-slider"><ElasticSlider label="Music" start={Math.round(settings.music * 100)} format={percent} onChange={(v) => set({ music: v / 100 })} /></Part>
        <div onPointerUp={() => sfx("blade", 0.8)}><ElasticSlider label="Effects" start={Math.round(settings.effects * 100)} format={percent} onChange={(v) => set({ effects: v / 100 })} /></div>
        <Choice label="Fight speed" options={[["Full show", false], ["Quick", true]]} value={settings.fast} onChange={(fast) => set({ fast })} />
        <Choice label="Screen shake" options={[["On", true], ["Off", false]]} value={settings.shake} onChange={(shake) => set({ shake })} />
        {onReset && (
          <div className="settings-reset">
            {sure
              ? <><p>This clears your fighter, your bag and your level.</p><button type="button" className="plain danger" onClick={() => { setSure(false); onReset(); }}>Erase my progress</button><button type="button" className="plain" onClick={() => setSure(false)}>Keep it</button></>
              : <button type="button" className="plain" onClick={() => setSure(true)}>Start over</button>}
          </div>
        )}
      </div>
    </Sheet>
  );
}

const lessons = [
  { says: "Every card has a crest. Blade cuts Spell, Spell slips past Guard, Guard stops Blade.", mood: "idle", show: <Triangle /> },
  { says: "Your rival shows the crests in hand. Three Spells? A Blade sounds clever. They know that too.", mood: "think", show: <div className="lesson-row">{(["spell", "spell", "guard", "spell"] as const).map((c, i) => <Medal key={i} crest={c} />)}</div> },
  { says: "Win and your card hits with its effect. With the same crest, only the difference in power gets through.", mood: "idle", show: <div className="lesson-row lesson-sum"><span className="lesson-operand"><Medal crest="blade" /><b>15</b></span><span>against</span><span className="lesson-operand"><Medal crest="blade" /><b>9</b></span><span className="lesson-answer">is <strong>6</strong> damage</span></div> },
  { says: `${rules.charge} sparks and you can go all in. That card hits twice as hard. Now go and make some noise!`, mood: "happy", show: <div className="lesson-row"><span className="pips" data-full><i data-on /><i data-on /><i data-on /><i data-on /></span></div> },
] as const;
const faces = Object.fromEntries((["idle", "blink", "think", "talk", "happy", "oops", "sleep"] as const).map((p) => [p, art.bot(p)])) as Parameters<typeof BotCompanion>[0]["poses"];

export function HelpSheet({ open, onClose, go }: Box & { go: string }) {
  const [at, setAt] = useState(0);
  const [poked, setPoked] = useState(false);
  const lesson = lessons[at], last = at === lessons.length - 1;
  const close = () => { setAt(0); onClose(); };
  return (
    <Sheet title="How to play" open={open} onClose={close} wide>
      <div className="lesson">
        <div className="lesson-show" key={at}>{lesson.show}</div>
        <Part slug="bot-companion"><BotCompanion name="Dot" poses={faces} mood={poked ? "oops" : lesson.mood} says={poked ? "Hey! Save it for the ring." : lesson.says} pace={75} onPoke={() => { sfx("clash", 0.5); setPoked(true); setTimeout(() => setPoked(false), 1900); }} /></Part>
        <footer>
          <span className="lesson-dots" aria-label={`Step ${at + 1} of ${lessons.length}`} role="img">{lessons.map((_, i) => <i key={i} data-on={i === at || undefined} />)}</span>
          {at > 0 && <button type="button" className="plain" onClick={() => { sfx("press"); setAt(at - 1); }}>Back</button>}
          <FestiveButton onClick={() => { sfx("press"); if (last) close(); else setAt(at + 1); }}>{last ? go : "Next"}</FestiveButton>
        </footer>
      </div>
    </Sheet>
  );
}

export function PartsSheet({ open, onClose, labels, onLabels }: Box & { labels: boolean; onLabels: (on: boolean) => void }) {
  return (
    <Sheet title="Built with Pages & Parts" open={open} onClose={onClose} wide>
      <p className="parts-intro">{parts.length} components in this game come from the free gallery at <a href={gallery} target="_blank" rel="noreferrer">pagesandparts.web.id</a>. Each one is a React file and a CSS file. Take the whole game, or only the piece you like.</p>
      <label className="parts-switch"><input type="checkbox" role="switch" checked={labels} onChange={(e) => { sfx("press"); onLabels(e.target.checked); }} /><span>Label them on the screen while I play</span></label>
      <ul className="parts-list">
        {parts.map(([slug, name, where]) => (
          <li key={slug}>
            <a href={`${gallery}/components/${slug}`} target="_blank" rel="noreferrer"><b>{name}</b><small>{where}</small></a>
            <CopyButton label="Copy command" text={`npx shadcn@latest add yohanes66/pagesandparts/${slug}`} />
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

export function PauseSheet({ open, onClose, onSettings, onHelp, onLeave }: Box & { onSettings: () => void; onHelp: () => void; onLeave: () => void }) {
  return (
    <Sheet title="Paused" open={open} onClose={onClose}>
      <nav className="pause">
        <FestiveButton onClick={() => { sfx("press"); onClose(); }}>Keep fighting</FestiveButton>
        <button type="button" className="slab" onClick={() => { sfx("press"); onHelp(); }}>How to play</button>
        <button type="button" className="slab" onClick={() => { sfx("press"); onSettings(); }}>Settings</button>
        <button type="button" className="slab" onClick={() => { sfx("press"); onLeave(); }}>Give up this fight</button>
      </nav>
      <p className="pause-note">You meet the same rival again when you come back.</p>
    </Sheet>
  );
}
