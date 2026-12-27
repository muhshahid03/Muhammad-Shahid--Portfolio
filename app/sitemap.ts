import type { MetadataRoute } from "next";
import { CASES } from "@/lib/cases";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...CASES.map((c) => ({ url: `${SITE_URL}/work/${c.slug}`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
