import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { createRootRoute, createRoute, createRouter, Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ChatCircleDots,
  CheckCircle,
  EyeSlash,
  HandTap,
  List,
  LockSimple,
  PaperPlaneTilt,
  Pause,
  Play,
  Quotes,
  Trash,
  X,
} from "@phosphor-icons/react";
import { chapters, img, nav, otherSide, privacy, stories, trust } from "./content";
import { HeroChat, playable } from "./playable";
import { Chip, Orb, Phone, Screen, type Tab } from "./screens";
import { initLanding } from "./motion";

const ICONS = {
  send: <PaperPlaneTilt size={18} />,
  chat: <ChatCircleDots size={18} />,
  trash: <Trash size={18} />,
  lock: <LockSimple size={18} />,
};

/** Words wrapped for the masked rise animation. */
function Words({ text }: { text: string }) {
  return text.split(" ").map((w, i) => (
    <Fragment key={i}>
      <span className="w"><span>{w}</span></span>{" "}
    </Fragment>
  ));
}

/* ---------------- landing ---------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const wide = matchMedia("(min-width: 901px)");
    const close = () => setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    document.addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
    };
  }, [open]);
  return (
    <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
      <Link to="/" className="wordmark">mira</Link>
      <div className="nav-links">
        {nav.map((n) => <a key={n.label} href={n.href}>{n.label}</a>)}
      </div>
      <div className="row">
        <Link to="/app" className="btn nav-cta">Try the demo</Link>
        <button ref={toggle} type="button" className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        {nav.map((n) => <a key={n.label} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        <Link to="/app">Full demo <ArrowRight size={20} /></Link>
      </div>
    </nav>
  );
}

/** Lights in the hero photo (1664 × 936): x, y and glow radius. The last one is the candle. */
const BULBS = [[105, 55, 70], [336, 72, 70], [656, 76, 70], [857, 70, 70], [1172, 37, 74], [1357, 95, 70], [1466, 14, 74], [1568, 97, 70], [733, 249, 60], [1441, 685, 120]];

function Hero() {
  const [paused, setPaused] = useState(false);
  return (
    <header className={`hero ${paused ? "is-paused" : ""}`}>
      <div className="hero-bg" aria-hidden>
        <picture>
          <source media="(max-width: 900px)" srcSet={img("date-night-portrait")} />
          <img src={img("date-night")} alt="" fetchPriority="high" />
        </picture>
        {/* Same crop as the photo (cover, right aligned), so the glows stay on the bulbs. */}
        <svg className="bulbs" viewBox="0 0 1664 936" preserveAspectRatio="xMaxYMid slice">
          <defs><radialGradient id="glow"><stop stopColor="#ffd9a0" stopOpacity=".9" /><stop offset=".3" stopColor="#ffb566" stopOpacity=".35" /><stop offset="1" stopColor="#ffb566" stopOpacity="0" /></radialGradient></defs>
          {BULBS.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="url(#glow)" style={{ animationDelay: `${-k * 1.3}s`, animationDuration: `${3.4 + (k % 4) * 0.7}s` }} />)}
        </svg>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title"><Words text="Ask before you send." /></h1>
          <p className="hero-sub">Mira is the second opinion for your dating life. She reads the room, so you don’t overthink it.</p>
          <div className="hero-ctas">
            <Link to="/app" className="btn white lg">Try the full demo</Link>
            <a href="#how" className="btn glass lg">See how it works</a>
          </div>
        </div>
        <HeroChat />
      </div>
      <button type="button" className="btn hero-toggle" aria-label={paused ? "Play background motion" : "Pause background motion"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={18} weight="fill" /> : <Pause size={18} weight="fill" />}
      </button>
    </header>
  );
}

function Trust() {
  return (
    <section className="trust" aria-label="Highlights" data-reveal>
      <div className="trust-track">
        {[0, 1].map((copy) =>
          trust.map((t) => (
            <span key={copy + t.text} className={`t-label row ${copy ? "dup" : ""}`} aria-hidden={copy ? true : undefined}>
              {ICONS[t.icon]} {t.text}
            </span>
          )),
        )}
      </div>
    </section>
  );
}

