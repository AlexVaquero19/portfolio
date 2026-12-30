# Project Overview

## Alejandro Vaquero Toba - Personal Portfolio

A modern, responsive personal portfolio website built with **Astro 7.x** and **Tailwind CSS 4.x**, showcasing professional experience, skills, projects, and education of a .NET Software Developer specializing in aerospace and logistics solutions.

### Key Features

- **Modern Tech Stack**: Astro 7.x + Tailwind CSS 4.x + TypeScript
- **Bilingual Support**: English/Spanish with localStorage persistence
- **Dark/Light Mode**: System preference detection with manual toggle
- **Responsive Design**: Mobile-first approach with smooth animations
- **Performance Optimized**: Static site generation, lazy loading, optimized assets
- **Accessibility**: Semantic HTML, ARIA labels, focus management, reduced motion support
- **SEO Ready**: Sitemap generation, Open Graph tags, semantic structure

### Live Demo

- **Production**: https://alexvaquero19.github.io/portfolio/
- **Repository**: https://github.com/AlexVaquero19/portfolio

### Tech Stack Summary

| Category | Technologies |
|----------|--------------|
| **Framework** | Astro 7.1.5 |
| **Styling** | Tailwind CSS 4.3.5 |
| **Language** | TypeScript (ES Modules) |
| **Icons** | FontAwesome 7.3.1 |
| **Fonts** | Archivo (sans), DM Serif Display (display) |
| **Deployment** | GitHub Pages |
| **CI/CD** | GitHub Actions (implied) |

### Project Structure

```
Portfolio_Astro/
├── .github/                    # GitHub workflows (if any)
├── public/                     # Static assets
│   ├── files/                  # PDF resumes (EN/ES)
│   ├── img/                    # Images (profile, icon)
│   └── robots.txt              # SEO robots file
├── src/
│   ├── components/             # Astro components (UI sections)
│   ├── data/                   # Data & i18n files
│   ├── fonts/                  # Google Fonts CSS
│   ├── layouts/                # Page layouts
│   ├── pages/                  # Astro pages (routes)
│   ├── scripts/                # Client-side JavaScript
│   ├── styles/                 # Global styles (Tailwind)
│   └── env.d.ts                # TypeScript declarations
├── astro.config.mjs            # Astro configuration
├── package.json                # Dependencies & scripts
└── README.md                   # Project readme