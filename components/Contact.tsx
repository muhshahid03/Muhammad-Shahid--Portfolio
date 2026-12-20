"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { EMAIL, LINKS, RESUME } from "@/lib/data";
import Socials from "./Socials";
import { FileIcon, MailIcon, PinIcon, WhatsAppIcon } from "./icons";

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
  external,
  download,
  copy,
}: {
  href: string;
  label: string;
  sub: string;
  icon: ReactNode;
  external?: boolean;
  download?: boolean;
  copy?: string;
}) {
  const extra = { ...(external ? ext : {}), ...(download ? { download: true } : {}) };
  return (
    <li>
      <a className="bubble" href={href} aria-label={label === "Resume" ? "Download CV" : label} {...extra}>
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

const INITIAL: ContactState = { status: "idle", message: "" };

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p className="ferr" id={id}>
      {text}
    </p>
  );
}

export default function Contact() {
  const [state, formAction, pending] = useActionState(sendContact, INITIAL);
  const formRef = useRef<HTMLFormElement>(null);
  const fe = state.fieldErrors ?? {};

  // Clear the form once the message is sent.
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  // Submit through the server action without React's automatic form reset,
  // so a visitor's text is kept when a field needs fixing.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => formAction(fd));
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            <span className="num">06</span>Contact
          </h2>
          <p>Tell me about your project or role. Send a message here and I&apos;ll reply by email.</p>
        </div>
        <div className="contact2">
          <form ref={formRef} className="cform" id="cform" noValidate onSubmit={onSubmit} aria-busy={pending}>
            <h3>Let&apos;s work together</h3>
            {/* Honeypot: hidden from people, filled in by spam bots. The name and label are deliberately
                meaningless so browser autofill (which fills "company", "website", "phone"…) leaves it empty. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="cf-hp">Leave this field empty</label>
              <input
                id="cf-hp"
                name="cf_hp_x9"
                type="text"
                tabIndex={-1}
                autoComplete="one-time-code"
                data-lpignore="true"
                data-1p-ignore="true"
                data-form-type="other"
              />
            </div>
            <div className="frow">
              <label htmlFor="cf-name">Your name</label>
              <input
                id="cf-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                maxLength={100}
                aria-invalid={!!fe.name}
                aria-describedby={fe.name ? "cf-name-err" : undefined}
              />
              <FieldError id="cf-name-err" text={fe.name} />
            </div>
            <div className="frow">
              <label htmlFor="cf-email">Your email</label>
              <input
                id="cf-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your email"
                maxLength={200}
                aria-invalid={!!fe.email}
                aria-describedby={fe.email ? "cf-email-err" : undefined}
              />
              <FieldError id="cf-email-err" text={fe.email} />
            </div>
            <div className="frow">
              <label htmlFor="cf-subject">Subject</label>
              <input
                id="cf-subject"
                name="subject"
                type="text"
                placeholder="Subject (optional)"
                maxLength={150}
                aria-invalid={!!fe.subject}
                aria-describedby={fe.subject ? "cf-subject-err" : undefined}
              />
              <FieldError id="cf-subject-err" text={fe.subject} />
            </div>
            <div className="frow">
              <label htmlFor="cf-msg">Message</label>
              <textarea
                id="cf-msg"
                name="message"
                rows={5}
                placeholder="How can I help?"
                maxLength={5000}
                aria-invalid={!!fe.message}
                aria-describedby={fe.message ? "cf-msg-err" : undefined}
              ></textarea>
              <FieldError id="cf-msg-err" text={fe.message} />
            </div>
            <button className="btn primary" type="submit" disabled={pending}>
              {pending ? "Sending…" : "Send message"}
            </button>
            <p className={`fnote${state.status === "success" ? " is-ok" : state.status === "error" ? " is-err" : ""}`} id="fnote" role="status">
              {state.message}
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
          </ul>
        </div>
        <Socials className="contact-socials" />
      </div>
    </section>
  );
}
