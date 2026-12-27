import ToolStory from "./ToolStory";
import StartSteps from "./StartSteps";
import { GapChip } from "./Gap";
import Chapter from "./Chapter";

const SKILLS: { title: string; text: string; proof: string; gap: string }[] = [
  {
    title: "Business intelligence",
    text: "Power BI, DAX, Power Query, data modeling, dashboard design, KPI tracking",
    proof: "₹89.08M in sales and 120K units in one drill-down report (Amazon dashboard).",
    gap: "hours saved or decisions made with a dashboard",
  },
  {
    title: "Python",
    text: "NumPy, Pandas, Matplotlib, Seaborn, web scraping libraries, Jupyter and Google Colab",
    proof: "Retail analysis with monthly trends and RFM customer segmentation.",
    gap: "rows processed or time saved by a script",
  },
  {
    title: "SQL",
    text: "MySQL and PostgreSQL queries, aggregation, filtering and time-based analysis",
    proof: "11 business questions answered with SQL on a vehicle inventory dataset.",
    gap: "table size or a query that replaced manual work",
  },
  {
    title: "Excel and Sheets",
    text: "Microsoft Excel, Power Query and Google Sheets for data preparation, pricing models and reporting",
    proof: "Price and quantity updates for a 3M+ product catalogue, with markup models.",
    gap: "hours saved a week by a template or formula model",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="section-head">
          <Chapter n={11} />
          <h2>
            <span className="num">11</span>Skills: the tools I fix it with
          </h2>
          <p>Each skill with the work that proves it.</p>
        </div>
        <ToolStory />
        <div className="skill-grid">
          {SKILLS.map((s) => (
            <div key={s.title} className="skill">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="skill-proof">
                <strong>Proof:</strong> {s.proof}
              </p>
              <GapChip>{s.gap}</GapChip>
            </div>
          ))}
        </div>
        <StartSteps />
        <p className="exploring">
          <strong>Also in my daily work:</strong> ClickUp for task management, order management systems (OMS), web
          scraping tools, marketplace listing tools. <strong>In progress:</strong> machine learning with scikit-learn and
          TensorFlow, data engineering, Azure, AWS, Google Cloud.
        </p>
      </div>
    </section>
  );
}
