# Jessicaa Chauhan — Frontend Developer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-jessicaa--chauhan.vercel.app-7C3AED?style=for-the-badge&logo=vercel&logoColor=white)](https://jessicaa-chauhan.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

> **Live Demo:** [https://jessicaa-chauhan.vercel.app/](https://jessicaa-chauhan.vercel.app/)  
> **Developer:** Jessicaa Chauhan ([@unbothered-29](https://github.com/unbothered-29))  
> **Contact:** [chauhanjessicaa27@gmail.com](mailto:chauhanjessicaa27@gmail.com) · [LinkedIn](https://linkedin.com/in/jessicaachauhan) · [Instagram](https://www.instagram.com/_jessicaa_27/)

---

## ✦ Overview

A modern, editorial-style personal portfolio crafted for **Jessicaa Chauhan**, a frontend web developer and engineering undergraduate based in Mumbai, India.

The website pairs editorial typography with translucent frosted-glass surfaces, responsive layouts, smooth micro-interactions, accessible landmarks, and full search-engine optimization.

---

## 🎨 Design System & Aesthetic

- **Typography Hierarchy:**
  - **Display / Headings:** *Fraunces* — variable optical serif with expressive italics.
  - **Body / Interface:** *Sora* — geometric sans-serif engineered for crisp legibility.
  - **Monogram Accent:** *Lobster Two* & *After Regular*.
- **Atmospheric Palette:**
  - **Light Mode (Daylight Lavender):** Soft lilac mist, frosted crystal glass highlights, amethyst borders, and deep eggplant text (`#34154E`).
  - **Dark Mode (Obsidian Amethyst):** Deep cosmic charcoal (`#09080E`), violet ambient glow, and translucent glass cards.
- **Interactive Surfaces:**
  - Inverted hanging S-curve shelf navbar with liquid-glass backdrop blur.
  - Custom fluid glass cursor for fine pointer devices.
  - Animated ambient mesh orbs and magnetic cursor spotlight in the Connect section.
  - Consistent brand logos (LinkedIn, GitHub, Instagram) placed alongside social links across the footer, navigation menu overlay, contact modal, and case studies.

---

## 📂 Portfolio Structure & Sections

### 1. Hero Section
- Signature portrait avatar with interactive hand-wave animation on hover.
- Frosted glass role badge (*"Frontend Web Developer"*).
- Editorial headline (`BUILD Digital EXPERIENCES.`) with quick actions to explore projects or reach out.

### 2. My Projects (`01 / MY PROJECTS`)
Showcases four curated live projects with scroll-stacking cards, alternating layouts, and dual actions:
- **SPIT Sahyog** ([Live](https://spit-sahyog.vercel.app) · [GitHub](https://github.com/YugChapherkar/SPIT-SAHYOG-14)) — Mobile-first campus navigation PWA with Leaflet.js maps, custom SVG floor plans, fuzzy search, and IndexedDB offline caching. Won *1st Runner Up* at the Pixel Perfect ’26 Hackathon (80 teams).
- **Smart Attendance Tracker & AI Timetable Manager** ([Live](https://attendance-jess.vercel.app) · [GitHub](https://github.com/unbothered-29/Attendance-Tracker)) — Full-stack academic scheduling and analytics platform built with React 19, Tailwind CSS, Firebase Auth/Firestore, and Google Gemini Vision OCR.
- **Roamevo** ([Live](https://roamevo.com)) — Community-focused travel and tour web platform featuring curated group itineraries and campaign content.
- **Sundown Studio** ([Live](https://sundown-studio-unbothered.vercel.app/) · [GitHub](https://github.com/unbothered-29/Sundown-Studio)) — High-craft frontend showcase built with vanilla HTML5, CSS3, JavaScript, GSAP 3, ScrollTrigger, and Locomotive Scroll.

Each project card includes:
- Clean image preview with subtle scale on hover (no floating overlay pill clutter).
- Keyboard-accessible **View Case Study** button opening a detailed modal with architecture notes, deliverables, gallery, live link, and direct GitHub repository link with the GitHub logo.
- **View Project** external link opening the live project website directly in a new tab.

### 3. My Stack (`02 / MY STACK`)
- Dual-row infinite marquee driven by `requestAnimationFrame` for seamless looping in opposite directions.
- Automatically pauses on hover or keyboard focus and reveals frosted-glass **left and right side arrow buttons** to smoothly glide both rows left or right (arrows stay accessible on touch/mobile viewports).
- Displays **React, Next.js, TypeScript, Tailwind CSS, JavaScript, Vite, Java, HTML5, CSS3, Figma, Git, and GitHub**.

### 4. Experience & Leadership
- VS Code–inspired interactive experience viewer with a streamlined status bar (clean chrome without extra branding badges).
- **President — RGIT FE-SAHYOG (Aug 2026 – Present):** Leading a 30+ member student team, overseeing planning, execution, and onboarding events.
- **Content Team Head — Roamevo Private Limited (Feb 2026 – Present):** Designing 10+ travel itineraries, promotional collateral, and social media campaigns.

### 5. About, Certifications & Off the Clock
- Biography and education at **Rajiv Gandhi Institute of Technology (RGIT), Mumbai** (*B.E. in Artificial Intelligence & Data Science, 8.5 CGPA*).
- **4 Linked Udemy Certifications** opening directly to verified certificate pages:
  - [The Front-End Web Developer Bootcamp: HTML, CSS, JS & React](https://www.udemy.com/certificate/UC-21d4b738-0b4d-476d-a994-0b098384394a/) *(11 hrs)*
  - [Complete JavaScript, XML, AJAX and React Bootcamp – Hands-On](https://www.udemy.com/certificate/UC-37642b06-d4c1-4aaa-9e7f-92f8e0ef9274/) *(12.5 hrs)*
  - [Practical Next.js & React – Build a real WebApp with Next.js](https://www.udemy.com/certificate/UC-d1660262-d8e0-4fa5-8cfb-60ec4cbf5e9f/) *(11 hrs)*
  - [Object Oriented Programming - Basics to Advance (Java OOP)](https://www.udemy.com/certificate/UC-721bcffd-dd7e-4cd7-bdb7-2fddbd273590/)
- **Reliable Resume PDF Download** powered by an embedded client-side Blob downloader (`src/utils/downloadResume.ts`) so the 1-page PDF always opens cleanly after downloading across About, Footer, and Navigation Overlay.
- **Off the Clock (*"Life outside the viewport."*):** Four equal-sized square, mobile-responsive visual plates:
  - **Soundtrack** — Compact interactive audio player for *Softcore* by The Neighbourhood with slim frosted controls, skip ±10s, inline seek bar, collapsible volume popover, YouTube IFrame API playback, and Apple Music preview fallback.
  - **Comfort food** — Coffee, desserts, creamy pasta, and crispy fries.
  - **Wanderlust** — Trekking, mountain hikes, and adventure travel.
  - **Visual craft** — Designing posters, itineraries, and layouts on Canva.

### 6. Connect Section, Contact Modal, Navigation Overlay & Footer
- Interactive atmospheric **Connect** section with magnetic spotlight rings, ambient nebula orbs, and a **Drop a message** button wired straight to the in-page **Contact modal**.
- Streamlined **Contact modal** (*"Let's talk."*) supporting direct form submissions via **Formspree** (or any JSON form endpoint via `VITE_CONTACT_FORM_ENDPOINT`), with an automatic pre-filled email draft and one-click copy-message fallback when unset, plus consistent **GitHub**, **LinkedIn**, and **Instagram** (`@_jessicaa_27`) links.
- **Fullscreen Navigation Overlay** with editorial section jumps, **CONTACT** wired directly to the Contact modal, direct `RESUME` download, email link, and branded **GitHub**, **LinkedIn** (`linkedin.com/in/jessicaachauhan`), and **Instagram** (`@_jessicaa_27`) links.
- **Footer Social Column** featuring **LinkedIn**, **GitHub**, and **Instagram** (`@_jessicaa_27`) with matching brand logos to the left of each name, plus **Privacy Policy** and legal info modals.

---

## 🔍 SEO, Icons & Accessibility

- **Metadata & Verification:** Synced `<title>`, meta description, keywords, geo tags (`IN-MH` / Mumbai), canonical URL, Google Search Console verification meta tag, OpenGraph (`og:type="profile"`), and Twitter Card metadata referencing `public/og-image.jpg`.
- **Icons & Branded 404:** Crisp PNG favicon (`public/favicon-32x32.png`), 180×180 Apple touch icon (`public/apple-touch-icon.png`), 512×512 web manifest icon (`public/icon-512.png`), and a theme-aware branded `public/404.html` page.
- **Schema.org JSON-LD (`@graph`):** Rich structured data defining `Person` (occupation, organization, membership, awards, 4 Udemy `hasCredential` entries, resume link, and `sameAs` social profiles including GitHub, LinkedIn, and Instagram), `WebSite`, and `ProfilePage` (`dateModified: 2026-12-26`) with all four projects.
- **Crawlability & Sitemap:** Semantic `<noscript>` fallback content, `public/sitemap.xml` (updated `2026-12-26`) with Google Image sitemap entry, `public/robots.txt`, and `public/site.webmanifest`.
- **Accessibility:** Single `<main>` landmark, strict `h1 → h2 → h3` heading order, keyboard-accessible buttons with `focus-visible` states, descriptive `aria-label`s for external links and marquee controls, decorative icons marked `aria-hidden="true"`, and `prefers-reduced-motion` support for the stack marquee.

---

## 🛠️ Tech Stack & Dependencies

| Category | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 7](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite` |
| **Build Tool** | [Vite 8](https://vitejs.dev/) |
| **Animations** | [Motion](https://motion.dev/) (Framer Motion v12) |
| **Icons** | [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/) |
| **PDF Engine** | [PDFKit](https://pdfkit.org/) for 1-page LaTeX-style resume generation |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun

### Installation

```bash
# Clone the repository
git clone https://github.com/unbothered-29/portfolio.git

# Navigate into the project directory
cd portfolio

# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Type Checking & Building for Production

```bash
# Type-check the codebase
npm run lint

# Build production static assets into /dist
npm run build
```

### Direct Contact Form Setup (Optional)

To deliver Contact modal messages directly to your inbox via Formspree (or another JSON form endpoint), add this environment variable in your hosting settings (and `.env.local` for local testing):

```env
VITE_CONTACT_FORM_ENDPOINT="https://formspree.io/f/your-form-id"
```

When omitted, the modal opens a pre-filled email draft in the visitor's mail app with a one-click copy-message fallback.

### Generating the Resume PDF

```bash
node scripts/generate-resume-pdf.cjs
```

Generates the 1-page resume PDF into `public/Jessicaa_Chauhan_Resume.pdf` and `public/resume.pdf`. (If you regenerate the PDF, also refresh the base64 payload in `src/utils/downloadResume.ts` so in-app downloads match.)

---

## 📁 Project Architecture

```text
├── public/
│   ├── 404.html                     # Theme-aware branded 404 page
│   ├── Jessicaa_Chauhan_Resume.pdf  # Direct downloadable resume
│   ├── resume.pdf                   # Fallback resume path
│   ├── og-image.jpg                 # OpenGraph / Twitter social preview image
│   ├── favicon-32x32.png            # PNG favicon fallback
│   ├── apple-touch-icon.png         # 180×180 iOS home-screen icon
│   ├── icon-512.png                 # 512×512 web app manifest icon
│   ├── robots.txt                   # Crawler directives
│   ├── sitemap.xml                  # XML sitemap with image metadata
│   ├── site.webmanifest             # Web app manifest
│   ├── aurora.jpg                   # Atmospheric lighting asset
│   ├── flower.jpg                   # Editorial visual accent
│   ├── star.svg                     # Celestial star mark
│   └── fonts/                       # Local display font faces
├── scripts/
│   └── generate-resume-pdf.cjs      # Automated PDFKit resume generator
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── food_waffle.jpg
│   │       ├── neighbourhood_softcore.jpg
│   │       ├── polaroid_design_1797753849253.jpg
│   │       └── wanderlust_summit.jpg
│   ├── components/
│   │   ├── AboutSection.tsx           # Bio, education, linked Udemy certs & CV
│   │   ├── CaseStudyModal.tsx         # Interactive project deep-dive & GitHub link
│   │   ├── ConnectSection.tsx         # Atmospheric cursor-lit contact CTA
│   │   ├── ContactModal.tsx           # Contact dialog with branded social icons
│   │   ├── ContactSection.tsx         # Footer with branded LinkedIn, GitHub & Instagram
│   │   ├── ExperienceSection.tsx      # Leadership & work timeline
│   │   ├── FullscreenNavOverlay.tsx   # Fullscreen menu with social icons & resume
│   │   ├── GlassCard.tsx              # Translucent frosted container
│   │   ├── GlassCursor.tsx            # Dynamic liquid pointer effect
│   │   ├── GlassNavbar.tsx            # Hanging S-curve notch header
│   │   ├── Hero.tsx                   # Hero section & waving character
│   │   ├── PersonalEditorialSpread.tsx# "Off the clock" 4-plate personal spread
│   │   ├── ProjectCard.tsx            # Card with View Case Study & View Project links
│   │   ├── SoundtrackPlayer.tsx       # Compact square audio player with volume popover
│   │   ├── StackSection.tsx           # Hover-pausing marquee with left/right arrows
│   │   ├── ThemeToggle.tsx            # Smooth light/dark switch
│   │   └── WorkSection.tsx            # Curated 4-project showcase
│   ├── context/
│   │   ├── ThemeContext.tsx           # Obsidian/Daylight theme provider
│   │   └── PageTransitionContext.tsx
│   ├── data/
│   │   └── portfolioData.ts           # Central project, cert, skill & experience data
│   ├── utils/
│   │   └── downloadResume.ts          # Embedded Blob downloader for resume PDF
│   ├── types.ts                       # TypeScript interfaces
│   ├── index.css                      # Tailwind CSS v4 entry point
│   ├── main.tsx                       # React root mount
│   └── App.tsx                        # Root application layout
├── index.html                         # HTML5 template, SEO, JSON-LD & noscript
├── metadata.json                      # Application metadata
├── tsconfig.json                      # TypeScript configuration
└── vite.config.ts                     # Vite configuration
```

---

## 📬 Contact & Connect

- **Portfolio:** [https://jessicaa-chauhan.vercel.app/](https://jessicaa-chauhan.vercel.app/)
- **Email:** [chauhanjessicaa27@gmail.com](mailto:chauhanjessicaa27@gmail.com)
- **GitHub:** [@unbothered-29](https://github.com/unbothered-29)
- **LinkedIn:** [Jessicaa Chauhan](https://linkedin.com/in/jessicaachauhan)
- **Instagram:** [@_jessicaa_27](https://www.instagram.com/_jessicaa_27/)

---

*Designed & developed by Jessicaa Chauhan.*
