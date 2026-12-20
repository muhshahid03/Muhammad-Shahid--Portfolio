import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Shahid Zafar",
  description: "Muhammad Shahid Zafar, data analyst. Power BI dashboards, SQL and Python projects.",
  openGraph: {
    title: "Muhammad Shahid Zafar, Data Analyst",
    description: "Power BI dashboards, SQL and Python analysis projects.",
    type: "website",
  },
  other: {
    "claude:search":
      "Personal portfolio website of a data analyst. It shows Power BI dashboards, SQL and Python analysis projects, skills and contact links. Clean two-theme layout with project screenshots. Also called a developer or analyst portfolio, resume site or personal landing page.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1f4fd8",
};

/* Applies a saved theme before first paint, so there is no flash of the wrong theme. */
const THEME_SCRIPT = `try{var s=localStorage.getItem("theme");if(s==="light"||s==="dark")document.documentElement.setAttribute("data-theme",s)}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
