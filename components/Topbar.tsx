"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";
import { MoonIcon, SunIcon } from "./icons";

export default function Topbar() {
  const [current, setCurrent] = useState<string | null>(null);
  const [open, setOpen] = useState(false); // mobile dropdown menu

  // Highlight the current section in the top bar.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setCurrent(en.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Close the mobile menu on Escape or when tapping outside the header.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".topbar")) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  // Theme toggle: follows the system by default, remembers a manual choice when storage allows.
  const toggleTheme = () => {
    const root = document.documentElement;
    let cur = root.getAttribute("data-theme");
    if (!cur) cur = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch { }
  };

  return (
    <header className={`topbar${open ? " open" : ""}`}>
      <a className="brand" href="#top" aria-label="Muhammad Shahid Zafar, top of page">
        <span className="logo">
          <Image src="/img/shahid.jpeg" alt="" width={40} height={40} sizes="60px" preload />
        </span>
        <span className="brand-text">
          <b>Muhammad Shahid</b>
          <small>Data Analyst &bull; Excel &bull; SQL</small>
        </span>
      </a>
      <nav id="site-nav" aria-label="Sections">
        {NAV.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={current === null ? undefined : current === id ? "true" : "false"}>
            {label}
          </a>
        ))}
      </nav>
      <button
        className="theme-toggle"
        id="theme-toggle"
        type="button"
        aria-label="Switch between light and dark theme"
        onClick={toggleTheme}
      >
        <SunIcon />
        <MoonIcon />
      </button>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="bars" aria-hidden="true" />
      </button>
    </header>
  );
}
