import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";
import { ArrowRight, List, X } from "@phosphor-icons/react";
import { articles, inquiryUrl, models, projects, sectors } from "./content";
import { Button, Photo } from "./ui";
import { Home } from "./Home";
import { ProjectPage, ProjectsPage } from "./Projects";

const nav = [
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/", hash: "services" },
  { label: "Planner", to: "/", hash: "planner" },
  { label: "Studio", to: "/", hash: "studio" },
  { label: "Journal", to: "/journal" },
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.href]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      document.querySelector<HTMLButtonElement>(".burger")?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="top">
      <div className="pill">
        <Link to="/" className="brand" aria-label="Sorrel Studio home">
          <i aria-hidden>S</i>Sorrel Studio
        </Link>
        <nav aria-label="Main navigation">
          {nav.map(({ label, ...to }) => (
            <Link key={label} {...to} activeOptions={{ includeHash: true }}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <Button to="/contact">Start a project</Button>
      <button
        className="burger"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} aria-hidden /> : <List size={22} aria-hidden />}
      </button>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {nav.map(({ label, ...to }) => (
            <Link key={label} {...to} onClick={() => setOpen(false)}>
              {label}
              <ArrowRight size={18} aria-hidden />
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)}>
            Start a project
            <ArrowRight size={18} aria-hidden />
          </Link>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span className="script" aria-hidden>
        Sorrel
      </span>
      <div className="f-cols">
        <div>
          <h2>Site</h2>
          <Link to="/projects">Projects</Link>
          <Link to="/" hash="services">
            Services
          </Link>
          <Link to="/" hash="planner">
            Project planner
          </Link>
          <Link to="/journal">Journal</Link>
        </div>
        <div>
          <h2>Studio</h2>
          <Link to="/" hash="studio">
            Team
          </Link>
          <Link to="/press">Press room</Link>
          <a href="mailto:jobs@sorrel.studio">Careers</a>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Jakarta</h2>
          <p>
            Jl. Kemang Raya No. 18
            <br />
            South Jakarta 12730
            <br />
            +62 21 0000 0000
          </p>
        </div>
        <div>
          <h2>Bali</h2>
          <p>
            Jl. Raya Pengosekan 7<br />
            Ubud, Gianyar 80571
            <br />
            +62 361 000 000
          </p>
        </div>
        <div>
          <h2>Singapore</h2>
          <p>
            12 Duxton Road, #03-01
            <br />
            Singapore 089484
            <br />
            +65 0000 0000
          </p>
        </div>
      </div>
      <div className="f-legal">
        <span>© Sorrel Studio 2026. A free website template.</span>
        <Link to="/privacy">Privacy policy</Link>
      </div>
    </footer>
  );
}

function PageHead({ children, lede }: { children: ReactNode; lede?: string }) {
  return (
    <header className="page-head">
      <h1>{children}</h1>
      {lede && <p className="lead">{lede}</p>}
    </header>
  );
}

