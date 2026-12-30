# Styling & Design System Documentation

## Overview

The portfolio uses **Tailwind CSS 4.x** with a custom design system defined in `src/styles/global.css`. The design emphasizes a modern, professional aesthetic with a teal brand color, dark mode support, and smooth animations.

---

## Tailwind Configuration

### Global CSS (`src/styles/global.css`)

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
    --font-sans: 'Archivo', sans-serif;
    --font-display: 'DM Serif Display', serif;

    --color-brand-50: #f0fdf4;
    --color-brand-100: #dcfce7;
    --color-brand-200: #bbf7d0;
    --color-brand-300: #86efac;
    --color-brand-400: #4ade80;
    --color-brand-500: #4c979b;  /* Primary brand color */
    --color-brand-600: #366a7f;
    --color-brand-700: #2d5a6b;
    --color-brand-800: #1e3a4a;
    --color-brand-900: #0f1d2a;
    --color-brand-950: #020617;

    --animate-gradient-shift: gradient-shift 3s ease infinite;
    --animate-float: float 3s ease-in-out infinite;
    --animate-ripple: ripple 0.6s ease-out;
}
```

### Key Configuration Points

1. **Dark Mode**: Class-based strategy (`@custom-variant dark (&:where(.dark, .dark *))`)
2. **Custom Fonts**: Registered via `@theme` for Tailwind utilities
3. **Brand Color Scale**: Complete 50-950 scale for consistent theming
4. **Custom Animations**: Registered for use with `animate-*` utilities

---

## Design Tokens

### Color Palette

#### Brand Colors (Teal)
| Token | Hex | Usage |
|-------|-----|-------|
| `brand-50` | `#f0fdf4` | Light backgrounds |
| `brand-100` | `#dcfce7` | Subtle accents |
| `brand-200` | `#bbf7d0` | Hover states |
| `brand-300` | `#86efac` | Borders, dividers |
| `brand-400` | `#4ade80` | Secondary actions |
| `brand-500` | `#4c979b` | **Primary brand** |
| `brand-600` | `#366a7f` | Hover primary |
| `brand-700` | `#2d5a6b` | Active primary |
| `brand-800` | `#1e3a4a` | Dark mode surfaces |
| `brand-900` | `#0f1d2a` | Dark mode backgrounds |
| `brand-950` | `#020617` | Darkest surfaces |

#### Semantic Colors
| Purpose | Light Mode | Dark Mode |
|---------|------------|-----------|
| Success | `green-500` | `green-500` |
| Warning | `amber-500` | `amber-500` |
| Error | `red-500` | `red-500` |
| Info | `blue-500` | `blue-500` |

#### Neutral Colors (Slate Scale)
- Text: `slate-900` (light) / `slate-300` (dark)
- Muted Text: `slate-600` (light) / `slate-400` (dark)
- Borders: `slate-200` (light) / `slate-800` (dark)
- Backgrounds: `slate-50` (light) / `brand-950` (dark)

### Typography

#### Font Families
```css
--font-sans: 'Archivo', sans-serif;        /* Body, UI */
--font-display: 'DM Serif Display', serif; /* Headings, hero */
```

#### Font Weights (Archivo)
- 300 (Light)
- 400 (Regular)
- 500 (Medium)
- 600 (Semi-bold)
- 700 (Bold)
- 800 (Extra-bold)
- 900 (Black)

#### Responsive Typography
```css
@media (max-width: 768px) {
    html { font-size: 14px; }
}
@media (max-width: 480px) {
    html { font-size: 13px; }
}
```

### Spacing System

#### Container
```css
max-w-10/12 mx-auto px-6  /* 83.33% width, centered, 1.5rem padding */
```

#### Section Spacing
```css
mb-32  /* 8rem between major sections */
mb-16  /* 4rem between sub-sections */
mb-12  /* 3rem for component groups */
mb-8   /* 2rem for element groups */
mb-6   /* 1.5rem for related elements */
mb-4   /* 1rem for tight groups */
```

#### Component Padding
```css
p-6    /* 1.5rem - standard card padding */
p-8    /* 2rem - large card padding */
p-10   /* 2.5rem - hero/featured padding */
px-5 py-2  /* Button padding */
```

### Border Radius
```css
rounded-full      /* Pills, buttons, avatars */
rounded-xl        /* 0.75rem - standard cards */
rounded-2xl       /* 1rem - large cards */
rounded-3xl       /* 1.5rem - section containers */
rounded-[32px]    /* 2rem - footer/interests */
rounded-[40px]    /* 2.5rem - project cards */
```

### Shadows
```css
shadow-lg                    /* Standard elevation */
shadow-xl                    /* High elevation */
shadow-2xl                   /* Maximum elevation */
shadow-brand-500/30          /* Colored shadow */
shadow-[0_25px_50px_-12px_rgba(76,151,155,0.25)]  /* Custom hover shadow */
```

---

## Custom Utilities

### Glass Morphism
```css
.glass {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.dark .glass {
    background: rgba(15, 23, 42, 0.6);
}
```

