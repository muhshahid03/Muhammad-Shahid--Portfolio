"use server";

import { headers } from "next/headers";
import nodemailer, { type Transporter } from "nodemailer";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
};

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 } as const;
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

// Simple per-IP rate limit: 5 messages per 10 minutes.
// Kept in server memory, so it resets on restart and is per instance; enough to stop casual abuse.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const field = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

let transporter: Transporter | null = null;
function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    });
  }
  return transporter;
}

/** Sends the contact form to the site owner's inbox through Gmail SMTP. */
export async function sendContact(_prev: ContactState, fd: FormData): Promise<ContactState> {
  // Honeypot: a hidden field real visitors never fill. Bots that do get a fake success.
  if (field(fd, "cf_hp_x9")) {
    console.warn("Contact form: hidden spam-trap field was filled, so the message was dropped (likely a bot).");
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const name = oneLine(field(fd, "name"));
  const email = field(fd, "email");
  const subject = oneLine(field(fd, "subject"));
  const message = field(fd, "message");

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) fieldErrors.name = `Please keep your name under ${LIMITS.name} characters.`;
  if (!email) fieldErrors.email = "Please enter your email so I can reply.";
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) fieldErrors.email = "That email address doesn't look right.";
  if (subject.length > LIMITS.subject) fieldErrors.subject = `Please keep the subject under ${LIMITS.subject} characters.`;
  if (message.length < 10) fieldErrors.message = "Please write a little more (at least 10 characters).";
  else if (message.length > LIMITS.message) fieldErrors.message = `Please keep your message under ${LIMITS.message} characters.`;
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "You've sent several messages in a short time. Please try again in a few minutes." };
  }

  const user = process.env.GMAIL_USER;
  if (!user || !process.env.GMAIL_APP_PASSWORD) {
    console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set.");
    return { status: "error", message: "The form isn't available right now. Please email me directly instead." };
  }
  const to = process.env.CONTACT_TO_EMAIL || user;

  try {
    await getTransporter().sendMail({
      from: { name: "Portfolio contact form", address: user },
      to,
      replyTo: { name, address: email },
      subject: `Portfolio: ${subject || `Message from ${name}`}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Subject:</strong> ${escapeHtml(subject || "(none)")}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    return { status: "success", message: "Thanks! Your message has been sent. I'll reply by email soon." };
  } catch (err) {
    console.error("Contact form: sending failed:", err);
    return { status: "error", message: "Sorry, your message couldn't be sent. Please try again, or email me directly." };
  }
}
