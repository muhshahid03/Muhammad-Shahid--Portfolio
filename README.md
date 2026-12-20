# Muhammad Shahid Zafar — Data Analyst Portfolio

A one-page portfolio for a data analyst who works with **Power BI, SQL, Python and Excel**. It shows real dashboard projects, work experience, skills and services, and has a contact form that emails messages straight to the owner's inbox.

Built with **Next.js (App Router)** and **TypeScript**. Dark theme by default, with a light theme toggle.

---

## Features

- **Hero** with an animated low-poly background, rotating tool icons around the portrait and a typing role line
- **Experience timeline**: highlight roles by tool (Power BI, Python, SQL…) and expand or collapse each role
- **Projects**: filter by tool, switch between dashboard screenshots, and open a full-screen detail view
- **Skills, Services and a call-to-action band**
- **Contact form**: sends messages straight to your inbox through Gmail SMTP, with validation, spam protection and rate limiting. Includes copy buttons for WhatsApp and email
- **Light and dark themes**: follows the system theme and remembers the visitor's choice
- **Mobile-first polish**: compact layout on phones, 40px+ tap targets, no sticky hover on touch, safe-area padding for notched phones
- **Accessible motion**: one consistent scroll reveal and hover style, and all motion turns off when the visitor has Reduce Motion enabled
- **Optimised images** with `next/image` (WebP/AVIF, sized per screen, lazy-loaded below the fold)

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| UI | React 19, plain CSS (no UI library) |
| Fonts | Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono (Google Fonts) |

## Getting started

Requires **Node.js 20+**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run typecheck` | Check TypeScript types |

## Project structure

```
app/
  layout.tsx        Page metadata, fonts, theme script
  page.tsx          Puts the sections together
  globals.css       All styles
  icon.png          Favicon (generated from the portrait)
  apple-icon.png    iPhone home-screen icon
components/         One file per section (Hero, Experience, Projects, Contact…)
lib/data.ts         Links, navigation, project content
public/
  img/              Portrait and dashboard screenshots
  Muhammad-Shahid-Zafar-Resume.pdf
```

## Editing content

| To change | Edit |
|---|---|
| Social links, email, CV path | `lib/data.ts` → `LINKS`, `EMAIL`, `RESUME` |
| Projects and screenshots | `lib/data.ts` → `GALLERY_PROJECTS`, `CARD_PROJECTS` (images go in `public/img/`) |
| Typing role line | `lib/data.ts` → `ROLES` |
| Work experience | `components/Experience.tsx` → `JOBS` |
| About text, stat tiles | `components/About.tsx` |
| Skills / Services | `components/Skills.tsx`, `components/Services.tsx` |
| Portrait | Replace `public/img/shahid.jpeg` and regenerate `app/icon.png` |
| Colours and spacing | `app/globals.css` (theme colours are CSS variables at the top) |

## Contact form (Gmail SMTP)

The form sends messages to your inbox through Gmail, using a Next.js Server Action (`app/actions/contact.ts`) and [Nodemailer](https://nodemailer.com/). It validates input, ignores spam bots with a hidden honeypot field, and allows 5 messages per visitor every 10 minutes. Replying to a message goes straight to the visitor.

1. Turn on **2-Step Verification** for the Gmail account: <https://myaccount.google.com/security>
2. Create an **App Password**: <https://myaccount.google.com/apppasswords>, then copy the 16-character code.
3. Copy `.env.example` to `.env.local` and fill it in:

   ```bash
   GMAIL_USER=your.address@gmail.com
   GMAIL_APP_PASSWORD=abcdefghijklmnop   # the app password, without spaces
   CONTACT_TO_EMAIL=                     # optional, defaults to GMAIL_USER
   ```

4. Restart `npm run dev`.

`.env.local` is git-ignored, so it is never committed. When you deploy, add the same variables in your host's environment settings.

## Deployment

Deploys anywhere that runs Next.js with a Node.js server, which the contact form needs. The simplest is [Vercel](https://vercel.com/new): import the repository, add the contact form environment variables under **Settings → Environment Variables**, and deploy.

## Troubleshooting

**"Failed to load SWC binary" on Windows.** Windows Smart App Control can block Next.js's compiler file for some Next.js versions. This project pins `next` to `16.3.4`, which loads on the machines it was tested on. If you upgrade and hit this error, go back to a version your machine allows, or allow the file in Windows Security.

---

© Muhammad Shahid Zafar
