import type { Metadata } from "next";
import "./globals.css";
import "./modern-white.css";
import "./structured-project-visuals.css";
import "./responsive.css";
import "./pfas-responsive.css";
import "./project-thumbnail-stability.css";
import "./work-redesign.css";
import "./project-detail-redesign.css";
import "./skills-premium.css";
import "./palette-alignment.css";
import "./experience-accordion.css";
import "./project-cards.css";
import "./portrait-round.css";
import "./skills-constellation.css";
import "./leadership-impact.css";
import "./footer-contact.css";
import "./homepage-merge.css";
import "./project-detail-art.css";
import "./skills-upgrade.css";
import "./hero-warm.css";
import "./project-expanded.css";
import "./polish.css";
import { sitePath } from "./site-path";
export const metadata: Metadata = {
  title: "Sampson Boateng — Data Analytics & Applied Machine Learning",
  description:
    "Sampson Boateng: data analyst and applied machine learning practitioner working in healthcare AI, nonprofit finance and public data.",
  icons: { icon: sitePath("/favicon.svg") },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <style>{`.skip-link{position:fixed;z-index:10000;top:12px;left:12px;padding:12px 16px;background:#111;color:#fff;border:2px solid #fff;border-radius:4px;font:800 14px/1 Arial,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.22);transform:translateY(calc(-100% - 28px));transition:transform .18s ease}.skip-link:focus,.skip-link:focus-visible{transform:translateY(0);outline:3px solid #d4492f;outline-offset:3px}#main-content>main:not([class]) .education-grid b{color:#df513f!important}`}</style>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
      </body>
    </html>
  );
}
