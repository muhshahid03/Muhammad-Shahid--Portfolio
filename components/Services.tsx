import { RESUME } from "@/lib/data";

const SERVICES = [
  {
    title: "Dashboards and reporting",
    text: "Power BI and Excel reports that answer a business question, with clean data models behind them.",
    tags: ["Power BI", "DAX", "Power Query", "Excel"],
  },
  {
    title: "Data cleaning and analysis",
    text: "Messy files turned into tables you can trust, using SQL and Python (Pandas, NumPy).",
    tags: ["SQL", "Python", "Pandas", "Google Sheets"],
  },
  {
    title: "Web scraping and research",
    text: "Collecting public data at scale and organising it so it is ready to analyse.",
    tags: ["Python", "Scraping tools", "Google Sheets"],
  },
  {
    title: "E-commerce data management",
    text: "Catalogue, pricing and listing data for marketplaces such as Amazon, eBay and Walmart.",
    tags: ["Pricing", "Listings", "Order data", "ClickUp"],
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
          <p>Practical data work for small teams and online sellers.</p>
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
            </article>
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
