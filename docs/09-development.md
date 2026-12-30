# Development Guide

## Overview

This guide covers the development workflow, coding standards, and best practices for maintaining and extending the portfolio.

---

## Getting Started

### Prerequisites

- **Node.js**: >= 22.12.0
- **pnpm**: Recommended (lockfile present)
- **VS Code**: Recommended editor
- **Extensions**: Astro, Tailwind CSS IntelliSense, TypeScript

### Initial Setup

```bash
# Clone
git clone https://github.com/AlexVaquero19/portfolio.git
cd portfolio

# Install
pnpm install

# Start dev server
pnpm dev
```

### VS Code Configuration

**Recommended Extensions** (`.vscode/extensions.json`):
```json
{
  "recommendations": [
    "astro-build.astro-vscode",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint"
  ]
}
```

**Settings** (`.vscode/settings.json`):
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.experimental.classRegex": [
    ["class\\s*=\\s*\"([^\"]*)\"", "([\\w\\-:]+)"]
  ],
  "astro.typescript.enable": true
}
```

---

## Project Structure

```
src/
├── components/          # UI Components (.astro)
│   ├── Header.astro
│   ├── Hero.astro
│   ├── About.astro
│   ├── Experience.astro
│   ├── Education.astro
│   ├── Skills.astro
│   ├── Projects.astro
│   └── Footer.astro
├── data/                # Content & i18n (TypeScript)
│   ├── portfolio.ts     # Main content
│   ├── portfolio-i18n.ts # HTML/content translations
│   └── i18n.ts          # UI translations
├── layouts/             # Page layouts
│   └── Layout.astro
├── pages/               # Routes
│   ├── index.astro
│   └── 404.astro
├── scripts/             # Client-side JS
│   └── main.js
├── styles/              # Global styles
│   └── global.css
├── fonts/               # Font declarations
│   └── google-font.css
└── env.d.ts             # TypeScript declarations
```

---

## Development Workflow

### Making Changes

1. **Content Updates**: Edit `src/data/portfolio.ts` and translation files
2. **UI Changes**: Edit components in `src/components/`
3. **Styling**: Edit `src/styles/global.css` or component classes
4. **New Features**: Add components, update data, add translations
5. **Testing**: Verify in dev server, check both languages, both themes

### Content-First Approach

The portfolio uses a **content-first architecture**:
- All content in `src/data/portfolio.ts`
- Components are purely presentational
- Changes to content don't require component modifications
- Translations managed separately

### Adding New Content

#### New Project
```typescript
// 1. Add to portfolio.ts projects array
{
  title: "New Project",
  description: "Description...",
  featured: false,
  status: "Open Source",
  link: "https://github.com/...",
  linkType: "github",
  achievements: ["Achievement 1", "Achievement 2"],
  technologies: ["Astro", "Tailwind"]
}

// 2. Add translations to portfolio-i18n.ts
contentTranslations: {
  en: { 'proj.4.title': 'New Project', 'proj.4.desc': '...', 'proj.4.ach.0': '...' },
  es: { 'proj.4.title': 'Nuevo Proyecto', 'proj.4.desc': '...', 'proj.4.ach.0': '...' }
}
```

#### New Skill
```typescript
// 1. Add to portfolio.ts skills object
backend: [
  { name: "New Tech", level: "ADVANCED", icon: "fas fa-circle", color: "text-brand-500" }
]

// 2. No translation needed (skill names stay same)
```

#### New Experience Entry
```typescript
// 1. Add to portfolio.ts experience array (first position = most recent)
{
  position: "New Role",
  company: "Company",
  period: "Month Year - Present",
  location: "City",
  current: true,
  achievements: ["Achievement 1", "Achievement 2"],
  technologies: ["Tech1", "Tech2"],
  icon: "fas fa-icon",
  iconColor: "text-brand-500"
}

// 2. Add translations
contentTranslations: {
  en: { 'exp.0.position': 'New Role', 'exp.0.period': 'Month Year - Present • City', 'exp.0.ach.0': '...' },
  es: { 'exp.0.position': 'Nuevo Rol', 'exp.0.period': 'Mes Año - Actualidad • Ciudad', 'exp.0.ach.0': '...' }
}
```

---

## Coding Standards

### Astro Components

#### File Structure
```astro
---
// 1. Imports
import { data } from '../data/portfolio';

// 2. Local constants/types
const config = { ... };

// 3. Props interface (if needed)
interface Props { ... }
---

