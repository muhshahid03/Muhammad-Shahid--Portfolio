"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

export interface PGNode {
  id: string;
  label: string;
}

/**
 * The site-wide element: a small propagation graph. Every section is a node. As the page scrolls, a glowing pulse
 * travels along the line, each node lights up when the pulse reaches it, and a ripple spreads from that node.
 * Desktop: vertical, on the right. Phones: a dock at the bottom that can be dragged to scrub between sections.
 * Scroll position is the only thing that moves it, so it never competes with the content.
 */
export default function PulseGraph({ nodes }: { nodes: readonly PGNode[] }) {
  const nav = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [ping, setPing] = useState<number | null>(null);
  const [pv, setPv] = useState<number | null>(null); // node being previewed while dragging
  const [scrub, setScrub] = useState(false);
  const [show, setShow] = useState(false);
  const [awake, setAwake] = useState(true);
  const t1 = useRef(0);
  const t2 = useRef(0);
  const t3 = useRef(0);

  const wake = () => {
    setAwake(true);
    clearTimeout(t2.current);
    t2.current = window.setTimeout(() => setAwake(false), 2600);
  };
  const flash = (ms = 1400) => {
    setShow(true);
    clearTimeout(t1.current);
    t1.current = window.setTimeout(() => setShow(false), ms);
  };

  // Scroll position -> pulse position along the line, and which node is current.
  useEffect(() => {
    let tops: number[] = [];
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      if (!tops.length) return;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 6; // short last section: light it at the page end
      const y = atEnd ? Infinity : scrollY + innerHeight * 0.45;
      let i = 0;
      for (let k = 0; k < tops.length; k++) if (tops[k] <= y) i = k;
      const next = tops[i + 1];
      const frac = next === undefined || atEnd ? 0 : Math.min(1, Math.max(0, (y - tops[i]) / (next - tops[i])));
      inner.current?.style.setProperty("--h", ((i + frac) / (nodes.length - 1)).toFixed(4));
      if (i !== last) {
        last = i;
        setActive(i);
      }
    };
    const measure = () => {
      tops = nodes.map((n) => (n.id === "top" ? 0 : (document.getElementById(n.id)?.getBoundingClientRect().top ?? 0) + scrollY));
      update();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      wake();
    };
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    addEventListener("load", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", measure);
      removeEventListener("load", measure);
      ro.disconnect();
      clearTimeout(t1.current);
      clearTimeout(t2.current);
      clearTimeout(t3.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes]);

  // When the pulse reaches a new node: ripple from it and show its name briefly.
  useEffect(() => {
    setPing(active);
    clearTimeout(t3.current);
    t3.current = window.setTimeout(() => setPing(null), 1000);
    flash();
    wake();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const nearest = (e: RPointerEvent) => {
    const links = Array.from(nav.current?.querySelectorAll("a") ?? []);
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
  const onMove = (e: RPointerEvent<HTMLElement>) => {
    if (scrub) preview(e);
  };
  const onUp = () => {
    if (!scrub) return;
    if (pv !== null) {
      const id = nodes[pv].id;
      if (id === "top") scrollTo({ top: 0, behavior: "smooth" });
      else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    setScrub(false);
    setPv(null);
    flash(1800);
    wake();
  };

  const n = nodes.length;
  return (
    <nav
      ref={nav}
      className={`pg${awake ? " awake" : ""}${scrub ? " scrub" : ""}`}
      aria-label="Page sections"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <span className={`pg-label${show || scrub ? " show" : ""}`} aria-hidden="true">
        {nodes[pv ?? active].label}
      </span>
      <div className="pg-in" ref={inner}>
        <span className="pg-track" />
        <span className="pg-fill" />
        {nodes.map((node, i) => (
          <a
            key={node.id}
            href={`#${node.id}`}
            style={{ "--t": (i / (n - 1)).toFixed(4) } as CSSProperties}
            className={`${i <= active ? "lit" : ""}${i === active ? " on" : ""}${pv === i ? " pv" : ""}${ping === i ? " ping" : ""}`}
            aria-label={node.label}
            aria-current={i === active ? "true" : undefined}
          >
            <span>{node.label}</span>
          </a>
        ))}
        <span className="pg-head" />
      </div>
    </nav>
  );
}
