import type { CSSProperties } from "react";
import { Lab } from "./Lab";
import { jobTools, education, coverName } from "./data";
import { Icon } from "./Icon";
import Archive from "./Archive";
import { Avatar, Badge } from "./Avatar";
import { Heading } from "./Chrome";
import Skills from "./Skills";
import { Simulation } from "./Simulation";
import { portraitSet, portraitSizes, studies, type Slug, github } from "./data";

import {
  accessGuides,
  galleryCopy,
  highlights,
  bio,
  projects,
  jobs,
  credentials,
  profiles,
  origin,
  email,
} from "./data";
import { Poster } from "./Poster";
import Motion from "./Motion";
export const metadata = { alternates: { canonical: "/" } };
const letters = [
  ["P", 0, 9, 18.8, -10],
  ["O", 12, 22, 14.2, 9],
  ["R", 20, 6, 15.4, 19],
  ["T", 34.5, 0, 16.8, -5],
  ["F", 54, 2, 15.4, 11],
  ["O", 65, 19, 13, 8],
  ["L", 75.3, 10, 14.5, -11],
  ["I", 86, 5, 14, 12],
  ["O", 88, 20, 12.8, 8],
] as const;
export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet={portraitSet}
        imageSizes={portraitSizes}
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Gaurav Chauhan",
            url: origin,
            sameAs: Object.values(profiles),
            jobTitle: bio.title,
            image: origin + "/portrait.webp",
            knowsAbout: [
              "Computer vision",
              "Machine learning",
              "Software engineering",
            ],
            email,
          }),
        }}
      />
      <Motion />
      <section className="hero">
        <div className="cover">
          <h1>
            <span className="sr">Gaurav Chauhan — Portfolio</span>
            {letters.map(([l, x, y, s, r], i) => (
              <span
                aria-hidden
                key={i}
                style={{
                  left: x + "%",
                  top: y + "cqw",
                  fontSize: s + "cqw",
                  rotate: `calc(${r}deg + var(--spin,0deg))`,
                  animationDelay: `${300 + i * 42}ms, ${930 + i * 42}ms`,
                  animationDuration: `630ms, ${3600 + ((i * 475) % 1700)}ms`,
                }}
              >
                {l}
              </span>
            ))}
          </h1>
          <Avatar />
          <div className="intro">
            <b>{coverName}</b>
            <strong>{bio.heroSubtitle}</strong>
            <p>{bio.intro}</p>
            <span>{bio.internship}</span>
            <span>{bio.location}</span>
            <a className="scroll" href="#about">
              <Icon name="down" />
              Scroll to explore
            </a>
          </div>
          <div className="actions">
            <a href="#work">
              <svg
                className="coverArrow"
                aria-hidden
                viewBox="0 0 160 94"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 19C30 57 91 51 80 19C71 -6 39 14 60 37C80 59 128 37 147 86M125 76L147 86L153 62" />
              </svg>
              {bio.explore} <Icon name="down" />
            </a>
            <a href="#contact">
              {bio.talk} <Icon name="down" />
            </a>
            <div>
              <a href={profiles.GitHub}>
                GitHub <Icon name="external" />
              </a>
              <a href={profiles.LinkedIn}>
                LinkedIn <Icon name="external" />
              </a>
              <a href="/gaurav-chauhan.pdf" download>
                Résumé <Icon name="download" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="wrap about">
        <Badge />
        <div>
          <small>02 / About</small>
          <h2>
            {bio.heading} <em>{bio.emphasis}</em>
          </h2>
          <p className="lead">{bio.about}</p>
          <p>{bio.journey}</p>
          <p>{bio.experience}</p>
          <p>{bio.approach}</p>
          <p>{bio.invitation}</p>
          <div className="connect">
            <a href="#contact">
              {bio.talk} <Icon name="down" />
            </a>
            <a href={"mailto:" + email}>
              {email} <Icon name="external" />
            </a>
          </div>
        </div>
      </section>
      <section id="work" className="wrap">
        <div className="index-head">
          <small>03 / Project index</small>
          <a href="#projects">
            Find a project <Icon name="down" />
          </a>
        </div>
        <h2 className="outline">Selected work</h2>
        <details className="method">
          <summary>
            <Icon name="plus" />
            {bio.methodTitle}
          </summary>
          <p>{bio.method}</p>
        </details>
        <div className="ribbon" aria-hidden>
          {projects.map((project, i) => (
            <Poster index={i} key={project.slug} />
          ))}
        </div>

        <Archive
          interlude={
            <>
              <section className="wrap" id="experience">
                <small>04 / Field notes</small>
                <Heading text="Experience" />
                {jobs.map(([date, title, org, description], i) => (
                  <div className="job" key={date}>
                    <div>
                      <b>{date}</b>
                      <small>Completed</small>
                    </div>
                    <div>
                      <h3>{title}</h3>
                      {org}
                    </div>
                    <div>
                      <p>{description}</p>
                      <details open={i === 0}>
                        <summary>
                          <Icon name="plus" />
                          {jobTools[i]}
                        </summary>
                        <ul>
                          {highlights[i].map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>

                        {!i && (
                          // eslint-disable-next-line @next/next/no-html-link-for-pages
                          <a href="/work/calix">
                            Calix <Icon name="right" />
                          </a>
                        )}
                      </details>
                    </div>
                  </div>
                ))}
              </section>
              <Lab />
              <Skills />
            </>
          }
        >
          {projects.map((p, i) => {
            const study = studies[p.slug as Slug];
            return (
              <section
                className="entry"
                key={p.slug}
                style={{ "--project-color": p.color } as CSSProperties}
              >
                <a
                  className="art"
                  href={"/work/" + p.slug}
                  aria-label={p.name + " case study"}
                  style={{ viewTransitionName: p.slug }}
                >
                  <Poster index={i} />
                </a>
                <div className="copy">
                  <small>
                    {p.field} · {accessGuides[p.slug as Slug][0]}
                  </small>
                  <h3>
                    <a href={"/work/" + p.slug}>{p.name}</a>
                  </h3>
                  <p>{p.summary}</p>
                  {i < 3 && (
                    <>
                      <p>
                        <strong>
                          {p.slug === "kavach"
                            ? galleryCopy.team
                            : galleryCopy.role}
                        </strong>{" "}
                        {study.role}
                      </p>
                      <p>
                        <strong>{galleryCopy.result}</strong> {study.result}
                      </p>
                    </>
                  )}
                  <small>{p.stack}</small>
                  <div className="projectLinks">
                    <a
                      aria-label={"Read " + p.name + " case study"}
                      href={"/work/" + p.slug}
                    >
                      Case study <Icon name="right" />
                    </a>
                    <a href={github + "/" + p.repo}>
                      GitHub <Icon name="external" />
                    </a>
                    {p.slug === "calix" && (
                      <a href={github + "/" + p.repo + accessGuides.calix[6]}>
                        {accessGuides.calix[5]} <Icon name="external" />
                      </a>
                    )}
                    {p.demoUrl && (
                      <a href={p.demoUrl}>
                        Demo <Icon name="external" />
                      </a>
                    )}
                  </div>
                </div>
                <Simulation index={i} />
              </section>
            );
          })}
        </Archive>
      </section>
      <section className="wrap split education">
        <div>
          <small>08 / Education</small>
          <h2>UPES</h2>
          <p>{education.location}</p>
          <p className="lead">{education.course}</p>
        </div>
        <div>
          <h3>Credentials &amp; achievements</h3>
          {credentials.map((c, i) =>
            i === 3 ? (
              <div className="row" key={c}>
                <Icon name="star" />
                <a href={profiles.LeetCode}>
                  {c} <Icon name="external" />
                </a>
              </div>
            ) : (
              <details key={c} className="credential">
                <summary>
                  <Icon name="star" />
                  {c}
                  <Icon name="plus" />
                </summary>
                <div>
                  <small>{education.preview}</small>
                  <b>{coverName}</b>
                  <p>{c}</p>
                </div>
              </details>
            ),
          )}
        </div>
      </section>
    </>
  );
}
