export const EMAIL = "muhshahid03@gmail.com";
export const RESUME = "/Muhammad-Shahid-Zafar-Resume.pdf";

export const LINKS = {
  github: "https://github.com/muhshahid03",
  linkedin: "https://www.linkedin.com/in/muhammad-shahid-z-2790ab391/",
  whatsapp: "https://wa.me/923216878133",
  maps: "https://www.google.com/maps/search/?api=1&query=Islamabad%2C+Pakistan",
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Case studies" },
  { id: "experience", label: "Experience" },
  { id: "process", label: "Process" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

/** The one problem this site is built around. Change it here and the hero, footer and page title follow. */
export const POSITIONING = "I fix the product data behind your online store.";
export const POSITIONING_LONG =
  "Wrong prices, stale stock and messy listings cost sellers sales on Amazon, eBay and Walmart. I keep catalogue data accurate, and I manage a 3M+ product catalogue today.";
export const POSITIONING_FOOTER =
  "E-commerce data analyst: I keep catalogue, pricing and listing data accurate across Amazon, eBay and Walmart.";

/** True when any of the tags contains the filter text (case-insensitive). An empty filter matches everything. */
export function matchesTags(tags: readonly string[], f: string): boolean {
  if (!f) return true;
  const q = f.toLowerCase();
  return tags.some((t) => t.toLowerCase().includes(q));
}

export interface Shot {
  src: string;
  alt: string;
  label: string;
}

export interface GalleryProject {
  kind: "gallery";
  cat: "powerbi" | "python" | "sql";
  flip?: boolean;
  tags: string[];
  title: string;
  text: string;
  bullets: string[];
  link: string;
  width: number;
  height: number;
  shots: Shot[];
}

export interface CardProject {
  kind: "card";
  cat: "powerbi" | "python" | "sql";
  tags: string[];
  title: string;
  text: string;
  note: string;
  link: string;
}

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    kind: "gallery",
    cat: "powerbi",
    tags: ["Power BI", "DAX", "Data modeling"],
    title: "Amazon Sales and Products Dashboard",
    text: "An end-to-end report on Amazon sales, from a company overview down to a single top-selling product. It covers ₹89.08M in sales and 120K units, with state and city performance (Maharashtra, Karnataka and Bengaluru lead), order status and sales trends.",
    bullets: [
      "Interactive product grid with tooltips and quick category navigation.",
      "Drill-down page with a sales timeline, customer reviews and KPIs for the top product.",
    ],
    link: "https://github.com/muhshahid03/Amazon-Sales-and-Products-Dashboard",
    width: 1400,
    height: 855,
    shots: [
      { src: "/img/amazon-overview.jpg", alt: "Amazon dashboard overview page", label: "Overview" },
      { src: "/img/amazon-product.jpg", alt: "Amazon dashboard product page with product grid", label: "Products" },
      { src: "/img/amazon-tooltip.jpg", alt: "Amazon dashboard product tooltip page", label: "Tooltip" },
    ],
  },
  {
    kind: "gallery",
    cat: "powerbi",
    flip: true,
    tags: ["Power BI", "DAX", "Power Query", "Excel"],
    title: "Annual Sales Dashboard of an Electronics Company, 2021 to 2023",
    text: "Three years of sales in one interactive report for management. It shows revenue trends, product-level performance with top sellers and underperformers, and regional breakdowns, plus a page that compares supervisors.",
    bullets: [
      "Slicers, drill-throughs and tooltips so each team can filter to its own numbers.",
      "Built for planning across sales, marketing and operations.",
    ],
    link: "https://github.com/muhshahid03/Sales-Dashboard-of-Electronics-Company",
    width: 1400,
    height: 786,
    shots: [
      { src: "/img/electronics-overview.jpg", alt: "Electronics company sales dashboard overview", label: "Overview" },
      { src: "/img/electronics-supervisor.jpg", alt: "Electronics dashboard supervisors page", label: "Supervisors" },
    ],
  },
  {
    kind: "gallery",
    cat: "powerbi",
    tags: ["Power BI", "Power Query", "DAX"],
    title: "Sales Data Analysis Dashboard",
    text: "Raw sales data cleaned in Power Query and turned into a dashboard with KPI indicators, time series trends, and region and category breakdowns.",
    bullets: ["Separate views for sales by month and sales by city.", "Interactive slicers and filters for custom analysis."],
    link: "https://github.com/muhshahid03/Sales-Dashboard",
    width: 1400,
    height: 778,
    shots: [
      { src: "/img/sales-overview.jpg", alt: "Sales dashboard overview with KPI cards", label: "Overview" },
      { src: "/img/sales-month.jpg", alt: "Sales by month page", label: "By month" },
      { src: "/img/sales-city.jpg", alt: "Sales by city page", label: "By city" },
    ],
  },
];

export const CARD_PROJECTS: CardProject[] = [
  {
    kind: "card",
    cat: "python",
    tags: ["Python", "Pandas", "Seaborn"],
    title: "Retail Sales EDA",
    text: "Exploratory analysis of a retail sales dataset. I cleaned missing values and formats, ran descriptive statistics and monthly time series to find peak periods and seasonality, and segmented customers with RFM analysis.",
    note: "Recommendations: optimise inventory by product performance and target marketing at high-value segments.",
    link: "https://github.com/muhshahid03/EDA-Retail-Analysis-using-Python",
  },
  {
    kind: "card",
    cat: "sql",
    tags: ["SQL", "MySQL / PostgreSQL"],
    title: "Cars Showroom Records Analysis",
    text: "Eleven business questions answered with SQL on a vehicle inventory dataset: availability by year from 2015 to 2023, diesel, petrol and CNG counts, and years with more than 100 cars in stock.",
    note: "Uses GROUP BY, WHERE, BETWEEN and COUNT to turn manager questions into queries.",
    link: "https://github.com/muhshahid03/Cars-Showroom-Report-Analysis",
  },
];
