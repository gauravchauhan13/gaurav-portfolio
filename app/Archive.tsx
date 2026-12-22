"use client";
import { useRef, useState, Children, type ReactNode } from "react";
import { projects, galleryCopy } from "./data";
import repos from "./repos.json";
const normalize = (value: string) =>
  value.toLowerCase().replaceAll(".", "").replace(/[-_/]/g, " ").trim();
export default function Archive({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const terms = normalize(query).split(/\s+/);
  const matches = projects.map((p) => {
    const info = repos.find((r) => r.repo === p.repo);
    const keywords = normalize(
      [
        p.name,
        p.field,
        p.stack,
        p.repo,
        p.summary,
        ...p.flow,
        info?.language,
        info?.fork ? "fork" : "",
      ].join(" "),
    );
    return terms.every((term) => keywords.includes(term));
  });
  const total = matches.filter(Boolean).length;
  return (
    <div id="projects">
      <div className="index-head">
        <input
          type="search"
          ref={input}
          aria-controls="project-list"
          aria-label="Search projects"
          placeholder="Search by project or technology"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <span role="status">
          {total} of {projects.length} projects
        </span>
      </div>
      {total === 0 && (
        <div className="empty">
          <h3>{galleryCopy.empty}</h3>
          <p>{galleryCopy.hint}</p>
          <button
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
          >
            Clear search
          </button>
        </div>
      )}
      <div id="project-list" className="gallery">
        {Children.map(children, (child, i) => (
          <div className={i < 3 ? "feature" : "compact"} hidden={!matches[i]}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
