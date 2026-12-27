import { RESUME } from "@/lib/data";
import { GapChip } from "./Gap";
import Chapter from "./Chapter";

const SERVICES = [
  {
    title: "E-commerce catalogue data",
    text: "Prices, quantities and listings kept correct on Amazon, eBay, Walmart and your other channels.",
    tags: ["Pricing", "Listings", "Order data", "Excel"],
    gets: ["Updated price, quantity and listing files", "Competitor and markup comparisons", "A weekly routine you can repeat"],
    proof: "Managing a 3M+ product catalogue across 4+ channels.",
    gap: "errors fixed or sales gained for a catalogue client",
  },
  {
    title: "Dashboards and reporting",
    text: "Power BI and Excel reports that answer a business question, with clean data models behind them.",
    tags: ["Power BI", "DAX", "Power Query", "Excel"],
    gets: ["An interactive Power BI report or Excel dashboard", "A tidy data model with documented measures", "A short walkthrough for your team"],
    proof: "₹89.08M in sales and 120K units analysed in one Amazon sales report.",
    gap: "a business outcome a dashboard produced",
  },
  {
    title: "Data cleaning and analysis",
    text: "Messy files turned into tables you can trust, using SQL and Python (Pandas, NumPy).",
    tags: ["SQL", "Python", "Pandas", "Google Sheets"],
    gets: ["Cleaned, typed tables ready to use", "Repeatable Power Query, SQL or Python steps", "A summary of what was fixed and found"],
    proof: "98%+ data accuracy maintained through regular validation in a previous role.",
    gap: "rows cleaned or errors removed in a recent project",
  },
  {
    title: "Web scraping and research",
    text: "Collecting public data at scale and organising it so it is ready to analyse.",
    tags: ["Python", "Scraping tools", "Google Sheets"],
    gets: ["A structured dataset in Sheets, CSV or a database", "The script or tool that collected it", "Notes on sources and limits"],
    proof: "Property data scraped, cleaned and structured for a US real estate company.",
    gap: "number of records collected",
  },
];

const RECEIVE = [
  "Power BI file (.pbix)",
  "Excel workbook with formulas",
  "SQL or Python scripts",
  "Clean datasets (CSV or Sheets)",
  "Plain-language summary",
  "Handover notes and walkthrough",
];

const FOR = [
  "Online sellers with large product catalogues",
  "Small teams buried in spreadsheets",
  "Managers who need one clear dashboard",
  "Anyone who needs public data collected and organised",
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="section-head">
          <Chapter n={10} />
          <h2>
            <span className="num">10</span>What I can do for you
          </h2>
          <p>Four services, each with the work that backs it up. Online sellers first, then anyone with messy data.</p>
        </div>

        <div className="svc-grid">
          {SERVICES.map((s) => (
            <article key={s.title} className="svc">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tag-row">
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="svc-proof">
                <strong>Proof:</strong> {s.proof}
              </p>
              <GapChip>{s.gap}</GapChip>
              <p className="svc-get">You get</p>
              <ul className="svc-list">
                {s.gets.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="svc-meta">
          <div>
            <h3>What you receive</h3>
            <ul className="tag-row">
              {RECEIVE.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Who it is for</h3>
            <ul className="svc-list">
              {FOR.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="cta-band">
          <h3>Ready to start a project?</h3>
          <p>Tell me what you need and I will reply with a plan and a realistic timeline.</p>
          <div className="cta-row">
            <a className="btn primary" href="#contact">
              Get in touch
            </a>
            <a className="btn" href={RESUME} download>
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
