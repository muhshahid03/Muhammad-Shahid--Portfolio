const SMALL = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "nor", "of", "on", "or", "per", "the", "to", "vs", "via", "with"]);

const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);

/** Title Case for headings: small words stay lower case unless first, last or after a colon; acronyms and names like eBay or 5C are kept. */
export function tc(text: string): string {
  const words = text.split(" ");
  return words
    .map((w, i) => {
      if (!w) return w;
      const afterColon = i > 0 && words[i - 1].endsWith(":");
      const edge = i === 0 || i === words.length - 1 || afterColon;
      return w
        .split("-")
        .map((part, j) => {
          const core = part.replace(/[^A-Za-z0-9]/g, "");
          if (!core) return part;
          // keep words that already carry capitals inside (BI, SQL, eBay) or start with a digit (5C)
          if (/[A-Z]/.test(core.slice(1)) || /^\d/.test(core)) return part;
          if (SMALL.has(core.toLowerCase()) && !(edge && j === 0)) return part.toLowerCase();
          return cap(part);
        })
        .join("-");
    })
    .join(" ");
}
