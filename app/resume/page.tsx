import { SiteNav } from "../site-nav";
import { ResumeTabs } from "./resume-tabs";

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
      <ResumeTabs />
    </main>
  );
}
