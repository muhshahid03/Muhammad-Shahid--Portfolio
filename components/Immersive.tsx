"use client";

import { useEffect } from "react";


/**
 * Page behaviour that is not a visible element: it adds the "immersive" class (full-height sections on desktop),
 * marks the page as "scrolling" while it moves so nothing else competes for frames, and fades each section in as it
 * arrives. The only moving thing on screen is the PulseGraph.
 */
export default function Immersive() {
  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("immersive");
    if (still) root.classList.add("immersive-still");
    const cleanups: Array<() => void> = [() => root.classList.remove("immersive", "immersive-still", "scrolling")];

    let timer = 0;
    const onScroll = () => {
      if (!root.classList.contains("scrolling")) root.classList.add("scrolling");
      clearTimeout(timer);
      timer = window.setTimeout(() => root.classList.remove("scrolling"), 150);
    };
    addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => {
      removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    });

    const scenes = Array.from(document.querySelectorAll<HTMLElement>("main > section.section, .footer"));
    scenes.forEach((s) => s.classList.add("scene"));
    if (still) {
      scenes.forEach((s) => s.classList.add("in-view"));
    } else {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.intersectionRatio >= 0.1) e.target.classList.add("in-view");
            else if (!e.isIntersecting) e.target.classList.remove("in-view");
          }),
        { threshold: [0, 0.1] },
      );
      scenes.forEach((s) => io.observe(s));
      cleanups.push(() => io.disconnect());
    }
    cleanups.push(() => scenes.forEach((s) => s.classList.remove("scene", "in-view")));

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
