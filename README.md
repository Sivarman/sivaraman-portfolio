# Sivaraman G — Developer Portfolio

A production-ready, premium developer portfolio built with Next.js 16 (App
Router), React 19, TypeScript, Tailwind CSS v4, and Framer Motion. Dark,
glassmorphic, aurora-lit design with fully animated sections, an accessible
custom modal/dialog system, and a validated contact form — no external UI
framework required.

**Live areas:** Hero · About · Skills · Projects (with detail modals) ·
Experience & Journey timeline · Achievements · Certifications · Contact.

## Tech Stack

| Layer         | Choice                                              |
| ------------- | ---------------------------------------------------- |
| Framework     | Next.js 16 (App Router, React Server Components)    |
| Language      | TypeScript (strict mode)                             |
| Styling       | Tailwind CSS v4 (CSS-first `@theme` config)          |
| Animation     | Framer Motion                                        |
| Icons         | lucide-react + two hand-authored brand SVGs (GitHub/LinkedIn) |
| Forms         | React Hook Form + Zod                                |
| Email         | EmailJS (`@emailjs/browser`) — client-side contact form delivery |
| Fonts         | Geist Sans / Geist Mono via `next/font`              |
| Deployment    | Vercel                                               |

No component library (e.g. shadcn CLI) was scaffolded in order to keep the
dependency surface minimal; `components/ui/` contains small, hand-built,
accessible primitives (currently a focus-trapped `Modal`) styled to match a
shadcn-like aesthetic. Swap in shadcn/ui at any time — the folder structure
already matches its conventions.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

