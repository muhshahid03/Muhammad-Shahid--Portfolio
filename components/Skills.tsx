import ToolStory from "./ToolStory";

const SKILLS = [
  { title: "Business intelligence", text: "Power BI, DAX, Power Query, data modeling, dashboard design, KPI tracking" },
  { title: "Python", text: "NumPy, Pandas, Matplotlib, Seaborn, web scraping libraries, Jupyter and Google Colab" },
  { title: "SQL", text: "MySQL and PostgreSQL queries, aggregation, filtering and time-based analysis" },
  {
    title: "Excel and Sheets",
    text: "Microsoft Excel, Power Query and Google Sheets for data preparation, pricing models and reporting",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">04</span>Skills
          </h2>
          <p>The tools I use in the projects above, and how they fit together.</p>
        </div>
        <ToolStory />
        <div className="skill-grid">
          {SKILLS.map((s) => (
            <div key={s.title} className="skill">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <p className="exploring">
          <strong>Also in my daily work:</strong> ClickUp for task management, order management systems (OMS), web
          scraping tools, marketplace listing tools. <strong>In progress:</strong> machine learning with scikit-learn and
          TensorFlow, data engineering, Azure, AWS, Google Cloud.
        </p>
      </div>
    </section>
  );
}
