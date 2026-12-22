import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import {
  email,
  profiles,
  github,
  projects,
  jobs,
  credentials,
} from "./app/data.ts";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.setContent(`<!doctype html><html lang="en"><title>Gaurav Chauhan | Résumé</title>
<style>@page{size:A4;margin:15mm 16mm}body{margin:0;font:10.5pt/1.35 Arial;color:#171717}h1{font-size:30pt;letter-spacing:-1pt;margin:0}a{color:#183c77}h2{font-size:12pt;text-transform:uppercase;letter-spacing:1pt;border-bottom:1px solid;margin:21px 0 8px}p{margin:5px 0 10px}span{float:right}</style>
<h1>Gaurav Chauhan</h1><p>AI/ML Engineering · Software Development · Applied Research</p>
<a href="mailto:${email}">${email}</a> &nbsp; ${Object.entries(profiles)
  .map(([n, u]) => '<a href="' + u + '">' + n + "</a>")
  .join(" &nbsp; ")}
<h2>Education</h2><span>2024 – present</span><b>UPES, Dehradun</b><br>B.Tech in Computer Science & Engineering · Artificial Intelligence & Machine Learning
<h2>Experience</h2>${jobs.map(([d, t, o, c]) => "<span>" + d + "</span><b>" + t + "</b> · " + o + "<p>" + c + "</p>").join("")}
<h2>Selected projects</h2>${projects
  .slice(0, 5)
  .map(
    (p, i) =>
      '<b><a href="' +
      github +
      "/" +
      p.repo +
      '">' +
      p.name +
      "</a></b> · " +
      p.stack +
      "<p>" +
      [
        "Combined two YOLO detectors with crop classification, crack segmentation and tracking. Mapped damage to maintenance records using synchronized GPS data.",
        "Compared Isolation Forest and deterministic rules on matched synthetic transactions. Evaluated F1 and tail latency across both paths.",
        "Team project for Smart India Hackathon 2026. The prototype retrieves OSHA incident precedents and grounds safety responses in report IDs.",
        "Research prototype for measuring finger-tapping rhythm, amplitude and pauses from video landmarks and analyzing drawing patterns.",
        "Connected a binary image classification notebook to a browser interface for scoring uploaded images.",
      ][i] +
      "</p>",
  )
  .join("")}
<h2>Credentials and practice</h2>${credentials.join("<br>")}</html>`);
await mkdir("output/pdf", { recursive: true });
await page.pdf({ path: "output/pdf/resume-draft.pdf", tagged: true });
await browser.close();
