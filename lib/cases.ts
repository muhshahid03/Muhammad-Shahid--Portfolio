import { gap, type GapItem } from "@/components/Gap";

export type Item = string | GapItem;

export interface CaseStudy {
  slug: string;
  title: string;
  /** One line shown on the card. */
  hook: string;
  tags: string[];
  cover?: { src: string; alt: string };
  shots: { src: string; alt: string; label: string }[];
  width: number;
  height: number;
  github: string;
  problem: string[];
  audit: Item[];
  approach: { title: string; text: string }[];
  results: Item[];
  impact: Item[];
  /** Before / after, and a three-step trace from a metric to the record and its source. Real facts only. */
  before: string;
  after: string;
  trace: { metric: string; record: string; source: string };
}

export const CASES: CaseStudy[] = [
  {
    slug: "amazon-sales-dashboard",
    title: "Amazon Sales and Products Dashboard",
    hook: "One report that takes a manager from company-wide sales down to a single top-selling product.",
    tags: ["Power BI", "DAX", "Data modeling"],
    cover: { src: "/img/amazon-overview.jpg", alt: "Amazon dashboard overview page" },
    shots: [
      { src: "/img/amazon-overview.jpg", alt: "Amazon dashboard overview page", label: "Overview" },
      { src: "/img/amazon-product.jpg", alt: "Amazon dashboard product page with product grid", label: "Products" },
      { src: "/img/amazon-tooltip.jpg", alt: "Amazon dashboard product tooltip page", label: "Tooltip" },
    ],
    width: 1400,
    height: 855,
    github: "https://github.com/muhshahid03/Amazon-Sales-and-Products-Dashboard",
    problem: [
      "Marketplace sellers see sales in pieces: one export for orders, another for products, another for reviews. Nobody can answer a simple question such as which states and products drive the money, and which orders are stuck, without opening several files.",
      "The goal was a single report where a manager can start at the whole business and follow a number down to the product that causes it.",
    ],
    audit: [
      "The data covered sales by state and city, order status, products, customer reviews and sales over time, spread across separate tables.",
      "The tables had to be joined into one model before any figure could be trusted, so that a product, an order and a review all pointed to the same record.",
      gap("what the audit found wrong in the raw data, for example duplicate orders or missing states, with counts"),
    ],
    approach: [
      { title: "Model the data", text: "Connected sales, product, location and review tables into one clean model so every page reads from the same numbers." },
      { title: "Write the measures", text: "Built DAX measures for sales, units, order status and trends, and checked each total against the source." },
      { title: "Design the drill-down", text: "Started with a company overview, then state and city performance, then a product grid with tooltips and category shortcuts." },
      { title: "Add the product page", text: "Built a drill-down page for the top product with a sales timeline, customer reviews and its own KPIs." },
    ],
    results: [
      "₹89.08M in sales and 120K units analysed in one report.",
      "Maharashtra, Karnataka and Bengaluru show up as the leading locations at a glance.",
      "A manager can reach a single product from the overview in a few clicks, with no extra file.",
      gap("time the report saves compared with the old way of answering the same questions"),
    ],
    impact: [
      "The business can see where sales come from and which products and locations deserve attention, instead of guessing from separate exports.",
      gap("a decision or action the report led to, and its effect on sales, for example a product or state that was prioritised"),
    ],
    before: "Sales, products and reviews sat in separate exports. Finding which states and products drive revenue meant opening several files.",
    after: "One report: ₹89.08M in sales and 120K units, from the company overview down to a single product.",
    trace: { metric: "₹89.08M in sales", record: "Maharashtra, then Bengaluru, then the top product", source: "The joined sales, product and review tables" },
  },
  {
    slug: "electronics-sales-dashboard",
    title: "Annual Sales Dashboard for an Electronics Company, 2021 to 2023",
    hook: "Three years of sales in one report, so sales, marketing and operations plan from the same numbers.",
    tags: ["Power BI", "DAX", "Power Query", "Excel"],
    cover: { src: "/img/electronics-overview.jpg", alt: "Electronics company sales dashboard overview" },
    shots: [
      { src: "/img/electronics-overview.jpg", alt: "Electronics company sales dashboard overview", label: "Overview" },
      { src: "/img/electronics-supervisor.jpg", alt: "Electronics dashboard supervisors page", label: "Supervisors" },
    ],
    width: 1400,
    height: 786,
    github: "https://github.com/muhshahid03/Sales-Dashboard-of-Electronics-Company",
    problem: [
      "Management needed to compare three years of sales, but each team looked at its own slice. Sales, marketing and operations were planning from different numbers.",
      "The question was simple: which products and regions grow, which fall behind, and how does each supervisor's team perform?",
    ],
    audit: [
      "Three years of sales data (2021 to 2023) covering revenue, products, regions and supervisors.",
      "Product names, dates and region labels were prepared in Power Query so that trends could be compared year on year.",
      gap("what the audit found wrong in the source data, with counts"),
    ],
    approach: [
      { title: "Prepare the data", text: "Cleaned and shaped the sales tables in Power Query so every year uses the same product, region and date definitions." },
      { title: "Measure what matters", text: "Wrote DAX measures for revenue, growth and ranking, to separate top sellers from underperformers." },
      { title: "Build for each team", text: "Added slicers, drill-throughs and tooltips so each team can filter to its own numbers without a new report." },
      { title: "Compare supervisors", text: "Added a page that compares supervisors, so performance can be discussed from the same figures." },
    ],
    results: [
      "Revenue trends, top and bottom products, regional breakdowns and supervisor comparison in one interactive report.",
      "Built for planning across sales, marketing and operations.",
      gap("revenue or growth figure the report surfaced, for example the best region or the share of revenue from the top products"),
    ],
    impact: [
      "Teams can plan from one shared set of numbers instead of separate spreadsheets.",
      gap("a decision management made from the report and its commercial effect"),
    ],
    before: "Sales, marketing and operations each looked at their own slice and planned from different numbers.",
    after: "Three years of sales (2021 to 2023) in one interactive report that every team filters for itself.",
    trace: { metric: "Revenue trend by year", record: "One region, product or supervisor", source: "Sales tables prepared in Power Query" },
  },
  {
    slug: "retail-sales-eda",
    title: "Retail Sales Analysis: Peak Periods and High-Value Customers",
    hook: "Python analysis that shows when a retailer sells most, who its best customers are, and what to stock.",
    tags: ["Python", "Pandas", "Seaborn"],
    shots: [],
    width: 1400,
    height: 778,
    github: "https://github.com/muhshahid03/EDA-Retail-Analysis-using-Python",
    problem: [
      "A retailer wants to stock the right products and aim marketing at the right customers, but does not know when sales peak or which customers matter most.",
    ],
    audit: [
      "A retail sales dataset with missing values and inconsistent formats that would distort any total or average.",
      gap("number of rows, missing values and format problems found and fixed"),
    ],
    approach: [
      { title: "Clean", text: "Handled missing values and fixed data formats so figures could be trusted." },
      { title: "Describe", text: "Ran descriptive statistics and monthly time series to find peak periods and seasonality." },
      { title: "Segment", text: "Used RFM analysis (recency, frequency, monetary value) to separate high-value customers from the rest." },
      { title: "Recommend", text: "Turned the findings into actions on inventory and marketing." },
    ],
    results: [
      "Peak periods and seasonality identified from monthly trends.",
      "Customers segmented into groups by RFM, so high-value customers can be targeted.",
      "Two recommendations: optimise inventory by product performance, and target marketing at high-value segments.",
      gap("the size of the peak months or the share of revenue from the top customer segment"),
    ],
    impact: [
      "Stock and marketing budget can follow the data: more of what sells in peak months, and more attention on the customers who spend most.",
      gap("an estimated effect on sales or stock cost if the recommendations are followed"),
    ],
    before: "A retailer did not know when sales peak or which customers matter most.",
    after: "Peak periods found from monthly trends, and customers grouped by RFM so the best ones can be targeted.",
    trace: { metric: "Monthly sales trend", record: "A customer segment by recency, frequency and spend", source: "The cleaned retail sales dataset" },
  },
];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);
