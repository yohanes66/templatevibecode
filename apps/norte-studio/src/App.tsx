import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRootRoute, createRoute, createRouter, Link, Outlet } from "@tanstack/react-router";
import { cases, chapters, copy, programs, quote, services, type Case } from "./content";
import { Bar, Dialog, follow, Follow, Footer, Gallery, pad, Photo, useWordmark } from "./parts";

const last = chapters.length - 1;
const useTitle = (title: string) => useEffect(() => { document.title = title; }, [title]);

function ChapterHeader({ number }: { number: number }) {
  return <header className="chapter-header mono"><span>Ch. {pad(number)} / {chapters[number]}</span><span>{pad(number)} / {pad(last)}</span></header>;
}

function useChapter() {
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    // The current chapter is the last one whose top has passed a line 38% down the screen.
    const sections = [...document.querySelectorAll("section[id^=chapter-]")];
    const seen = new IntersectionObserver(() => {
      setChapter(Math.max(0, sections.filter(section => section.getBoundingClientRect().top <= innerHeight * 0.38).length - 1));
    }, { rootMargin: "-38% 0px -62% 0px" });
    sections.forEach(section => seen.observe(section));
    return () => seen.disconnect();
  }, []);
  return chapter;
}

function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  return <div className="services" onPointerMove={follow} onPointerLeave={() => setHover(null)}>
    {services.map((service, i) => <article className="service" key={service.name} data-open={open === i || undefined}>
      <h3><button className="service-row" aria-expanded={open === i} aria-controls={`service-${i}`} onClick={() => setOpen(open === i ? null : i)} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
        <span className="service-index mono">{pad(i + 1)}</span>
        <span className="service-name">{service.name}</span>
        <span className="service-text">{service.description}</span>
        <span className="service-toggle mono">{open === i ? "[ Close ]" : "[ + Info ]"}</span>
      </button></h3>
      <div className="service-panel" id={`service-${i}`} inert={open !== i}><div>
        <p className="service-text">{service.description}</p>
        <Gallery label={`${service.name}, photo series`} photos={service.images.map((image, n) => ({ image, alt: `${service.name}, photo ${n + 1} of ${service.images.length}` }))} />
      </div></div>
    </article>)}
    <Follow photos={services.map(service => ({ name: service.photo }))} active={open === hover ? null : hover} />
  </div>;
}

function Cases({ level: Heading = "h2" }: { level?: "h1" | "h2" }) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [hover, setHover] = useState<number | null>(null);
  const change = (next: typeof view) => {
    if (next === view) return;
    const update = () => flushSync(() => { setHover(null); setView(next); });
    if (document.startViewTransition) document.startViewTransition(update); else update();
  };
  return <>
    <div className="intro work-intro">
      <Heading>Selected work</Heading>
      <div className="mono"><span>{cases.length} cases, 2023 to 2026</span><div role="group" aria-label="View">{(["grid", "list"] as const).map(name => <button key={name} aria-pressed={view === name} onClick={() => change(name)}>{name}</button>)}</div></div>
    </div>
    {view === "grid"
      ? <div className="case-grid">{cases.map(item => <Link key={item.slug} to="/work/$slug" params={{ slug: item.slug }} viewTransition className="case-card">
          <div className="crop"><Photo name={item.image} alt={item.alt} morph={item.slug} /></div>
          <div className="case-info"><h3 style={{ viewTransitionName: `name-${item.slug}` }}>{item.name}</h3><span className="mono">{item.type}</span><span className="mono">{item.year}</span></div>
        </Link>)}</div>
      : <div className="case-list" onPointerMove={follow} onPointerLeave={() => setHover(null)}>{cases.map((item, i) => <Link key={item.slug} to="/work/$slug" params={{ slug: item.slug }} viewTransition className="case-row" onPointerEnter={() => setHover(i)}>
          <span className="mono">{item.year}</span><h3 style={{ viewTransitionName: `name-${item.slug}` }}>{item.name}</h3><span className="mono">{item.type}</span>
        </Link>)}<Follow photos={cases.map(item => ({ name: item.image, morph: item.slug }))} active={hover} /></div>}
  </>;
}

