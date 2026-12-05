"use client";

import { StaticLink as Link } from "./static-link";
import { useState } from "react";
import { ProjectCover } from "./project-cover";
import { allProjects } from "./project-registry";

type PortfolioProject = (typeof allProjects)[number];

const filterOptions = [
  { key: "All", label: "All work" },
  { key: "Data Analytics", label: "Analytics" },
  { key: "Machine Learning", label: "Machine learning" },
  { key: "Generative AI", label: "Generative AI" },
  { key: "Computer Vision", label: "Computer vision" },
  { key: "Healthcare", label: "Healthcare" },
  { key: "Dashboards", label: "Tableau & dashboards" },
  { key: "Deployed Apps", label: "Live apps" },
];

function ProjectCard({
  project,
  lead = false,
  rich = false,
}: {
  project: PortfolioProject;
  lead?: boolean;
  rich?: boolean;
}) {
  const proof = project.evidence?.[0];
  // On the Projects page each card shows up to three evidence figures and the main tools.
  const richMetrics = rich ? (project.evidence ?? []).slice(0, 3) : [];
  const richTools = rich ? project.tools.slice(0, 6) : [];

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`View case study: ${project.title}`}
      className={`project-card project-card--editorial${lead ? " project-card--lead" : ""}${rich ? " project-card--rich" : ""} accent-${project.accent}`}
    >
      <ProjectCover project={project} />
      <div className="project-editorial-copy">
        <div className="project-editorial-meta">
          <span>{lead ? "Latest project" : project.index}</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {rich && richMetrics.length > 0 ? (
          <dl className="project-rich-metrics">
            {richMetrics.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          proof && (
            <div className="project-editorial-proof">
              <strong>{proof.value}</strong>
              <span>{proof.label}</span>
            </div>
          )
        )}
        {richTools.length > 0 && (
          <ul className="project-rich-tools" aria-label="Main tools">
            {richTools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
        <span className="project-editorial-link">
          {project.slug === "world-happiness-analysis" ? "Open dashboard" : "View case study"}
          <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}

export function ProjectGrid({ featured = false }: { featured?: boolean }) {
  // The home page always features the three newest projects, so adding a project at the
  // front of recentProjects in project-registry.ts puts it on the home page too.
  const source = featured ? allProjects.slice(0, 3) : allProjects;

  const [active, setActive] = useState("All");
  const visible =
    active === "All"
      ? source
      : source.filter((project) => project.filters.includes(active));

  const leadProject = !featured && active === "All" ? visible[0] : undefined;
  const indexProjects = leadProject ? visible.slice(1) : visible;

  return (
    <>
      {!featured && (
        <div className="project-index-controls">
          <div className="project-index-heading">
            <span>Project index</span>
            <div>
              <h2>Browse by expertise</h2>
              <p>
                A focused index of analytics, machine learning, AI, and decision-support work.
              </p>
            </div>
          </div>
          <div className="project-filter-row" role="group" aria-label="Filter projects by expertise">
            {filterOptions.map((option) => {
              const count =
                option.key === "All"
                  ? allProjects.length
                  : allProjects.filter((project) => project.filters.includes(option.key)).length;
              return (
                <button
                  key={option.key}
                  type="button"
                  className={active === option.key ? "active" : ""}
                  aria-pressed={active === option.key}
                  onClick={() => setActive(option.key)}
                >
                  <span>{option.label}</span>
                  <small aria-hidden="true">{count}</small>
                </button>
              );
            })}
          </div>
          <p className="project-index-status" role="status" aria-live="polite">
            Showing {visible.length} of {allProjects.length} public projects
          </p>
        </div>
      )}

      <div className={`project-grid project-grid--editorial${featured ? " project-grid--featured" : " project-grid--rich"}`}>
        {leadProject && <ProjectCard project={leadProject} lead rich />}
        {indexProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} rich={!featured} />
        ))}
      </div>
    </>
  );
}
