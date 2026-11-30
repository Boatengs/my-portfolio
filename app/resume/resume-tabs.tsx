"use client";

import { useEffect, useState } from "react";
import { sitePath } from "../site-path";

// One PDF per role. Each tab has its own link: /resume#data-analyst and /resume#data-engineer.
const resumes = [
  {
    key: "data-analyst",
    label: "Data Analyst",
    file: "/sampson-boateng-resume-data-analyst.pdf?v=20261130-1",
    download: "Sampson-Boateng-Resume-Data-Analyst.pdf",
  },
  {
    key: "data-engineer",
    label: "Data Engineer",
    file: "/sampson-boateng-resume-data-engineer.pdf?v=20261130-1",
    download: "Sampson-Boateng-Resume-Data-Engineer.pdf",
  },
] as const;

type ResumeKey = (typeof resumes)[number]["key"];

export function ResumeTabs() {
  const [active, setActive] = useState<ResumeKey>("data-analyst");

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    if (resumes.some((r) => r.key === fromHash)) setActive(fromHash as ResumeKey);
  }, []);

  const choose = (key: ResumeKey) => {
    setActive(key);
    try {
      history.replaceState(null, "", `#${key}`);
    } catch {
      /* ignore */
    }
  };

  const current = resumes.find((r) => r.key === active) ?? resumes[0];
  const url = sitePath(current.file);

  return (
    <section className="pdf-shell shell">
      <div className="resume-tabs-row">
        <div className="lx-tabs" role="tablist" aria-label="Résumé by role">
          {resumes.map((r) => (
            <button
              key={r.key}
              id={`resume-tab-${r.key}`}
              type="button"
              role="tab"
              aria-selected={active === r.key}
              aria-controls="resume-panel"
              className={active === r.key ? "is-active" : ""}
              onClick={() => choose(r.key)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
      <div id="resume-panel" role="tabpanel" aria-labelledby={`resume-tab-${current.key}`}>
        <div className="resume-document">
          <iframe
            key={current.key}
            className="resume-pdf-frame"
            src={`${url}#view=FitH`}
            title={`Sampson Boateng résumé, ${current.label}`}
            loading="eager"
          />
        </div>
        <div className="pdf-actions">
          <a href={url} target="_blank" rel="noreferrer">
            Open the {current.label} PDF ↗
          </a>
          <a href={url} download={current.download}>
            Download a copy ↓
          </a>
        </div>
      </div>
    </section>
  );
}