function How() {
  return (
    <section id="how" className="how">
      <div className="how-intro" data-reveal="stagger">
        <h2 className="t-h2">From first like to second date.</h2>
        <p className="t-lead muted">Four moments where most people overthink. Try each one.</p>
      </div>
      {chapters.map((c, i) => {
        const Visual = playable[i];
        return (
          <article key={c.num} className={`chapter c${i + 1} ${i % 2 ? "flip" : ""}`}>
            <div className="ch-text">
              <p className="t-label row"><span className="accent">{c.num}</span> <span className="muted">{c.kicker}</span></p>
              <h3 className="t-h3">{c.title}</h3>
              <p className="t-webbody muted">{c.body}</p>
              <ul>
                {c.points.map((p) => <li key={p}><CheckCircle size={20} /> {p}</li>)}
              </ul>
              <p className="ch-hint row t-label"><HandTap size={20} /> {c.hint}</p>
            </div>
            <div className="ch-visual"><Visual /></div>
          </article>
        );
      })}
    </section>
  );
}

function Statement() {
  return (
    <section className="statement">
      <div className="statement-media">
        <img src={img("couple")} alt="A couple walking home after dinner at dusk" />
      </div>
      <h2 className="t-h2">Honest like your best friend. Private like your diary.</h2>
    </section>
  );
}

