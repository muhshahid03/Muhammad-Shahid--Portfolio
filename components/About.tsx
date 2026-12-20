import { CheckIcon } from "./icons";

const CHECKS = [
  { cls: "c-green", text: "Excel and Power BI for dashboards and reporting" },
  { cls: "c-purple", text: "Power Query and DAX for data transformation, cleaning and calculation" },
  { cls: "c-blue", text: "SQL and Python data analysis" },
  { cls: "c-amber", text: "E-commerce data, pricing and listings" },
];

const TILES = [
  { n: "3+", label: "Years of experience" },
  { n: "4", label: "Data analysis roles" },
  { n: "5", label: "Featured projects" },
  { n: "3M+", label: "Products managed" },
];

export default function About() {
  return (
    <section id="about" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">01</span>About
          </h2>
        </div>
        <div className="about2">
          <div className="about-left">
            <h3 className="about-title">Turning data into decisions</h3>
            <p>
              I&apos;m a data analyst who builds reports and dashboards from many kinds of datasets, with a strong focus on
              business intelligence. I like dashboards that are interactive and easy to read, so a manager can find the
              answer without asking me.
            </p>
            <p>
              I&apos;m learning data science and machine learning with Python, Pandas and NumPy, and I&apos;m open to
              collaborating on data analysis projects.
            </p>
            <ul className="checks">
              {CHECKS.map((c) => (
                <li key={c.text}>
                  <span className={`chk ${c.cls}`}>
                    <CheckIcon />
                  </span>
                  {c.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="tiles">
            {TILES.map((t) => (
              <div key={t.label} className="tile">
                <strong>{t.n}</strong>
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
