import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASES, caseBySlug, type Item } from "@/lib/cases";
import { SHOW_GAPS, isGap } from "@/components/Gap";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import CubeStory from "@/components/CubeStory";

const NODES = [
  { id: "top", caption: "A business question, out of order" },
  { id: "problem", caption: "Spot what is in the wrong place" },
  { id: "audit", caption: "Check the data piece by piece" },
  { id: "solution", caption: "Fix it in a fixed order of moves" },
  { id: "results", caption: "Almost there: the results" },
  { id: "impact", caption: "Solved: what it meant for the business" },
];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) return {};
  return {
    title: `${c.title} | Case study`,
    description: c.hook,
    alternates: { canonical: `${SITE_URL}/work/${c.slug}` },
    openGraph: { title: c.title, description: c.hook, url: `${SITE_URL}/work/${c.slug}`, type: "article" },
  };
}

function List({ items }: { items: Item[] }) {
  return (
    <ul className="cs-list">
      {items.map((it, i) =>
        isGap(it) ? (
          SHOW_GAPS ? (
            <li key={i}>
              <span className="gap-chip">ADD FIGURE: {it.gap}</span>
            </li>
          ) : null
        ) : (
          <li key={i}>{it}</li>
        ),
      )}
    </ul>
  );
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = caseBySlug(slug);
  if (!c) notFound();
  const i = CASES.findIndex((x) => x.slug === slug);
  const next = CASES[(i + 1) % CASES.length];

  return (
    <>
      <header className="cs-top">
        <div className="wrap cs-top-in">
          <Link href="/#projects" className="cs-back">
            &larr; All case studies
          </Link>
          <Link href="/#contact" className="btn primary cs-cta">
            Contact me
          </Link>
        </div>
      </header>
      <CubeStory nodes={NODES} />
      <main className="cs-page" id="top">
        <div className="wrap cs-wrap">
          <p className="cs-no">Case study {i + 1} of {CASES.length}</p>
          <h1>{c.title}</h1>
          <p className="cs-hook cs-hook-lg">{c.hook}</p>
          <p className="tag-line">
            {c.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>

          {c.shots.length > 0 && (
            <div className="cs-shots">
              {c.shots.map((s) => (
                <figure key={s.src}>
                  <Image src={s.src} alt={s.alt} width={c.width} height={c.height} sizes="(max-width: 900px) 92vw, 820px" />
                  <figcaption>{s.label}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <section className="cs-block" id="problem">
            <h2>The problem</h2>
            {c.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
          <section className="cs-block" id="audit">
            <h2>What the audit showed</h2>
            <List items={c.audit} />
          </section>
          <section className="cs-block" id="solution">
            <h2>How I solved it</h2>
            <ol className="cs-steps">
              {c.approach.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="cs-block" id="results">
            <h2>Results</h2>
            <List items={c.results} />
          </section>
          <section className="cs-block" id="impact">
            <h2>What it meant for the business</h2>
            <List items={c.impact} />
          </section>

          <div className="cs-end">
            <a className="btn" href={c.github} target="_blank" rel="noopener">
              View the project on GitHub
            </a>
            <Link className="btn primary" href="/#contact">
              Need this for your store?
            </Link>
          </div>
          <Link href={`/work/${next.slug}`} className="cs-next">
            <span>Next case study</span>
            <strong>{next.title} &rarr;</strong>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
