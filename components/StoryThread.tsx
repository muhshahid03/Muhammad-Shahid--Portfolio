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
    // Line up the threads: the hero dot feeds the first bridge, and the dot ending the paragraph feeds the second.
    const layout = () => {
      const vw = document.documentElement.clientWidth;
      const centre = (el: Element | null) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return r.left + r.width / 2;
      };
      const hx = centre(document.querySelector(".hero-dot"));
      const mx = centre(document.querySelector(".mf-dot"));
      const text = document.querySelector<HTMLElement>(".mf-text");
      if (hx !== null && bridges[0]) bridges[0].style.setProperty("--bx", `${hx - vw / 2}px`);
      if (mx !== null && bridges[1]) bridges[1].style.setProperty("--bx", `${mx - vw / 2}px`);
      const map = document.querySelector<HTMLElement>('[data-scene="map"]');
      if (map && mx !== null) {
        const r = map.getBoundingClientRect();
        if (r.width > 0) map.dataset.ox = String(Math.min(0.9, Math.max(0.1, (mx - r.left) / r.width)));
      }
      if (text) {
        const left = text.getBoundingClientRect().left;
        if (hx !== null) text.style.setProperty("--in-x", `${hx - left}px`);
      }
    };
    layout();
    document.fonts?.ready.then(layout);
    addEventListener("resize", layout);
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
      removeEventListener("resize", layout);
    };
  }, []);
  return null;
}
