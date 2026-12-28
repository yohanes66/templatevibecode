import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUp,
  BatteryFull,
  Briefcase,
  CalendarBlank,
  CaretRight,
  CellSignalFull,
  ChatCircle,
  Compass,
  Heart,
  Lightning,
  MapPin,
  PaperPlaneTilt,
  PencilSimple,
  SealCheck,
  Sparkle,
  Trash,
  WifiHigh,
  Wine,
  X,
} from "@phosphor-icons/react";
import {
  conversations,
  fallbackReply,
  img,
  mayaDrafts,
  newMatches,
  profiles,
  quickReplies,
  replies,
} from "./content";
import { Typing, useLater } from "./chat";

export type Tab = "Discover" | "Mira" | "Chats";

export function Orb({ size = 20 }: { size?: number }) {
  return <span className="orb" style={{ width: size, height: size }} aria-hidden />;
}

export function Chip({ children, accent, outline, icon }: { children: ReactNode; accent?: boolean; outline?: boolean; icon?: ReactNode }) {
  return (
    <span className={`chip ${accent ? "is-accent" : ""} ${outline ? "is-outline" : ""}`}>
      {icon}
      {children}
    </span>
  );
}

/** iPhone frame. The 393×852 screen inside is scaled to whatever width the frame gets. */
export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(([e]) => el.style.setProperty("--k", String(e.contentRect.width / 417)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={`phone ${className}`}>
      <div className="phone-body">
        <div className="screen">{children}</div>
        <i className="island" />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="status">
      <span>9:41</span>
      <span className="status-icons">
        <CellSignalFull size={17} />
        <WifiHigh size={17} />
        <BatteryFull size={24} weight="fill" />
      </span>
    </div>
  );
}

const TABS: [Tab, typeof Compass][] = [
  ["Discover", Compass],
  ["Mira", Sparkle],
  ["Chats", ChatCircle],
];

function TabBar({ active, onTab }: { active: Tab; onTab: (t: Tab) => void }) {
  return (
    <nav className="tabbar" aria-label="App">
      {TABS.map(([t, Icon]) => {
        const on = t === active;
        return (
          <button key={t} className={on ? "on" : ""} onClick={() => onTab(t)} aria-current={on || undefined}>
            <Icon size={26} weight={on ? "fill" : "regular"} />
            {t}
            {t === "Chats" && !on && <i className="unread" />}
          </button>
        );
      })}
      <i className="home-indicator" />
    </nav>
  );
}

function IconBtn({ children, size = 40, label, onClick, className = "" }: { children: ReactNode; size?: number; label: string; onClick?: () => void; className?: string }) {
  return (
    <button className={`icon-btn ${className}`} style={{ width: size, height: size }} aria-label={label} onClick={onClick}>
      {children}
    </button>
  );
}

/* ---------------- Discover ---------------- */