function Landing() {
  const chapter = useChapter();
  const logo = useRef<HTMLAnchorElement>(null);
  const { mark, dock } = useWordmark(logo);
  const [program, setProgram] = useState<typeof programs[number] | null>(null);
  useTitle("Norte: communication, influence, events and content");

  return <>
    <a href="#chapter-1" className="skip-link">Skip to content</a>
    <Bar logo={logo} dock={dock} count={`${pad(chapter)} / ${pad(last)}`} label={chapters[chapter]} progress={chapter / last} />
    <main>
      <h1 className="wordmark" ref={mark} data-dock={dock}>Norte</h1>
      <section id="chapter-0" className="prologue">
        <p className="statement"><span>We make brands visible.</span> <span>Then unforgettable.</span></p>
        <Photo name="prologue.webp" alt="Two models on a concrete runway in Jakarta" eager />
      </section>

      <section id="chapter-1">
        <ChapterHeader number={1} />
        <div className="beginning">
          <div><img src="/images/emblem-88.svg" alt="" width="88" height="88" /><p className="mono">Est. 2019, Jakarta</p></div>
          <div>
            <h2 className="lead ink-in">{copy.lead.split(" ").map((word, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{word} </span>)}</h2>
            <div className="beginning-more"><p>{copy.supporting}</p><ul className="mono"><li>[ Honest ]</li><li>[ Integrated ]</li><li>[ Curious ]</li></ul></div>
          </div>
        </div>
      </section>

      <section id="chapter-2">
        <ChapterHeader number={2} />
        <div className="intro"><h2>Four disciplines. One story, told everywhere.</h2></div>
        <Services />
      </section>

      <section id="chapter-3"><ChapterHeader number={3} /><Cases /></section>

      <section id="chapter-4">
        <ChapterHeader number={4} />
        <div className="intro split"><h2>Made in Jakarta. Told worldwide.</h2><p>{copy.origin}</p></div>
        <div className="backstage"><Photo name="backstage.webp" alt="Models and the Norte team backstage" /></div>
        <div className="intro split giving"><h3>More than just press</h3><p>{copy.giving}</p></div>
        <div className="programs">{programs.map(item => <article key={item.name}>
          <div className="crop"><Photo name={item.image} alt={item.alt} /></div>
          <h4>{item.name}</h4><p>{item.description}</p>
          <button className="action mono" onClick={() => setProgram(item)} aria-label={`About the program: ${item.name}`}>[ About the program ]</button>
        </article>)}</div>
      </section>

      <section id="chapter-5">
        <ChapterHeader number={5} />
        <Quote {...quote} />
        <div className="contact"><h2>Shall we write the next chapter of your brand?</h2><div><a href="mailto:hello@norte.studio">hello@norte.studio</a><a className="button mono" href="mailto:hello@norte.studio">[ Contact us ]</a></div></div>
      </section>
    </main>
    <Footer />
    {program && <Dialog title={program.name} close={() => setProgram(null)}><Photo name={program.image} alt={program.alt} /><div className="note-text"><h2>{program.name}</h2><p>{program.more}</p><a className="action mono" href="mailto:hello@norte.studio">[ Get in touch ]</a></div></Dialog>}
  </>;
}

function Quote({ text, name, role }: typeof quote) {
  return <figure className="quote"><figcaption><span className="card-title">{name}</span><span className="mono">{role}</span></figcaption><blockquote className="lead">“{text}”</blockquote></figure>;
}

function Work() {
  useTitle("Selected work | Norte");
  return <><Bar count={`${cases.length} cases`} label="Selected work" /><main className="work-page"><Cases level="h1" /></main><Footer /></>;
}

function CasePage() {
  const { slug } = caseRoute.useParams();
  const item = cases.find(entry => entry.slug === slug);
  return item ? <CaseStudy key={item.slug} item={item} /> : <Missing title="We could not find that case" />;
}

function CaseStudy({ item }: { item: Case }) {
  const index = cases.indexOf(item), next = cases[(index + 1) % cases.length];
  useTitle(`${item.name} | Norte`);
  return <>
    <Bar count={<><span className="bar-wide">Work </span>{index + 1} / {cases.length}</>} label={item.name} progress={(index + 1) / cases.length} />
    <main>
      <div className="case-title"><h1>{item.name}</h1><span className="mono">{item.type}, {item.year}</span></div>
      <div className="cover"><Photo name={item.image} alt={item.alt} morph={item.slug} position={item.coverPosition} eager /></div>
      <dl className="facts">{Object.entries(item.facts).map(([label, value]) => <div key={label}><dt className="mono">{label}</dt><dd>{value}</dd></div>)}</dl>
      <p className="lead summary">{item.summary}</p>
      {item.sections?.map(section => <section className="case-section" key={section.label}>
        <div><p className="mono">{section.label}</p><h2>{section.title}</h2><p>{section.text}</p></div>
        <div className="crop"><Photo name={section.image} alt={section.alt} /></div>
      </section>)}
      {item.results && <dl className="results">{item.results.map(result => <div key={result.value}><dt>{result.label}</dt><dd>{result.value}</dd></div>)}</dl>}
      {item.quote && <Quote {...item.quote} />}
      {item.gallery && <Gallery label={`${item.name}, photos`} photos={item.gallery} />}
      <Link to="/work/$slug" params={{ slug: next.slug }} viewTransition className="next-case"><span className="mono">Next case</span><h2>{next.name}</h2><div className="crop"><Photo name={next.image} alt={next.alt} morph={next.slug} /></div></Link>
    </main>
    <Footer />
  </>;
}

function Missing({ title = "This chapter is not written yet" }: { title?: string }) {
  useTitle("Page not found | Norte");
  return <><Bar count="404" label="Not found" /><main className="missing"><h1>{title}</h1><Link className="action mono" to="/work">[ See all work ]</Link></main><Footer /></>;
}

const rootRoute = createRootRoute({ component: Outlet, notFoundComponent: () => <Missing /> });
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: Landing });
const workRoute = createRoute({ getParentRoute: () => rootRoute, path: "/work", component: Work });
const caseRoute = createRoute({ getParentRoute: () => rootRoute, path: "/work/$slug", component: CasePage });
export const router = createRouter({ routeTree: rootRoute.addChildren([indexRoute, workRoute, caseRoute]), scrollRestoration: true, scrollRestorationBehavior: "instant" });
declare module "@tanstack/react-router" { interface Register { router: typeof router } }
