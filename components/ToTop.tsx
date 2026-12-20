"use client";

import { useEffect, useState } from "react";

/**
 * The original page has two back-to-top buttons stacked in the same corner:
 * a "Top" pill (shown with .is-shown) and a round "↑" button (shown with .show).
 * Both are kept so the page looks exactly the same.
 */
export function ToTopButtons() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(scrollY > 700);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <button type="button" className={`to-top${shown ? " is-shown" : ""}`} id="to-top" aria-label="Back to top" onClick={toTop}>
        Top
      </button>
      <button type="button" className={`to-top${shown ? " show" : ""}`} aria-label="Back to top" onClick={toTop}>
        ↑
      </button>
    </>
  );
}