export function Discover({ onTab }: { onTab?: (t: Tab) => void }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState<"" | "left" | "right">("");
  const [match, setMatch] = useState(false);
  const later = useLater();
  const p = profiles[i % profiles.length];
  const next = (dir: "left" | "right") => {
    setMatch(false);
    setOut(dir);
    later(() => {
      setI((n) => n + 1);
      setOut("");
    }, 320);
  };
  return (
    <div className="scr-body discover">
      <div className="row between">
        <span className="wordmark">mira</span>
        <span className="t-small muted">{(i % profiles.length) + 1} of {profiles.length} today</span>
      </div>
      <div key={i} className={`profile ${out ? `out-${out}` : ""}`}>
        <div className="profile-head">
          <h3 className="t-name">
            {p.name}, {p.age} <SealCheck size={22} weight="fill" className="accent" />
          </h3>
          <div className="meta">
            <span><Briefcase size={16} /> {p.job}</span>
            <span><MapPin size={16} /> {p.distance}</span>
            <span><Wine size={16} /> {p.drinks}</span>
          </div>
        </div>
        <div className="profile-photo">
          <img src={img(p.photo)} alt={`${p.name}, profile photo`} />
          <IconBtn size={52} label={`Pass on ${p.name}`} className="float l" onClick={() => next("left")}>
            <X size={24} />
          </IconBtn>
          <IconBtn size={52} label={`Like ${p.name}`} className="float r" onClick={() => setMatch(true)}>
            <Heart size={24} />
          </IconBtn>
        </div>
        <div className="card read">
          <p className="t-label row"><Orb /> Why Mira picked {p.name}</p>
          <p className="t-headline">{p.read}</p>
          <div className="row wrap">
            <Chip accent icon={<Sparkle size={14} weight="fill" />}>{p.match}% match</Chip>
            {p.chips.map((c) => <Chip key={c}>{c}</Chip>)}
          </div>
        </div>
        <div className="card prompt">
          <p className="t-small muted">{p.prompt[0]}</p>
          <p className="t-prompt">{p.prompt[1]}</p>
        </div>
      </div>
      {match && (
        <div className="match-moment" role="dialog" aria-label={`It’s a match with ${p.name}`}>
          <img src={img(p.photo)} alt="" />
          <p className="t-prompt">It’s a match with {p.name}</p>
          <div className="card">
            <p className="t-label row"><Orb /> Mira’s opener</p>
            <p className="t-body">“{p.opener}”</p>
          </div>
          <button ref={(el) => el?.focus({ preventScroll: true })} className="btn white block" onClick={() => onTab?.("Mira")}>Work on it with Mira</button>
          <button className="btn glass block" onClick={() => next("right")}>Keep browsing</button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Ask Mira ---------------- */

type Msg = { me: boolean; text: string };

export function AskMira() {
  const [extra, setExtra] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [version, setVersion] = useState(0);
  const [sent, setSent] = useState<"" | "sent" | "answered">("");
  const thread = useRef<HTMLDivElement>(null);
  const reply = useLater();
  const maya = useLater();
  useEffect(() => {
    const el = thread.current!;
    if (extra.length || typing || sent) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [extra, typing, sent]);

  const ask = (text: string) => {
    if (!text.trim() || typing) return;
    setExtra((m) => [...m, { me: true, text }]);
    setDraft("");
    setTyping(true);
    reply(() => {
      setExtra((m) => [...m, { me: false, text: replies[text] ?? fallbackReply }]);
      setTyping(false);
    }, 1100);
  };
  const sendToMaya = () => {
    setSent("sent");
    maya(() => setSent("answered"), 1500);
  };
  const current = mayaDrafts[version];

  return (
    <div className="scr-body ask">
      <div className="ask-head">
        <Orb size={40} />
        <div className="col">
          <b className="t-title">Mira</b>
          <span className="t-caption muted">Your dating coach</span>
        </div>
        <IconBtn size={44} label="Clear this conversation" onClick={() => { setExtra([]); setSent(""); setVersion(0); }}>
          <Trash size={18} />
        </IconBtn>
      </div>
      <div className="thread" ref={thread} aria-live="polite">
        <div className="context">
          <img src={img("maya")} alt="" />
          <div className="col">
            <b className="t-label">Reading your chat with Maya</b>
            <span className="t-caption muted">Last message 2 days ago</span>
          </div>
        </div>
        <p className="t-caption muted center stamp">Today 8:12 PM</p>
        <p className="bubble me">Maya just replied “haha yeah”. Is it over?</p>
        <p className="bubble mira">Not over. “haha yeah” is a closed door, not a locked one. Give her something easy and specific to answer.</p>
        {sent ? (
          <div className="card draft">
            <p className="t-small muted row"><PaperPlaneTilt size={16} /> Sent to Maya</p>
            <p className="bubble me">{current.text}</p>
            {sent === "sent"
              ? <Typing who="Maya" />
              : <p className="bubble her pop">{current.reply}</p>}
          </div>
        ) : (
          <>
            <div className="card draft">
              <p className="t-small muted row"><PencilSimple size={16} /> Draft {version + 1} of {mayaDrafts.length} for Maya</p>
              <p className="t-body" key={version}>{current.text}</p>
              <div className="row end">
                <button className="btn ghost" onClick={() => setVersion((v) => (v + 1) % mayaDrafts.length)}>Rewrite</button>
                <button className="btn primary" onClick={sendToMaya}><PaperPlaneTilt size={16} /> Send to Maya</button>
              </div>
            </div>
            <p className="t-small muted row tip"><Lightning size={16} className="accent" /> Maya usually replies between 7 and 9 PM.</p>
          </>
        )}
        {extra.map((m, k) => (
          <p key={k} className={`bubble ${m.me ? "me" : "mira"} pop`}>{m.text}</p>
        ))}
        {typing && <Typing who="Mira" />}
      </div>
      <div className="composer">
        <div className="chips-row">
          {quickReplies.map((q) => (
            <button key={q} className="chip is-outline" onClick={() => ask(q)}>{q}</button>
          ))}
        </div>
        <form className="input" onSubmit={(e) => (e.preventDefault(), ask(draft))}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask Mira anything…" aria-label="Message Mira" />
          <button className="send" aria-label="Send"><ArrowUp size={18} weight="bold" /></button>
        </form>
      </div>
    </div>
  );
}

/* ---------------- Chats ---------------- */

export function Chats({ onTab }: { onTab: (t: Tab) => void }) {
  return (
    <div className="scr-body chats">
      <div className="row between">
        <h3 className="t-display">Chats</h3>
      </div>
      <div className="col gap-12">
        <p className="t-label muted">New matches</p>
        <div className="matches">
          <div className="match">
            <span className="likes"><Heart size={26} weight="fill" /></span>
            <span className="t-caption">12 likes</span>
          </div>
          {newMatches.map((m) => (
            <div key={m.name} className="match">
              <span className={`ring ${m.fresh ? "fresh" : ""}`}><img src={img(m.photo)} alt="" /></span>
              <span className="t-caption muted">{m.name}</span>
            </div>
          ))}
        </div>
      </div>
      <button className="card nudge" onClick={() => onTab("Mira")}>
        <Orb size={36} />
        <div className="col">
          <b className="t-title">2 chats are going quiet</b>
          <span className="t-small muted">Open the draft I wrote for Maya.</span>
        </div>
        <CaretRight size={18} className="muted" />
      </button>
      <div className="col">
        <p className="t-label muted" style={{ paddingBottom: 4 }}>Conversations</p>
        {conversations.map((c) => (
          <div key={c.name} className="convo">
            <img src={img(c.photo)} alt="" />
            <div className="col grow">
              <b className="t-title">{c.name}</b>
              <span className={`t-small ${"tag" in c && c.tag === "move" ? "" : "muted"} truncate`}>{c.last}</span>
            </div>
            <div className="col end gap-6">
              <span className="t-caption muted">{c.time}</span>
              {"tag" in c && c.tag === "move" && <Chip accent>Your move</Chip>}
              {"tag" in c && c.tag === "date" && <Chip outline icon={<CalendarBlank size={14} />}>Date · Thu</Chip>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Screen shell ---------------- */

export function Screen({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  return (
    <div className="scr">
      <StatusBar />
      {tab === "Discover" && <Discover onTab={onTab} />}
      {tab === "Mira" && <AskMira />}
      {tab === "Chats" && <Chats onTab={onTab} />}
      <TabBar active={tab} onTab={onTab} />
    </div>
  );
}
