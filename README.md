# Jessicaa Chauhan — Frontend Developer Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-jessicaa--chauhan.vercel.app-7C3AED?style=for-the-badge&logo=vercel&logoColor=white)](https://jessicaa-chauhan.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

Live site: [https://jessicaa-chauhan.vercel.app/](https://jessicaa-chauhan.vercel.app/)

## Overview

Personal portfolio for Jessicaa Chauhan, a frontend web developer and engineering undergraduate based in Mumbai, India. Built with React, TypeScript, Tailwind CSS, and Vite, it pairs editorial typography (Fraunces & Sora) and translucent glass surfaces with light/dark theming, smooth motion, and static per-project SEO pages.

![Portfolio home screen](./screenshots/home.png)

## Key Features

- **Light & dark themes** with a custom glass cursor, hanging navbar, and fullscreen navigation overlay.
- **Shareable case study pages** at `/projects/spit-sahyog`, `/projects/smart-attendance-tracker`, `/projects/roamevo`, and `/projects/sundown-studio` with History API Back/Forward support, scroll restoration on close, real `<a href>` links, and a 404 page for unknown paths.
- **Dual-row stack marquee** driven by `requestAnimationFrame`, pausing on hover/focus with arrow controls and reduced-motion support.
- **Experience toggle** offering **Code view** (default, VS Code–style editor) and **Plain view** (summary cards) powered by a single shared data source.
- **About & off-the-clock spread** with education, linked Udemy certifications, reliable PDF resume download, and four interactive plates including a compact soundtrack player.
- **Contact modal** supporting direct JSON endpoint submissions via `VITE_CONTACT_FORM_ENDPOINT`, with a pre-filled `mailto:` draft and copy-message fallback when unset.
- **SEO & performance**: build-time static HTML for every project route (unique titles, descriptions, canonical URLs, Open Graph, Twitter cards, and JSON-LD), `sitemap.xml`, `robots.txt`, WebP local images, Cloudinary `f_auto,q_auto,c_limit,w_1400` transforms, and lazy-loaded below-the-fold images.

## Projects

- **SPIT Sahyog** — Offline-ready campus navigation PWA with Leaflet maps and SVG floor plans. ([Live](https://spit-sahyog.vercel.app) · [GitHub](https://github.com/YugChapherkar/SPIT-SAHYOG-14))
- **Smart Attendance Tracker & AI Timetable Manager** — Attendance analytics with Gemini Vision timetable scanning. ([Live](https://attendance-jess.vercel.app) · [GitHub](https://github.com/unbothered-29/Attendance-Tracker))
- **Roamevo** — Travel platform for curated group expeditions and backpacking trips. ([Live](https://roamevo.com))
- **Sundown Studio** — Frontend clone of Sundown Studio with GSAP motion and smooth scrolling. ([Live](https://sundown-studio-unbothered.vercel.app/) · [GitHub](https://github.com/unbothered-29/Sundown-Studio))

## Tech Stack

| Package | Version |
| --- | --- |
| `react` / `react-dom` | `^19.0.1` |
| `typescript` | `^7.0.2` |
| `vite` | `^8.3.0` |
| `tailwindcss` / `@tailwindcss/vite` | `^4.3.3` |
| `motion` | `^12.23.24` |
| `lucide-react` | `^0.546.0` |
| `react-icons` | `^5.7.0` |
| `pdfkit` | `^0.20.2` |

## Getting Started

**Prerequisites:** Node.js `20.19+` or `22.12+`

```bash
git clone https://github.com/unbothered-29/Portfolio-01.git
cd Portfolio-01
npm install
npm run dev
```

Build for production (also generates static HTML files under `dist/projects/<slug>/`):

```bash
npm run build
```

### Optional Contact Form Endpoint

To submit messages directly from the contact modal (for example via Formspree), add this variable to `.env.local` and your hosting environment:

```env
VITE_CONTACT_FORM_ENDPOINT="https://formspree.io/f/your-form-id"
```

When omitted, the modal falls back to a pre-filled email draft and a one-click copy action.

## Folder Structure

```text
├── public/          # Static icons, resume PDF, 404.html, robots.txt, sitemap.xml
├── scripts/         # PDFKit resume generator
├── src/
│   ├── assets/      # Local optimized images
│   ├── components/  # UI sections, modals, navigation, and interactive widgets
│   ├── context/     # Theme and page transition providers
│   ├── data/        # Shared portfolio projects, certs, and metadata
│   ├── lib/         # Route parsing and SEO helpers
│   └── utils/       # Resume PDF download helper
├── index.html       # Entry HTML, metadata, and JSON-LD structured data
├── package.json     # Dependencies and scripts
├── vercel.json      # Clean-URL rewrites for static project pages
└── vite.config.ts   # Vite build config and static project HTML generator
```

## Contact

- **Email:** [chauhanjessicaa27@gmail.com](mailto:chauhanjessicaa27@gmail.com)
- **GitHub:** [github.com/unbothered-29](https://github.com/unbothered-29)
- **LinkedIn:** [linkedin.com/in/jessicaachauhan](https://linkedin.com/in/jessicaachauhan)
- **Instagram:** [@_jessicaa_27](https://www.instagram.com/_jessicaa_27/)
