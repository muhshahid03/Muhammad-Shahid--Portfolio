import { TICKER } from "@/lib/data";

export default function Ticker() {
  return (
    <div className="ticker" aria-label="Tools I use">
      <div className="ticker-track">
        {TICKER.map((t) => (
          <span key={t}>{t}</span>
        ))}
        {TICKER.map((t) => (
          <span key={`dup-${t}`} aria-hidden="true">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
