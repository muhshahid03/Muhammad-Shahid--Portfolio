import type { ReactNode } from "react";
import { EMAIL, LINKS } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

type Key = "github" | "linkedin" | "email";

const ITEMS: Record<Key, { href: string; label: string; icon: ReactNode }> = {
  github: { href: LINKS.github, label: "GitHub", icon: <GitHubIcon /> },
  linkedin: { href: LINKS.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
  email: { href: `mailto:${EMAIL}`, label: "Email", icon: <MailIcon /> },
};

const ORDER: Key[] = ["github", "linkedin", "email"];

/** Professional links only: GitHub, LinkedIn and email. Used in the hero and the contact section. */
export default function Socials({ className }: { className: string }) {
  return (
    <div className={`socials ${className}`}>
      {ORDER.map((k) => (
        <a key={k} href={ITEMS[k].href} aria-label={ITEMS[k].label} title={ITEMS[k].label}>
          {ITEMS[k].icon}
        </a>
      ))}
    </div>
  );
}
