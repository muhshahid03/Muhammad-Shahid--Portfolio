"use client";

import { useEffect, useState, type ReactNode } from "react";
import { matchesTags } from "@/lib/data";

interface Job {
  when: string;
  title: string;
  where: string;
  summary: string;
  bullets: ReactNode[];
  listClass?: string;
  tags: string[];
}

const JOBS: Job[] = [
  {
    when: "Jun 2025 to present",
    title: "Data Analyst",
    where: "Parts Synergy Inc · United States (remote)",
    summary:
      "I manage e-commerce data for a catalogue of 3M+ products that are dropshipped on Amazon, eBay, Walmart, Shopify and B2B platforms.",
    bullets: [
      "Run competitive analysis of vendor products in the automotive industry.",
      "Manage price and quantity updates across all channels.",
      "Calculate selling prices with different markups and resolve day-to-day price calculation issues.",
      "Process orders in the OMS (order management system).",
      "Create, update and optimise product listings.",
    ],
    tags: ["Excel", "Power Query", "Power BI", "Google Sheets", "SQL", "Python", "ClickUp"],
  },
  {
    when: "Jun 2025 to present",
    title: "Data Analyst",
    where: "Acgile · Islamabad, Pakistan",
    summary:
      "I analyse large-scale e-commerce datasets to find patterns, improve store performance and support decisions across operations, sales and marketing.",
    bullets: [
      "Collect, clean and structure high-volume store data from multiple e-commerce sources so reporting stays accurate and consistent.",
      "Analyse sales, pricing and inventory to spot trends, growth opportunities and performance gaps.",
      "Build and maintain interactive Power BI dashboards and Excel reports for real-time monitoring.",
      "Work with business stakeholders to turn transactional and product data into insights on efficiency, profitability and customer experience.",
    ],
    tags: ["Power BI", "Excel", "E-commerce analytics"],
  },
  {
    when: "Apr 2025 to Jun 2025",
    title: "Data Research Analyst",
    where: "Programmer Force · Lahore, Pakistan · 3-month contract",
    summary: "I built data for AML Watcher, Programmer Force's anti-money laundering product.",
    bullets: [
      "Scraped data from many different sources to add to the AML Watcher product.",
      "Used Python libraries and data scraping tools to expand the data the product covers.",
      "Gathered the scraped datasets in Google Sheets and organised them in a structured form.",
    ],
    tags: ["Python", "Web scraping", "Google Sheets"],
  },
  {
    when: "Mar 2024 to Mar 2025",
    title: "Virtual Analyst",
    where: "Back Office Admins · Lahore, Pakistan",
    summary: "I worked on property analysis for Easy Street Offers, a US real estate company, and on operational reporting.",
    listClass: "results",
    bullets: [
      "Analysed different properties with scraping tools to give Easy Street Offers data-driven insights.",
      "Cleaned, transformed and structured the scraped data with Python, SQL and Excel.",
      <>
        <strong>98%+</strong> data accuracy maintained through regular validation, with cross-team work that lifted
        productivity by <strong>20%</strong>.
      </>,
      "Built and maintained Power BI dashboards that track KPIs for timely, data-driven operational decisions.",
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
              {job.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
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
            <span className="num">02</span>Experience
          </h2>
          <p>Four roles in data analysis, from web scraping and reporting to managing a 3M+ product catalogue.</p>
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
        <div className="edu-row">
          <div>
            <h3>Education</h3>
            <p>
              <strong>BS in Computer Science</strong>, Muhammad Nawaz Sharif University of Agriculture, Multan
              <br />
              <span className="muted">Sep 2020 to Jun 2024 · GPA 3.4</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
