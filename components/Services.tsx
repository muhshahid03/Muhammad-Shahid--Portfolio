import { RESUME } from "@/lib/data";
import ServiceFlow from "./ServiceFlow";

const SERVICES = [
  {
    title: "Dashboards and reporting",
    text: "Power BI and Excel reports that answer a business question, with clean data models behind them.",
    tags: ["Power BI", "DAX", "Power Query", "Excel"],
    gets: ["An interactive Power BI report or Excel dashboard", "A tidy data model with documented measures", "A short walkthrough for your team"],
  },
  {
    title: "Data cleaning and analysis",
    text: "Messy files turned into tables you can trust, using SQL and Python (Pandas, NumPy).",
    tags: ["SQL", "Python", "Pandas", "Google Sheets"],
    gets: ["Cleaned, typed tables ready to use", "Repeatable Power Query, SQL or Python steps", "A summary of what was fixed and found"],
  },
  {
    title: "Web scraping and research",
    text: "Collecting public data at scale and organising it so it is ready to analyse.",
    tags: ["Python", "Scraping tools", "Google Sheets"],
    gets: ["A structured dataset in Sheets, CSV or a database", "The script or tool that collected it", "Notes on sources and limits"],
  },
  {
    title: "E-commerce data management",
    text: "Catalogue, pricing and listing data for marketplaces such as Amazon, eBay and Walmart.",
    tags: ["Pricing", "Listings", "Order data", "ClickUp"],
    gets: ["Updated price, quantity and listing files", "Competitor and markup comparisons", "A routine you can repeat every week"],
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

const FAQ = [
  {
    q: "How do we get started?",
    a: "Send a message through the contact form or WhatsApp with a few lines about your goal and your data. I reply with questions and a simple plan.",
  },
  {
    q: "What do you need from me?",
    a: "Access to the data (files or exports), a description of the question you want answered, and a deadline if you have one.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the size of the data and what you need. I give an estimate after the brief, before any work starts.",
  },
  {
    q: "Is my data safe?",
    a: "I only use your data for your project. If you need an NDA, tell me and we can agree it before you share anything.",
  },
  {
    q: "Which tools do you work with?",
    a: "Power BI, Excel, Google Sheets, SQL databases (PostgreSQL, MySQL, SQL Server) and Python.",
  },
  {
    q: "Can you keep it updated after delivery?",
    a: "Yes. Repeatable routines, such as weekly price updates, can be set up, and ongoing work can be agreed separately.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">05</span>What I can do for you
          </h2>
          <p>Practical data work for small teams and online sellers, from the first message to the final handover.</p>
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
              <p className="svc-get">You get</p>
              <ul className="svc-list">
                {s.gets.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <ServiceFlow />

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

        <div className="faq">
          <div className="sub-head">
            <h3>Questions you might have</h3>
          </div>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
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