<!-- 4. Template -->
<section id="section-name" class="max-w-10/12 mx-auto px-6 mb-32">
  <h2 class="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
    <span data-i18n="section.title1">Section</span> <span class="text-brand-500" data-i18n="section.title2">Title</span>
  </h2>
  
  <!-- Content -->
</section>
```

#### Best Practices
- **Single Responsibility**: One component per section
- **Data Separation**: Import only needed data
- **i18n Ready**: All user-facing text uses `data-i18n` or `data-i18n-html`
- **Accessibility**: Semantic HTML, ARIA labels, focus management
- **Responsive**: Mobile-first, test all breakpoints
- **Dark Mode**: Test both themes

### TypeScript

#### Type Safety
- Use explicit types for data structures
- Leverage TypeScript inference
- Avoid `any` - use `unknown` or proper types

```typescript
// Good
interface ExperienceItem {
  position: string;
  company: string;
  achievements: string[];
  technologies: string[];
}

// Avoid
const experience: any[] = [...];
```

#### Data Files
- Export `const` objects (not `let`/`var`)
- Use `as const` for readonly arrays when appropriate
- Group related exports

### CSS / Tailwind

#### Class Organization
```astro
<div class="
  /* Layout */
  max-w-10/12 mx-auto px-6 mb-32
  
  /* Spacing */
  space-y-8
  
  /* Responsive */
  grid md:grid-cols-3 gap-6
  
  /* State */
  hover:scale-105 transition-transform
  
  /* Dark mode */
  dark:bg-brand-950
  
  /* Custom */
  text-gradient
">
```

#### Custom Utilities
- Define in `global.css` with `@utility` or `@layer`
- Use semantic names: `.text-gradient`, `.glass`, `.bento-card`
- Document in design system

#### Color Usage
- Use brand scale: `brand-500`, `brand-600`, etc.
- Semantic colors for status: `green`, `amber`, `red`, `blue`
- Neutral: `slate` scale
- Always provide dark mode variants

### JavaScript

#### Module Pattern
```javascript
// Imports at top
import { translations } from '../data/i18n';

// Named functions
function featureName() { ... }

// Event listeners grouped
element.addEventListener('event', handler);

// Init at bottom
document.addEventListener('DOMContentLoaded', init);
```

#### Performance
- Use `passive: true` for scroll/resize
- `requestAnimationFrame` for visual updates
- `IntersectionObserver` for scroll-based triggers
- Debounce/throttle frequent events
- Clean up observers/timeouts

#### Error Handling
```javascript
try {
  await navigator.clipboard.writeText(text);
} catch {
  // Fallback
  fallbackCopy(text);
}
```

---

## Testing Checklist

### Before Committing

- [ ] `pnpm dev` - No console errors
- [ ] `pnpm build` - Build succeeds
- [ ] `pnpm preview` - Production build works
- [ ] **Responsive**: Test mobile (375px), tablet (768px), desktop (1440px)
- [ ] **Themes**: Test light and dark mode
- [ ] **Languages**: Test EN and ES
- [ ] **Navigation**: All anchor links work
- [ ] **Forms/Interactions**: Copy email, filters, toggles work
- [ ] **Images**: Load correctly, lazy loading works
- [ ] **PDFs**: Resume links accessible
- [ ] **External Links**: Open in new tab, `noopener noreferrer`
- [ ] **Accessibility**: Tab navigation, focus visible, screen reader labels

### Browser Testing

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ |
| Firefox | Latest | ✅ |
| Safari | Latest | ✅ |
| Edge | Latest | ✅ |
| Mobile Safari | Latest | ✅ |
| Chrome Mobile | Latest | ✅ |

---

## Common Tasks

### Update Profile Image

1. Replace `public/img/me.webp` with new WebP image
2. Recommended: 384x536px, WebP format
3. Run `pnpm dev` to verify

### Update Resume PDFs

1. Replace files in `public/files/`:
   - `Curriculum_Alejandro_Vaquero_Toba_EN.pdf`
   - `Curriculum_Alejandro_Vaquero_Toba_ES.pdf`
2. Verify links in Hero component

### Change Brand Color

1. Update `global.css` `@theme` block:
```css
@theme {
  --color-brand-500: #newcolor;
  --color-brand-600: #darker;
  /* ... full scale ... */
}
```
2. Update any hardcoded brand colors in components
3. Test all components in both themes

### Add New Font

1. Add `@font-face` declarations to `src/fonts/google-font.css`
2. Update `global.css`:
```css
@theme {
  --font-new: 'Font Name', fallback;
}
```
3. Use in components: `font-new`

### Add New Section

1. Create `src/components/NewSection.astro`
2. Add data to `portfolio.ts` if needed
3. Add translations to `i18n.ts` and `portfolio-i18n.ts`
4. Import and add to `src/pages/index.astro`
5. Add navigation link in `Header.astro`
6. Add scroll animation class
7. Test thoroughly

---

## Debugging

### Astro Dev Tools

```bash
# Check for errors
pnpm astro check

