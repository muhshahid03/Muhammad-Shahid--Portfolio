"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { CARD_PROJECTS, GALLERY_PROJECTS, matchesTags, type CardProject, type GalleryProject } from "@/lib/data";
import { useOpenDetail } from "./DetailDialog";

const ITEMS = [...GALLERY_PROJECTS, ...CARD_PROJECTS];
const TAG_FILTERS = ["", "Power BI", "Python", "SQL"];
const CAT_FILTERS = [
  { f: "all", label: "All" },
  { f: "powerbi", label: "Power BI" },
  { f: "python", label: "Python" },
  { f: "sql", label: "SQL" },
];

function TagLine({ tags }: { tags: string[] }) {
  return (
    <p className="tag-line">
      {tags.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </p>
  );
}

const Gallery = forwardRef<HTMLElement, { p: GalleryProject; hidden: boolean }>(function Gallery({ p, hidden }, ref) {
  const [idx, setIdx] = useState(0);
  const shotRef = useRef<HTMLImageElement>(null);
  const openDetail = useOpenDetail();
  const shot = p.shots[idx];

  const pick = (i: number) => {
    setIdx(i);
    shotRef.current?.animate?.([{ opacity: 0, transform: "scale(.985)" }, { opacity: 1, transform: "none" }], {
      duration: 350,
      easing: "ease-out",
    });
  };

  return (
    <article ref={ref} className={`project${p.flip ? " flip" : ""}`} data-gallery="" data-cat={p.cat} hidden={hidden}>
      <div className="project-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={shotRef}
          className="main-shot"
          src={shot.src}
          alt={shot.alt}
          width={p.width}
          height={p.height}
          loading="lazy"
          onClick={() =>
            openDetail({ title: p.title, tags: p.tags, text: p.text, link: p.link, img: shot.src, alt: shot.alt })
          }
        />
        <div className="thumbs" role="group" aria-label="Choose a screenshot">
          {p.shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className={`thumb${i === idx ? " is-on" : ""}`}
              data-src={s.src}
              data-alt={s.alt}
              onClick={() => pick(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="project-body">
        <TagLine tags={p.tags} />
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <ul>
          {p.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <a className="text-link" href={p.link}>
          View on GitHub
        </a>
      </div>
    </article>
  );
});

const Card = forwardRef<HTMLElement, { p: CardProject; hidden: boolean }>(function Card({ p, hidden }, ref) {
  return (
    <article ref={ref} className="card" data-cat={p.cat} hidden={hidden}>
      <TagLine tags={p.tags} />
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <p className="note">{p.note}</p>
      <a className="text-link" href={p.link}>
        View on GitHub
      </a>
    </article>
  );
});

export default function Projects() {
  const [tagFilter, setTagFilter] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [hidden, setHidden] = useState<boolean[]>(() => ITEMS.map(() => false));
  const [count, setCount] = useState("");
  const [animTick, setAnimTick] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  // Fade the shown projects in after a tool filter is applied.
  useEffect(() => {
    if (!animTick) return;
    itemRefs.current.forEach((el, i) => {
      if (el && !hidden[i])
        el.animate?.([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], {
          duration: 350,
          easing: "ease-out",
        });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animTick]);

  const applyTag = (f: string) => {
    setTagFilter(f);
    const next = ITEMS.map((it) => !matchesTags(it.tags, f));
    setHidden(next);
    const shown = next.filter((h) => !h).length;
    setCount(f ? `Showing ${shown} of ${ITEMS.length}` : "");
    setAnimTick((t) => t + 1);
  };

  const applyCat = (f: string) => {
    setCatFilter(f);
    setHidden(ITEMS.map((it) => !(f === "all" || it.cat === f)));
  };

  const g = GALLERY_PROJECTS.length;
  const pairHidden = CARD_PROJECTS.every((_, i) => hidden[g + i]);
  const setRef = (i: number) => (el: HTMLElement | null) => {
    itemRefs.current[i] = el;
  };

  return (
    <section id="projects" className="section alt">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">03</span>Projects
          </h2>
          <p>Each one starts from a business question. Screenshots are from the real reports in my GitHub.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects by tool" data-filter-target="projects">
          <span className="filters-label">Filter projects</span>
          {TAG_FILTERS.map((f) => (
            <button
              key={f || "all"}
              type="button"
              className={`fchip${tagFilter === f ? " is-on" : ""}`}
              data-f={f}
              onClick={() => applyTag(f)}
            >
              {f || "All"}
            </button>
          ))}
          <span className="filters-count" id="proj-count" aria-live="polite">
            {count}
          </span>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by tool">
          {CAT_FILTERS.map(({ f, label }) => (
            <button
              key={f}
              type="button"
              className={`chipf${catFilter === f ? " is-on" : ""}`}
              data-filter={f}
              onClick={() => applyCat(f)}
            >
              {label}
            </button>
          ))}
        </div>

        {GALLERY_PROJECTS.map((p, i) => (
          <Gallery key={p.title} ref={setRef(i)} p={p} hidden={hidden[i]} />
        ))}

        <div className="pair" id="pair" hidden={pairHidden}>
          {CARD_PROJECTS.map((p, i) => (
            <Card key={p.title} ref={setRef(g + i)} p={p} hidden={hidden[g + i]} />
          ))}
        </div>

        <aside className="archive">
          <h3>More in my analytics archive</h3>
          <p>
            The <a href="https://github.com/muhshahid03/Projects-of-Data-Analytics">Projects of Data Analytics</a>{" "}
            repository holds the rest of my learning journey, including a Mall of Multan annual report workbook, a customer
            segmentation analysis, a diabetes dataset study, an Oasis Infobyte internship project and a sales data analysis.
          </p>
        </aside>
      </div>
    </section>
  );
}
