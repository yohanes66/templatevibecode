import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bed,
  CheckCircle,
  Desktop,
  DownloadSimple,
  ForkKnife,
  House,
  Plus,
  Storefront,
  X,
} from "@phosphor-icons/react";
import {
  articles,
  conditions,
  faqs,
  HERO_RESULT,
  hotspots,
  kaia,
  logos,
  models,
  numbers,
  phases,
  projects,
  recommend,
  services,
  sizeFrom,
  spaces,
  team,
  type Condition,
  type Space,
} from "./content";
import { Button, Compare, CountUp, Photo, reducedMotion, TextLink } from "./ui";
import { KaiaCard, ProjectCard } from "./Projects";

const START = 42;

function Hero() {
  const [divider, setDivider] = useState(START);
  const [open, setOpen] = useState<string | null>(null);
  const touched = useRef(false);

  // Nudge the divider once so people see that it moves
  useEffect(() => {
    if (reducedMotion()) return;
    let frame = 0;
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        if (touched.current) return;
        const t = Math.min((now - start) / 1600, 1);
        setDivider(START - Math.sin(t * Math.PI * 2) * 9 * (1 - t * 0.5));
        if (t < 1) frame = requestAnimationFrame(tick);
        else setDivider(START);
      };
      frame = requestAnimationFrame(tick);
    }, 900);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const move = (value: number) => {
    touched.current = true;
    setOpen(null);
    setDivider(value);
  };
  const result = Math.floor((HERO_RESULT * (100 - divider)) / 100);
  const material = hotspots.find((h) => h.id === open);

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <h1 id="hero-heading">
          Interior design partner for <mark>hospitality</mark> brands
        </h1>
        <div>
          <p>
            We design places guests remember, teams enjoy working in and owners
            see a return on.
          </p>
          <div className="acts">
            <Button to="/contact">Start a project</Button>
            <a className="txt" href="/sorrel-company-profile.pdf" download>
              <DownloadSimple size={18} aria-hidden /> Company profile, PDF
              1.4 MB
            </a>
          </div>
        </div>
      </div>
      <Compare
        after="kaia-lobby"
        before="kaia-lobby-before"
        name="Kaia House Hotel lobby"
        className="hero-ba"
        value={divider}
        onChange={move}
        eager
      >
        <div className="hots">
          <div>
            {hotspots.map((h) => (
              <button
                key={h.id}
                className="hot"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                aria-expanded={open === h.id}
                aria-label={h.name}
                onFocus={() => {
                  touched.current = true;
                  // the "before" photo covers hidden points, so uncover them for keyboard users
                  if (divider > 30) setDivider(20);
                }}
                onClick={() => setOpen(open === h.id ? null : h.id)}
              >
                {open === h.id ? (
                  <X size={14} weight="bold" aria-hidden />
                ) : (
                  <Plus size={14} weight="bold" aria-hidden />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="mat" data-at={open} role="status">
          {material && (
            <div key={material.id} className="mat-card">
              <Photo name={`material-${material.swatch}`} alt="" />
              <div>
                <h2>{material.name}</h2>
                <p>{material.copy}</p>
              </div>
            </div>
          )}
        </div>
        <div className="revpar" aria-hidden>
          <span>RevPAR after reopening</span>
          <strong>+{result}%</strong>
          <em>
            <u style={{ transform: `scaleX(${result / HERO_RESULT})` }} />
          </em>
        </div>
        <figcaption>
          <b>Kaia House Hotel, Seminyak</b>
          <span>Before view is an AI concept</span>
        </figcaption>
      </Compare>
      <p className="sr-only">RevPAR rose {HERO_RESULT}% after reopening.</p>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="services">
      <div className="sv-hd">
        <div>
          <h2>One team, from first sketch to opening night</h2>
          <p>
            Six services and one process. Pick the parts you need, and see when
            each one happens.
          </p>
        </div>
        <Photo
          name="a506c"
          alt="Chair sketches, walnut samples and navy fabric on a workshop table"
          sizes="(max-width: 800px) 100vw, 65vw"
        />
      </div>
      <div className="mx" data-reveal>
        <div className="mx-h">
          <span />
          {phases.map(([name, time], i) => (
            <div key={name}>
              <b>{i + 1}</b>
              <h3>{name}</h3>
              <span>{time}</span>
            </div>
          ))}
        </div>
        {services.map((s) => (
          <div className="mx-r" key={s.name}>
            <div className="mx-n">
              <h3>{s.name}</h3>
              <p>{s.copy}</p>
              <span className="sr-only">
                From {phases[s.from][0]} to {phases[s.from + s.span - 1][0]}
              </span>
            </div>
            <div className="mx-g">
              <i />
              <i />
              <i />
              <i />
              <span
                className={`bar ${s.tone}`}
                style={{
                  left: `calc(${s.from * 25}% + 6px)`,
                  width: `calc(${s.span * 25}% - 12px)`,
                }}
              >
                {s.bar}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="note">
        <CheckCircle size={20} aria-hidden />
        The first call is free. Paid work starts with discovery week, and you
        agree to each phase before it begins.
      </p>
    </section>
  );
}

const spaceIcons = {
  Hotel: Bed,
  "Restaurant or bar": ForkKnife,
  Workplace: Desktop,
  Home: House,
  Shop: Storefront,
};

/** One simple plan per space. The outline grows with the size slider. */
const plans: Record<Space, [walls: string, accent: string]> = {
  Hotel: [
    "M20 80h200M60 20v60M100 20v60M140 20v60M180 20v60M220 20v90M220 140v40M280 20v60h60M20 120h110v60M220 110h120M197 135a22 22 0 1 1-44 0a22 22 0 1 1 44 0",
    "M250 158h50v22h-50z",
  ],
  "Restaurant or bar": [
    "M20 60h80V20M260 20v70h80M60 95a14 14 0 1 1-.1 0M120 95a14 14 0 1 1-.1 0M180 95a14 14 0 1 1-.1 0M60 140a14 14 0 1 1-.1 0M120 140a14 14 0 1 1-.1 0M180 140a14 14 0 1 1-.1 0",
    "M240 120h16v50h-16z",
  ],
  Workplace: [
    "M20 70h100V20M120 20v50h70V20M240 20v90h100M240 60h100M50 100h120v24H50zM50 142h120v20H50z",
    "M270 130h40v28h-40z",
  ],
  Home: [
    "M20 100h140M130 20v45M190 100h150M190 100v26M190 152v28M265 45h45v32h-45z",
    "M50 135h70v26H50z",
  ],
  Shop: [
    "M260 20v160M260 100h80M50 50h20v100H50zM100 50h20v100h-20zM150 50h20v100h-20z",
    "M205 85h22v40h-22z",
  ],
};

function Choice<T extends string>({
  legend,
  options,
  value,
  onChange,
  icons,
}: {
  legend: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  icons?: Record<string, typeof Bed>;
}) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="opts">
        {options.map((option) => {
          const Icon = icons?.[option];
          return (
            <label key={option}>
              <input
                type="radio"
                name={legend}
                checked={value === option}
                onChange={() => onChange(option)}
              />
              <span>
                {Icon && <Icon size={20} aria-hidden />}
                {option}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function Planner() {
  const [space, setSpace] = useState<Space>("Hotel");
  const [position, setPosition] = useState(69);
  const [condition, setCondition] = useState<Condition>("Open, but tired");
  const size = sizeFrom(position);
  const label = `${size.toLocaleString("en-US")} m²`;
  const plan = recommend(space, size, condition);
  const [walls, accent] = plans[space];
  return (
    <section id="planner" className="planner" aria-labelledby="planner-heading">
      <div>
        <h2 id="planner-heading">What would yours take?</h2>
        <p className="lead">
          Three answers, one starting point. No email needed.
        </p>
        <Choice
          legend="What is the space?"
          options={spaces}
          value={space}
          onChange={setSpace}
          icons={spaceIcons}
        />
        <fieldset>
          <legend id="size-label">
            How big is it? <b>{label}</b>
          </legend>
          <input
            className="rng"
            type="range"
            min={0}
            max={100}
            value={position}
            style={{ "--v": `${position}%` } as React.CSSProperties}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Size"
            aria-valuetext={label}
          />
          <div className="rng-l" aria-hidden>
            <span>40 m²</span>
            <span>5,000 m²</span>
          </div>
        </fieldset>
        <Choice
          legend="What state is it in?"
          options={conditions}
          value={condition}
          onChange={setCondition}
        />
      </div>
      <div className="pl-r">
        <svg className="plan" viewBox="0 0 360 200" aria-hidden>
          <g
            key={space}
            style={{
              transform: `scale(${0.58 + 0.42 * Math.min(1, position / 69)})`,
            }}
          >
            <path d="M20 20h320v160H20z" strokeWidth="4" />
            <path d={walls} />
            <path d={accent} className="accent" />
          </g>
        </svg>
        <div aria-live="polite">
          <span className="kick">We would start with</span>
          <h3>{plan.name}</h3>
          <p>{plan.why}</p>
          <dl>
            <div>
              <dt>Takes</dt>
              <dd>{plan.duration}</dd>
            </div>
            <div>
              <dt>Costs</dt>
              <dd>{plan.price}</dd>
            </div>
          </dl>
        </div>
        <Button
          to="/contact"
          search={{
            model: plan.name,
            brief: `${space}, about ${label}. ${condition}.`,
          }}
          tone="light"
        >
          Start with this plan
        </Button>
        <ol className="scale" aria-hidden>
          {models.map((m, i) => (
            <li key={m.name} data-on={i === plan.index}>
              {m.name}
            </li>
          ))}
        </ol>
        <small>
          Sample figures for this template. Discovery week gives you the real
          ones.
        </small>
      </div>
    </section>
  );
}

function Journal() {
  const [lead, ...rest] = articles;
  const card = (a: (typeof articles)[number], main = false) => (
    <Link
      key={a.slug}
      to="/journal/$slug"
      params={{ slug: a.slug }}
      className={main ? "lead-a" : undefined}
      data-reveal
    >
      <div className="crop">
        <Photo
          name={a.image}
          alt=""
          sizes={
            main
              ? "(max-width: 800px) 100vw, 65vw"
              : "(max-width: 800px) 100vw, 32vw"
          }
        />
      </div>
      <h3>{a.title}</h3>
      <p>
        {a.author}, {a.time}
      </p>
    </Link>
  );
  return (
    <section id="journal" className="journal">
      <div className="hd">
        <h2 className="caps">Notes from the studio</h2>
        <TextLink to="/journal">All notes</TextLink>
      </div>
      <div className="jr">
        {card(lead, true)}
        <div className="jr-s">{rest.slice(0, 2).map((a) => card(a))}</div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <section className="logos" aria-label="Clients and numbers">
        <div className="row">
          {logos.map(([file, name]) => (
            <img
              key={file}
              src={`/images/${file}.webp`}
              alt={name}
              width={150}
              height={48}
            />
          ))}
        </div>
        <dl className="nums">
          {numbers.map(([value, label]) => (
            <div key={label}>
              <dt>
                <CountUp value={value} />
              </dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="projects" className="projects">
        <div className="hd">
          <h2 className="caps">
            Spaces with a story, and the numbers to show for it
          </h2>
          <TextLink to="/projects">All projects</TextLink>
        </div>
        <KaiaCard />
        <div className="three">
          {projects.slice(1).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <Services />
      <Planner />
      <section className="quote" aria-label="Client story">
        <Photo
          name="kaia-reception"
          alt="Carved stone reception desk at Kaia House Hotel"
          sizes="(max-width: 800px) 100vw, 50vw"
        />
        <blockquote>
          <p>
            “Sorrel worked like part of our team for eighteen months.{" "}
            {kaia.quote}”
          </p>
          <footer>
            <Photo name="4770d" alt="" />
            <div>
              <b>Putu Ayu Wirawan</b>
              <span>General Manager, Kaia House Hotel</span>
            </div>
          </footer>
        </blockquote>
      </section>
      <section id="studio" className="team">
        <div className="tm-t">
          <h2>Led by four partners</h2>
          <p>
            You will meet at least one of them on the first call, and the same
            one on opening night.
          </p>
        </div>
        <div className="tm-g">
          {team.map((person) => (
            <article key={person.name} data-reveal>
              <div className="crop">
                <Photo name={person.image} alt={person.name} />
              </div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </article>
          ))}
        </div>
      </section>
      <Journal />
      <section id="faq" className="faq">
        <div className="fq">
          <h2>Before you write</h2>
          {faqs.map(([question, answer], i) => (
            <details key={question} name="faq" open={i === 0}>
              <summary>
                <h3>{question}</h3>
                <i aria-hidden />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <ContactCard />
      </section>
    </>
  );
}

export function ContactCard() {
  return (
    <div className="ct">
      <Photo
        name="kaia-corridor"
        alt="Timber-screened corridor with long afternoon shadows"
      />
      <div className="ct-c">
        <h2>Let’s make a place worth staying in</h2>
        <ol>
          <li>
            <b>First call</b>
            <span>Free, 30 minutes</span>
          </li>
          <li>
            <b>Discovery week</b>
            <span>$2,400, credited to your project</span>
          </li>
          <li>
            <b>Written direction</b>
            <span>Yours to keep either way</span>
          </li>
        </ol>
        <div className="acts">
          <Button to="/contact">Start a project</Button>
          <a className="txt" href="mailto:hello@sorrel.studio">
            hello@sorrel.studio
          </a>
        </div>
      </div>
    </div>
  );
}
