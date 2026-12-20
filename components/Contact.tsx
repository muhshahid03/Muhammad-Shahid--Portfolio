"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { EMAIL, LINKS, RESUME } from "@/lib/data";
import Socials from "./Socials";
import { DiscordIcon, FileIcon, InstagramIcon, MailIcon, PinIcon, WhatsAppIcon } from "./icons";

/** Copy button in the contact list. */
function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const onClick = () => {
    const done = () => {
      setLabel("Copied");
      setTimeout(() => setLabel("Copy"), 1500);
    };
    try {
      navigator.clipboard.writeText(text).then(done, () => setLabel("Select text"));
    } catch {
      setLabel("Select text");
    }
  };
  return (
    <button type="button" className="copy" data-copy={text} onClick={onClick}>
      {label}
    </button>
  );
}

const ext = { target: "_blank", rel: "noopener" } as const;

function LinkRow({
  href,
  label,
  sub,
  icon,
  bubbleClass,
  external,
  download,
  copy,
}: {
  href: string;
  label: string;
  sub: string;
  icon: ReactNode;
  bubbleClass?: string;
  external?: boolean;
  download?: boolean;
  copy?: string;
}) {
  const extra = { ...(external ? ext : {}), ...(download ? { download: true } : {}) };
  return (
    <li>
      <a className={`bubble${bubbleClass ? ` ${bubbleClass}` : ""}`} href={href} aria-label={label === "Resume" ? "Download CV" : label} {...extra}>
        {icon}
      </a>
      <div>
        <a className="clabel" href={href} {...extra}>
          {label}
        </a>
        <span className="csub">{sub}</span>
      </div>
      {copy && <CopyButton text={copy} />}
    </li>
  );
}

export default function Contact() {
  const [note, setNote] = useState("");
  const name = useRef<HTMLInputElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const subject = useRef<HTMLInputElement>(null);
  const msg = useRef<HTMLTextAreaElement>(null);

  // Contact form: builds an email in the visitor's own mail app (no server needed).
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = (r: { current: HTMLInputElement | HTMLTextAreaElement | null }) => (r.current?.value ?? "").trim();
    if (!v(msg)) {
      setNote("Please write a message first.");
      return;
    }
    const body =
      v(msg) + "\n\n" + (v(name) ? "From: " + v(name) + "\n" : "") + (v(email) ? "Reply to: " + v(email) : "");
    const url =
      `mailto:${EMAIL}?subject=` + encodeURIComponent(v(subject) || "Portfolio enquiry") + "&body=" + encodeURIComponent(body);
    setNote(`Opening your email app. If nothing opens, write to ${EMAIL}.`);
    window.location.href = url;
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">06</span>Contact
          </h2>
          <p>Tell me about your project or role. The form opens your email app with the message ready to send.</p>
        </div>
        <div className="contact2">
          <form className="cform" id="cform" noValidate onSubmit={onSubmit}>
            <h3>Let&apos;s work together</h3>
            <div className="frow">
              <label htmlFor="cf-name">Your name</label>
              <input ref={name} id="cf-name" type="text" autoComplete="name" placeholder="Your name" />
            </div>
            <div className="frow">
              <label htmlFor="cf-email">Your email</label>
              <input ref={email} id="cf-email" type="email" autoComplete="email" placeholder="Your email" />
            </div>
            <div className="frow">
              <label htmlFor="cf-subject">Subject</label>
              <input ref={subject} id="cf-subject" type="text" placeholder="Subject" />
            </div>
            <div className="frow">
              <label htmlFor="cf-msg">Message</label>
              <textarea ref={msg} id="cf-msg" rows={5} placeholder="How can I help?"></textarea>
            </div>
            <button className="btn primary" type="submit">
              Send message
            </button>
            <p className="fnote" id="fnote" role="status">
              {note}
            </p>
          </form>
          <ul className="cinfo">
            <LinkRow
              href={LINKS.whatsapp}
              label="WhatsApp"
              sub="Chat with me on WhatsApp"
              icon={<WhatsAppIcon />}
              external
              copy="+923216878133"
            />
            <LinkRow href={`mailto:${EMAIL}`} label="Email" sub="Send me an email" icon={<MailIcon />} copy={EMAIL} />
            <li>
              <a className="bubble" href={LINKS.maps} aria-label="Open in maps" {...ext}>
                <PinIcon />
              </a>
              <div>
                <strong>Location</strong>
                <span>Islamabad, Pakistan</span>
              </div>
            </li>
            <LinkRow href={RESUME} label="Resume" sub="Download my CV (PDF)" icon={<FileIcon />} download />
            <LinkRow
              href={LINKS.discord}
              label="Discord"
              sub="Message me on Discord"
              icon={<DiscordIcon />}
              bubbleClass="discord"
              external
            />
            <LinkRow
              href={LINKS.instagram}
              label="Instagram"
              sub="Follow me on Instagram"
              icon={<InstagramIcon />}
              bubbleClass="instagram"
              external
            />
          </ul>
        </div>
        <Socials className="contact-socials" order={["linkedin", "github", "x", "discord", "instagram"]} />
      </div>
    </section>
  );
}
