import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowCounterClockwise,
  ArrowRight,
  CalendarBlank,
  ChatCircleDots,
  Check,
  Coffee,
  Heart,
  MapPin,
  PaperPlaneTilt,
  Wallet,
  X,
} from "@phosphor-icons/react";
import {
  budgets,
  datePlans,
  debrief,
  drinksNote,
  heroAsks,
  img,
  mayaReplies,
  profiles,
  tones,
  toneSteps,
  vibes,
} from "./content";
import { Typing, useLater } from "./chat";
import { Chip, Orb } from "./screens";

/** Native range input with named stops. */
function Tone({ stops, value, onChange, label }: { stops: readonly string[]; value: number; onChange: (v: number) => void; label: string }) {
  const id = useId();
  return (
    <div className="tone">
      <div className="row between">
        <label htmlFor={id} className="t-caption muted">{label}</label>
        <b className="t-label accent">{stops[value]}</b>
      </div>
      <input id={id} type="range" min={0} max={stops.length - 1} step={1} value={value} aria-valuetext={stops[value]}
        style={{ "--fill": `${(value / (stops.length - 1)) * 100}%` } as CSSProperties} onChange={(e) => onChange(Number(e.target.value))} />
      <div className="row between t-caption muted" aria-hidden>
        <span>{stops[0]}</span>
        <span>{stops[stops.length - 1]}</span>
      </div>
    </div>
  );
}

