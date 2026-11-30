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
          Choose the résumé that fits the role: Data Analyst or Data Engineer.
          Each opens below and can be downloaded as a PDF.
        </p>
      </section>
      <ResumeTabs resumes={resumes} />
    </main>
  );
}