The contact form sends mail via [EmailJS](https://www.emailjs.com/), which
runs entirely client-side (no server API key). Copy the example file and
fill in your own values:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

To get these values:

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. **Email Services** → add a service (e.g. Gmail) → copy its **Service ID**.
3. **Email Templates** → create a template → copy its **Template ID**. The
   form sends these variables, so reference them in your template with
   matching `{{ }}` placeholders:
   - `{{from_name}}` — sender's name
   - `{{from_email}}` — sender's email (set this as the template's "Reply To"
     so you can reply directly)
   - `{{subject}}` — message subject
   - `{{message}}` — message body
   - `{{to_email}}` — your inbox address (only needed if your template's "To
     Email" field references a variable instead of being hardcoded)
4. **Account** → **General** → copy your **Public Key**.

All three variables must be prefixed `NEXT_PUBLIC_` since the EmailJS SDK
(`@emailjs/browser`) runs in the browser. `.env.local` is gitignored and
never committed; `.env.example` documents the required names with no real
values. Without valid credentials, submitting the form shows the built-in
error state rather than sending nothing silently.

### Other scripts

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # ESLint (flat config, Next.js + React Hooks rules)
```

## Deployment

Deploy directly to [Vercel](https://vercel.com/new): import the repository,
add the three `NEXT_PUBLIC_EMAILJS_*` variables from **Environment
Variables** above under Project Settings → Environment Variables, and ship.
Without them, the site still builds and deploys fine — only the contact
form's send action will show its error state.

## Folder Structure

```
app/                   Routes, layout, metadata, SEO file conventions
  layout.tsx           Root layout: fonts, metadata, JSON-LD, Navbar/Footer
  page.tsx             Assembles all sections for the single-page site
  globals.css           Tailwind v4 theme tokens, keyframes, utility layers
  sitemap.ts / robots.ts / manifest.ts
  icon.tsx / apple-icon.tsx / opengraph-image.tsx / twitter-image.tsx
  icon-192.png/route.tsx, icon-512.png/route.tsx   PWA icon route handlers

sections/              One file per page section (Hero, About, Skills, …)
components/
  layout/              Navbar, Footer
  common/               Reusable building blocks: Reveal, SectionHeading,
                        AuroraBackground, ParticleField, GridBackground,
                        Timeline, StatCard, AvatarPlaceholder, BackToTop, icons
  ui/                   Hand-built primitives (Modal)
  skills/               SkillCategoryCard, SkillBar
  projects/              ProjectCard, ProjectModal, ProjectImagePlaceholder
  contact/               ContactForm, ContactInfo

hooks/                 useTypewriter, useCountUp, useActiveSection,
                        useScrollProgress
lib/                   cn() utility, scrollToId(), Zod schemas
types/                 Shared TypeScript interfaces
constants/             All site content/data (single source of truth)
public/                Static assets (resume.pdf placeholder, etc.)
```

## Customization Guide

**1. Your content lives in one file.** Almost everything — name, bio,
education, skills, projects, experience, timeline, achievements,
certifications, social links — is defined in [`constants/index.ts`](constants/index.ts).
Edit the data there; the UI re-renders automatically.

**Project links never dead-end.** Each `Project` in `constants/index.ts`
drives its GitHub and Preview buttons declaratively — there is no click
handler that can silently do nothing:
- `github` unset → no GitHub button is rendered.
- `github` set + `githubPrivate: true` → a disabled "Private Repository"
  button (no link, no dead click).
- `github` set (public) → a real link to the repo, verified before shipping.
- `liveDemo` unset → a disabled "Preview Coming Soon" button.
- `liveDemo` set → a real link to the deployed app.

This logic lives in `components/projects/project-links.tsx` and is shared
by both `ProjectCard` and `ProjectModal`, so the two never drift out of
sync.

**2. Replace the placeholders.**
- `public/resume.pdf` — swap with your real resume (same filename, or update
  `SITE_CONFIG.resumeUrl` in `constants/index.ts`).
- `components/common/avatar-placeholder.tsx` — swap the gradient monogram
  for a real `next/image` portrait once you have one.
- `components/projects/project-image-placeholder.tsx` — swap for real
  project screenshots/covers.
- Project `screenshots` arrays in `constants/index.ts` currently render as
  labeled placeholder tiles inside the project modal.

**3. Contact form (EmailJS).** The contact form
(`components/contact/contact-form.tsx`) validates with React Hook Form + Zod
and sends mail client-side via [EmailJS](https://www.emailjs.com/) — no
backend or server API key required. See **Environment Variables** below to
configure it. If you'd rather send mail from the server, add a Next.js Route
Handler (e.g. `app/api/contact/route.ts`) using a provider such as Resend,
SendGrid, or Nodemailer, and swap the `emailjs.send(...)` call in
`onSubmit` for a `fetch("/api/contact", { method: "POST", ... })` call.

**4. Colors & theme.** Tailwind v4 uses CSS-based configuration — all design
tokens (colors, animation keyframes, shadows) live in the `@theme` block at
the top of `app/globals.css`. There is no `tailwind.config.ts`.

**5. Update SEO metadata.** `SITE_CONFIG.url` in `constants/index.ts` should
be set to your real production domain before deploying — it feeds
`metadataBase`, the sitemap, robots.txt, and the JSON-LD `Person` schema in
`app/layout.tsx`.

## Accessibility

- Skip-to-content link, semantic landmarks (`header`, `main`, `nav`,
  `footer`), and `aria-label`s throughout.
- Keyboard-navigable navbar, mobile menu, and a fully focus-trapped project
  modal (`Tab`/`Shift+Tab` cycling, `Escape` to close, focus restored to the
  trigger on close).
- Respects `prefers-reduced-motion` — animations are shortened/disabled site-
  wide, including the particle field and typewriter effect.
- Form fields use associated `<label>`s, `aria-invalid`, and
  `aria-describedby` for validation errors.

## SEO

- Per-page metadata via the Next.js Metadata API (Open Graph, Twitter
  cards, canonical URL).
- Dynamically generated OG/Twitter images, favicon, and Apple touch icon
  (`app/opengraph-image.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`) — no
  static image assets to keep in sync.
- `app/sitemap.ts`, `app/robots.ts`, and `app/manifest.ts` (served at
  `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`).
- JSON-LD `Person` structured data embedded in the root layout.

## Notes

- Lucide's icon set dropped dedicated brand marks (GitHub/LinkedIn) in the
  installed version, so those two icons are hand-authored SVGs in
  `components/common/icons.tsx` rather than lucide imports.
- `public/resume.pdf` is a minimal placeholder PDF so the "Download Resume"
  buttons are fully functional out of the box — replace it with a real
  resume before publishing.
