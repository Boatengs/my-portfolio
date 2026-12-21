import { SiteNav } from "../site-nav";
import { sitePath } from "../site-path";
import { ResumeTabs, type ResumeFile } from "./resume-tabs";

const resumes: ResumeFile[] = [
  {
    key: "data-analyst",
    label: "Data Analyst",
    url: sitePath("/sampson-boateng-resume-data-analyst.pdf?v=20261221-1"),
    download: "Sampson-Boateng-Resume-Data-Analyst.pdf",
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
          My Data Analyst résumé opens below and can be downloaded as a PDF.
        </p>
      </section>
      <ResumeTabs resumes={resumes} />
    </main>
  );
}
