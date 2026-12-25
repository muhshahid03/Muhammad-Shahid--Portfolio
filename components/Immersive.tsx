"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { NAV } from "@/lib/data";

const RAIL = [{ id: "top", label: "Home" }, ...NAV] as const;
const TILT = ".svc, .skill, .tile, .card";
const SPOT = ".svc, .skill, .tile, .card, .story-win";

/**
 * The immersive layer: animated data-network background, depth orbs, cursor/touch glow, card tilt and spotlight,
 * mouse and scroll parallax, scene reveals and a section rail. Everything is switched off for visitors who prefer
 * reduced motion, and the page stays fully usable without it.
 */
export default function Immersive() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("top");
  const rail = useRef<HTMLElement>(null);
  const [pv, setPv] = useState<number | null>(null); // section being previewed while dragging
  const [scrub, setScrub] = useState(false);
  const [show, setShow] = useState(false); // section name bubble
  const [awake, setAwake] = useState(true); // dock is fully visible while in use, dims when idle
  const bubbleTimer = useRef(0);
  const awakeTimer = useRef(0);

  const flash = (ms = 1400) => {
    setShow(true);
    clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setShow(false), ms);
  };
  const wake = () => {
    setAwake(true);
    clearTimeout(awakeTimer.current);
    awakeTimer.current = window.setTimeout(() => setAwake(false), 2600);
  };
  const nearest = (e: RPointerEvent) => {
    const links = Array.from(rail.current?.querySelectorAll("a") ?? []);
    let best = 0;
    let bd = Infinity;
    links.forEach((a, i) => {
      const r = a.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  };
  const preview = (e: RPointerEvent) => {
    const i = nearest(e);
    if (i !== pv) {
      setPv(i);
      navigator.vibrate?.(6);
    }
  };
  const onDown = (e: RPointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setScrub(true);
    wake();
    preview(e);
  };
  const onMoveRail = (e: RPointerEvent<HTMLElement>) => {
    if (scrub) preview(e);
  };
  const onUp = () => {
    if (!scrub) return;
    if (pv !== null) document.getElementById(RAIL[pv].id)?.scrollIntoView({ behavior: "smooth" });
    setScrub(false);
    setPv(null);
    flash(1800);
    wake();
  };

  // Show the section name briefly whenever the current section changes, and wake the dock on scroll.
  useEffect(() => {
    flash();
    wake();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  useEffect(() => {
    const onScroll = () => wake();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(bubbleTimer.current);
      clearTimeout(awakeTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const activeIdx = Math.max(0, RAIL.findIndex((r) => r.id === active));
  const shownIdx = pv ?? activeIdx;

  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    root.classList.add("immersive");
    if (still) root.classList.add("immersive-still");
    const cleanups: Array<() => void> = [() => root.classList.remove("immersive", "immersive-still")];

    /* ---- scroll depth + mouse parallax variables ----
       Updated only while something is actually moving, and written only to the few elements that use them,
       so the browser does not re-style the whole page on every frame. */
    const hero = document.querySelector<HTMLElement>(".hero");
    const orbs = Array.from(document.querySelectorAll<HTMLElement>(".fx-orb"));
    let sy = scrollY;
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;
    let raf = 0;
    let running = false;
    const apply = () => {
      const dx = tx - mx;
      const dy = ty - my;
      const settled = Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002;
      if (settled) {
        mx = tx;
        my = ty;
      } else {
        mx += dx * 0.1;
        my += dy * 0.1;
      }
      const vals: Array<[string, string]> = [
        ["--sy", String(Math.round(sy))],
        ["--mx", mx.toFixed(3)],
        ["--my", my.toFixed(3)],
      ];
      const heroVisible = sy < innerHeight * 1.4;
      if (heroVisible && hero) vals.forEach(([k, v]) => hero.style.setProperty(k, v));
      // The orbs follow the mouse only; they are fixed on screen, so scrolling never needs to move them.
      if (!settled) orbs.forEach((el) => vals.slice(1).forEach(([k, v]) => el.style.setProperty(k, v)));
      if (settled) running = false;
      else raf = requestAnimationFrame(apply);
    };
    const kick = () => {
      if (still || running) return;
      running = true;
      raf = requestAnimationFrame(apply);
    };
    /* While the page is moving, background effects stand down (class "scrolling" on <html>), so the browser spends
       every frame on scrolling itself. They resume ~150 ms after the scroll stops. */
    let scrollTimer = 0;
    const onScroll = () => {
      sy = scrollY;
      kick();
      if (!root.classList.contains("scrolling")) root.classList.add("scrolling");
      clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => root.classList.remove("scrolling"), 150);
    };
    if (!still) {
      cleanups.push(() => {
        clearTimeout(scrollTimer);
        root.classList.remove("scrolling");
      });
      kick();
      addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        removeEventListener("scroll", onScroll);
      });
    }

    /* ---- pointer: glow, parallax target, card tilt + spotlight (handled once per frame) ---- */
    let glowTimer = 0;
    let hot: HTMLElement | null = null;
    let pending: PointerEvent | null = null;
    let pRaf = 0;
    const clearHot = () => {
      if (hot) {
        hot.style.transform = "";
        hot.classList.remove("is-hot");
        hot = null;
      }
    };
    const handle = () => {
      pRaf = 0;
      const e = pending;
      if (!e) return;
      const g = glow.current;
      if (g) {
        g.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        g.classList.add("on");
        if (e.pointerType !== "mouse") {
          clearTimeout(glowTimer);
          glowTimer = window.setTimeout(() => g.classList.remove("on"), 700);
        }
      }
      const el = (e.target as HTMLElement | null)?.closest?.(SPOT) as HTMLElement | null;
      if (hot && hot !== el) clearHot();
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      el.classList.add("is-hot");
      if (fine && el.matches(TILT)) {
        el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg) translateY(-3px)`;
      }
      hot = el;
    };
    const onMove = (e: PointerEvent) => {
      if (still) return;
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
      kick();
      pending = e;
      if (!pRaf) pRaf = requestAnimationFrame(handle);
    };
    const onLeave = () => {
      clearHot();
      glow.current?.classList.remove("on");
    };
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      clearTimeout(glowTimer);
      cancelAnimationFrame(pRaf);
    });

    /* ---- scene reveals (replay each time a section comes back into view) ---- */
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

    /* ---- rail: which section is current ---- */
    const targets = RAIL.map((r) => document.getElementById(r.id)).filter(Boolean) as HTMLElement[];
    const rio = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => rio.observe(t));
    cleanups.push(() => rio.disconnect());

    /* ---- animated data-network background ---- */
    const initCanvas = () => {
    const cv = canvas.current;
    if (cv) {
      const ctx = cv.getContext("2d");
      if (ctx) {
        let W = 0;
        let H = 0;
        let dpr = 1;
        type P = { x: number; y: number; vx: number; vy: number; z: number };
        let pts: P[] = [];
        let mouseX = -9999;
        let mouseY = -9999;
        let color = "122,162,255";
        const readColor = () => {
          const cs = getComputedStyle(root);
          const light = root.getAttribute("data-theme") === "light";
          color = light ? "31,79,216" : "122,162,255";
          void cs;
        };
        const size = () => {
          dpr = Math.min(1.5, devicePixelRatio || 1);
          W = innerWidth;
          H = innerHeight;
          cv.width = W * dpr;
          cv.height = H * dpr;
          cv.style.width = `${W}px`;
          cv.style.height = `${H}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const n = Math.round(Math.min(W < 700 ? 22 : 50, (W * H) / 26000));
          pts = Array.from({ length: n }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.25,
            vy: (Math.random() - 0.5) * 0.25,
            z: 0.3 + Math.random() * 0.9,
          }));
        };
        const onPtr = (e: PointerEvent) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
        };
        const draw = () => {
          ctx.clearRect(0, 0, W, H);
          const off = scrollY * 0.12;
          const link = W < 700 ? 90 : 130;
          for (const p of pts) {
            if (!still) {
              p.x += p.vx * p.z;
              p.y += p.vy * p.z;
              if (p.x < -20) p.x = W + 20;
              if (p.x > W + 20) p.x = -20;
              if (p.y < -20) p.y = H + 20;
              if (p.y > H + 20) p.y = -20;
            }
          }
          for (let i = 0; i < pts.length; i++) {
            const a = pts[i];
            const ay = (((a.y - off * a.z) % H) + H) % H;
            for (let j = i + 1; j < pts.length; j++) {
              const b = pts[j];
              const by = (((b.y - off * b.z) % H) + H) % H;
              const d = Math.hypot(a.x - b.x, ay - by);
              if (d < link) {
                ctx.strokeStyle = `rgba(${color},${(1 - d / link) * 0.22})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(a.x, ay);
                ctx.lineTo(b.x, by);
                ctx.stroke();
              }
            }
            const dm = Math.hypot(a.x - mouseX, ay - mouseY);
            if (dm < 160) {
              ctx.strokeStyle = `rgba(245,197,66,${(1 - dm / 160) * 0.45})`;
              ctx.beginPath();
              ctx.moveTo(a.x, ay);
              ctx.lineTo(mouseX, mouseY);
              ctx.stroke();
            }
            ctx.fillStyle = `rgba(${color},${0.35 + a.z * 0.3})`;
            ctx.beginPath();
            ctx.arc(a.x, ay, 1.2 + a.z * 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        };
        let frame = 0;
        let lastT = 0;
        const tick = (t: number) => {
          frame = requestAnimationFrame(tick);
          if (document.hidden || root.classList.contains("scrolling") || t - lastT < 33) return; // ~30 fps is plenty for slow drifting dots
          lastT = t;
          draw();
        };
        readColor();
        size();
        draw();
        if (!still) frame = requestAnimationFrame(tick);
        addEventListener("resize", size);
        addEventListener("pointermove", onPtr, { passive: true });
        const mo = new MutationObserver(readColor);
        mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
        cleanups.push(() => {
          cancelAnimationFrame(frame);
          removeEventListener("resize", size);
          removeEventListener("pointermove", onPtr);
          mo.disconnect();
        });
      }
    }
    };
    // Start the background after the page has painted and the browser is idle, so it never delays first load.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const idle = w.requestIdleCallback ? w.requestIdleCallback(initCanvas, { timeout: 2000 }) : window.setTimeout(initCanvas, 800);
    cleanups.push(() => (w.cancelIdleCallback ? w.cancelIdleCallback(idle) : clearTimeout(idle)));

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fx-canvas" aria-hidden="true" />
      <div className="fx-orb o1" aria-hidden="true" />
      <div className="fx-orb o2" aria-hidden="true" />
      <div ref={glow} className="fx-glow" aria-hidden="true" />
      <nav
        ref={rail}
        className={`rail${awake ? " awake" : ""}${scrub ? " scrub" : ""}`}
        aria-label="Page sections"
        onPointerDown={onDown}
        onPointerMove={onMoveRail}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <span className={`rail-label${show || scrub ? " show" : ""}`} aria-hidden="true">
          {RAIL[shownIdx].label}
        </span>
        {RAIL.map((r, i) => (
          <a
            key={r.id}
            href={`#${r.id}`}
            className={`${active === r.id ? "on" : ""}${pv === i ? " pv" : ""}`}
            aria-label={r.label}
            aria-current={active === r.id ? "true" : undefined}
          >
            <span>{r.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
