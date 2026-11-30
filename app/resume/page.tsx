import { SiteNav } from "../site-nav";
import { sitePath } from "../site-path";
import { ResumeTabs, type ResumeFile } from "./resume-tabs";

const resumes: ResumeFile[] = [
  {
    key: "data-analyst",
    label: "Data Analyst",
    url: sitePath("/sampson-boateng-resume-data-analyst.pdf?v=20261130-3"),
    download: "Sampson-Boateng-Resume-Data-Analyst.pdf",
  },
  {
    key: "data-engineer",
    label: "Data Engineer",
    url: sitePath("/sampson-boateng-resume-data-engineer.pdf?v=20261130-1"),
    download: "Sampson-Boateng-Resume-Data-Engineer.pdf",
  },
];

export default function Resume() {
  return (
    <main className="resume-page">
      <SiteNav label="Résumé page navigation" />
      <section className="resume-head shell">
        <p className="eyebrow">CURRICULUM VITAE</p>
        <h1>Résumé</h1>
        <p>
          Two versions of my résumé, one for data analyst roles and one for data
          engineer roles. Pick one to read it below or download the PDF.
        </p>
      </section>
      <ResumeTabs resumes={resumes} />
    </main>
  );
}
