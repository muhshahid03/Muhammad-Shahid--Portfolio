"use client";

import { useEffect, useState } from "react";
import Socials from "./Socials";

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer">
      <div className="wrap">
        <p className="copy-line">
          © <span id="year">{year}</span> Muhammad Shahid Zafar
        </p>
        <Socials className="foot-socials" order={["github", "linkedin", "x", "discord", "instagram", "email"]} />
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