function JournalPage() {
  return (
    <div className="inner-page">
      <PageHead lede="Thoughts on the places we make, the materials we live with and the details that matter.">
        Notes from the studio
      </PageHead>
      <div className="notes">
        {articles.map((article) => (
          <Link
            key={article.slug}
            to="/journal/$slug"
            params={{ slug: article.slug }}
          >
            <div className="crop">
              <Photo
                name={article.image}
                alt=""
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>
            <h2>{article.title}</h2>
            <p>
              {article.author}, {article.time}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ArticlePage() {
  const { slug } = articleRoute.useParams();
  const index = articles.findIndex((a) => a.slug === slug);
  const article = articles[index];
  if (!article) return <NotFound />;
  const next = articles[(index + 1) % articles.length];
  return (
    <article className="inner-page article-detail">
      <PageHead lede={`${article.author}, ${article.date}. ${article.time}.`}>
        {article.title}
      </PageHead>
      <Photo name={article.image} alt="" className="article-cover" eager />
      <div className="article-body">
        {article.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Link to="/journal/$slug" params={{ slug: next.slug }} className="lnk">
          Next note: {next.title}{" "}
          <ArrowRight size={14} weight="bold" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

function ContactPage() {
  const { model, brief } = contactRoute.useSearch();
  const [prepared, setPrepared] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name));
    window.location.href = inquiryUrl(
      field("name"),
      field("email"),
      field("type"),
      field("message"),
    );
    setPrepared(true);
  }
  return (
    <div className="inner-page contact-page">
      <div>
        <PageHead lede="A new hotel, a restaurant, a place to work or a home to grow into. The first call is free and takes 30 minutes.">
          Tell us about your space
        </PageHead>
        <a className="txt" href="mailto:hello@sorrel.studio">
          hello@sorrel.studio
        </a>
      </div>
      <form onSubmit={submit} key={`${model}${brief}`}>
        <label>
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Alex Tan"
            maxLength={120}
          />
        </label>
        <label>
          Email address
          <input
            required
            name="email"
            autoComplete="email"
            type="email"
            placeholder="alex@company.com"
            maxLength={254}
          />
        </label>
        <label>
          What do you have in mind?
          <select name="type" defaultValue={model || "Not sure yet"}>
            {["Not sure yet", ...models.map((m) => m.name)].map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label>
          A little about your project
          <textarea
            required
            name="message"
            rows={5}
            defaultValue={brief}
            placeholder="Location, scope, timeline and anything else you’d like us to know."
            maxLength={5000}
          />
        </label>
        <button className="btn ink" type="submit">
          <b>Prepare email</b>
          <i>
            <ArrowRight size={16} weight="bold" aria-hidden />
          </i>
        </button>
        <p className="form-note">
          This opens your email app with your inquiry. Nothing is sent or stored
          on this website.
        </p>
        {prepared && (
          <p role="status" className="form-status">
            Your draft is ready in your email app. You can also write directly
            to hello@sorrel.studio.
          </p>
        )}
      </form>
    </div>
  );
}

function PressPage() {
  return (
    <div className="inner-page">
      <PageHead lede="Sorrel is a collective of interior designers, architects and makers across Jakarta, Bali and Singapore.">
        Press room
      </PageHead>
      <div className="press-grid">
        <Photo
          name="kaia-rooftop"
          alt="Rooftop bar at Kaia House Hotel at dusk"
          sizes="(max-width: 800px) 100vw, 50vw"
        />
        <div>
          <h2>Company profile</h2>
          <p>
            Meet the studio, see our services and read about four projects. PDF,
            1.4 MB.
          </p>
          <a className="btn ink" href="/sorrel-company-profile.pdf" download>
            <b>Download profile</b>
            <i>
              <ArrowRight size={16} weight="bold" aria-hidden />
            </i>
          </a>
          <h2>Media enquiries</h2>
          <p>
            For project photos, interviews and studio information, write to our
            press team.
          </p>
          <a className="txt" href="mailto:press@sorrel.studio">
            press@sorrel.studio
          </a>
        </div>
      </div>
    </div>
  );
}

function PrivacyPage() {
  return (
    <article className="inner-page">
      <PageHead>Your privacy</PageHead>
      <div className="article-body flush">
        <p>
          This demo template has no analytics, no advertising cookies and no
          contact database.
        </p>
        <h2>Contact form</h2>
        <p>
          The form prepares a draft in your own email app. The website does not
          send or store what you type. Sending that email is your choice.
        </p>
        <h2>Before and after photos</h2>
        <p>
          The before photos are AI-made concepts that show how the slider works.
          They are not photos of real renovations.
        </p>
        <p>
          Questions? Write to{" "}
          <a href="mailto:hello@sorrel.studio">hello@sorrel.studio</a>.
        </p>
      </div>
    </article>
  );
}

function NotFound() {
  return (
    <div className="inner-page">
      <PageHead lede="The page you’re looking for could not be found.">
        This space is still on the drawing board
      </PageHead>
      <Button to="/">Back to the studio</Button>
    </div>
  );
}

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const project = projects.find((p) => pathname === `/projects/${p.slug}`);
    const article = articles.find((a) => pathname === `/journal/${a.slug}`);
    const pages: Record<string, string> = {
      "/projects": "Projects",
      "/journal": "Notes from the studio",
      "/contact": "Start a project",
      "/press": "Press room",
      "/privacy": "Privacy",
    };
    const title = project?.name || article?.title || pages[pathname];
    document.title = title
      ? `${title} | Sorrel Studio`
      : "Sorrel Studio | Interior & hospitality design";
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight)
        element.classList.add("reveal-ready");
      observer.observe(element);
    });
    const revealAll = () =>
      document
        .querySelectorAll(".reveal-ready")
        .forEach((el) => el.classList.add("is-visible"));
    media.addEventListener("change", revealAll);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", revealAll);
    };
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: NotFound,
});
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects",
  // `sector` is always returned, so an unknown value never reaches the page
  validateSearch: (search: Record<string, unknown>): { sector?: string } => ({
    sector: sectors.find((s) => s.short === search.sector)?.short,
  }),
  component: function Projects() {
    const { sector } = projectsRoute.useSearch();
    const navigate = projectsRoute.useNavigate();
    return (
      <ProjectsPage
        sector={sector}
        onSector={(short) =>
          navigate({ search: { sector: short }, resetScroll: false })
        }
      />
    );
  },
});
const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects/$slug",
  component: function Project() {
    const { slug } = projectRoute.useParams();
    const project = projects.find((p) => p.slug === slug);
    return project ? (
      <ProjectPage key={slug} project={project} />
    ) : (
      <NotFound />
    );
  },
});
const journalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/journal",
  component: JournalPage,
});
const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/journal/$slug",
  component: ArticlePage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
  validateSearch: (
    search: Record<string, unknown>,
  ): { model?: string; brief?: string } => ({
    model: models.find((m) => m.name === search.model)?.name,
    brief:
      typeof search.brief === "string" ? search.brief.slice(0, 200) : undefined,
  }),
});
const pressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/press",
  component: PressPage,
});
const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy",
  component: PrivacyPage,
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([
    homeRoute,
    projectsRoute,
    projectRoute,
    journalRoute,
    articleRoute,
    contactRoute,
    pressRoute,
    privacyRoute,
  ]),
  scrollRestoration: true,
  scrollRestorationBehavior: "instant",
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
