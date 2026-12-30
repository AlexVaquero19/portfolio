# Architecture Documentation

## System Architecture

This portfolio follows a **component-based architecture** using Astro's island pattern for optimal performance. The site is primarily static with selective client-side interactivity.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                                │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │   HTML/CSS   │  │  JavaScript  │  │   Assets/Fonts   │  │
│  │  (Static)    │  │  (Hydrated)  │  │   (Optimized)    │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Astro Build                              │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  Components  │  │    Data      │  │    Styles        │  │
│  │  (.astro)    │  │  (TypeScript)│  │  (Tailwind CSS)  │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Astro Island Pattern

The portfolio uses **partial hydration** - only interactive components load JavaScript:

| Component | Hydration | Reason |
|-----------|-----------|--------|
| Header | `client:visible` | Mobile menu, theme/lang toggles |
| Hero | `client:visible` | Counter animations, copy email |
| Experience | `client:visible` | Scroll animations |
| Skills | `client:visible` | Hover effects |
| Projects | `client:visible` | Filter buttons |
| Layout | `client:load` | Global scripts (scroll, theme) |

### Data Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  portfolio  │────▶│  Components │────▶│   Layout    │
│   .ts       │     │  (.astro)   │     │  (.astro)   │
└─────────────┘     └─────────────┘     └─────────────┘
                           │                    │
                           ▼                    ▼
                    ┌─────────────┐     ┌─────────────┐
                    │  i18n Data  │     │  main.js    │
                    │  (.ts)      │     │  (client)   │
                    └─────────────┘     └─────────────┘
```

## Component Architecture

### Component Hierarchy

```
Layout.astro (Root Layout)
├── Header.astro (Navigation + Mobile Menu)
├── Main Content (Slot)
│   ├── Hero.astro (Profile + Stats)
│   ├── About.astro (Story + Expertise)
│   ├── Experience.astro (Timeline)
│   ├── Education.astro (Degrees + Courses)
│   ├── Skills.astro (Categories + Tools + Interests)
│   ├── Projects.astro (Filterable Grid)
│   └── Footer.astro (Contact Links)
└── Global Scripts (main.js)
```

### Component Responsibilities

| Component | File | Responsibility |
|-----------|------|----------------|
| **Layout** | `src/layouts/Layout.astro` | HTML shell, SEO meta, global styles, fonts, scripts |
| **Header** | `src/components/Header.astro` | Navigation, language toggle, theme toggle, mobile menu |
| **Hero** | `src/components/Hero.astro` | Profile intro, stats counter, resume links, social |
| **About** | `src/components/About.astro` | Personal story, expertise areas |
| **Experience** | `src/components/Experience.astro` | Professional timeline with achievements |
| **Education** | `src/components/Education.astro` | Degrees, certifications, courses |
| **Skills** | `src/components/Skills.astro` | Technical skills, tools, interests |
| **Projects** | `src/components/Projects.astro` | Filterable project showcase |
| **Footer** | `src/components/Footer.astro` | Contact info, copyright |

## Styling Architecture

### Tailwind CSS 4.x Configuration

```css
/* src/styles/global.css */
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
    --font-sans: 'Archivo', sans-serif;
    --font-display: 'DM Serif Display', serif;
    
    --color-brand-500: #4c979b;  /* Primary teal */
    /* ... full brand color scale ... */
}
```

### Design System

#### Color Palette
- **Primary**: Brand teal (`#4c979b`) with full 50-950 scale
- **Neutral**: Slate scale for text/backgrounds
- **Semantic**: Green (success), Amber (warning), Red (error), Blue (info)

#### Typography
- **Display Font**: DM Serif Display (headings, hero text)
- **Body Font**: Archivo (UI, body text, 300-900 weights)

#### Spacing & Sizing
- **Container**: `max-w-10/12` (83.33%) with `mx-auto px-6`
- **Section Spacing**: `mb-32` (8rem) between major sections
- **Border Radius**: `rounded-2xl` to `rounded-[40px]` for cards

