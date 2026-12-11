# DESIGN.md — Sandya Personal Portfolio Design System (Cobalt Blueprint Studio)

## 1. Visual Direction — Anti-AI-Slop Philosophy

**Owner:** Sandya Hafifuddin Faristyo  
**Positioning:** UI/UX Designer & Web Development Enthusiast (SIJA Student, SMK Telkom Sidoarjo)  
**Concept:** **Cobalt Blueprint Studio** — Dual-Theme (Obsidian Dark & Drafting Paper Light) Editorial Portfolio

This design system explicitly rejects generic "AI template / SaaS landing page" patterns (sterile `#F8FAFC` + default Tailwind `#2563EB` + uniform `rounded-2xl` floating white cards + passive static sections). Instead, it combines:
1. **Architectural Blueprint Geometry:** Crisp `1px` structural hairlines, subtle blueprint grid lines, deliberate sharp/compact corners (`6px–10px`), exposed technical coordinates (`01 //`, `DRAG_TO_INTERACT`), and tactile hard-offset interactive shadows (`4px 4px 0px`).
2. **Expressive Editorial Typography:** Pairing **`Syne`** (architectural geometric display) with **`Space Grotesk`** (technical humanist sans) and **`JetBrains Mono`** (monospace telemetry).
3. **Tactile Interactivity:** Interactive tile-reveal loading screen (with click-to-boost & replay), live Design-to-Code workflow switcher, animated handwritten SVG signature, `DRAG_TO_INTERACT` draggable toolkit sandbox, filterable project showcase, 1-click email copy feedback, and seamless Dark/Light theme toggle.
4. **Zero Fabrication Integrity:** All project statuses (`Concept / Prototype`, `Design / Redesign`, `Architecture Planning`, `Coursework Implementation`), skills, and achievements remain 100% factual and verifiable.

---

## 2. Dual-Theme Color Tokens

Implemented via CSS custom properties in `src/app/globals.css` (`:root` for Light Drafting Paper, `.dark` for Obsidian Cobalt).

### Dark Mode — "Obsidian Cobalt" (Default Studio Theme)
| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--color-bg` | `#0A0C10` | Primary obsidian canvas |
| `--color-surface` | `#11141B` | Primary structural panels & cards |
| `--color-surface-elevated` | `#171C26` | Interactive tiles, hover states |
| `--color-ink` | `#F3F5F9` | Primary headings & high-contrast ink |
| `--color-body` | `#A9B4C7` | Readable body copy (WCAG AAA on `#0A0C10`) |
| `--color-muted` | `#7E8AA0` | Monospace metadata & indices |
| `--color-border` | `#232A3B` | Crisp structural hairlines |
| `--color-primary` | `#3363FF` | Electric Cobalt accent, active indicators, CTAs (WCAG AA with white text) |
| `--color-primary-hover` | `#5580FF` | Hover state for primary cobalt |
| `--color-primary-soft` | `rgba(59, 107, 255, 0.14)` | Soft cobalt badge fill |
| `--color-primary-border` | `rgba(59, 107, 255, 0.42)` | Cobalt active outline |

### Light Mode — "Drafting Paper & Cobalt"
| Token | Hex / Value | Role |
| :--- | :--- | :--- |
| `--color-bg` | `#F4F2EC` | Warm architectural drafting paper canvas |
| `--color-surface` | `#FCFBF8` | Crisp ivory structural surfaces |
| `--color-surface-elevated` | `#ECE9E0` | Interactive tiles & recessed blueprint areas |
| `--color-ink` | `#0D1017` | Deep carbon display ink |
| `--color-body` | `#384050` | Body copy (WCAG AAA on `#F4F2EC`) |
| `--color-muted` | `#5F687A` | Monospace metadata (WCAG AA+) |
| `--color-border` | `#D5D2C8` | Drafting hairline dividers |
| `--color-primary` | `#1B4DFF` | Architectural Cobalt primary accent |
| `--color-primary-hover` | `#123CD4` | Hover state for primary cobalt |
| `--color-primary-soft` | `#E4ECFF` | Soft cobalt wash for status pills |
| `--color-primary-border` | `#9BB6FF` | Active cobalt border |

---

## 3. Typography System

Loaded via `next/font/google` with `display: "swap"`:
- **Display & Section Headlines (`--font-display`):** `Plus Jakarta Sans` (crisp, tall, high-readability geometric sans)
- **UI & Body Copy (`--font-space`):** `Inter` (clean neutral body readability)
- **Technical Metadata & Indices (`--font-jetbrains`):** `JetBrains Mono` (monospace telemetry)

