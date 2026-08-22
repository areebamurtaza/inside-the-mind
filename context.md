# Inside the Mind — Project Context & Architecture

This document serves as a comprehensive reference for the `inside-the-mind` project. It outlines the technical stack, design philosophy, file structure, and the current state of features to guide future development and iterations.

---

## 1. Project Overview

"Inside the Mind" is an experimental, cinematic, and highly interactive digital journey exploring the layers of human consciousness. The website now consists of **two pages** that form a conceptual loop:

| Page | Route | Concept | Direction |
|------|-------|---------|-----------|
| **Inside the Mind** | `/` | Consciousness, thought, memory, emotion | Inward |
| **Beyond the Mind** | `/beyond` | Perception, connection, world, infinity | Outward |

The loop: **ONE POINT → INSIDE THE MIND → SELF → BEYOND THE MIND → ONE POINT**

**Core Tech Stack:**
- **Framework:** Next.js 15 (App Router, Turbopack)
- **Library:** React 19, TypeScript
- **Styling:** Tailwind CSS v3 (Custom fluid typography, glassmorphism utilities in `globals.css`)
- **Animations:** Framer Motion (`motion/react`) for scroll-driven animations, spring physics, and layout transitions.

---

## 2. Design Language & UI System

- **Colors:** Void black (`#050508`), stark white/silver text, with vivid neon accents (Violet `#8b5cf6`, Cyan `#38bdf8`, Emerald, Pink).
- **Typography:** `Space Grotesk` (Display/Headings) and `Inter` (Body/Sans). UI heavily relies on monospace fonts for small "telemetry" readouts, timestamps, and system status indicators.
- **Visuals:** "Glassmorphism" (translucent blurred panels like `.glass-organic` and `.glass-interactive`), glowing drop shadows, and noise overlays.
- **Layout:** The app uses a universal safe-area container (`max-w-6xl mx-auto px-10 sm:px-14 md:px-20 lg:px-24`). Faint vertical architectural lines run down the page to ground the floating elements.
- **Both pages share:** `globals.css`, fonts, `CustomCursor`, the `Navbar`, `ScrollProgress`, and all utility classes.

---

## 3. Core Architecture & Files

### Global Layout & Entry (`app/layout.tsx`)
Sets up the dark theme, fonts, custom cursor, global noise overlay, and enforces `overflow-x-clip`. Shared across both pages.

### Navigation (`components/navigation/`)

- **`Navbar.tsx`** — Updated to have a **center pill switcher** with Framer Motion `layoutId="navbar-active-pill"` sliding animation between "INSIDE THE MIND" (`/`) and "BEYOND THE MIND" (`/beyond`). Uses `usePathname()` from `next/navigation` for active state. INDEX button remains on the right.
- **`MenuOverlay.tsx`** — Full-screen chapter index overlay for Inside the Mind sections. Currently chapter-specific to the first page.
- **`ScrollProgress.tsx`** — Fixed bottom-right scroll ring indicator. Shared across both pages.

### Inside the Mind Page (`app/page.tsx`)
Master orchestrator for the first page. Mounts `MindOrb` and stacks all 11 sections (00–10).

### Beyond the Mind Page (`app/beyond/page.tsx`)
Master orchestrator for the second page. Mounts `ConnectionOrb` and stacks 6 narrative sections. Uses identical container/padding system as page one.

---

## 4. The Orbs

### MindOrb (`components/orb/MindOrb.tsx`)
- 150 star particles in two galaxy spirals (Alpha + Beta)
- Central morphing core: changes `borderRadius`, `scale`, `rotate` via scroll
- Spatial translation across screen via `useScroll` + `useSpring`
- Supernova shockwave ring at scroll ~0.85
- Uses **seededRandom** PRNG (critical — prevents hydration mismatch)

### ConnectionOrb (`components/beyond/orb/ConnectionOrb.tsx`)
- A fundamentally different visual: **crystal/glass sphere + particle network**
- 34 particles arranged in 3 rings: inner (6), middle (10), outer (18)
- Pre-computed network topology with 40+ connection edges
- SVG `motion.line` elements draw the gossamer network connections
- **Field scale** drives the entire particle spread: compresses → expands → collapses
- **Orb scale** is inverse to field scale (orb shrinks as network grows)
- **Ripple rings** animate during the PERCEPTION stage (scroll 0.1–0.35)
- **Connection opacity** peaks during CONNECTION → WORLD stages (scroll 0.35–0.78)
- Orb drifts across screen with orbX/orbY transforms
- Uses same **seededRandom** PRNG for SSR safety

