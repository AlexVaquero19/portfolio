# Portfolio Documentation

Comprehensive documentation for the **Alejandro Vaquero Toba** personal portfolio website built with Astro 7.x and Tailwind CSS 4.x.

## 📚 Documentation Index

| # | Document | Description |
|---|----------|-------------|
| 01 | [Project Overview](01-project-overview.md) | High-level project summary, tech stack, features |
| 02 | [Architecture](02-architecture.md) | System architecture, component hierarchy, data flow |
| 03 | [Data Structure](03-data-structure.md) | Content data models, TypeScript interfaces, i18n structure |
| 04 | [Components](04-components.md) | Detailed component reference with code examples |
| 05 | [Internationalization](05-i18n.md) | i18n system, translation files, language switching |
| 06 | [Styling & Design System](06-styling.md) | Tailwind config, design tokens, animations, dark mode |
| 07 | [JavaScript](07-javascript.md) | Client-side functionality, event handlers, performance |
| 08 | [Deployment](08-deployment.md) | Build process, GitHub Pages deployment, CI/CD |
| 09 | [Development Guide](09-development.md) | Workflow, coding standards, common tasks, troubleshooting |

---

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Development server
pnpm dev

# Production build
pnpm build

# Preview production build
pnpm preview
```

**Live Site**: https://alexvaquero19.github.io/portfolio/

---

## 🏗️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Astro 7.1.5 |
| Styling | Tailwind CSS 4.3.5 |
| Language | TypeScript (ES Modules) |
| Icons | FontAwesome 7.3.1 |
| Fonts | Archivo, DM Serif Display |
| Deployment | GitHub Pages |
| Package Manager | pnpm |

---

## 📁 Project Structure

```
Portfolio_Astro/
├── docs/                       # This documentation
├── public/                     # Static assets
│   ├── files/                  # PDF resumes
│   └── img/                    # Images
├── src/
│   ├── components/             # Astro components
│   ├── data/                   # Content & i18n
│   ├── layouts/                # Page layouts
│   ├── pages/                  # Routes
│   ├── scripts/                # Client-side JS
│   ├── styles/                 # Global styles
│   └── fonts/                  # Font declarations
├── astro.config.mjs            # Astro configuration
├── package.json                # Dependencies
└── README.md                   # Project readme
```

---

## ✨ Key Features

- **Bilingual**: English/Spanish with localStorage persistence
- **Dark/Light Mode**: System detection + manual toggle
- **Responsive**: Mobile-first, all breakpoints
- **Accessible**: Semantic HTML, ARIA, reduced motion
- **Performant**: Static generation, lazy loading, optimized assets
- **SEO Ready**: Sitemap, Open Graph, semantic structure

---

## 🔧 Common Tasks

| Task | Files to Modify |
|------|-----------------|
| Update profile info | `src/data/portfolio.ts` |
| Add project | `src/data/portfolio.ts` + `src/data/portfolio-i18n.ts` |
| Update experience | `src/data/portfolio.ts` + translations |
| Change styling | `src/styles/global.css` |
| Add component | `src/components/` + `src/pages/index.astro` |
| Update translations | `src/data/i18n.ts` + `src/data/portfolio-i18n.ts` |

---

## 📖 Reading Order

**For New Developers**:
1. [Project Overview](01-project-overview.md) - Understand the project
2. [Architecture](02-architecture.md) - System design
3. [Development Guide](09-development.md) - Workflow and standards

**For Content Updates**:
1. [Data Structure](03-data-structure.md) - Content models
2. [Internationalization](05-i18n.md) - Translation system

**For UI/Styling Changes**:
1. [Components](04-components.md) - Component reference
2. [Styling](06-styling.md) - Design system

**For Deployment**:
1. [Deployment](08-deployment.md) - Build and deploy process

**For JavaScript Features**:
1. [JavaScript](07-javascript.md) - Client-side functionality

---

## 🤝 Contributing

1. Follow [Development Guide](09-development.md) standards
2. Update relevant documentation when making changes
3. Test both languages and both themes
4. Verify responsive behavior
5. Run `pnpm build` before committing

---

## 📄 License

This project is for portfolio demonstration purposes.

---

## 🔗 Links

- **Live Portfolio**: https://alexvaquero19.github.io/portfolio/
- **GitHub Repository**: https://github.com/AlexVaquero19/portfolio
- **LinkedIn**: https://www.linkedin.com/in/alexvaquero19/
- **Email**: vaquero.alejandro19@gmail.com