| Element | Desktop | Mobile | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `clamp(52px, 6.8vw, 94px)` | `clamp(40px, 11vw, 58px)` | `0.98` | `-0.035em` |
| **Section Heading** | `clamp(34px, 4.2vw, 54px)` | `clamp(28px, 8vw, 38px)` | `1.08` | `-0.03em` |
| **Project Heading** | `24px – 30px` | `22px – 25px` | `1.2` | `-0.02em` |
| **Body Copy** | `16px – 17.5px` | `15px – 16px` | `1.68` | `0` |
| **Mono Labels** | `11.5px – 13px` | `11.5px – 12.5px` | `1.4` | `0.08em` |

---

## 4. Layout, Geometry & Interactive Signatures

- **Max Content Width:** `1200px` with consistent architectural hairlines and full-bleed section borders.
- **Border Radius:** Intentional crisp geometry (`4px` badges/tiles, `8px` buttons/panels, `12px` showcase containers).
- **Tactile Offset Shadow:** Primary buttons and interactive tiles respond with crisp directional elevation (`-translate-x-0.5 -translate-y-0.5 shadow-[4px_4px_0px_0px_var(--color-primary)]`).
- **Interactive Modules:**
  1. **Interactive Split-Tile Loader (`S A N D Y A .`):** Mechanical letter-tile decrypt sequence, live `00% — 100%` counter, click-to-boost/dismiss, session persistence (`sessionStorage`), plus Footer `Replay Intro` trigger.
  2. **Sticky Navbar:** Scroll-spy with `layoutId` spring-gliding Cobalt underline, `2px` scroll progress bar, and instant Dark/Light theme switcher.
  3. **Hero Design-to-Code Interactive Blueprint:** 4-stage clickable workflow (`01 Discover`, `02 Architect`, `03 Prototype`, `04 Build`) with animated blueprint preview.
  4. **About + Animated Signature:** Editorial bio paired with an animated SVG handwritten signature (`Sandya F.`).
  5. **Draggable Toolkit Sandbox (`DRAG_TO_INTERACT`):** Bounded `motion` physics canvas where visitors can drag, toss, filter, and reset Sandya's verified tools.
  6. **Filterable Selected Work Showcase:** Category filters (`All`, `UI/UX & Product`, `Architecture`, `Web Code`), real project screenshots, live SafetyLog link, and dedicated `/work/*` case studies.
  7. **Contact with 1-Click Copy Email:** Direct `mailto:` CTA + tactile clipboard copy button with instant confirmation state.

---

## 5. Motion System & Library Strategy

Motion follows a strict 3-level hierarchy so every movement serves clarity and identity:

- **Level 1 — Signature Motion:**
  - *Animated Intro (`WELCOME TO MY DIGITAL SPACE`)* with split-tile reveal, progress line, and `clip-path` exit (`motion/react`).
  - *Hero Line-by-Line Stagger* (`y: 24 -> 0`, `opacity: 0 -> 1`, `70–80ms` stagger).
  - *Electric Blue & Yellow Moving Marquee Ribbon* (`#2563EB` grid backdrop + `#FACC15` ribbon + `#111827` bold uppercase `DESIGN WITH INTENTION ✦ BUILD WITH PURPOSE ✦ EXPLORE NEW IDEAS ✦ LEARN • REFINE • REPEAT ✦`) powered purely by CSS `@keyframes` with duplicate-track screen-reader hygiene and hover-pause on desktop.
  - *Top Viewport Scroll Progress Bar* (`useScroll` + `useSpring` `scaleX` in Cobalt Blue).
- **Level 2 — Section Motion:**
  - `whileInView` editorial reveals (`motion/react`), medium project card grid transitions, `DESIGN → DEVELOPMENT` SVG line & node choreography powered by **Anime.js v5** (`createTimeline`, `createDrawable`, `stagger`), and animated handwritten SVG signature.
- **Level 3 — Micro-interactions:**
  - Tactile button offset shadows, `layoutId` sliding navbar underline, tilted card stack swipe/flip, `DRAG_TO_INTERACT` toolkit sandbox, and accessible mobile menu drawer.

### Library Rules & Accessibility
- **Primary React Interactions:** `motion/react` wrapped in `<MotionConfig reducedMotion="user">`.
- **Specialized SVG Choreography:** `animejs` v5 (never animating the same DOM properties as `motion/react`).
- **Continuous Loops & Basic Transitions:** Pure CSS `@keyframes` & transitions.
- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), skip-to-content link, visible `:focus-visible` outlines, `<noscript>` fallback styles, and full `prefers-reduced-motion: reduce` compliance (pausing marquee loop to a clean static line).
