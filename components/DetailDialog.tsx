"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { tc } from "@/lib/titlecase";

export interface DetailData {
  title: string;
  tags: string[];
  text: string;
  link: string;
  img: string;
  alt: string;
  width: number;
  height: number;
}

type OpenDetail = (d: DetailData) => void;

const DetailContext = createContext<OpenDetail>(() => {});

export const useOpenDetail = () => useContext(DetailContext);

/**
 * Gallery to detail transition: a full-screen dark view with a loading ring, then the project fades in.
 * The dialog is rendered first in the body, as in the original page.
 */
export function DetailProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [data, setData] = useState<DetailData | null>(null);

  const open = useCallback<OpenDetail>((d) => {
    setData(d);
    const box = ref.current;
    if (!box || !box.showModal) return;
    if (!box.open) box.showModal();
    box.scrollTop = 0;
  }, []);

  return (
    <DetailContext.Provider value={open}>
      <dialog ref={ref} id="detail" className="detail" aria-label="Project detail">
        <button type="button" className="d-back" id="d-back" onClick={() => ref.current?.close()}>
          ‹ Gallery
        </button>
        <div className="d-ring" aria-hidden="true"></div>
        <div className="d-stage">
          <p className="d-tags" id="d-tags">
            {data?.tags.map((t) => <span key={t}>{t}</span>)}
          </p>
          <h2 id="d-title">{tc(data?.title ?? "")}</h2>
          {data && (
            <Image
              id="d-img"
              src={data.img}
              alt={data.alt}
              width={data.width}
              height={data.height}
              sizes="(max-width: 1072px) calc(100vw - 32px), 1040px"
            />
          )}
          <p className="d-text" id="d-text">
            {data?.text}
          </p>
          <a className="btn primary" id="d-link" href={data?.link ?? "#"}>
            View on GitHub
          </a>
        </div>
      </dialog>
      {children}
    </DetailContext.Provider>
  );
}
