# Valentine Agu — Developer Portfolio

A personal developer portfolio for **Valentine Agu** — *Aspiring AI Engineer | Software Developer*.

Modern dark interface, green accent, responsive layout, accessible markup, SEO metadata, and a contact form that sends a real email through a configured provider.

- **Live site:** deploy it yourself on Render (see [Deploying on Render](#deploying-on-render))
- **GitHub:** [github.com/oke-c-web](https://github.com/oke-c-web)

---

## Contents

- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [Environment variables](#environment-variables)
- [Contact form setup](#contact-form-setup)
- [Build for production](#build-for-production)
- [Deploying on Render](#deploying-on-render)
- [Editing content](#editing-content)
- [Placeholders to replace](#placeholders-to-replace)
- [Accessibility and performance notes](#accessibility-and-performance-notes)
- [Known limitations](#known-limitations)

---

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | [Next.js 15](https://nextjs.org/) (App Router) | Static-first rendering, built-in metadata/SEO, API routes for the contact form, single service to deploy |
| Language | TypeScript (strict) | Catches mistakes before runtime |
| UI | React 19 + CSS Modules | Reusable components with scoped styles and no CSS framework dependency |
| Fonts | `next/font` (Inter, JetBrains Mono) | Self-hosted at build time, no third-party requests at runtime |
| Email | Resend HTTPS API or SMTP (`nodemailer`) | Real delivery, selected purely by environment variables |
| Icons | Local inline SVG components | No icon package, no extra bundle weight |

No database is required. No secrets are stored in the repository.

---

## Project structure

```
valentine-agu-portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts        # POST endpoint: validation, rate limit, email delivery
│   ├── globals.css             # Design tokens, reset, shared primitives (buttons, sections)
│   ├── layout.tsx              # Root layout, fonts, SEO metadata, viewport, header/footer
│   ├── page.tsx                # Page composition + Person JSON-LD
│   ├── robots.ts               # Generated /robots.txt
│   └── sitemap.ts              # Generated /sitemap.xml
├── components/
│   ├── About.tsx / .module.css
│   ├── Contact.tsx / .module.css   # Client component: form state + validation
│   ├── Experience.tsx / .module.css
│   ├── Footer.tsx / .module.css
│   ├── Hero.tsx / .module.css
│   ├── Icons.tsx                   # Inline SVG icon set
│   ├── Navbar.tsx / .module.css    # Sticky nav + mobile menu (client)
│   ├── ProfilePhoto.tsx            # Build-time photo resolution with placeholder fallback
│   ├── Projects.tsx / .module.css
│   ├── Reveal.tsx                  # Scroll-reveal wrapper (respects reduced motion)
│   ├── Section.tsx / .module.css   # Shared section shell
│   └── Skills.tsx / .module.css
├── lib/
│   ├── contact.ts              # Validation rules shared by browser and API
│   ├── mailer.ts               # Resend / SMTP delivery (server only)
│   ├── rate-limit.ts           # In-memory limiter for the contact endpoint
│   └── site.ts                 # ALL site content: text, skills, projects, journey, links
├── public/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── favicon.svg
│   └── og-image.png            # 1200×630 social share image
├── .env.example
├── .gitignore
├── next.config.ts              # Security headers
├── package.json
├── tsconfig.json
└── README.md
```

---

## Run locally

Requirements: **Node.js 20.9 or newer** (Node 22 LTS recommended) and npm.

```bash
# 1. Clone the repository
git clone https://github.com/oke-c-web/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
#    then open .env.local and fill in the contact form values (see below)

# 4. Start the development server
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build (run `npm run build` first) |
| `npm run typecheck` | TypeScript check with no output |
| `npm run clean` | Remove the `.next` build cache |

---

## Environment variables

Copy `.env.example` to `.env.local` for local work. `.env.local` is git-ignored and must never be committed.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL used by metadata, `sitemap.xml` and `robots.txt`. Local: `http://localhost:3000`. Production: your Render URL or custom domain. |
| `RESEND_API_KEY` | Option A | API key for [Resend](https://resend.com). Recommended on Render. |
| `CONTACT_TO_EMAIL` | Yes (for the form) | Inbox that receives contact messages. |
| `CONTACT_FROM_EMAIL` | Yes (for the form) | Verified sender, e.g. `Portfolio Contact <onboarding@resend.dev>`. |
| `SMTP_HOST` | Option B | SMTP server hostname. |
| `SMTP_PORT` | Option B | `587` (STARTTLS) or `465` (implicit TLS). Defaults to `587`. |
| `SMTP_SECURE` | Option B | `true` for port 465, otherwise `false`. |
| `SMTP_USER` / `SMTP_PASS` | Option B | SMTP credentials (for Gmail use an App Password, not your normal password). |
| `EMAIL_PROVIDER` | Optional | `resend` or `smtp`. Forces which provider wins when both are configured. |

---

## Contact form setup

The form is real, not decorative:

1. The browser validates every field (`lib/contact.ts`) and shows messages next to the input.
2. `POST /api/contact` re-validates the same rules server-side.
3. A hidden honeypot field silently absorbs bot submissions.
4. Requests are rate limited to **5 messages per IP per 10 minutes**.
5. A configured provider sends the email; the API only reports success after the provider accepts the message.

**If no provider is configured, the endpoint returns HTTP 503 with a clear message and the UI shows it.** It never displays a fake success state.

### Option A — Resend (recommended, works on Render Free)

1. Create an account at <https://resend.com> and an API key.
2. Verify a sending domain, or use `onboarding@resend.dev` while testing (it can only send to your own account address).
3. Set:

```env
RESEND_API_KEY=re_your_key
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

### Option B — SMTP

Works with Gmail App Passwords, Mailgun, SendGrid, Zoho, etc.

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=you@gmail.com
SMTP_PASS=your_app_password
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=Portfolio Contact <you@gmail.com>
```

> **Render note:** Render *Free* web services cannot open outbound SMTP ports (25/465/587). On a free instance use Resend (HTTPS). SMTP works on paid instance types.

---

## Build for production

```bash
npm run build   # compiles the app into .next/
npm start       # serves it, default port 3000
```

`next start` reads the `PORT` environment variable automatically.

---

## Deploying on Render

Deployment is intentionally left to you. Nothing is pre-configured on Render.

| Setting | Value |
| --- | --- |
| Service type | **Web Service** (Node runtime) |
| Repository | `https://github.com/oke-c-web/portfolio` |
| Branch | `main` |
| Runtime | Node |
| Node version | 20.9+ (22 LTS recommended) |
| Build command | `npm install && npm run build` |
| Start command | `npm start` |
| Health check path | `/` |
| Instance type | Free is fine; choose a paid type only if you want SMTP instead of Resend |

Steps:

1. In Render: **New → Web Service**, connect GitHub, pick the `portfolio` repository.
2. Use the build and start commands above.
3. Add the environment variables from the table (at minimum `NEXT_PUBLIC_SITE_URL`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and either `RESEND_API_KEY` or the `SMTP_*` set).
4. Set `NEXT_PUBLIC_SITE_URL` to the URL Render gives you (e.g. `https://valentine-agu-portfolio.onrender.com`), then redeploy so canonical URLs and the sitemap match.
5. Optional: add a custom domain in Render → Settings → Custom Domains, and update `NEXT_PUBLIC_SITE_URL` to it.

No database, cron job, or background worker is needed.

---

## Editing content

Almost everything is data, not markup. Edit **`lib/site.ts`**:

- `siteConfig` — name, title, location, headline, intro, GitHub/LinkedIn/email
- `navLinks` — navigation items
- `aboutParagraphs`, `aboutFacts` — About section
- `skillGroups` — skills and their categories
- `projects` — project cards, technology tags, links, extra repositories
- `journey` — experience / learning timeline
- `contactChannels` — the links shown next to the form

Design tokens (colours, spacing, radii, motion) live at the top of **`app/globals.css`**. Change `--accent` to re-theme the whole site.

### Adding your photograph

Drop a file named `profile.jpg` (or `.jpeg`, `.png`, `.webp`) into `public/images/`. It is picked up automatically on the next build or dev reload — no code change needed. Until then, the styled placeholder is shown, so no broken image ever ships.

---

## Placeholders to replace

These are deliberately **not** invented. Replace them in `lib/site.ts` when you have the real values:

| Placeholder | Where | Behaviour |
| --- | --- | --- |
| LinkedIn profile | `siteConfig.linkedin` (currently `null`) | Renders as a disabled "coming soon" label in the hero, contact panel and footer. Set the URL and it becomes a real link everywhere. |
| Professional email | `siteConfig.email` (currently `null`) | Shows "Address coming soon" in the contact panel. Set it and a `mailto:` link appears. |
| Profile photograph | `public/images/profile.jpg` | Placeholder SVG until you add the file. |

Also note: the **Go Projects** card links `valage` and `go-reloaded` because those are the repositories that exist under your account. If you create or rename a Go repository, update `projects` in `lib/site.ts`.

---

## Accessibility and performance notes

- Semantic landmarks (`header`, `main`, `footer`, labelled `nav` elements), one `h1`, ordered heading levels.
- Skip-to-content link, visible focus rings, `aria-invalid` + `aria-describedby` on form fields, `aria-live` status region.
- Mobile menu is keyboard operable (`Escape` closes it and returns focus to the toggle).
- All animation is disabled under `prefers-reduced-motion: reduce`; scroll-reveal content stays visible when JavaScript is off.
- Images carry explicit dimensions to prevent layout shift; the only image is the profile photo.
- Fonts are self-hosted via `next/font`; no runtime font request to Google.
- Static page output, security headers in `next.config.ts` (nosniff, frame options, referrer policy, permissions policy).

---

## Known limitations

- **Rate limiting is in-memory.** It resets on restart and is per instance. Fine for a single-instance portfolio; move it to a shared store if you scale out.
- **The contact form needs a provider.** Without `RESEND_API_KEY` or `SMTP_*` it returns a clear 503 instead of pretending to send.
- **Resend test mode** (`onboarding@resend.dev`) only delivers to your own Resend account address until you verify a domain.
- **LinkedIn and email are placeholders** by design, per the brief.

---

## License

MIT — see the repository for details. Content and photographs belong to Valentine Agu.
