import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CaretLeft } from "@phosphor-icons/react";
import { kaia, projects, sectors, type Project } from "./content";
import { Button, Compare, CountUp, Photo, TextLink } from "./ui";
import { FloorPlan } from "./FloorPlan";

export function KaiaCard() {
  const project = projects[0];
  return (
    <article className="big" data-reveal>
      <Photo
        name="kaia-rooftop"
        alt="Rooftop bar at Kaia House Hotel at dusk"
        sizes="(max-width: 800px) 100vw, 65vw"
      />
      <div className="big-t">
        <span className="kick">Case study</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <dl>
          {[
            ["64", "keys"],
            ["7", "local workshops"],
            ["18", "months"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt>
                <CountUp value={value} />
              </dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
        <Button
          to="/projects/$slug"
          params={{ slug: project.slug }}
          tone="light"
        >
          Read the case study
        </Button>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const [divider, setDivider] = useState(project.start);
  return (
    <article className="pc" data-reveal>
      <Compare
        after={project.image}
        before={project.before}
        name={project.name}
        className="sm"
        sizes="(max-width: 800px) 100vw, 33vw"
        value={divider}
        onChange={setDivider}
        tags={false}
      />
      <div className="pc-t">
        <div>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
        </div>
        <div className="m">
          <strong>
            <CountUp value={project.metric} />
          </strong>
          <span>{project.result}</span>
        </div>
      </div>
      <div className="pc-b">
        <span>
          {project.city}, {project.year}
        </span>
        <TextLink
          to="/projects/$slug"
          params={{ slug: project.slug }}
          label={`View project: ${project.name}`}
        >
          View project
        </TextLink>
      </div>
    </article>
  );
}

export function ProjectsPage({
  sector,
  onSector,
}: {
  sector?: string;
  onSector: (short?: string) => void;
}) {
  const chosen = sectors.filter((s) => !sector || s.short === sector);
  const names = new Set(chosen.map((s) => s.name));
  const cards = projects.filter((p) => names.has(p.sector));
  const rest = cards.filter((p) => p !== projects[0]);
  const total = sectors.reduce((sum, s) => sum + s.count, 0);
  return (
    <>
      <section className="ix-h">
        <h1>Places with a point of view</h1>
        <div className="flt" role="group" aria-label="Filter projects">
          {[{ short: undefined, count: total }, ...sectors].map(
            ({ short, count }) => (
              <button
                key={short ?? "All"}
                aria-pressed={sector === short}
                onClick={() => onSector(short)}
              >
                {short ?? "All"} <small>{count}</small>
              </button>
            ),
          )}
        </div>
      </section>
      {cards.length > 0 && (
        <section className="projects ix" aria-label="Featured projects">
          {cards.includes(projects[0]) && <KaiaCard />}
          {rest.length > 0 && (
            <div className="three">
              {rest.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          )}
        </section>
      )}
      <section className="exp">
        <h2>Selected work since 2021</h2>
        <p className="lead">A short list. Ask us about the rest.</p>
        {chosen.map((s) => (
          <div className="xg" key={s.name}>
            <h3>
              {s.name}
              <small>
                {s.rows.length} of {s.count}
              </small>
            </h3>
            <ul>
              {s.rows.map(([name, copy, year]) => {
                const project = projects.find((p) => p.name === name);
                return (
                  <li className="xr" key={name}>
                    {project ? (
                      <Link
                        to="/projects/$slug"
                        params={{ slug: project.slug }}
                      >
                        {name}
                      </Link>
                    ) : (
                      <b>{name}</b>
                    )}
                    <span>{copy}</span>
                    <span>{year}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}

function KaiaChapters() {
  const [reception, corridor, bathroom, detail, room] = kaia.photos;
  const shot = ([file, caption]: string[], sizes: string) => (
    <figure key={file} className={`s-${file}`} data-reveal>
      <Photo name={file} alt="" sizes={sizes} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
  return (
    <>
      <section className="ph" aria-label="Photos">
        <div className="ph-a">
          {shot(reception, "(max-width: 800px) 100vw, 65vw")}
          {shot(corridor, "33vw")}
        </div>
        <div className="ph-b">
          {[bathroom, detail, room].map((p) =>
            shot(p, "(max-width: 800px) 100vw, 33vw"),
          )}
        </div>
      </section>
      <section className="mats">
        <div className="hd">
          <h2>Six materials you will want to touch</h2>
          <p>Each one was tested on site through a full rainy season.</p>
        </div>
        <div className="mt">
          {kaia.materials.map(([file, name, where, why]) => (
            <article key={file} data-reveal>
              <div className="crop">
                <Photo name={`material-${file}`} alt="" />
              </div>
              <h3>{name}</h3>
              <b>{where}</b>
              <p>{why}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="fl">
        <div>
          <h2>Guests and staff never cross</h2>
          <p>
            The old plan sent housekeeping through the lobby. We moved one door
            and gave each group its own route.
          </p>
          <ul className="lg">
            <li className="a">Guest route</li>
            <li className="b">Staff route</li>
            <li className="c">Where the photos were taken</li>
          </ul>
          <ol>
            {kaia.rooms.map((room, i) => (
              <li key={room}>
                <b>{i + 1}</b>
                {room}
              </li>
            ))}
          </ol>
        </div>
        <FloorPlan />
      </section>
      <figure className="wide">
        <Photo name="kaia-rooftop" alt="Rooftop bar at dusk" />
        <figcaption>
          The rooftop was storage for water tanks. It now seats 60 and pays for
          itself.
        </figcaption>
      </figure>
      <section className="cs-q" aria-label="Client quote">
        <Photo name="4770d" alt="" />
        <blockquote>“{kaia.quote}”</blockquote>
        <span>
          <b>Putu Ayu Wirawan</b>
          <br />
          General Manager, Kaia House Hotel
        </span>
      </section>
    </>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  const [divider, setDivider] = useState(50);
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="case">
      <header className="cs-h">
        <Link to="/projects" className="back">
          <CaretLeft size={16} weight="bold" aria-hidden /> All projects
        </Link>
        <div className="cs-t">
          <h1>{project.name}</h1>
          <p>{project.lede}</p>
        </div>
        <dl className="facts">
          {project.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>
      <Compare
        after={project.image}
        before={project.before}
        name={project.name}
        className="cs-ba"
        value={divider}
        onChange={setDivider}
        eager
      >
        <figcaption>
          <b>The same room, twice</b>
          <span>Before view is an AI concept</span>
        </figcaption>
      </Compare>
      <section className="cs-brief">
        <div className="res">
          <strong>
            <CountUp value={project.metric} />
          </strong>
          <span>{project.result}</span>
        </div>
        <div>
          <h2>The brief</h2>
          <p>{project.brief}</p>
        </div>
        <div>
          <h2>What we did</h2>
          <p>{project.approach}</p>
        </div>
      </section>
      {index === 0 && <KaiaChapters />}
      <Link to="/projects/$slug" params={{ slug: next.slug }} className="next">
        <Photo
          name={index === projects.length - 1 ? "kaia-rooftop" : next.image}
          alt=""
          sizes="(max-width: 800px) 100vw, 46vw"
        />
        <div>
          <span className="kick">Next project</span>
          <h2>{next.name}</h2>
          <p>{next.summary}</p>
        </div>
        <i>
          <ArrowRight size={28} weight="bold" aria-hidden />
        </i>
      </Link>
    </article>
  );
}
