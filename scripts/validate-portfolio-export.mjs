import fs from "node:fs";
import path from "node:path";

const outRoot = "out";
const basePath = "/my-portfolio";
const expectedRoutes = JSON.parse(fs.readFileSync("tests/portfolio-routes.json", "utf8"));
const expectedProjectSlugs = [
  "sentiment-analyzer",
  "sports-chatbot",
  "medical-qa",
  "skin-classifier",
  "object-detector",
  "clip-vision-language",
  "skin-lesion-segmentation",
  "llm-evaluation",
  "pfas-water-decision-intelligence",
  "wastewater-infrastructure-analytics",
  "financial-crime-risk-intelligence",
  "world-happiness-analysis",
  "gridpulse-energy-grid-analytics",
  "recoverylens",
  "delta-fpna",
  "countersignal",
  "indonesia-earthquake-activity",
  "online-retail-sales-returns",
];
const generatedProjectSlugs = [
  "countersignal",
  "recoverylens",
  "indonesia-earthquake-activity",
  "online-retail-sales-returns",
  "delta-fpna",
  "gridpulse-energy-grid-analytics",
  "sentiment-analyzer",
  "sports-chatbot",
  "medical-qa",
  "skin-classifier",
  "object-detector",
  "clip-vision-language",
  "skin-lesion-segmentation",
  "llm-evaluation",
  "wastewater-infrastructure-analytics",
];
const forbiddenProjectSlugs = ["price-elasticity", "water-quality", "healthcare-modeling"];

function allFiles(directory, predicate = () => true) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...allFiles(full, predicate));
    else if (entry.isFile() && predicate(full)) files.push(full);
  }
  return files;
}

function indexRoutes(root) {
  return allFiles(root, (file) => path.basename(file) === "index.html")
    .map((file) => {
      const relative = path.relative(root, path.dirname(file));
      return relative === "" ? "/" : `/${relative.replaceAll(path.sep, "/")}/`;
    })
    .sort();
}

function requireText(file, marker) {
  const text = fs.readFileSync(file, "utf8");
  if (!text.includes(marker)) throw new Error(`${file} is missing required marker: ${marker}`);
  return text;
}

function forbidText(file, marker) {
  const text = fs.readFileSync(file, "utf8");
  if (text.includes(marker)) throw new Error(`${file} contains forbidden marker: ${marker}`);
  return text;
}

if (!fs.existsSync(outRoot)) {
  throw new Error("Portfolio export `out/` does not exist. Run the canonical build first.");
}

const generatedRoutes = new Set(indexRoutes(outRoot));
const missingRoutes = expectedRoutes.filter((route) => !generatedRoutes.has(route));
if (missingRoutes.length) throw new Error(`Missing required portfolio routes: ${missingRoutes.join(", ")}`);
for (const slug of forbiddenProjectSlugs) {
  if (generatedRoutes.has(`/projects/${slug}/`)) {
    throw new Error(`Confidential/NDA portfolio route must not be generated: /projects/${slug}/`);
  }
}

const projectGridSource = fs.readFileSync("app/project-grid.tsx", "utf8");
for (const marker of ["<img", "demo-capture", 'loading="lazy"', "onMouseMove={tilt}", "const tilt ="]) {
  if (projectGridSource.includes(marker)) throw new Error(`Project index stability regression detected: ${marker}`);
}
for (const marker of ["ProjectCover", "project-card--lead", "Browse by expertise", "Latest project"]) {
  if (!projectGridSource.includes(marker)) throw new Error(`Editorial project index source is missing: ${marker}`);
}

const sharedCoverSource = fs.readFileSync("app/project-cover.tsx", "utf8");
for (const marker of ["GRID", "PULSE", 'variant?: "card" | "detail"', "project-cover--detail"]) {
  if (!sharedCoverSource.includes(marker)) throw new Error(`Shared project cover source is missing: ${marker}`);
}

const detailPageSource = fs.readFileSync("app/projects/[slug]/page.tsx", "utf8");
for (const marker of ["<img", "project.image ?", "detail-capture", "application interface"]) {
  if (detailPageSource.includes(marker)) throw new Error(`Generated project detail visual regression detected: ${marker}`);
}
for (const marker of ["ProjectBanner", "<ProjectBanner project={project} label={visualLabel} />"]) {
  if (!detailPageSource.includes(marker)) throw new Error(`Generated project detail source is missing: ${marker}`);
}

