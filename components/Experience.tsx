"use client";

import { useEffect, useState, type ReactNode } from "react";
import { matchesTags } from "@/lib/data";
import { SHOW_GAPS, gap, isGap, type GapItem } from "./Gap";

interface Job {
  when: string;
  title: string;
  where: string;
  summary: string;
  bullets: (ReactNode | GapItem)[];
  listClass?: string;
  tags: string[];
}

const JOBS: Job[] = [
  {
    when: "Jun 2025 to present",
    title: "Data Analyst",
    where: "Parts Synergy Inc \u00b7 United States (remote)",
    summary:
      "Problem: a catalogue of 3M+ automotive products is sold on Amazon, eBay, Walmart, Shopify and B2B platforms, and a wrong price, quantity or listing on any channel loses a sale.",
    bullets: [
      "Keep price and quantity updates accurate across every channel for the full 3M+ product catalogue.",
      "Compare vendor products against competitors, then set selling prices with the right markups so margins hold.",
      "Create, fix and improve product listings, and process orders in the order management system (OMS).",
      gap("price or quantity errors before and after, for example % fewer wrong prices"),
      gap("products or listings updated per week, and the time the routine saves"),
      gap("sales or margin effect of the pricing work, for example X% more sales or Y% better margin"),
    ],
    tags: ["Excel", "Power Query", "Power BI", "Google Sheets", "SQL", "Python", "ClickUp"],
  },
  {
    when: "Jun 2025 to present",
    title: "Data Analyst",
    where: "Acgile \u00b7 Islamabad, Pakistan",
    summary:
      "Problem: high-volume store data arrives from several e-commerce sources, so reports disagree and nobody can trust the numbers.",
    bullets: [
      "Collect, clean and structure the data so reporting stays accurate and consistent.",
      "Analyse sales, pricing and inventory to find trends, growth opportunities and performance gaps.",
      "Build and maintain Power BI dashboards and Excel reports so stakeholders can monitor the business in real time.",
      gap("reports or dashboards delivered, and how many people use them"),
      gap("a result stakeholders got from the analysis, for example a gap found and its value"),
    ],
    tags: ["Power BI", "Excel", "E-commerce analytics"],
  },

  {
    when: "Mar 2024 to Mar 2025",
    title: "Virtual Analyst",
    where: "Back Office Admins · Lahore, Pakistan",
    summary:
      "Problem: a US real estate company, Easy Street Offers, needed property data it could trust, and its operational reporting was slow.",
    listClass: "results",
    bullets: [
      "Collected property data with scraping tools, then cleaned and structured it with Python, SQL and Excel.",
      <>
        <strong>98%+</strong> data accuracy maintained through regular validation, with cross-team work that lifted
        productivity by <strong>20%</strong>.
      </>,
      "Built and maintained Power BI dashboards that track KPIs for timely operational decisions.",
      <>
        Analysed <strong>five+</strong> business-critical data sources in Power BI, improving workflow efficiency by{" "}
        <strong>15%</strong>.
      </>,
    ],
    tags: ["Web scraping", "Python", "SQL", "Excel", "Power BI"],
  },
];

const FILTERS = ["", "Power BI", "Python", "SQL", "Excel", "Google Sheets", "Web scraping"];

function JobCard({ job, filter, index }: { job: Job; filter: string; index: number }) {
  const [closed, setClosed] = useState(false);

  // On phones, show the latest role in full and collapse the rest (one tap to expand).
  useEffect(() => {
    if (index > 0 && matchMedia("(max-width: 560px)").matches) setClosed(true);
  }, [index]);
  const q = filter.toLowerCase();

  return (
    <li className={`job${matchesTags(job.tags, filter) ? "" : " is-dim"}`}>
      <p className="when">{job.when}</p>
      <div className="job-body">
        <div className="job-head">
          <h3>{job.title}</h3>
          <button type="button" className="job-toggle" aria-expanded={!closed} onClick={() => setClosed((c) => !c)}>
            {closed ? "Show details" : "Hide details"}
          </button>
        </div>
        <p className="where">{job.where}</p>
        <div className={`job-more${closed ? " is-closed" : ""}`}>
          <div className="job-inner">
            <p>{job.summary}</p>
            <ul className={job.listClass}>
              {job.bullets.map((b, i) =>
                isGap(b) ? (
                  SHOW_GAPS ? (
                    <li key={i} className="gap-li">
                      <span className="gap-chip">ADD FIGURE: {b.gap}</span>
                    </li>
                  ) : null
                ) : (
                  <li key={i}>{b}</li>
                ),
              )}
            </ul>
            <p className="tag-line">
              {job.tags.map((t) => (
                <span key={t} className={filter && t.toLowerCase().includes(q) ? "is-hit" : undefined}>
                  {t}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Experience() {
  const [filter, setFilter] = useState("");

  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">03</span>Experience
          </h2>
          <p>For each role: the problem I was there to solve, what I did, and what it changed for the business.</p>
        </div>
        <div className="filters" role="group" aria-label="Highlight roles by tool" data-filter-target="jobs">
          <span className="filters-label">Highlight by tool</span>
          {FILTERS.map((f) => (
            <button
              key={f || "all"}
              type="button"
              className={`fchip${filter === f ? " is-on" : ""}`}
              data-f={f}
              onClick={() => setFilter(f)}
            >
              {f || "All"}
            </button>
          ))}
        </div>
        <ol className="timeline">
          {JOBS.map((job, i) => (
            <JobCard key={i} job={job} filter={filter} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
