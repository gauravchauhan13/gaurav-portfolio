import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import {
  email,
  profiles,
  github,
  projects,
  jobs,
  demo,
  resume,
} from "./app/data.ts";

const link = (href, text) => `<a href="${href}">${text}</a>`;
const row = (name, right) =>
  `<div class="row"><strong>${name}</strong><span>${right}</span></div>`;
const bullets = (lines) =>
  `<ul>${lines.map((line) => `<li>${line}</li>`).join("")}</ul>`;
const featured = projects.filter((p) => Object.hasOwn(resume.projects, p.slug));
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Gaurav Chauhan | AI/ML Engineering</title>
  <style>
  @page{size:A4;margin:12mm 14mm}
  body{margin:0;font:10pt/1.31 Arial;color:#192833}
  h1{font-size:25pt;letter-spacing:-1pt;margin:0;color:#112c3d}
  a{color:#095767;text-underline-offset:2px}
  header{text-align:center}
  header a{margin:0 5px}
  h2{font-size:11pt;letter-spacing:1.1pt;text-transform:uppercase;color:#095767;border-bottom:1px solid #78979e;margin:12pt 0 5pt;padding-bottom:2pt}
  .row{display:flex;align-items:baseline;justify-content:space-between;gap:6px;margin:6pt 0 1pt}
  .row strong{font-size:10.6pt}
  .row span{font-size:9.4pt;white-space:nowrap}
  .stack{font-size:9.5pt;color:#344957;font-weight:400}
  ul{margin:2pt 0 4pt;padding-left:14pt}
  li{padding-left:1pt;margin:1.5pt 0}
  p{margin:2pt 0}
  </style>
  <header><h1>Gaurav Chauhan</h1>
  ${link("mailto:" + email, email)} · ${link(resume.portfolio, "Portfolio")} · ${Object.entries(
    profiles,
  )
    .map(([label, url]) => link(url, label))
    .join(" · ")}</header>
  <h2>Education</h2>
  ${resume.education.map(([name, dates, course]) => row(name, dates) + course).join("")}
  <h2>Work experience</h2>
  ${jobs.map(([dates, role, org], i) => row(role + " · " + org, dates) + bullets(resume.experience[i])).join("")}
  <h2>Selected projects</h2>
  ${featured
    .map((p) => {
      const live = p.slug === "roadguard" ? demo : p.demoUrl;
      const links = [
        live && link(live, "Demo"),
        link(github + "/" + p.repo, "GitHub"),
        p.slug === "researchforge" &&
          link(github + "/" + p.repo + "/blob/main/" + p.evidence, "Tests"),
      ];
      return (
        row(
          p.name + ' <span class="stack"> / ' + p.field + "</span>",
          links.filter(Boolean).join(" · "),
        ) +
        '<div class="stack">' +
        p.stack +
        "</div>" +
        bullets(resume.projects[p.slug])
      );
    })
    .join("")}
  <h2>Technical skills</h2>
  ${resume.skills.map(([area, tools]) => `<p><b>${area}</b> · ${tools}</p>`).join("")}
  <h2>Certifications &amp; achievements</h2>
  ${resume.distinctions.map((line) => `<p>${line}</p>`).join("")}
  </html>`);
  await mkdir("output/pdf", { recursive: true });
  await page.pdf({
    path: "output/pdf/resume-draft.pdf",
    preferCSSPageSize: true,
    tagged: true,
  });
} finally {
  await browser.close();
}
