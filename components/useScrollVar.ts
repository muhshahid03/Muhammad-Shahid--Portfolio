"use client";

import { useEffect, useRef } from "react";

/**
 * Writes --p (0 to 1) on the element from the scroll position, and nothing else.
 * "track": the element is tall with a sticky stage; p runs while the stage is pinned.
 */
export function useScrollVar<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    let near = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      el.style.setProperty("--p", (span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0).toFixed(4));
    };
    const onScroll = () => {
      if (near && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        if (near) onScroll();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  return ref;
}
