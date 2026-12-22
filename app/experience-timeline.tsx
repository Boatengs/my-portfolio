"use client";

import { useState } from "react";

type Role = {
  period: string;
  place: string;
  title: string;
  org: string;
  duties: string[];
  groups?: { heading: string; items: string[] }[];
};

const roles: Role[] = [
  {
    period: "JUNE 2025 to PRESENT",
    place: "New York",
    title: "Finance, Development & IT Administration Support Analyst",
    org: "Village Health Works",
    duties: [],
    groups: [
      {
        heading: "Finance",
        items: [
          "Reduce Cigna expatriate insurance premium calculation time from several days to under an hour by automating the process; apply root cause analysis (RCA) to find and correct a systematic annual versus monthly rate error during a full premium reconciliation.",
          "Prepare budget-to-actual variance analyses and forecasts for management and cross-functional users using QuickBooks and Excel.",
        ],
      },
      {
        heading: "Development and Compliance",
        items: [
          "Process gift entries and donor acknowledgment letters in Bloomerang CRM, applying consistent data entry, normalization and quality control standards.",
          "Extract, clean, transform and validate donor and financial records; investigate discrepancies, confirm completeness and document resolutions.",
          "Research resource allocation and summarize findings to support planning decisions.",
          "Ensure organizational compliance by accurately completing state and charitable registrations across all jurisdictions and reporting discrepancies for resolution.",
        ],
      },
      {
        heading: "IT Administration",
        items: [
          "Administer the user account lifecycle (provisioning, access permissions and deprovisioning) across Google Workspace, Microsoft 365, Slack, Salesforce and Box for approximately 300 staff in New York and Kigutu, Burundi.",
          "Provide technical support by troubleshooting staff devices, investigating phishing and scam activity, and applying security practices that protect organizational data.",
          "Oversee software licensing and agreements and coordinate with external IT vendors.",
        ],
      },
      {
        heading: "Reporting and Cross-Functional Support",
        items: [
          "Develop and maintain recurring analytical reports and dashboard-ready datasets that support management decisions on fiscal oversight, donor activity, planning and operations.",
          "Partner with finance, development and IT teams to gather reporting needs and translate them into data definitions, analytical outputs and documented procedures.",
        ],
      },
    ],
  },
  {
    period: "FEBRUARY 2024 to MARCH 2025",
    place: "Portland, Maine",
    title: "Student Ambassador",
    org: "Northeastern University · The Roux Institute",
    duties: [
      "Represented the student experience through campus programs and community events, welcomed prospective and incoming students, provided peer guidance, and helped strengthen engagement and connections across the Roux community.",
      "Partnered with university staff and fellow ambassadors to coordinate logistics, answer questions and deliver an inclusive experience for students and visitors.",
      "Gathered questions and feedback from prospective students and visitors, and worked with staff to improve how information was shared.",
    ],
  },
  {
    period: "JUNE 2022 to SEPTEMBER 2022",
    place: "Saratov, Russia",
    title: "Software Engineer Intern",
    org: "Bosch Techno-Engineering Ltd",
    duties: [
      "Supported development and QA cycles, diagnosed defects, and helped improve system stability by 20% through systematic debugging and performance tuning.",
      "Wrote test cases, validated functionality and documented results, then worked with engineers on defect resolution.",
      "Built an internal encryption and decryption testing utility to verify data integrity and strengthen security practices.",
    ],
  },
  {
    period: "NOVEMBER 2019 to MARCH 2023",
    place: "Saratov, Russia",
    title: "Peer Tutor",
    org: "Independent Academic & Language Support",
    duties: [
      "Provided personalized English language instruction to Russian learners, strengthening conversational fluency, reading comprehension, and practical communication for academic study, international travel, tourism, and everyday situations.",
      "Adapted lessons to individual goals, proficiency levels and confidence, helping students use English effectively in academic, professional and social settings.",
    ],
  },
  {
    period: "FEBRUARY 2018 to APRIL 2018",
    place: "Accra, Ghana",
    title: "Public Sector Consultancy and Training Support (Internship)",
    org: "Ghana Institute of Management and Public Administration (GIMPA) · Consultancy, Training and Innovation Directorate",
    duties: [
      "Supported the design and facilitation of capacity development workshops for government Ministries, Departments and Agencies (MDAs), each engaging 50 to 200 officials; evaluations showed strong satisfaction and knowledge gains.",
      "Coordinated workshop logistics for groups of up to 200 officials, including stakeholder invitations, registration, venue arrangements and attendance records.",
      "Prepared briefing notes, presentation materials and handouts, and documented proceedings in reports summarizing key issues, outcomes and recommendations for client ministries.",
      "Compiled and reported data on participating officials and ministries for program records and client reporting, and shared evaluation findings with consultants to improve future programs.",
      "Served as liaison between GIMPA consultants and ministry focal persons before, during and after each engagement.",
    ],
  },
];

export function ExperienceTimeline() {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const allOpen = open.size === roles.length;

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <>
      <div className="timeline-controls">
        <span>
          {roles.length} roles · select a role to see its responsibilities
        </span>
        <button
          type="button"
          onClick={() =>
            setOpen(allOpen ? new Set() : new Set(roles.map((_, i) => i)))
          }
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <div className="timeline timeline-accordion">
        {roles.map((role, index) => {
          const isOpen = open.has(index);
          const panelId = `role-duties-${index}`;
          const buttonId = `role-toggle-${index}`;
          return (
            <article key={role.title} className={isOpen ? "is-open" : undefined}>
              <div className="timeline-meta">
                <b>{role.period}</b>
                <span>{role.place}</span>
              </div>
              <div>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    className="role-toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span className="role-title">{role.title}</span>
                    <span className="role-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="18" height="18">
                        <path
                          d="M6 9l6 6 6-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>
                <h4>{role.org}</h4>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className="role-panel"
                >
                  <div>
                    {role.groups ? (
                      role.groups.map((group) => (
                        <div key={group.heading} className="role-group">
                          <h5 className="role-group-heading">{group.heading}</h5>
                          <ul>
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <ul>
                        {role.duties.map((duty) => (
                          <li key={duty}>{duty}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
