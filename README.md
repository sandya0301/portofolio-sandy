# Sandya Hafifuddin Faristyo — Personal Portfolio

Personal portfolio website of **Sandya Hafifuddin Faristyo**, an SIJA student at **SMK Telkom Sidoarjo** focusing on **UI/UX Design** and **Web Development**.

> *"Designing meaningful experiences. Building digital solutions."*

---

## 1. Project Overview

This portfolio presents Sandya's dual interest across digital product design and web implementation through a clean **Minimal Blue Digital Portfolio** aesthetic:
- **Editorial Landing Page (`/`)**: Introduces Sandya's positioning, background, three featured projects, verified GitHub explorations, grouped skills & tools, student leadership/competition highlights, and direct email contact.
- **Dedicated Case Study Pages**:
  - `/work/safetylog` — *SafetyLog* (Digital Product Design / Industrial Safety — Concept & Mobile UI Prototype)
  - `/work/jhic` — *JHIC* (UI/UX Design / Education Platform — School Ecosystem Website Redesign & IA)
  - `/work/skomda` — *Skomda* (Website Infrastructure / System Architecture — Architecture Planning)
- **Signature Loading Interaction**: Brief (`~1.1s`), session-aware dark navy (`#0B1220`) initialization screen with full `prefers-reduced-motion` and `<noscript>` fallback support.

---

## 2. Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Static Generation, React Server Components by default)
- **UI Library:** React 19
- **Language:** TypeScript (Strict mode)
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (`src/app/globals.css`)
- **Typography:** `next/font/google` (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Icons:** `lucide-react`
- **SEO & Assets:** Next.js Metadata API, custom SVG monogram favicon (`src/app/icon.svg`), static Open Graph image generation (`src/app/opengraph-image.tsx`), `sitemap.xml`, and `robots.txt`
- **Deployment Target:** Vercel (Zero mandatory environment variables)

---

## 3. Project Structure

```text
Portofolio-sandy/
├── public/
│   ├── icons/
│   │   └── sf-monogram.svg
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   └── og/
│       └── og-card.svg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── work/
│   │       ├── jhic/page.tsx
│   │       ├── safetylog/page.tsx
│   │       └── skomda/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── HighlightsSection.tsx
│   │   │   ├── ProjectCaseStudy.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   └── SkillsSection.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── LoadingScreen.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── ProjectVisualPreview.tsx
│   │       ├── RevealOnScroll.tsx
│   │       └── SectionLabel.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   └── lib/
│       └── utils.ts
├── AGENTS.md
├── DESIGN.md
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

---

## 4. Getting Started

### Prerequisites
- **Node.js** `18.18+` (tested on Node.js `20+` / `24+`)
- **npm** `9+`

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality Checks & Production Build

```bash
# TypeScript type check
npm run typecheck

# ESLint check
npm run lint

# Production static build
npm run build

# Start production server locally
npm run start
```

---

## 5. Content Customization Guide

All portfolio content is cleanly separated from UI components inside `src/data/`:

### Updating Personal Profile, Bio, Highlights & Contact
Edit `src/data/profile.ts`:
- Update `fullName`, `professionalTitle`, `availabilityLabel`, `email`, or `githubUrl`.
- Modify hero copy under `profileData.hero`.
- Modify about paragraphs and quick facts under `profileData.about`.
- Add or update organizational roles and competition achievements under `profileData.highlights`.

### Updating Featured Projects & Case Studies
Edit `src/data/projects.ts`:
- Update the three primary projects (`safetylog`, `jhic`, `skomda`) inside `featuredProjects`.
- Edit verified GitHub code explorations inside `moreExplorations`.

### Adding Real Project Screenshots
By default, when `imagePath` is omitted on a project in `src/data/projects.ts`, the portfolio renders a clean, honest CSS wireframe/architecture preview labeled `Concept Preview`, `Redesign Preview`, or `Architecture Concept`.
To display an actual screenshot:
1. Export your screenshot (recommended `16:10` aspect ratio, e.g. `1600x1000` PNG or WebP).
2. Place the file inside `public/images/projects/` (for example, `public/images/projects/safetylog-cover.png`).
3. In `src/data/projects.ts`, add `imagePath: "/images/projects/safetylog-cover.png"` to the corresponding project object. `ProjectVisualPreview` will automatically render it with `next/image` optimization.

### Updating Skills & Toolkit
Edit `src/data/skills.ts`:
- Modify categories, contextual labels (`Used in Projects`, `Familiar With`, `Explored`), and skill items inside `skillGroups`.

---

## 6. Deploying to Vercel

This project is pre-configured for zero-config deployment via **GitHub → Vercel**:

1. Push this repository to GitHub.
2. Open [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import the GitHub repository with default Next.js settings:
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Install Command:** `npm install`
   - **Build Command:** `next build`
4. *(Optional)* After your final production domain is assigned, you can set `NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app` in Vercel Environment Variables so canonical Open Graph URLs and `sitemap.xml` match your custom domain. No environment variables are required to build or run the site.

---

## 7. Design & Agent Documentation

- See [`DESIGN.md`](./DESIGN.md) for the complete visual design system, color tokens, typography hierarchy, layout rules, and motion guidelines.
- See [`AGENTS.md`](./AGENTS.md) for engineering and content-integrity rules when maintaining this codebase with AI coding assistants.