const workRedesignCss = fs.readFileSync("app/work-redesign.css", "utf8");
for (const marker of [".project-grid--editorial", ".project-card--lead", ".project-cover", "transform: none !important;", "filter: none !important;", "opacity: 1 !important;"]) {
  if (!workRedesignCss.includes(marker)) throw new Error(`Modern project index CSS is missing: ${marker}`);
}
const detailRedesignCss = fs.readFileSync("app/project-detail-redesign.css", "utf8");
for (const marker of [".detail-editorial-visual", ".project-cover--detail", "transform: none !important;", "filter: none !important;", "opacity: 1 !important;"]) {
  if (!detailRedesignCss.includes(marker)) throw new Error(`Project detail redesign CSS is missing: ${marker}`);
}

const workHtml = fs.readFileSync("out/work/index.html", "utf8");
const projectCardCount = (workHtml.match(/class="project-card project-card--editorial/g) || []).length;
const projectCoverCount = (workHtml.match(/class="project-cover cover-/g) || []).length;
const orderedProjectSlugs = [...workHtml.matchAll(/href=["']\/my-portfolio\/projects\/([^/"'?#]+)\/?["']/g)].map((match) => match[1]);
const displayedProjectSlugs = new Set(orderedProjectSlugs);
const missingCards = expectedProjectSlugs.filter((slug) => !displayedProjectSlugs.has(slug));
const unexpectedCards = [...displayedProjectSlugs].filter((slug) => !expectedProjectSlugs.includes(slug));
if (missingCards.length || unexpectedCards.length) {
  throw new Error(`Project index mismatch. Missing: ${missingCards.join(", ") || "none"}. Unexpected: ${unexpectedCards.join(", ") || "none"}.`);
}
if (displayedProjectSlugs.size !== expectedProjectSlugs.length || projectCardCount !== expectedProjectSlugs.length || projectCoverCount !== expectedProjectSlugs.length) {
  throw new Error(`Projects index must contain exactly ${expectedProjectSlugs.length} unique editorial cards and covers.`);
}
if (orderedProjectSlugs.slice(0, 6).join(",") !== "countersignal,recoverylens,indonesia-earthquake-activity,online-retail-sales-returns,delta-fpna,gridpulse-energy-grid-analytics") throw new Error("Newest projects must lead the Projects index: CounterSignal, RecoveryLens, the two Tableau dashboards, Delta FP&A, then GridPulse.");
for (const marker of ["demo-capture", "Price Elasticity Modeling", "NDA PROTECTED"]) {
  if (workHtml.includes(marker)) throw new Error(`Public Projects index contains forbidden content: ${marker}`);
}
for (const marker of ["Browse by expertise", "Latest project", "Project index", "OPEN LIVE DASHBOARD", "LIVE CONTROL ROOM + CASE STUDY"]) {
  if (!workHtml.includes(marker)) throw new Error(`Modern Projects index is missing: ${marker}`);
}

for (const slug of generatedProjectSlugs) {
  const file = `out/projects/${slug}/index.html`;
  const html = requireText(file, "project-banner");
  const banners = html.match(/<section class="project-banner accent-[a-z]+"/g) || [];
  if (banners.length !== 1) {
    throw new Error(`${file} must render exactly one case study banner; found ${banners.length}.`);
  }
  if (html.includes("project-banner-metrics")) {
    throw new Error(`${file} banner repeats the evidence figures shown in What can be verified.`);
  }
  if (!html.includes("What can be verified")) {
    throw new Error(`${file} must keep the What can be verified evidence section.`);
  }
  for (const forbidden of ["detail-capture", "application interface"]) {
    if (html.includes(forbidden)) throw new Error(`${file} contains legacy screenshot detail markup: ${forbidden}`);
  }
}

requireText("out/projects/pfas-water-decision-intelligence/index.html", "PFAS Drinking Water Decision Intelligence");
requireText("out/projects/pfas-water-decision-intelligence/index.html", "pfas-responsive.css?v=3");
requireText("out/projects/pfas-water-decision-intelligence/index.html", 'class="mobile-nav"');
requireText("out/projects/financial-crime-risk-intelligence/index.html", "Financial Crime Risk Intelligence");
requireText("out/projects/financial-crime-risk-intelligence/index.html", "41.53×");
requireText("out/projects/financial-crime-risk-intelligence/index.html", 'class="mobile-nav"');

for (const [slug, markers] of [
  ["countersignal", ["CounterSignal Clinical AI Monitoring", "99.5%", "180,177", "12.0%", "https://github.com/Boatengs/countersignal"]],
  ["recoverylens", ["RecoveryLens Disaster Recovery Funding", "3,257", "240 / 290", "Launch live dashboard", "https://recoverylens.streamlit.app", "https://github.com/Boatengs/recoverylens"]],
  ["indonesia-earthquake-activity", ["Indonesia Earthquake Activity Analysis", "13,023", "1,278", "7.8", "INTERACTIVE DASHBOARD", "https://public.tableau.com/views/IndonesiaEarthquakeActivityAnalysis/IndonesiaEarthquakeOverview", "Open on Tableau Public"]],
  ["online-retail-sales-returns", ["Online Retail Sales and Returns Analysis", "£20.81M", "41,943", "4.13%", "INTERACTIVE DASHBOARD", "https://public.tableau.com/views/OnlineRetailSalesandReturnsAnalysis/Dashboard1", "Open on Tableau Public", "10.24432/C5CG6D"]],
  ["delta-fpna", ["Delta Air Lines FP&amp;A and Network Analytics", "15.1% to 4.7%", "3.96%", "Launch live dashboard", "https://delta-fpna.streamlit.app", "https://github.com/Boatengs/financial-planning-performance-dashboard"]],
]) {
  const html = fs.readFileSync(`out/projects/${slug}/index.html`, "utf8");
  for (const marker of markers) if (!html.includes(marker)) throw new Error(`${slug} portfolio export is missing: ${marker}`);
}
for (const marker of ["OPEN SOURCE TOOL + CASE STUDY", "LIVE EXPLORER + CASE STUDY", "LIVE DASHBOARD + CASE STUDY", "LIVE TABLEAU DASHBOARD + CASE STUDY"]) {
  if (!workHtml.includes(marker)) throw new Error(`Projects index is missing the live label: ${marker}`);
}
const gridPulseHtml = requireText("out/projects/gridpulse-energy-grid-analytics/index.html", "GridPulse Energy Grid Analytics");
for (const marker of ["44.2%", "36.0%", "13 / 13", "8,690", "VERIFIED PJM FORECAST BENCHMARK", "https://github.com/Boatengs/gridpulse-energy-grid-analytics", "Launch live dashboard", "https://gridpulse-energy-grid-analytics-mmwt26f5tdfp6ussj87qdr.streamlit.app/"]) {
  if (!gridPulseHtml.includes(marker)) throw new Error(`GridPulse portfolio export is missing: ${marker}`);
}

requireText("out/person/index.html", "THE PERSON BEHIND THE WORK");
requireText("out/person/index.html", "sam-beyond-work.webp");
requireText("out/person/index.html", "portfolio-responsive.css?v=3");
requireText("out/person/index.html", 'class="mobile-nav"');

const whrHtml = requireText("out/projects/world-happiness-analysis/index.html", "World Happiness");
for (const marker of ['id="dashboard"', 'id="mapChart"', 'id="rankChart"', 'id="regionChart"', 'id="scatterChart"', 'id="trendChart"', 'id="corrChart"', 'id="predictionChart"', 'id="coefChart"', "/my-portfolio/assets/world-happiness-dashboard.css", "/my-portfolio/assets/world-happiness-dashboard.js", "cdn.plot.ly/plotly-2.35.2.min.js"]) {
  if (!whrHtml.includes(marker)) throw new Error(`World Happiness dashboard export is missing: ${marker}`);
}
for (const marker of ["DATA_URL", "Plotly.react", "renderAll", "startPlayback"]) requireText("out/assets/world-happiness-dashboard.js", marker);

const htmlFiles = allFiles(outRoot, (file) => file.endsWith(".html"));
const badRootUrls = [];
const missingAssets = [];
const assetExt = /\.(?:css|js|mjs|png|webp|jpe?g|svg|pdf|ico|woff2?)(?:$|[?#])/i;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/(?:src|href)=["'](\/[^"']*)["']/g)) {
    const url = match[1];
    if (!(url === basePath || url.startsWith(`${basePath}/`))) {
      badRootUrls.push(`${file}: ${url}`);
      continue;
    }
    const pathname = url.split(/[?#]/, 1)[0];
    if (assetExt.test(pathname)) {
      const relative = pathname.replace(/^\/my-portfolio\/?/, "");
      if (!fs.existsSync(path.join(outRoot, relative))) missingAssets.push(`${file}: ${url}`);
    }
  }
}
if (badRootUrls.length) throw new Error(`Root-relative URLs bypass GitHub Pages base path:\n${badRootUrls.join("\n")}`);
if (missingAssets.length) throw new Error(`Referenced static assets are missing from export:\n${missingAssets.join("\n")}`);

console.log(`Validated ${expectedRoutes.length} routes, ${expectedProjectSlugs.length} public project cards, stable shared editorial covers across the index and ${generatedProjectSlugs.length} generated project pages, newest-first ordering, NDA exclusion, GridPulse live/evidence links, WHR runtime assets, protected special pages, and asset paths across ${htmlFiles.length} HTML files.`);
