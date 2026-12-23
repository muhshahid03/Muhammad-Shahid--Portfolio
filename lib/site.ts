/**
 * The public address of the site. When you buy a domain, set NEXT_PUBLIC_SITE_URL in Vercel
 * (Project Settings > Environment Variables) to it, for example https://yourname.com, and redeploy.
 * Canonical links, the sitemap, robots.txt and social previews all follow this value.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://muhammad-shahid-portfolio.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Muhammad Shahid Zafar";
export const SITE_TITLE = "Muhammad Shahid Zafar | Data Analyst, Power BI & SQL";
export const SITE_DESCRIPTION =
  "Muhammad Shahid Zafar is a data analyst in Islamabad, Pakistan. Power BI dashboards, SQL, Python and Excel analysis, plus e-commerce data management.";