---

## 5. UI Components (`components/ui/`)

| Component | Purpose |
|-----------|---------|
| `KineticScramble.tsx` | Text scramble effect on viewport enter or hover |
| `CardArcCarousel.tsx` | 3D interactive card carousel (Memory section) |
| `CustomCursor.tsx` | Glowing dot cursor replacement |
| `BookEnvelopeCard.tsx` | Accordion card that unfolds like an envelope (Imagination) |
| `ThoughtDeck.tsx` | 3D stacked card deck that expands on hover (Thought) |
| `ChapterLabel.tsx` | Reusable section index label |
| `ChoppedReveal.tsx` | Text reveal with a chopped/clipped animation |

---

## 6. Inside the Mind — Completed Sections

| # | Component | Key Feature |
|---|-----------|-------------|
| 00 | `Hero.tsx` | KineticScramble headline, interactive bandwidth selector |
| 01 | `Thought.tsx` | Synaptic node chips (flex-wrap to prevent overflow) |
| 02 | `Memory.tsx` | `CardArcCarousel` 3D card stack with modal |
| 03 | `Emotion.tsx` | Affective state switches with glow changes |
| 04 | `Imagination.tsx` | Rotating isometric cube + `BookEnvelopeCard` |
| 05 | `Dream.tsx` | Floating motes, nebula glow, REM frequency selector |
| 06 | `Chaos.tsx` | Scatter fragments with entropy vector controls |
| 07 | `Silence.tsx` | *(placeholder/partial)* |
| 08 | `Self.tsx` | *(placeholder/partial)* |
| 09 | `TheQuestion.tsx` | *(placeholder/partial)* |
| 10 | `EndExperience.tsx` | *(placeholder/partial)* |

---

## 7. Beyond the Mind — Section Architecture

All sections live in `components/beyond/sections/`. Each follows the same structural template as Inside the Mind (top telemetry bar, asymmetrical grid, bottom status bar) but with unique compositions.

| # | File | Title | Key Composition |
|---|------|-------|-----------------|
| 01 | `SectionSelf.tsx` | ONE POINT | Text left, vast negative space right; orb is the visual |
| 02 | `SectionPerception.tsx` | WE SEE / WHAT WE PERCEIVE | Orb left, split-scale typography right (two different text sizes) |
| 03 | `SectionConnection.tsx` | NOT ALONE | CSS network diagram (pulsing nodes + SVG lines) left; text fragments assemble right |
| 04 | `SectionWorld.tsx` | BEYOND THE SELF | Oversized title left; expanding progress bars right |
| 05 | `SectionPossibility.tsx` | WHAT COULD BE | Cycling word (IMAGINE/FORM/BECOME…) left; main title right with subtle scale instability |
| 06 | `SectionInfinity.tsx` | NO EDGE | Center-aligned; title fades out as scroll deepens; final luminous point + "BEGIN AGAIN" link back to `/` |

---

## 8. Critical Rules for Future Edits

1. **Never use `Math.random()` in React render cycles** — use seededRandom or `useEffect` to prevent hydration mismatch.
2. **Never initialize `.git` locally** inside `inside-the-mind/` — the parent `zylo FS internship` is the pnpm workspace root. A local `.git` breaks Turbopack module resolution.
3. **Responsive Text Overflow:** Use `flex-wrap`, `whitespace-nowrap`, and `truncate` on pills/buttons. Avoid `flex-1` in narrow columns.
4. **MindOrb is sacred** — do not modify it. It operates globally on the first page only.
5. **ConnectionOrb is sacred** — do not modify it. It operates globally on the second page only.
6. **Both pages share the same Navbar component** — `usePathname()` drives which pill is active.
7. **Do NOT change the existing Inside the Mind sections** without explicit user instruction. The first page is a finished product.
8. **Duplicate `style` props on motion elements** will cause TypeScript errors — always consolidate into a single `style` object.
