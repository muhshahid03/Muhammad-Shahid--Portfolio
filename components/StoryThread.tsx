"use client";

import { useEffect } from "react";

/** One scroll listener for every bridge on the page: writes --p (0 to 1) as each one moves up the screen. */
export default function StoryThread() {
  useEffect(() => {
    const bridges = Array.from(document.querySelectorAll<HTMLElement>(".bridge"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      bridges.forEach((b) => b.style.setProperty("--p", "1"));
      return;
    }
    const last = new WeakMap<HTMLElement, string>();
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      for (const b of bridges) {
        const r = b.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue; // off screen: leave as is
        // starts drawing when the bridge enters the lower part of the screen, finished by the middle
        const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.6)));
        const v = p.toFixed(3);
        if (last.get(b) !== v) {
          last.set(b, v);
          b.style.setProperty("--p", v);
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
