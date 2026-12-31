import { Fragment, type CSSProperties } from "react";
import { blueprints, drawingCopy as copy, inspection, type Slug } from "./data";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      className="direction"
      viewBox="0 0 40 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M1 8h36m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Engineering({
  slug,
  color,
  repo,
}: {
  slug: Slug;
  color: string;
  repo: string;
}) {
  const { system, structure, states, lifecycle, branch, example } =
    blueprints[slug];
  return (
    <section
      className="engineering"
      style={{ "--tint": color } as CSSProperties}
    >
      <h2 className="subhead">{copy.heading}</h2>
      <p>{copy.description}</p>
      {copy.views.map((view, i) => (
        <figure key={view} className="drawing">
          <figcaption>
            <span>0{i + 1}</span>
            <h3>{view}</h3>
            <p>{[structure, lifecycle, example][i]}</p>
          </figcaption>
          <div className="drawing-board">
            {i === 0 ? (
              <div className="architecture">
                {[0, 3].map((start) => (
                  <div className="lane-map" key={start}>
                    {system.slice(start, start + 3).map((label, j) => (
                      <Fragment key={label}>
                        {j > 0 && <Arrow />}
                        <b>{label}</b>
                      </Fragment>
                    ))}
                  </div>
                ))}
              </div>
            ) : i === 1 ? (
              <div className="state-map">
                {states.map((label, j) =>
                  j % 2 ? (
                    <span key={j}>
                      {label}
                      <Arrow />
                    </span>
                  ) : (
                    <b key={j}>{label}</b>
                  ),
                )}
              </div>
            ) : (
              <div className="branch-map">
                <b>{branch[0]}</b>
                <Arrow />
                <strong>{branch[1]}</strong>
                <div className="outcomes">
                  {copy.branches.map((label, j) => (
                    <div key={label}>
                      <b>{label}</b>
                      {branch[j + 2]}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </figure>
      ))}
      {slug === "roadguard" && <Inspection repo={repo} />}
    </section>
  );
}
function Inspection({ repo }: { repo: string }) {
  return (
    <section className="inspection">
      <h2 className="subhead">{inspection.title}</h2>
      <p>{inspection.detail}</p>
      <fieldset className="profile-picker">
        <legend className="sr">{inspection.title}</legend>
        {inspection.options.map(([name, result, explain], i) => (
          <Fragment key={name}>
            <input
              className="sr"
              id={"cutoff-" + i}
              type="radio"
              name="cutoff"
              defaultChecked={i === 0}
            />
            <label htmlFor={"cutoff-" + i}>{name}</label>
            <div className="profile-result">
              <div className="gauge">
                <span>{inspection.score}</span>
                <i />
                <b>{i ? "0.15" : "0.20"}</b>
              </div>
              <div>
                <h3>{result}</h3>
                <p>{explain}</p>
              </div>
            </div>
          </Fragment>
        ))}
      </fieldset>
      <h3>{inspection.duplicates}</h3>
      <p>{inspection.explanation}</p>
      <p>{inspection.audit}</p>
      <h2 className="subhead">{inspection.results}</h2>
      <p>{inspection.context}</p>
      <div className="metrics">
        {inspection.metrics.map(([task, value, label, detail]) => (
          <div key={task}>
            <h3>{task}</h3>
            <strong>{value}</strong>
            <b>{label}</b>
            <p>{detail}</p>
          </div>
        ))}
      </div>
      <a href={repo + "/blob/HEAD/README.md"}>{inspection.source} ↗</a>
    </section>
  );
}
