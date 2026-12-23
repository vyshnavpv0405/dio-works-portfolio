# Dio Works — Vyshnav P V Portfolio

Personal portfolio website for **Vyshnav P V** (`Dio Works`), an aspiring digital marketing and performance marketing professional based in **Kerala, India**, developing practical skills in digital marketing, graphic design, and short-form video editing.

> **“Creative thinking meets digital strategy.”**

Live Site: https://vyshnavpv0405.github.io/dio-works-portfolio/  
Repository: https://github.com/vyshnavpv0405/dio-works-portfolio

---

## Transparency Principle

Every project currently showcased is clearly marked as a **Practice Project**, **Concept Project**, or **Strategy Case Study**. No clients, campaign results, revenue, engagement stats, certifications, or experience have been fabricated.

## Features & Sections

1. **Home** — Strong brand introduction, tagline, honest stage summary, and direct CV download.
2. **About Me** — Learning journey, Dio Works philosophy, and roadmap toward Performance Marketing.
3. **Skills & Roadmap** — Filterable categories clearly separating current learning areas (**Digital Marketing**, **Graphic Design**, **Video Editing**) from **Future Specializations** (Meta Ads, Google Ads, GA4, GTM, Conversion Tracking, Automation, AI Marketing).
4. **Graphic Design** — Showcase of minimalist posters, tri-fold brochure layout, visiting cards, and Dio Works visual identity.
5. **Digital Marketing** — Research-first case studies (30-day Instagram content strategy, WhatsApp inquiry flow, SEO & competitor audit framework).
6. **Video Editing** — Short-form Reel/promo editing concepts with a 4-beat vertical workflow breakdown.
7. **Projects Archive** — Unified filterable catalog opening detailed case study modals (Objective, Intended Audience, Process, Deliverables, Tools, Honest Takeaways).
8. **Certifications** — Honest upcoming/in-progress credential tracker ready for verified certificates and links.
9. **Resume / CV** — Single-page preview and downloadable PDF (`public/Vyshnav-PV-Dio-Works-CV.pdf`).
10. **Contact** — Validated contact form (honest static-host draft/copy flow with optional Formspree endpoint) + editable social links.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** (`base: '/dio-works-portfolio/'`)
- **Tailwind CSS v4**
- **Lucide React** icons
- Custom CSS scroll-reveal animations (`IntersectionObserver`) with `prefers-reduced-motion` support
- Deployed via **GitHub Pages** (`gh-pages` branch)

## Project Structure

```text
dio-works-portfolio/
├── public/
│   ├── favicon.svg
│   ├── Vyshnav-PV-Dio-Works-CV.pdf
│   └── images/                  # Optimized studio mockups (.jpg)
├── src/
│   ├── components/              # Section & UI components
│   ├── data/
│   │   ├── siteConfig.ts        # Edit contact info, email, social links, form endpoint
│   │   ├── skills.ts            # Current skills + future roadmap
│   │   ├── projects.ts          # Practice/concept project case studies
│   │   └── certifications.ts    # Add verified certificates here
│   ├── hooks/
│   │   └── useReveal.ts         # Lightweight IntersectionObserver reveal hook
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                   # SEO + Open Graph + Twitter metadata
├── vite.config.ts
└── package.json
```

## Updating Your Personal Details

All editable content lives under `src/data/`:

- **Social URLs, Email, WhatsApp, Formspree Endpoint:** `src/data/siteConfig.ts`
- **Add new verified certificates:** `src/data/certifications.ts`
- **Add real projects & metrics:** `src/data/projects.ts`
- **Update skill proficiency stages:** `src/data/skills.ts`
- **Replace downloadable CV:** replace `public/Vyshnav-PV-Dio-Works-CV.pdf`

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build & GitHub Pages Deployment

```bash
pnpm build
pnpm deploy
```

`pnpm deploy` builds and publishes the static `dist/` folder directly to the `gh-pages` branch.

---

© Dio Works — Vyshnav P V. Built without exposing credentials, tokens, or private data.
