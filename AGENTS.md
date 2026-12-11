# AGENTS.md — AI Engineering & Design Guidelines

This repository powers the personal portfolio of **Sandya Hafifuddin Faristyo** (`UI/UX Designer & Web Development Enthusiast`). Any AI coding agent modifying or extending this repository must strictly adhere to the rules below.

---

## 1. Follow `DESIGN.md` as the Visual Source of Truth
- Maintain the **Cobalt Blueprint Studio** dual-theme aesthetic defined in `DESIGN.md`: Obsidian Dark (`#0A0C10` canvas, `#11141B` surface, `#3B6BFF` electric cobalt) and Drafting Paper Light (`#F4F2EC` warm paper canvas, `#FCFBF8` surface, `#1B4DFF` cobalt).
- Preserve anti-AI-slop craft: sharp architectural hairlines, expressive `Syne` + `Space Grotesk` + `JetBrains Mono` typography, tactile offset hover shadows, and interactive flows (`DRAG_TO_INTERACT` sandbox, Design-to-Code switcher, interactive tile loader).
- Do not revert to generic rounded-2xl SaaS templates, neon gradients, percentage skill bars, or custom cursor gimmicks.

## 2. Content Integrity & Zero Fabrication (CRITICAL)
- **Never invent** work experience, clients, user counts, conversion metrics, user interview quotes, testimonials, awards, dates, or production claims.
- Always distinguish project maturity accurately:
  - `Concept / Prototype` (e.g., SafetyLog, with verified live login link)
  - `Design / Redesign` (e.g., JHIC)
  - `Architecture Planning` (e.g., Skomda Infrastructure)
  - `Web Exploration / Coursework Implementation` (verified GitHub repositories)
- Only list tools, frameworks, and technologies with verified usage or explicitly documented exploration.
- Do not add fake social links (LinkedIn/Instagram) or expose private phone numbers/addresses.

## 3. Technical Architecture Rules
- **Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, `motion/react`, CSS custom properties, and `next/font`.
- **Server Components by Default:** Keep pages and static sections as React Server Components where possible. Add `"use client"` only to interactive components (`ThemeProvider`, `Navbar`, `LoadingScreen`, `RevealOnScroll`, `HeroWorkflowBlueprint`, `ToolkitSandbox`, `ProjectsShowcase`, `ContactActions`, `AnimatedSignature`).
- **Separation of Data & UI:** Store all profile details, project case studies, GitHub explorations, skills, and highlights inside typed modules under `src/data/`.
- **No Unnecessary Backend:** Keep all routes statically generated (`npm run build`) with zero mandatory environment variables.

## 4. Accessibility & Motion Compliance
- Use semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`) and proper heading order (`h1` -> `h2` -> `h3`).
- Maintain visible `:focus-visible` rings, keyboard navigation, and WCAG AA+ contrast in BOTH Dark and Light themes.
- Every animation must respect `prefers-reduced-motion` (`<MotionConfig reducedMotion="user">` + CSS media query).
- Ensure the site remains readable even if client JavaScript fails (`<noscript>` fallbacks).

## 5. Verification Before Completion
After making any code or content change, always run:
1. `npm run typecheck`
2. `npm run lint`
3. `npm run build`
