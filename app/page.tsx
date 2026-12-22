import Archive from "./Archive";
import { Avatar, Badge } from "./Avatar";
import { Heading } from "./Chrome";
import Skills from "./Skills";
import { Simulation } from "./Simulation";
import {
  portraitSet,
  portraitSizes,
  studies,
  type Slug,
  github,
  demo,
} from "./data";

import {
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
  ["P", 0, 11, 21, -7],
  ["O", 12, 23, 15, -9],
  ["R", 21, 7, 16, 25],
  ["T", 35, 0, 20, -3],
  ["F", 54, 6, 17, 15],
  ["O", 62, 19, 14, 6],
  ["L", 73, 14, 15, -9],
  ["I", 84, 6, 16, 12],
  ["O", 87, 21, 13, 9],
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
            jobTitle: "AI/ML Engineer",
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
            <b>Gaurav Chauhan</b>
            <p>{bio.intro}</p>
          </div>
          <div className="actions">
            <a href="#work">View My Work ↗</a>
            <a href="/gaurav-chauhan.pdf" download>
              Download Résumé ↓
            </a>
            <div>
              <a href={profiles.GitHub}>GitHub ↗</a>
              <a href={profiles.LinkedIn}>LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="wrap about">
        <Badge />
        <div>
          <small>02 / About</small>
          <h2>
            Hi, I’m <em>Gaurav.</em>
          </h2>
          <p className="lead">{bio.about}</p>
          <p>{bio.question}</p>
          <details>
            <summary>How I work</summary>
            <p>{bio.method}</p>
          </details>
          <a href={"mailto:" + email}>{email} ↗</a>
        </div>
      </section>
      <section id="work" className="wrap">
        <div className="index-head">
          <small>03 / Project index</small>
          <a href="#projects">Find a project ↓</a>
        </div>
        <h2 className="outline">Selected work</h2>
        <div className="ribbon" aria-hidden>
          {projects.map((project, i) => (
            <Poster index={i} key={project.slug} />
          ))}
        </div>

        <Archive>
          {projects.map((p, i) => {
            const study = studies[p.slug as Slug];
            return (
              <section className="entry" key={p.slug}>
                <a
                  className="art"
                  href={"/work/" + p.slug}
                  aria-label={p.name + " case study"}
                  style={{ viewTransitionName: p.slug }}
                >
                  <Poster index={i} />
                </a>
                <div className="copy">
                  <small>{p.field}</small>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  {i < 3 && (
                    <>
                      <p>{study.role}</p>
                      <p>{study.result}</p>
                    </>
                  )}
                  <small>{p.stack}</small>
                  <div className="projectLinks">
                    <a href={"/work/" + p.slug}>Case study →</a>
                    <a href={github + "/" + p.repo}>GitHub ↗</a>
                    {!i && <a href={demo}>Demo ↗</a>}
                  </div>
                </div>
                <Simulation index={i} />
              </section>
            );
          })}
        </Archive>
      </section>
      <section className="wrap" id="experience">
        <small>04 / Field notes</small>
        <Heading text="Experience" />
        {jobs.map(([date, title, org], i) => (
          <div className="job" key={date}>
            <div>
              <b>{date}</b>
              <small>Completed</small>
            </div>
            <div>
              <h3>{title}</h3>
              {org}
            </div>
            <ul>
              {highlights[i].map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <Skills />
      <section className="wrap split education">
        <div>
          <small>06 / Education</small>
          <h2>UPES</h2>
          <p>Dehradun · 2024 – present</p>
          <p>
            B.Tech in Computer Science &amp; Engineering
            <br />
            Artificial Intelligence &amp; Machine Learning
          </p>
        </div>
        <div>
          <h3>Credentials &amp; achievements</h3>
          {credentials.map((c, i) => (
            <div className="row" key={c}>
              {i === 3 ? <a href={profiles.LeetCode}>{c} ↗</a> : c}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
