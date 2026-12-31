import { Engineering } from "../../Engineering";
import { Icon } from "../../Icon";
import {
  accessGuides,
  guideLabels,
  projects,
  github,
  demoCopy,
  studies,
  type Slug,
} from "../../data";
import { Simulation } from "../../Simulation";

import { Fragment } from "react";
import Image from "next/image";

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
  const [availability, title, context, task, check, label, path] =
    accessGuides[p.slug as Slug];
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
            {String(i + 1).padStart(2, "0")} / {p.field}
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
      <section className="access-guide" aria-labelledby="access-title">
        <div>
          <span style={{ backgroundColor: p.color }}>{availability}</span>
          <h2 id="access-title">{title}</h2>
          <p>{context}</p>
          <a href={path.startsWith("/") ? repo + path : path}>
            {label} <Icon name="external" />
          </a>
        </div>
        <dl>
          <dt>{guideLabels.try}</dt>
          <dd>{task}</dd>
          <dt>{guideLabels.check}</dt>
          <dd>{check}</dd>
        </dl>
      </section>
      {p.walkthrough && (
        <section className="demoEvidence" aria-labelledby="demo-title">
          <div className="index-head">
            <h2 id="demo-title" className="subhead">
              {demoCopy.heading}
            </h2>
            <a href={p.demoUrl}>
              {slug === "roadguard" ? demoCopy.dashboard : demoCopy.app}{" "}
              <Icon name="external" />
            </a>
          </div>
          <div className="demoLayout">
            <div>
              <h3>{p.walkthrough.result}</h3>
              <p>{p.walkthrough.context}</p>
              {slug === "researchforge" && (
                <a href={repo + "/blob/HEAD/" + p.evidence}>
                  {demoCopy.report} <Icon name="external" />
                </a>
              )}
            </div>
            <fieldset className="demoScreens">
              <legend className="sr">{demoCopy.choose}</legend>
              {p.walkthrough.screens.map((screen, index) => {
                const { src, label, caption, alt } = screen;
                return (
                  <Fragment key={src}>
                    <input
                      className="sr"
                      type="radio"
                      name="demo-screen"
                      id={"screen-" + index}
                      defaultChecked={index === 0}
                    />
                    <label htmlFor={"screen-" + index}>{label}</label>
                    <figure>
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={demoCopy.expand + " · " + label}
                      >
                        <Image
                          src={src}
                          width={"width" in screen ? screen.width : 1440}
                          height={"height" in screen ? screen.height : 960}
                          alt={alt}
                          unoptimized
                        />
                        <span>
                          {demoCopy.expand} <Icon name="external" />
                        </span>
                      </a>
                      <figcaption>{caption}</figcaption>
                    </figure>
                  </Fragment>
                );
              })}
            </fieldset>
          </div>
        </section>
      )}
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
      <Engineering slug={p.slug as Slug} color={p.color} repo={repo} />
      {p.notes.map(([title, copy]) => (
        <div className="row" key={title}>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
      ))}
      <section className="contribution">
        <h2>Outcome &amp; lessons</h2>
        <p>
          {studies[p.slug as Slug].result} {studies[p.slug as Slug].lesson}
        </p>
      </section>
      <div className="sources">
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
