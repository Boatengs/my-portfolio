import type React from "react";
import type { Project } from "./projects";
import { ProjectVisual } from "./project-visuals";

// Full width banner at the top of each case study, in the style of the PFAS page:
// a two word title, a short line above it, the project illustration, and up to four
// evidence figures taken from the project's own evidence list.
const bannerWords: Record<string, { words: [string, string?]; kicker: string }> = {
  countersignal: { words: ["COUNTER", "SIGNAL"], kicker: "Clinical AI monitoring" },
  recoverylens: { words: ["RECOVERY", "LENS"], kicker: "Disaster recovery funding" },
  "indonesia-earthquake-activity": { words: ["QUAKE", "ATLAS"], kicker: "Indonesia earthquake activity" },
  "online-retail-sales-returns": { words: ["RETAIL", "RETURNS"], kicker: "Online retail sales and returns" },
  "delta-fpna": { words: ["DELTA", "FP&A"], kicker: "Airline financial planning" },
  "gridpulse-energy-grid-analytics": { words: ["GRID", "PULSE"], kicker: "Energy grid forecasting" },
  "sentiment-analyzer": { words: ["SENTIMENT", "BENCHMARK"], kicker: "Multilingual sentiment benchmark" },
  "sports-chatbot": { words: ["RAG", "SPORTS"], kicker: "Retrieval augmented sports Q&A" },
  "medical-qa": { words: ["MEDICAL", "Q&A"], kicker: "Fine tuned medical question answering" },
  "skin-classifier": { words: ["SKIN", "VISION"], kicker: "Explainable skin lesion classifier" },
  "object-detector": { words: ["OPEN", "VOCABULARY"], kicker: "Text prompted object detection" },
  "skin-lesion-segmentation": { words: ["LESION", "SEGMENT"], kicker: "Skin lesion segmentation" },
  "llm-evaluation": { words: ["LLM", "EVAL"], kicker: "Fine tuned LLM evaluation" },
  "wastewater-infrastructure-analytics": { words: ["ASSET", "RISK"], kicker: "Wastewater infrastructure analytics" },
  "financial-crime-risk-intelligence": { words: ["GRAPH", "RISK"], kicker: "Financial crime risk intelligence" },
  "world-happiness-analysis": { words: ["WORLD", "HAPPINESS"], kicker: "World happiness dashboard" },
};

export function ProjectBanner({ project, label }: { project: Project; label?: string }) {
  const entry = bannerWords[project.slug] ?? { words: [project.title.toUpperCase()], kicker: project.category };
  const [first, second] = entry.words;
  const metrics = (project.evidence ?? []).slice(0, 4);
  // Longest word in the title, so the type can shrink to fit narrow screens.
  const longest = Math.max(first.length, second?.length ?? 0);

  return (
    <section
      className={`project-banner accent-${project.accent}`}
      aria-label={`${project.title} at a glance`}
      style={{ "--title-len": longest } as React.CSSProperties}
    >
      <div className="project-banner-core">
        <span className="project-banner-kicker">{entry.kicker}</span>
        <strong className="project-banner-title" aria-hidden="true">
          {first}
          {second && (
            <>
              <br />
              <em>{second}</em>
            </>
          )}
        </strong>
      </div>
      <div className="project-banner-art" aria-hidden="true">
        <ProjectVisual slug={project.slug} />
      </div>
      {metrics.length > 0 && (
        <dl className={`project-banner-metrics count-${metrics.length}`}>
          {metrics.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <small className="project-banner-tag" aria-hidden="true">
        {(label ?? project.category).toUpperCase()}
      </small>
    </section>
  );
}