### Text Gradient
```css
.text-gradient {
    background: linear-gradient(135deg, #4c979b 0%, #366a7f 50%, #92e3e7 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-size: 200% auto;
    animation: gradient-shift 3s ease infinite;
}
```

### Gradient Borders
```css
.gradient-border {
    position: relative;
    background: linear-gradient(90deg, #4c979b, #92e3e7, #4c979b);
    background-size: 200% auto;
    animation: gradient-border 3s ease infinite;
}
```

---

## Component Styling Patterns

### Card System

#### Base Card
```astro
<div class="p-6 bg-gradient-to-br from-brand-500/5 to-brand-500/5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:scale-105 transition-transform">
```

#### Featured Card
```astro
<div class="bg-gradient-to-br from-brand-500/10 to-cyan-500/10 rounded-[40px] overflow-hidden border-2 border-brand-500/30 hover:border-brand-500 transition-all">
```

#### Bento Card (Enhanced)
```css
.bento-card {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}

.bento-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s;
}

.bento-card:hover::before {
    left: 100%;
}

.bento-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 25px 50px -12px rgba(76, 151, 155, 0.25);
}
```

### Button Styles

#### Primary CTA
```astro
<a class="px-6 py-4 rounded-full border-2 border-slate-300 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 font-bold transition-all hover:scale-105">
```

#### Icon Button
```astro
<button class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer">
```

#### Filter Button (Active/Inactive)
```astro
<button class={`project-filter-btn px-5 py-2 rounded-full text-sm font-bold border transition-all cursor-pointer ${
  isActive
    ? 'bg-brand-500 text-white border-brand-500'
    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-brand-500 hover:text-brand-500'
}`}>
```

### Badge/Tag Styles

#### Status Badge
```astro
<div class={`inline-block px-3 py-1 ${statusColors[status]} text-white rounded-full text-xs font-bold uppercase mb-3`}>
```

#### Technology Tag
```astro
<span class="px-3 py-1 bg-slate-200 dark:bg-slate-800 rounded-full text-xs font-bold hover:scale-[1.1]">
```

#### Skill Level Badge
```astro
<span class={`text-xs ${levelColors[skill.level]} text-white px-3 py-1 rounded-full font-bold`}>
```

### Form Elements
```css
/* Focus styles for accessibility */
a:focus-visible,
button:focus-visible {
    outline: 2px solid #4c979b;
    outline-offset: 4px;
    border-radius: 4px;
}
```

---

## Animations & Transitions

### CSS Keyframes (Defined in global.css)

#### Gradient Shift
```css
@keyframes gradient-shift {
    0%, 100% { background-position: 0% center; }
    50% { background-position: 100% center; }
}
```

#### Float
```css
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
}
```

#### Ripple
```css
@keyframes ripple {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(4); opacity: 0; }
}
```

#### Fade In Up
```css
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
}
```

#### Count Up
```css
@keyframes countUp {
    from { opacity: 0; transform: translateY(20px) scale(0.9); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}
```

#### Pulse Glow
```css
@keyframes pulse-glow {
    0%, 100% { opacity: 0.2; }
    50% { opacity: 0.4; }
}
```

#### Gradient Border
```css
@keyframes gradient-border {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
}
```

### Transition Classes
```css
/* Standard */
transition-all duration-300
transition-colors duration-300
transition-transform duration-300

/* Cubic bezier */
transition-all 0.4s cubic-bezier(0.4, 0, 0.2, 1)

/* Theme transitions */
@layer base {
    html, body, nav, footer {
        transition-property: background-color, border-color, color;
        transition-duration: 0.25s;
        transition-timing-function: ease;
    }
}

/* Prevent transitions on load */
.preload * {
    transition: none !important;
}
```

### Scroll Animations (JavaScript-driven)
```javascript
// IntersectionObserver in main.js
const observerOptions = { 
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

section.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-300');
section.style.transitionDelay = `${index * 50}ms`;

// On intersect:
entry.target.classList.add('opacity-100', 'translate-y-0');
entry.target.classList.remove('opacity-0', 'translate-y-10');
```

---

## Dark Mode Implementation

### Strategy
- **Class-based**: `.dark` class on `<html>` element
- **Persistence**: `localStorage` + system preference detection
- **No Flash**: Inline script in Layout runs before paint

### Color Mapping
| Light Mode | Dark Mode |
|------------|-----------|
| `bg-white` | `dark:bg-brand-950` |
| `bg-slate-50` | `dark:bg-brand-900` |
| `text-slate-900` | `dark:text-white` |
| `text-slate-600` | `dark:text-slate-400` |
| `border-slate-200` | `dark:border-slate-800` |
| `bg-slate-100` | `dark:bg-slate-800` |

### Theme Toggle Logic
```javascript
// Inline script (Layout.astro) - runs immediately
const theme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const isDark = theme === 'dark' || (!theme && prefersDark);
document.documentElement.classList.toggle('dark', isDark);

// Click handler (main.js)
themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    syncIcon();
});
```

