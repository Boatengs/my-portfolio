import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

for (const file of [
  "app/palette-alignment.css",
  "app/layout.tsx",
  "out/index.html",
  "out/resume/index.html",
  "out/sam-profile.png",
  "out/sam-profile.webp",
  "out/sampson-boateng-resume.pdf",
]) {
  if (!fs.existsSync(file)) throw new Error(`Palette/portrait/resume validation is missing: ${file}`);
}

const palette = fs.readFileSync("app/palette-alignment.css", "utf8");
for (const marker of [
  ".work-page",
  ".skills-premium",
  ".detail-editorial-visual",
  "var(--surface)",
  "var(--ink)",
  "var(--muted)",
  "var(--accent)",
  "/my-portfolio/sam-profile.png",
  "/sam-profile.png",
  "#main-content > main:not([class]) .availability-grid",
  "#main-content > main:not([class]) .availability h2",
  "word-break: keep-all",
  ".project-grid--featured .project-cover-proof strong",
  ".project-grid--featured .project-editorial-proof strong",
  ".resume-pdf-frame",
]) {
  if (!palette.includes(marker)) {
    throw new Error(`Shared palette/portrait/resume layer is missing: ${marker}`);
  }
}

const layout = fs.readFileSync("app/layout.tsx", "utf8");
if (!layout.includes('import "./palette-alignment.css";')) {
  throw new Error("Shared palette alignment CSS must load after the page-specific design layers.");
}

const home = fs.readFileSync("out/index.html", "utf8");
if (!home.includes("Professional portrait of Sampson Boateng")) {
  throw new Error("Homepage professional portrait markup is missing.");
}
if (!home.includes("/my-portfolio/sam-profile.webp")) {
  throw new Error("Homepage portrait does not resolve through the GitHub Pages base path.");
}
for (const marker of [
  "solving together",
  "Fraud Detection Analysis",
  // The home page features the two newest projects; check their cards render. Figures are
  // shown on each case study banner rather than repeated on the cards.
  "CounterSignal Clinical AI Monitoring",
  "RecoveryLens Disaster Recovery Funding",
]) {
  if (!home.includes(marker)) {
    throw new Error(`Homepage brand polish is missing expected content: ${marker}`);
  }
}

const resume = fs.readFileSync("out/resume/index.html", "utf8");
for (const marker of [
  "<iframe",
  'class="resume-pdf-frame"',
  "Data Analyst",
  "Data Engineer",
  "/my-portfolio/sampson-boateng-resume-data-analyst.pdf?v=20261130-3",
  'download="Sampson-Boateng-Resume-Data-Analyst.pdf"',
]) {
  if (!resume.includes(marker)) {
    throw new Error(`Latest resume export is missing: ${marker}`);
  }
}
for (const forbidden of [
  "<object",
  "Your browser cannot display the PDF inline",
  "v=20260818-2",
  "v=20260826-1",
  "v=20260907-1",
  "v=20260908-1",
  "v=20260908-2",
]) {
  if (resume.includes(forbidden)) {
    throw new Error(`Stale or browser-fragile resume rendering detected: ${forbidden}`);
  }
}
// The November 30 resumes: one PDF per role, plus the old address serving the Data Analyst PDF.
for (const [resumePath, bytes, sha] of [
  ["out/sampson-boateng-resume-data-analyst.pdf", 37609, "bb38014634bae293e27cb24883bac9729d447ee06ec3720f29603fd763ec4899"],
  ["out/sampson-boateng-resume-data-engineer.pdf", 44837, "b25c13f79c54461c39221b520809e8f161c802c7e1d19e5e6cbc6364df41cc30"],
  ["out/sampson-boateng-resume.pdf", 37609, "bb38014634bae293e27cb24883bac9729d447ee06ec3720f29603fd763ec4899"],
]) {
  const found = fs.statSync(resumePath).size;
  if (found !== bytes) {
    throw new Error(`Expected ${resumePath} to be ${bytes} bytes; found ${found}.`);
  }
  const digest = crypto.createHash("sha256").update(fs.readFileSync(resumePath)).digest("hex");
  if (digest !== sha) {
    throw new Error(`Expected ${resumePath} SHA-256 ${sha}; found ${digest}.`);
  }
}

const cssFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && full.endsWith(".css")) cssFiles.push(full);
  }
}
walk("out");
const css = cssFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
if (!css.includes("/my-portfolio/sam-profile.png")) {
  throw new Error("Compiled portfolio CSS is missing the deployed portrait fallback.");
}
if (!css.includes("word-break:keep-all") && !css.includes("word-break: keep-all")) {
  throw new Error("Compiled homepage CSS is missing the protected opportunity-headline word wrapping rule.");
}
if (!css.includes("resume-pdf-frame")) {
  throw new Error("Compiled portfolio CSS is missing the live resume PDF frame styling.");
}

console.log("Validated shared palette alignment, homepage brand polish, resilient portrait assets, and the November 30 Data Analyst and Data Engineer resumes rendered through the browser compatible iframe viewer.");