/** Looping vignette per privacy promise; motion.ts drives them while the tile is on screen. */
function PrivacyDemo({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="viz viz-share" aria-hidden>
        {[["Maya", "maya", "“haha yeah”"], ["Sarah", "sarah", "Thursday works!"], ["Noor", "noor", "that’s actually funny"]].map(([n, ph, last], k) => (
          <div key={n} className={`share-item ${k === 0 ? "active" : ""}`} style={{ "--y": `${(k - 1) * 64}px` } as CSSProperties}>
            <img src={img(ph)} alt="" />
            <span className="col grow">
              <b className="t-label">{n}</b>
              <span className="t-caption faint truncate">
                <span className="off">{last}</span>
                <span className="on accent">Mira can read this</span>
              </span>
            </span>
            <span className="switch"><i /></span>
          </div>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div className="viz viz-send" aria-hidden>
        <div className="send-stack">
          <div className="draft-card">
            <span className="send-label t-micro">
              <span className="wait">Draft for Sarah</span>
              <span className="done">Sent by you · just now</span>
            </span>
            <p className="t-small">Free Thursday? There’s a night market on 5th.</p>
          </div>
          <span className="send-btn">
            <i className="ripple" />
            <PaperPlaneTilt size={18} />
          </span>
        </div>
      </div>
    );
  return (
    <div className="viz viz-wipe" aria-hidden>
      {[["Dumplings", 22, 18], ["Jogja trip", 78, 16], ["Dog person", 18, 58], ["No small talk", 82, 56]].map(([m, x, y]) => (
        <span key={m} className="mem" style={{ left: `${x}%`, top: `${y}%` }} data-x={x} data-y={y}>
          <Chip>{m}</Chip>
        </span>
      ))}
      <span className="wipe-orb"><Orb size={52} /></span>
      <span className="wipe-done t-caption row"><CheckCircle size={14} weight="fill" /> Memory cleared</span>
      <div className="wipe-cta">
        <span className="btn wipe-btn"><Trash size={16} /> Clear memory</span>
      </div>
    </div>
  );
}

function Privacy() {
  return (
    <section id="privacy" className="privacy">
      <div className="split-head" data-reveal="stagger">
        <div className="col gap-20">
          <h2 className="t-h2">Your love life stays yours.</h2>
        </div>
        <p className="t-webbody muted">Mira only sees what you share, never acts on her own, and forgets on command. Coaching works better when you trust the coach.</p>
      </div>
      <div className="grid-3" data-reveal="stagger">
        {privacy.map((p, i) => (
          <div key={p.title} className="tile">
            <PrivacyDemo i={i} />
            <div className="col gap-8">
              <h3 className="t-headline">{p.title}</h3>
              <p className="t-webbody muted">{p.body}</p>
            </div>
          </div>
        ))}
        <div className="tile other-side">
          <div className="redact" aria-hidden>
            <p className="t-label row"><EyeSlash size={18} /> What Mira sees</p>
            <div className="row"><i className="bar round" /><i className="bar name" /></div>
            <p className="bubble her">haha yeah</p>
            <p className="bubble her">I’m at <i className="bar place" /> until six</p>
          </div>
          <div className="col gap-12">
            <h3 className="t-h4">{otherSide.title}</h3>
            <p className="t-webbody muted">{otherSide.body}</p>
            <p className="t-webbody">{otherSide.tip}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section id="stories" className="stories">
      <div className="col gap-20" data-reveal="stagger">
        <h2 className="t-h2">First dates, better ones.</h2>
      </div>
      <div className="grid-3">
        {stories.map((s) => (
          <figure key={s.name} className="story">
            <div className="col gap-20">
              <div className="row bottom mira-note">
                <Orb size={28} />
                <div className="seq-slot">
                  <span className="typing" data-seq="typing" aria-hidden><i /><i /><i /></span>
                  <p className="bubble mira" data-seq="1"><span className="t-caption muted">Mira</span>{s.mira}</p>
                </div>
              </div>
              <blockquote className="t-lead">
                <Quotes size={22} weight="fill" className="accent" /> {s.quote}
              </blockquote>
            </div>
            <figcaption className="row">
              <img src={img(s.photo)} alt="" />
              <span className="col">
                <b className="t-title">{s.name}</b>
                <span className="t-caption muted">{s.meta}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const DATES = ["first dates.", "coffee dates.", "second dates.", "dates, honestly."];

/** Types, holds, backspaces and swaps the phrase; `talking` is true while Mira "speaks" (types). Runs only while on screen. */
function useTypeCycle(target: RefObject<HTMLElement | null>) {
  const [text, setText] = useState(DATES[0]);
  const [talking, setTalking] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let len = DATES[0].length;
    let mode: "hold" | "delete" | "type" = "hold";
    let timer = 0;
    const tick = () => {
      if (mode === "hold") {
        setTalking(false);
        mode = "delete";
        timer = window.setTimeout(tick, 2200);
      } else if (mode === "delete") {
        if (len > 0) {
          setText(DATES[word].slice(0, --len));
          timer = window.setTimeout(tick, 38);
        } else {
          word = (word + 1) % DATES.length;
          mode = "type";
          timer = window.setTimeout(tick, 380);
        }
      } else if (len < DATES[word].length) {
        setTalking(true);
        setText(DATES[word].slice(0, ++len));
        timer = window.setTimeout(tick, 55 + Math.random() * 70);
      } else {
        mode = "hold";
        tick();
      }
    };
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = window.setTimeout(tick, 600);
      else setTalking(false);
    });
    io.observe(target.current!);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [target]);
  return { text, talking };
}

function Cta() {
  const ref = useRef<HTMLElement>(null);
  const { text, talking } = useTypeCycle(ref);
  return (
    <section ref={ref} id="try" className="cta" data-reveal="stagger">
      <span className={`orb-voice ${talking ? "is-talking" : ""}`} aria-hidden>
        <i className="wave" />
        <i className="wave" />
        <Orb size={72} />
      </span>
      <h2 className="t-display-web" aria-label="Go on better first dates.">
        <span aria-hidden>
          Go on better <span className="typed">{text}</span>
          <span className={`caret ${talking ? "is-typing" : ""}`} />
        </span>
      </h2>
      <p className="t-lead muted">Open the full demo. No sign-up, sample people, and nothing is sent anywhere.</p>
      <div className="row wrap center-x">
        <Link to="/app" className="btn primary lg">Try the full demo <ArrowRight size={18} /></Link>
        <a href="#how" className="btn outline lg">Replay the four moments</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="col gap-12">
        <span className="wordmark">mira</span>
        <span className="t-small muted">© 2026 Mira Labs. A demo brand made for a free website template.</span>
      </div>
      <nav className="footer-links" aria-label="Footer">
        {nav.map((n) => <a key={n.label} href={n.href}>{n.label}</a>)}
        <Link to="/app">Full demo</Link>
      </nav>
    </footer>
  );
}

function Landing() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => initLanding(root.current!), []);
  return (
    <div ref={root} className="landing">
      <Nav />
      <Hero />
      <main>
        <Trust />
        <How />
        <Statement />
        <Privacy />
        <Stories />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- interactive app demo ---------------- */

function AppDemo() {
  const [tab, setTab] = useState<Tab>("Mira");
  return (
    <main className="demo">
      <div className="demo-copy">
        <Link to="/" className="wordmark">mira</Link>
        <h1 className="t-h2">Meet Mira, up close.</h1>
        <p className="t-webbody muted">Rewrite the draft, send it, swipe through today’s picks, or see who’s waiting on you. Sample people, and nothing is sent anywhere.</p>
        <Link to="/" className="btn ghost"><ArrowLeft size={16} /> Back to site</Link>
      </div>
      <Phone className="demo-phone">
        <Screen tab={tab} onTab={setTab} />
      </Phone>
    </main>
  );
}

/* ---------------- router ---------------- */

function Root() {
  const { pathname } = useLocation();
  useLayoutEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, [pathname]);
  return <Outlet />;
}

const rootRoute = createRootRoute({ component: Root });
const routeTree = rootRoute.addChildren([
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: Landing }),
  createRoute({ getParentRoute: () => rootRoute, path: "/app", component: AppDemo }),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