---

## Responsive Design

### Breakpoints (Tailwind Default)
| Breakpoint | Class Prefix | Min Width |
|------------|--------------|-----------|
| Mobile | (none) | 0px |
| Small | `sm:` | 640px |
| Medium | `md:` | 768px |
| Large | `lg:` | 1024px |
| XL | `xl:` | 1280px |
| 2XL | `2xl:` | 1536px |

### Common Responsive Patterns

#### Grid Layouts
```astro
<!-- 3/2/1 columns -->
<div class="grid md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 gap-6">

<!-- 12-column project grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
  <div class="md:col-span-2 lg:col-span-7">Featured</div>
  <div class="lg:col-span-5">Regular</div>
  <div class="md:col-span-2 lg:col-span-7">Wide</div>
</div>
```

#### Flexbox Direction
```astro
<div class="flex flex-col md:flex-row items-center gap-16">
```

#### Text Sizing
```astro
<h1 class="text-5xl md:text-7xl font-display font-bold">
<h2 class="text-4xl md:text-5xl font-display font-bold">
```

#### Visibility
```astro
<div class="hidden md:block">Desktop only</div>
<div class="md:hidden">Mobile only</div>
```

#### Spacing
```astro
<section class="mb-32">  /* Consistent across breakpoints */
<div class="p-6 md:p-8">  /* Increased padding on desktop */
```

---

## Accessibility Styling

### Focus Management
```css
a:focus-visible,
button:focus-visible {
    outline: 2px solid #4c979b;
    outline-offset: 4px;
    border-radius: 4px;
}
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

### High Contrast Support
- Semantic color usage ensures contrast ratios
- Brand color `#4c979b` meets WCAG AA on white/black
- Dark mode backgrounds use `brand-950` for maximum contrast

### Print Styles
```css
@media print {
    .no-print { display: none !important; }
    body { background: white; color: black; }
    a { text-decoration: underline; color: black; }
}
```

---

## Custom Scrollbar

```css
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #f1f5f9; }
.dark ::-webkit-scrollbar-track { background: #020617; }
::-webkit-scrollbar-thumb { 
    background: linear-gradient(180deg, #4c979b, #366a7f); 
    border-radius: 3px; 
}
::-webkit-scrollbar-thumb:hover { 
    background: linear-gradient(180deg, #366a7f, #4c979b); 
}
```

---

## Selection Styling

```css
::selection {
    background-color: #4c979b;
    color: white;
}
::-moz-selection {
    background-color: #4c979b;
    color: white;
}
```

---

## Image Optimization

### Astro Image Component
```astro
<Image 
  src={ImageFromMe} 
  format="webp" 
  width={384} 
  height={536} 
  widths={[384, 768]} 
  sizes="(max-width: 768px) 288px, 384px" 
  class="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-2xl" 
  alt={personalInfo.name} 
  fetchpriority="high" 
  loading="eager" 
/>
```

### Lazy Loading (CSS + JS)
```css
img[loading="lazy"] { opacity: 0; }
img.loaded { opacity: 1; transition: opacity 0.3s ease; }
```

---

## Font Loading

### Google Fonts (src/fonts/google-font.css)
- **Archivo**: 300-900 weights, `font-display: swap`
- **DM Serif Display**: 400 weight, normal + italic, `font-display: swap`
- Multiple `@font-face` declarations for unicode ranges
- Preloaded via `<link rel="preload">` in Layout (implied)

---

## Performance Optimizations

### CSS
- Tailwind JIT: Only used utilities in output
- Custom properties for theming (no runtime calculation)
- Layered `@layer base` for theme transitions

### Animations
- `will-change-transform` on scroll progress bar
- `transform`/`opacity` only for 60fps animations
- `requestAnimationFrame` for scroll handlers
- Passive event listeners: `{ passive: true }`

### Critical CSS
- Global styles imported in Layout (inlined by Astro)
- Font CSS imported in Layout
- No render-blocking external stylesheets

---

## Extending the Design System

### Adding New Colors
```css
@theme {
  --color-custom-500: #hexvalue;
  --color-custom-600: #hexvalue;
}
```
Usage: `bg-custom-500`, `text-custom-600`, `border-custom-500`

### Adding New Animations
```css
@theme {
  --animate-custom: custom-name 1s ease;
}

@keyframes custom-name {
  from { ... }
  to { ... }
}
```
Usage: `animate-custom`

### Adding New Utilities
```css
@utility custom-pattern {
  /* CSS rules */
}
```
Usage: `custom-pattern`

---

## Browser Support

- **Modern Browsers**: Full support (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **CSS Features Used**:
  - Custom Properties (CSS Variables)
  - `backdrop-filter` (glass morphism)
  - `background-clip: text` (gradient text)
  - `font-display: swap`
  - `prefers-reduced-motion`
  - `prefers-color-scheme`
  - Logical properties (minimal)
- **Polyfills**: None required for target browsers