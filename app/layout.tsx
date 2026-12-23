import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import { LINKS } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  keywords: [
    "Muhammad Shahid Zafar",
    "data analyst Islamabad",
    "data analyst Pakistan",
    "Power BI developer",
    "SQL and Python analyst",
    "e-commerce data analyst",
    "data analyst portfolio",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1f4fd8",
};

/* Applies a saved theme before first paint, so there is no flash of the wrong theme. */
const THEME_SCRIPT = `try{if(sessionStorage.getItem("intro"))document.documentElement.classList.add("seen");else sessionStorage.setItem("intro","1")}catch(e){}try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")document.documentElement.setAttribute("data-theme",s)}catch(e){}`;

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      alternateName: "Muhammad Shahid",
      jobTitle: "Data Analyst",
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}/img/shahid.jpeg`,
      address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Muhammad Nawaz Sharif University of Agriculture" },
      knowsAbout: ["Power BI", "DAX", "Power Query", "SQL", "PostgreSQL", "Python", "Pandas", "Microsoft Excel", "Data cleaning", "Web scraping", "E-commerce analytics"],
      sameAs: [LINKS.github, LINKS.linkedin],
    },
  ],
}).replace(/</g, "\\u003c");

const FONT_SCRIPT = `var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap";document.head.appendChild(l)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Fonts load without blocking the first paint; text shows in a fallback font and swaps when ready. */}
        <script dangerouslySetInnerHTML={{ __html: FONT_SCRIPT }} />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-page-custom-font */}
          <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
