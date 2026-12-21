"use client";

import { useEffect, useState } from "react";

// One PDF per role, with full URLs built on the server (page.tsx).
// Each tab has its own link: /resume#data-analyst and /resume#data-engineer.
export type ResumeFile = {
  key: "data-analyst" | "data-engineer";
  label: string;
  url: string;
  download: string;
};

type ResumeKey = ResumeFile["key"];

export function ResumeTabs({ resumes }: { resumes: ResumeFile[] }) {
  const [active, setActive] = useState<ResumeKey>("data-analyst");

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    if (resumes.some((r) => r.key === fromHash)) setActive(fromHash as ResumeKey);
  }, [resumes]);

  const choose = (key: ResumeKey) => {
    setActive(key);
    try {
      history.replaceState(null, "", `#${key}`);
    } catch {
      /* ignore */
    }
  };

  const current = resumes.find((r) => r.key === active) ?? resumes[0];
  const url = current.url;

  return (
    <section className="pdf-shell shell">
      {resumes.length > 1 && (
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
      )}
      <div id="resume-panel" role={resumes.length > 1 ? "tabpanel" : undefined} aria-labelledby={resumes.length > 1 ? `resume-tab-${current.key}` : undefined}>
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
