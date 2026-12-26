import { Icon } from "../../Icon";
import { studies, type Slug } from "../../data";
import { Simulation } from "../../Simulation";

import Image from "next/image";
import { projects, github } from "../../data";
import { Poster } from "../../Poster";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = projects.find((v) => v.slug === slug);
  return {
    title: p?.name,
    description: p?.summary,
    openGraph: {
      title: p?.name,
      description: p?.summary,
      url: "/work/" + slug,
      images: ["/cover.png"],
    },
    alternates: { canonical: "/work/" + slug },
  };
}
export default async function Case({ params }: Props) {
  const { slug } = await params,
    i = projects.findIndex((v) => v.slug === slug);
  if (i < 0) notFound();
  const p = projects[i],
    next = projects[(i + 1) % projects.length],
    repo = github + "/" + p.repo;
  return (
    <section className="wrap study">
      {/* A document navigation reattaches gallery observers and enables native view transitions. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/#projects">
        <Icon name="left" /> Selected work
      </a>
      <div className="split">
        <div>
          <small>
            0{i + 1} / {p.field}
          </small>
          <h1>{p.name}</h1>
          <p className="lead">{p.intro}</p>
          <p>{p.stack}</p>
        </div>
        <figure style={{ viewTransitionName: slug }}>
          <Poster index={i} />
          <figcaption>Concept illustration · {p.field}</figcaption>
        </figure>
      </div>
      <section className="contribution">
        <h2>{p.slug === "kavach" ? "Team project" : "My role"}</h2>
        <p>{studies[p.slug as Slug].role}</p>
      </section>
      <Simulation index={i} />
      <h2 className="subhead">System flow</h2>
      <ol style={{ background: p.color }}>
        {p.flow.map((s, index) => (
          <li key={s}>
            {index > 0 && <Icon name="right" />}
            {s}
          </li>
        ))}
      </ol>
      {!i && (
        <div className="counts">
          <b>
            7,706 <small>Annotated images</small>
          </b>
          <b>
            8,203 <small>Raw boxes</small>
          </b>
          <b>
            7,145 <small>Converted images</small>
          </b>
        </div>
      )}
      {p.notes.map(([title, copy]) => (
        <div className="row" key={title}>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
      ))}
      {!i && (
        <figure className="dashboard">
          <Image
            alt="RoadGuard dashboard showing the maintenance queue ranked by priority, observations and repair status"
            src="/dashboard.webp"
            width={1400}
            height={900}
            sizes="(max-width: 900px) 90vw, 1100px"
          />
          <figcaption>
            Live dashboard capture · Demo records, independent of the training
            data and evaluation above.
          </figcaption>
        </figure>
      )}
      <section className="contribution">
        <h2>Outcome &amp; lessons</h2>
        <p>
          {studies[p.slug as Slug].result} {studies[p.slug as Slug].lesson}
        </p>
      </section>
      <div className="sources">
        {!i && (
          <a href="https://roadguard-dashboard.onrender.com">
            Live dashboard <Icon name="external" />
          </a>
        )}
        {p.demoUrl && (
          <a href={p.demoUrl}>
            Live app <Icon name="external" />
          </a>
        )}
        <a href={repo}>
          GitHub <Icon name="external" />
        </a>
        {p.evidence && (
          <a href={repo + "/blob/HEAD/" + p.evidence}>
            {p.slug === "researchforge"
              ? "Live test report"
              : p.slug === "motor"
                ? "Research paper (PDF)"
                : "Implementation notes"}{" "}
            <Icon name="external" />
          </a>
        )}
      </div>
      <a className="next" href={"/work/" + next.slug}>
        Next / {next.name} <Icon name="right" />
      </a>
    </section>
  );
}
