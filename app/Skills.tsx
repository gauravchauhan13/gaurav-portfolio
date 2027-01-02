"use client";
import { Icon } from "./Icon";
import { useEffect, useRef, useState } from "react";
import { Heading } from "./Chrome";
import { projects, groups, toolkitHints, type Skill } from "./data";
import { observeMotion } from "./visibility";

import icons from "./icons.json";

export default function Skills() {
  const [version, refresh] = useState(0);
  const board = useRef<HTMLDivElement>(null);
  const [picked, pick] = useState<Skill | null>(null);
  const [label, show] = useState("");
  const [gravity, toggle] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (media.matches) toggle(false);
    };
    media.addEventListener("change", stop);
    const zone = board.current!;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const view = observeMotion((_, active) => {
      if (!active) return;
      view.disconnect();
      void import("./balls").then(({ bindBalls }) => {
        if (!cancelled) dispose = bindBalls(zone, gravity);
      });
    });
    view.observe(zone);
    return () => {
      cancelled = true;
      view.disconnect();
      dispose?.();
      media.removeEventListener("change", stop);
    };
  }, [gravity, version]);

  const active = gravity
    ? picked
    : (groups.flatMap(([, list]) => list).find((skill) => skill[1] === label) ??
      picked);
  return (
    <section className="wrap" id="skills">
      <small>06 / Toolkit</small>
      <Heading text="Tools I use" />
      <div className="playbar">
        <span>{gravity ? toolkitHints.throw : toolkitHints.select}</span>
        <button
          className="gravity"
          aria-pressed={gravity}
          onClick={() => {
            show("");
            toggle(!gravity);
          }}
        >
          Gravity {gravity ? "on" : "off"} <Icon name="down" />
        </button>
        <button
          onClick={() => {
            pick(null);
            show("");
            toggle(false);
            refresh((v) => v + 1);
          }}
        >
          Reset <Icon name="reset" />
        </button>
      </div>
      <div className="playground" ref={board} data-free={gravity} key={version}>
        {gravity && (
          <span className="tool-label" aria-hidden>
            {label || picked?.[1]}
          </span>
        )}
        {groups.map(([group, list]) => (
          <div className="group" key={group}>
            <b>{group}</b>
            {list.map((skill) => (
              <div className="slot" key={skill[0]}>
                <button
                  aria-pressed={picked === skill}
                  onClick={() => pick(skill)}
                  aria-label={skill[1]}
                  onFocus={() => show(skill[1])}
                  onBlur={() => show("")}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") show(skill[1]);
                  }}
                  onPointerLeave={() => show("")}
                  title={skill[1]}
                >
                  <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden>
                    {skill[0] === "react" &&
                      [0, 60, 120].map((a) => (
                        <ellipse
                          key={a}
                          transform={"rotate(" + a + " 12 12)"}
                          cx="12"
                          cy="12"
                          rx="11"
                          ry="4.4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      ))}
                    <path fill="currentColor" d={icons[skill[0]]} />
                  </svg>
                </button>
                <span>{skill[1]}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="related" aria-live="polite">
        {active && (
          <>
            <strong>{active[1]}</strong>
            {projects
              .filter((p) => active[2].includes(p.scene))
              .map((p) => (
                <a href={"/work/" + p.slug} key={p.slug}>
                  {p.name} <Icon name="right" />
                </a>
              ))}
          </>
        )}
      </div>
      <noscript>
        {groups.map(([name, tools]) => (
          <p key={name}>
            {name} — {tools.map((tool) => tool[1]).join(", ")}
          </p>
        ))}
      </noscript>
    </section>
  );
}
