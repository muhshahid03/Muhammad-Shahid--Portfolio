"use client";

import { useEffect, useState } from "react";
import { POSITIONING_FOOTER } from "@/lib/data";
import Socials from "./Socials";

export default function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <p className="copy-line">Muhammad Shahid Zafar</p>
          <p className="foot-pos">{POSITIONING_FOOTER}</p>
          <p className="foot-small">
            &copy; <span id="year">{year}</span> &middot; Islamabad, Pakistan
          </p>
        </div>
        <Socials className="footer-socials" />
      </div>
    </footer>
  );
}