# Analyze bundle
pnpm astro build --analyze

# Debug hydration
# Add ?astro-island-debug to URL
```

### Browser DevTools

- **Console**: Check for JS errors
- **Network**: Verify asset loading
- **Elements**: Inspect Tailwind classes
- **Application**: Check localStorage (theme, lang)
- **Lighthouse**: Performance, accessibility audit

### Common Issues

| Issue | Solution |
|-------|----------|
| Styles not updating | Restart dev server, check Tailwind class spelling |
| i18n not working | Verify key exists in both languages, check `data-i18n` attribute |
| Dark mode flash | Ensure inline script in Layout runs first |
| Images not loading | Check `public/` path, verify Astro Image import |
| Build fails | Run `pnpm astro check` for TypeScript errors |

---

## Performance Profiling

### Metrics to Monitor

- **LCP**: Largest Contentful Profile (Hero image)
- **CLS**: Cumulative Layout Shift (font loading, images)
- **FID**: First Input Delay (JS hydration)
- **TTFB**: Time to First Byte (static hosting)

### Optimization Checklist

- [ ] Images: WebP, responsive sizes, lazy loading
- [ ] Fonts: `font-display: swap`, preload critical
- [ ] CSS: Critical inlined, non-critical deferred
- [ ] JS: Minimal, code-split, deferred
- [ ] Caching: Static assets hashed, long-term cache
- [ ] Compression: Gzip/Brotli (handled by hosting)

---

## Git Workflow

### Branch Strategy

```
main (production)
  ↑
feature/* (new features)
  ↑
fix/* (bug fixes)
  ↑
content/* (content updates)
```

### Commit Messages

```
type(scope): description

feat(projects): add new open source project
fix(header): mobile menu close on link click
content(experience): update current role achievements
style(skills): adjust card hover animation
docs(readme): update deployment instructions
```

### Pull Requests

- Small, focused changes
- Description of changes
- Screenshots for UI changes
- All checks passing

---

## Dependencies

### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| astro | ^7.1.5 | Framework |
| @astrojs/sitemap | ^3.7.8 | SEO sitemap |
| @fortawesome/fontawesome-free | ^7.3.1 | Icons |
| @tailwindcss/vite | ^4.3.5 | Tailwind Vite plugin |
| tailwindcss | ^4.3.5 | Styling |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| @types/node | ^26.1.2 | Node types |
| autoprefixer | ^10.5.4 | CSS prefixes |
| postcss | ^8.5.25 | CSS processing |

### Updating Dependencies

```bash
# Check outdated
pnpm outdated

# Update (careful with major versions)
pnpm update

# Update specific
pnpm add astro@latest
```

---

## Troubleshooting Guide

### Dev Server Won't Start

```bash
# Clear cache
rm -rf node_modules .astro pnpm-lock.yaml
pnpm install
pnpm dev
```

### TypeScript Errors

```bash
# Full type check
pnpm astro check

# Common fixes:
# - Add missing imports
# - Fix type mismatches in data files
# - Update env.d.ts if needed
```

### Styles Not Applied

1. Check class spelling in component
2. Verify `global.css` imported in Layout
3. Check Tailwind config in `global.css`
4. Restart dev server

### i18n Missing Translations

1. Check key exists in both `en` and `es` objects
2. Verify exact key match (case-sensitive)
3. Check `data-i18n` vs `data-i18n-html` usage
4. Verify `applyLanguage` function in main.js

### Build Fails on GitHub Actions

1. Check Node version matches (22.x)
2. Verify `pnpm install --frozen-lockfile`
3. Check for TypeScript errors locally first
4. Verify `base` path in astro.config.mjs

---

## Resources

### Documentation Links

- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [GitHub Pages Docs](https://docs.github.com/en/pages)

### Design References

- [FontAwesome Icons](https://fontawesome.com/icons)
- [Google Fonts](https://fonts.google.com)
- [Tailwind Color Palette](https://tailwindcss.com/docs/customizing-colors)

### Tools

- [Astro CLI](https://docs.astro.build/en/reference/cli-reference/)
- [pnpm](https://pnpm.io/)
- [VS Code](https://code.visualstudio.com/)