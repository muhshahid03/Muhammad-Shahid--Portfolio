import type { ReactNode } from "react";
import { EMAIL, LINKS } from "@/lib/data";
import { DiscordIcon, GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon, XIcon } from "./icons";

type Key = "github" | "linkedin" | "x" | "discord" | "instagram" | "email";

const ITEMS: Record<Key, { href: string; label: string; icon: ReactNode }> = {
  github: { href: LINKS.github, label: "GitHub", icon: <GitHubIcon /> },
  linkedin: { href: LINKS.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
  x: { href: LINKS.x, label: "X", icon: <XIcon /> },
  discord: { href: LINKS.discord, label: "Discord", icon: <DiscordIcon /> },
  instagram: { href: LINKS.instagram, label: "Instagram", icon: <InstagramIcon /> },
  email: { href: `mailto:${EMAIL}`, label: "Email", icon: <MailIcon /> },
};

export default function Socials({ className, order }: { className: string; order: Key[] }) {
  return (
    <div className={`socials ${className}`}>
      {order.map((k) => (
        <a key={k} href={ITEMS[k].href} aria-label={ITEMS[k].label} title={ITEMS[k].label}>
          {ITEMS[k].icon}
        </a>
      ))}
    </div>
  );
}