function Pick<T extends string>({ legend, options, value, onChange }: { legend: string; options: readonly T[]; value: T | null; onChange: (v: T) => void }) {
  return (
    <div className="pick" role="group" aria-label={legend}>
      {options.map((o) => (
        <button key={o} type="button" className="pick-btn" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}

/* ---------------- hero: ask before you send ---------------- */

export function HeroChat() {
  const [ask, setAsk] = useState<number | null>(null);
  const [tone, setTone] = useState(1);
  const [stage, setStage] = useState<"idle" | "thinking" | "draft" | "sent" | "done">("idle");
  const later = useLater();
  const restart = useRef<HTMLButtonElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const topic = ask === null ? null : heroAsks[ask];

  // Keep the newest message in view inside the card only, never scroll the page.
  useEffect(() => {
    const el = thread.current!;
    el.scrollTo({ top: el.scrollHeight });
  }, [stage, ask]);
  // Send disappears when used, so hand keyboard focus on.
  useEffect(() => {
    if (stage === "done" && document.activeElement === document.body) restart.current?.focus({ preventScroll: true });
  }, [stage]);

  const choose = (k: number) => {
    setAsk(k);
    setTone(1);
    setStage("thinking");
    later(() => setStage("draft"), 1000);
  };
  const send = () => {
    setStage("sent");
    later(() => setStage("done"), 1500);
  };
  const reset = () => {
    setAsk(null);
    setStage("idle");
  };

  return (
    <section className="hero-chat" aria-label="Try Mira, a demo conversation">
      <header className="hc-head">
        <img src={img("maya")} alt="" />
        <div className="col grow">
          <b className="t-title">Maya</b>
          <span className="t-caption muted">Replied after 2 days</span>
        </div>
        <span className="demo-tag">Demo</span>
      </header>
      <div className="hc-thread" ref={thread} aria-live="polite">
        <p className="bubble me">Found the dumpling place you told me about</p>
        <p className="bubble her">Nooo, without me??</p>
        <p className="bubble me">I saved you the menu. You were right about the broth</p>
        <p className="t-caption muted center stamp">Two days later</p>
        <p className="bubble her">haha yeah</p>
        {topic && stage !== "sent" && stage !== "done" && (
          <div key={ask} className="hc-coach">
            <p className="row t-label"><Orb size={24} /> {topic.ask}</p>
            {stage === "thinking" ? <Typing who="Mira" /> : (
              <>
                <p className="t-body">{topic.answer}</p>
                <div className="hc-draft">
                  <p className="t-caption muted">Your draft</p>
                  <p className="t-body hc-draft-text">{topic.drafts[tone]}</p>
                  <Tone stops={tones} value={tone} onChange={setTone} label="Tone" />
                  <button type="button" className="btn primary block" onClick={send}><PaperPlaneTilt size={18} /> Send to Maya</button>
                </div>
              </>
            )}
          </div>
        )}
        {topic && (stage === "sent" || stage === "done") && (
          <>
            <p className="bubble me pop">{topic.drafts[tone]}</p>
            {stage === "sent" ? <Typing who="Maya" /> : (
              <>
                <p className="bubble her pop">{mayaReplies[tone]}</p>
                <p className="row t-small hc-note pop"><Orb size={24} /> See? The door was open.</p>
              </>
            )}
          </>
        )}
      </div>
      <footer className="hc-foot">
        {stage === "sent" || stage === "done" ? (
          <div className="row wrap between">
            <button ref={restart} type="button" className="btn ghost" onClick={reset}><ArrowCounterClockwise size={16} /> Try another</button>
            <Link to="/app" className="btn primary">Full demo <ArrowRight size={16} /></Link>
          </div>
        ) : (
          <>
            {ask === null && <p className="t-label row"><Orb size={18} /> Stuck? Ask Mira first.</p>}
            <div className="pick">
              {heroAsks.map((a, k) => (
                <button key={a.ask} type="button" className="pick-btn" aria-pressed={k === ask} onClick={() => choose(k)}>{a.ask}</button>
              ))}
            </div>
          </>
        )}
      </footer>
    </section>
  );
}

/* ---------------- 01: swipe card ---------------- */

export function SwipeDeck() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState<"" | "left" | "right">("");
  const [match, setMatch] = useState(false);
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  const later = useLater();
  const p = profiles[i];

  const decide = (dir: "left" | "right") => {
    if (out || match || !p) return;
    setDx(0);
    if (dir === "right") return setMatch(true);
    setOut(dir);
    later(next, 300);
  };
  const next = () => {
    setI((n) => n + 1);
    setOut("");
    setMatch(false);
  };
  const up = () => {
    if (start.current === null) return;
    start.current = null;
    if (Math.abs(dx) > 90) decide(dx > 0 ? "right" : "left");
    else setDx(0);
  };
  const move = (e: PointerEvent) => {
    if (start.current !== null) setDx(e.clientX - start.current);
  };

  if (!p)
    return (
      <div className="deck">
        <div className="deck-end card">
          <Orb size={48} />
          <p className="t-h4">That’s today’s list.</p>
          <p className="t-body muted">Three people worth your time, not three hundred.</p>
          <button type="button" className="btn ghost" onClick={() => setI(0)}><ArrowCounterClockwise size={16} /> See them again</button>
        </div>
      </div>
    );
  return (
    <div className="deck">
      <div className="deck-stack">
        {profiles.slice(i + 1, i + 3).reverse().map((q, k, rest) => (
          <div key={q.name} className="deck-card under" style={{ "--depth": rest.length - k } as CSSProperties} aria-hidden>
            <img src={img(q.photo)} alt="" />
          </div>
        ))}
        <div key={p.name} className={`deck-card top ${out ? `out-${out}` : ""} ${start.current !== null ? "is-dragging" : ""}`}
          style={{ transform: dx ? `translateX(${dx}px) rotate(${dx / 24}deg)` : undefined }}
          onPointerDown={(e) => {
            if (match) return;
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <img src={img(p.photo)} alt={`${p.name}, profile photo`} draggable={false} />
          <div className="deck-name">
            <b>{p.name}, {p.age}</b>
            <span className="t-small">{p.job} · {p.distance}</span>
          </div>
          <span className="stamp-like" style={{ opacity: Math.max(0, dx / 90) }} aria-hidden>Like</span>
          <span className="stamp-pass" style={{ opacity: Math.max(0, -dx / 90) }} aria-hidden>Pass</span>
        </div>
      </div>
      <div className="deck-read card" aria-live="polite">
        {match ? (
          <div key="match" className="col gap-12 pop">
            <p className="row t-label accent"><Heart size={18} weight="fill" /> It’s a match with {p.name}</p>
            <p className="t-headline">“{p.opener}”</p>
            <p className="t-small muted">Mira’s opener, based on her profile. Nothing has been sent.</p>
            <button type="button" className="btn primary" onClick={next}>Next card</button>
          </div>
        ) : (
          <>
            <p className="t-label row"><Orb size={24} /> Why Mira picked {p.name}</p>
            <p className="t-body">{p.read}</p>
            <div className="row wrap"><Chip accent>{p.match}% match</Chip>{p.chips.map((c) => <Chip key={c}>{c}</Chip>)}</div>
            <div className="deck-actions">
              <button type="button" className="btn ghost" onClick={() => decide("left")}><X size={18} /> Pass</button>
              <button type="button" className="btn primary" onClick={() => decide("right")}><Heart size={18} /> Like</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------- 02: tone ---------------- */

export function ToneCard() {
  const [t, setT] = useState(1);
  const [sent, setSent] = useState(false);
  const step = toneSteps[t];
  return (
    <div className="photo-stage from-left">
      <img className="ph" src={img("cafe-man")} alt="" loading="lazy" />
      <div className="card stage-card">
        <p className="t-label row"><Orb size={24} /> Draft for Noor</p>
        <p className={`t-headline tone-text ${sent ? "is-sent" : ""}`} aria-live="polite">{step.text}</p>
        <div className="row wrap">
          <Chip accent>Lands {step.score}/10</Chip>
          <Chip>{step.note}</Chip>
        </div>
        <Tone stops={toneSteps.map((s) => s.label)} value={t} onChange={(v) => { setT(v); setSent(false); }} label="Tone" />
        <button type="button" className="btn primary block" onClick={() => setSent(true)} aria-disabled={sent}>
          {sent ? <><Check size={18} /> Sent by you, just now</> : <><PaperPlaneTilt size={18} /> Send to Noor</>}
        </button>
      </div>
    </div>
  );
}

/* ---------------- 03: date plan ---------------- */

function PlanRow({ icon, title, sub }: { icon: ReactNode; title: string; sub: string }) {
  return (
    <li className="row plan-row">
      <span className="icon-tile">{icon}</span>
      <span className="col"><b className="t-title">{title}</b><span className="t-small muted">{sub}</span></span>
    </li>
  );
}

export function PlanBuilder() {
  const [vibe, setVibe] = useState<(typeof vibes)[number]>("Foodie");
  const [budget, setBudget] = useState<(typeof budgets)[number]>("Easy");
  const [sent, setSent] = useState(false);
  const plan = datePlans[vibe][budgets.indexOf(budget)];
  const change = (fn: () => void) => { fn(); setSent(false); };
  return (
    <div className="photo-stage">
      <img className="ph" src={img("market")} alt="" loading="lazy" />
      <div className="card stage-card">
        <p className="t-label row"><Orb size={24} /> Thursday with Sarah</p>
        <Pick legend="Vibe" options={vibes} value={vibe} onChange={(v) => change(() => setVibe(v))} />
        <Pick legend="Budget" options={budgets} value={budget} onChange={(v) => change(() => setBudget(v))} />
        <ul className="plan" key={vibe + budget} aria-live="polite">
          <PlanRow icon={<CalendarBlank size={18} />} title="Thursday, 7:00 PM" sub="You’re both free after work" />
          <PlanRow icon={<MapPin size={18} />} title={plan.place} sub={plan.sub} />
          <PlanRow icon={<Coffee size={18} />} title={plan.after} sub="In case it goes well" />
          <PlanRow icon={<Wallet size={18} />} title={plan.cost} sub={drinksNote} />
        </ul>
        {sent ? (
          <div className="col gap-8" aria-live="polite">
            <p className="bubble me pop">{plan.text}</p>
            <p className="bubble her pop late">Yes! Thursday works for me</p>
          </div>
        ) : (
          <button type="button" className="btn primary block" onClick={() => setSent(true)}><PaperPlaneTilt size={18} /> Send the plan to Sarah</button>
        )}
      </div>
    </div>
  );
}

/* ---------------- 04: debrief ---------------- */

export function Debrief() {
  const [pick, setPick] = useState<string | null>(null);
  const a = debrief.answers.find((x) => x.label === pick);
  return (
    <div className="photo-stage debrief-stage">
      <img className="ph" src={img("coffee")} alt="" loading="lazy" />
      <div className="card stage-card">
        <p className="t-label row"><Orb size={24} /> After your date, 9:48 PM</p>
        <p className="t-prompt">{debrief.question}</p>
        <Pick legend={debrief.question} options={debrief.answers.map((x) => x.label)} value={pick as never} onChange={setPick} />
        <div className="debrief-answer" aria-live="polite">
          {a ? (
            <div key={a.label} className="col gap-12 pop">
              <p className="t-body">{a.text}</p>
              <div className="row wrap">{a.chips.map((c, k) => <Chip key={c} accent={!k}>{c}</Chip>)}</div>
            </div>
          ) : (
            <p className="t-small muted row"><ChatCircleDots size={18} /> Only you and Mira see this answer.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export const playable = [SwipeDeck, ToneCard, PlanBuilder, Debrief];