#### Effects
- **Glass Morphism**: `.glass` utility with backdrop blur
- **Gradients**: Brand-to-cyan gradients for accents
- **Animations**: `gradient-shift`, `float`, `ripple`, `countUp`

## JavaScript Architecture

### Module Structure

```
src/scripts/main.js
├── Imports (i18n, portfolio data)
├── Theme Management
│   ├── localStorage persistence
│   ├── System preference detection
│   └── Icon synchronization
├── Mobile Menu
│   ├── Toggle handlers
│   ├── Body scroll lock
│   └── Link click handling
├── Scroll Animations
│   ├── IntersectionObserver setup
│   ├── Section fade-in
│   └── Counter animation
├── Navigation Highlighting
│   ├── Scroll position tracking
│   └── Active link styling
├── Parallax Effects
├── Button Ripple Effects
├── Image Lazy Loading
├── Navbar Scroll Shadow
├── 3D Card Tilt Effect
├── Performance Utilities (debounce)
├── Scroll Progress Bar
├── Back-to-Top Button
├── Copy Email with Toast
├── Project Filters
└── Language Toggle (EN/ES)
```

### State Management

| State | Storage | Scope |
|-------|---------|-------|
| Theme | `localStorage` + DOM class | Global |
| Language | `localStorage` + DOM lang | Global |
| Mobile Menu | DOM class | Component |
| Scroll Position | Computed | Global |

### Event Handling Patterns

```javascript
// Passive scroll listeners for performance
window.addEventListener('scroll', scheduleScrollUI, { passive: true });

// RequestAnimationFrame for smooth animations
requestAnimationFrame(parallaxScroll);

// Debounced resize/scroll handlers
function debounce(func, wait = 10) { ... }
```

## Build & Deployment Architecture

### Astro Configuration

```javascript
// astro.config.mjs
export default defineConfig({
  integrations: [sitemap()],
  site: 'https://alexvaquero19.github.io',
  base: '/portfolio',
  vite: {
    plugins: [tailwindcss()],
  },
});
```

### Build Output

```
dist/
├── index.html              # Main page
├── 404.html                # Error page
├── _astro/                 # Hashed assets (JS, CSS)
├── img/                    # Optimized images
├── files/                  # PDF resumes
├── fonts/                  # Font CSS
└── sitemap-index.xml       # SEO sitemap
```

### Deployment Pipeline

1. **Development**: `astro dev` (localhost:4321)
2. **Build**: `astro build` → `dist/`
3. **Preview**: `astro preview` (localhost:4321)
4. **Deploy**: Push to GitHub → GitHub Pages serves `dist/`

## Performance Considerations

### Static Generation
- All pages pre-rendered at build time
- No server-side runtime required
- Optimal for GitHub Pages hosting

### Asset Optimization
- Images: WebP format, responsive sizes, lazy loading
- Fonts: `font-display: swap`, preload critical fonts
- CSS: Tailwind JIT compilation, purged unused styles
- JS: Minified, code-split by component hydration

### Loading Strategy
- Critical CSS inlined
- Non-critical JS deferred
- Fonts preloaded
- Images lazy-loaded with IntersectionObserver

## Accessibility Architecture

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- Landmark elements (nav, main, section, footer)
- ARIA labels on interactive elements

### Keyboard Navigation
- Focus visible outlines
- Logical tab order
- Skip links (implied by structure)

### Screen Reader Support
- `data-i18n` attributes for dynamic content
- `aria-live` for toast notifications
- `role="status"` for announcements

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Security Considerations

- **Content Security Policy**: Inline scripts allowed for Astro hydration
- **External Links**: `rel="noopener noreferrer"` on all external links
- **No User Input**: Static site - no forms, no database, no authentication
- **Dependencies**: Regular updates via `pnpm audit`