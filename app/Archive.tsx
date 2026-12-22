"use client";
import { useState, Children, type ReactNode } from "react";
import { projects } from "./data";
import repos from "./repos.json";
export default function Archive({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const matches = projects.map((p) => {
    const info = repos.find((r) => r.repo === p.repo);
    return [
      p.name,
      p.field,
      p.stack,
      p.repo,
      info?.language,
      info?.fork ? "fork" : "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase());
  });
  const total = matches.filter(Boolean).length;
  return (
    <div id="projects">
      <div className="index-head">
        <input
          type="search"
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
        <button onClick={() => setQuery("")}>Clear search</button>
      )}
      <div className="gallery">
        {Children.map(children, (child, i) => (
          <div className={i < 3 ? "feature" : "compact"} hidden={!matches[i]}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
