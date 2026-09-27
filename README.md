# Jessicaa Chauhan — Frontend Developer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-jessicaa--chauhan.vercel.app-7C3AED?style=for-the-badge&logo=vercel&logoColor=white)](https://jessicaa-chauhan.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

> **Live Demo:** [https://jessicaa-chauhan.vercel.app/](https://jessicaa-chauhan.vercel.app/)  
> **Developer:** Jessicaa Chauhan ([@unbothered-29](https://github.com/unbothered-29))  
> **Contact:** [chauhanjessicaa27@gmail.com](mailto:chauhanjessicaa27@gmail.com) · [LinkedIn](https://linkedin.com/in/jessicaachauhan)

---

## ✦ Overview

A modern, editorial-style personal portfolio crafted for **Jessicaa Chauhan**, a frontend web developer and engineering undergraduate based in Mumbai, India. 

The website blends high-fashion editorial typography with tactile, translucent liquid-glass neumorphic surfaces, responsive layouts, rich micro-interactions, and accessible web standards.

---

## 🎨 Design System & Aesthetic

- **Typography Hierarchy:**
  - **Display / Headings:** *Fraunces* — variable optical serif with graceful italics.
  - **Body / Interface:** *Sora* — geometric sans-serif engineered for clean readability.
  - **Monogram Accent:** *Lobster Two* & *After Regular*.
- **Atmospheric Palette:**
  - **Light Mode (Daylight Lavender):** Soft lilac mist, frosted crystal glass highlights, amethyst borders, and deep eggplant text (`#34154E`).
  - **Dark Mode (Obsidian Amethyst):** Deep cosmic charcoal (`#0C0A14`), violet ambient glow, and translucent glass cards.
- **Interactive Surfaces:**
  - Inverted hanging S-curve shelf navbar with smooth liquid glass backdrop blur.
  - Custom fluid glass cursor with dynamic hover states.
  - Animated ambient mesh orbs and magnetic cursor light tracking in the Connect section.

---

## 📂 Portfolio Structure & Sections

### 1. Hero Section
- Clean signature portrait avatar with interactive hand wave animation on hover.
- Frosted liquid glass pill badge (*"Frontend Web Developer"*).
- Editorial headline introducing Jessicaa's craft in building fast, functional, and visually compelling web applications.
- Quick action buttons to view work or download the CV.

### 2. Selected Work
- **SPIT Sahyog (`spit-sahyog.vercel.app`):** Campus indoor navigation PWA with Leaflet.js, SVG floor plans, offline caching, and fuzzy search. Won *Pixel-Perfect Hackathon 2026*.
- **Smart Attendance Tracker & AI Timetable Manager (`attendance-jess.vercel.app`):** Full-stack academic scheduling platform powered by React 19, Tailwind CSS, Firebase, and Google Gemini Vision for timetable OCR extraction.
- Interactive case study drawer/modal with deep-dive technical architectural breakdown.

### 3. Stack & Technologies
- Dual-direction infinite marquee showcasing frontend, backend, tools, and libraries.
- Features React 19, Next.js, TypeScript, Tailwind CSS, Vite, Firebase, Gemini AI, Leaflet, Zustand, Docker, and Git.

### 4. Experience & Leadership
- **President — RGIT FE-SAHYOG (Aug 2026 – Present):** Directing a 30+ member student body, overseeing academic initiatives, hackathons, and student onboarding events.
- **Content Team Head — Roamevo Private Limited (Feb 2026 – Present):** Formulating travel itineraries, brand marketing collateral, and digital social media campaigns.

### 5. About & Philosophy
- Detailed biography, engineering education at Rajiv Gandhi Institute of Technology (B.E. in AI & Data Science, 8.5 CGPA).
- Interactive tabs for:
  - **Philosophy & Focus Areas**
  - **Certifications** (Udemy Bootcamps for Full-Stack, Next.js, and Modern JS)
  - **Direct Resume PDF Download**

### 6. Connect Section
- Minimalist, boundaryless atmospheric canvas with:
  - Interactive magnetic cursor spotlight that illuminates background geometric signal rings.
  - Floating amethyst nebula mesh orbs.
  - Giant faint watermark typography.
  - Direct 1-click mail button opening the user's default client.

### 7. Fullscreen Navigation Menu
- Editorial typography overlay triggered from the notch navbar.
- Section jumps with dashed hairline hover guides.
- Dedicated **`RESUME`** menu action with instant PDF download and hover tooltip.

---

## 🛠️ Tech Stack & Dependencies

| Category | Technology |
|---|---|
| **Framework** | [React 19](https://react.dev/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite` |
| **Build Tool** | [Vite 8](https://vitejs.dev/) |
| **Animations** | [Motion](https://motion.dev/) (Framer Motion v12) |
| **Icons** | [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/) |
| **PDF Engine** | [PDFKit](https://pdfkit.org/) for precise LaTeX-fidelity resume generation |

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

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

```bash
npm run build
```

This compiles TypeScript and outputs production-ready static assets to the `/dist` directory.

### Generating the Resume PDF

```bash
node scripts/generate-resume-pdf.cjs
```

Generates an exact 1-page LaTeX-standard resume into `public/Jessicaa_Chauhan_Resume.pdf` and `public/resume.pdf`.

---

## 📁 Project Architecture

```
├── public/
│   ├── Jessicaa_Chauhan_Resume.pdf  # Exact downloadable resume
│   ├── resume.pdf                   # Fallback resume path
│   ├── aurora.jpg                   # Atmospheric lighting asset
│   ├── flower.jpg                   # Editorial visual accent
│   ├── star.svg                     # Celestial star icon
│   └── fonts/                       # Local display font faces
├── scripts/
│   └── generate-resume-pdf.cjs      # Automated PDFKit resume builder
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx         # Bio, education, tabs & CV link
│   │   ├── CaseStudyModal.tsx       # Interactive project deep-dive modal
│   │   ├── ConnectSection.tsx       # Dynamic background & message button
│   │   ├── ContactModal.tsx         # Interactive contact dialog
│   │   ├── ContactSection.tsx       # Editorial contact & large wordmark
│   │   ├── ExperienceSection.tsx    # Leadership & work timeline
│   │   ├── FullscreenNavOverlay.tsx # Fullscreen menu with resume action
│   │   ├── GlassCard.tsx            # Translucent frosted container
│   │   ├── GlassCursor.tsx          # Dynamic liquid pointer effect
│   │   ├── GlassNavbar.tsx          # Hanging S-curve notch header
│   │   ├── Hero.tsx                 # Hero section & waving character
│   │   ├── ProjectCard.tsx          # Interactive project card
│   │   ├── StackSection.tsx         # Tech stack marquee
│   │   ├── ThemeToggle.tsx          # Smooth light/dark switch
│   │   └── WorkSection.tsx          # Featured case studies
│   ├── context/
│   │   ├── ThemeContext.tsx         # Obsidian/Daylight theme provider
│   │   └── PageTransitionContext.tsx
│   ├── data/
│   │   └── portfolioData.ts         # Central project, skill & experience data
│   ├── types.ts                     # TypeScript interfaces
│   ├── index.css                    # Tailwind CSS v4 entry point
│   ├── main.tsx                     # React root mount
│   └── App.tsx                      # Root application layout
├── index.html                       # HTML5 template with SEO & social tags
├── metadata.json                    # Application metadata
├── tsconfig.json                    # TypeScript configuration
└── vite.config.ts                   # Vite configuration
```

---

## 📬 Contact & Connect

- **Portfolio:** [https://jessicaa-chauhan.vercel.app/](https://jessicaa-chauhan.vercel.app/)
- **Email:** [chauhanjessicaa27@gmail.com](mailto:chauhanjessicaa27@gmail.com)
- **GitHub:** [@unbothered-29](https://github.com/unbothered-29)
- **LinkedIn:** [Jessicaa Chauhan](https://linkedin.com/in/jessicaachauhan)

---

*Designed & developed by Jessicaa Chauhan.*
