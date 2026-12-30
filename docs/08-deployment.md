# Deployment Guide

## Overview

This portfolio is deployed to **GitHub Pages** using Astro's static site generation. The build output is served directly from the `dist/` directory.

---

## Prerequisites

- **Node.js**: >= 22.12.0 (specified in `package.json` engines)
- **Package Manager**: pnpm (lockfile present) or npm
- **Git**: For version control and deployment
- **GitHub Account**: For GitHub Pages hosting

---

## Local Development

### Initial Setup

```bash
# Clone repository
git clone https://github.com/AlexVaquero19/portfolio.git
cd portfolio

# Install dependencies
pnpm install
# or
npm install
```

### Development Server

```bash
# Start dev server (localhost:4321)
pnpm dev
# or
npm run dev

# Alternative commands
pnpm start    # Same as dev
npm run start # Same as dev
```

**Features**:
- Hot Module Replacement (HMR)
- Live reload on file changes
- TypeScript checking
- Tailwind JIT compilation

### Preview Production Build

```bash
# Build for production
pnpm build
# or
npm run build

# Preview production build locally
pnpm preview
# or
npm run preview
```

**Preview runs on**: `http://localhost:4321` (or next available port)

---

## Build Process

### Build Command

```bash
pnpm build
```

### What Happens During Build

1. **TypeScript Compilation**: Type checking via `astro check`
2. **Astro Compilation**: `.astro` → HTML + JS
3. **Tailwind Processing**: JIT compilation, purge unused styles
4. **Asset Optimization**:
   - Images: WebP conversion, responsive sizes
   - Fonts: CSS inlined, preload hints
   - JS: Minification, code splitting
5. **Sitemap Generation**: `@astrojs/sitemap` integration
6. **Output**: `dist/` directory with static files

### Build Output Structure

```
dist/
├── index.html                 # Main page
├── 404.html                   # 404 page
├── _astro/                    # Hashed assets
│   ├── [hash].js              # Client-side JS modules
│   ├── [hash].css             # Compiled CSS
│   └── [hash].[ext]           # Other assets
├── img/                       # Optimized images
│   └── me.[hash].webp         # Profile image
├── files/                     # Static files (copied from public/)
│   ├── Curriculum_Alejandro_Vaquero_Toba_EN.pdf
│   └── Curriculum_Alejandro_Vaquero_Toba_ES.pdf
├── fonts/
│   └── google-font.css        # Font declarations
└── sitemap-index.xml          # SEO sitemap
```

### Key Build Configuration

**astro.config.mjs**:
```javascript
export default defineConfig({
  integrations: [sitemap()],
  site: 'https://alexvaquero19.github.io',
  base: '/portfolio',           // GitHub Pages subpath
  vite: {
    plugins: [tailwindcss()],
  },
});
```

**Important**: `base: '/portfolio'` ensures all asset paths are prefixed correctly for GitHub Pages deployment at `username.github.io/portfolio/`.

---

## GitHub Pages Deployment

### Automatic Deployment (Recommended)

The repository likely uses **GitHub Actions** for automatic deployment on push to main branch.

#### Workflow File (`.github/workflows/deploy.yml`)

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install --frozen-lockfile
      
      - name: Build
        run: pnpm build
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Manual Deployment

If not using GitHub Actions:

```bash
# Build
pnpm build

# Deploy using gh-pages package (install first: pnpm add -D gh-pages)
npx gh-pages -d dist

# Or manually push dist/ to gh-pages branch
git subtree push --prefix dist origin gh-pages
```

### GitHub Pages Settings

1. Go to **Repository Settings** → **Pages**
2. **Source**: "GitHub Actions" (if using Actions) or "Deploy from a branch"
3. **Branch**: `gh-pages` / `root` (if manual)
4. **Custom Domain**: Optional (configure CNAME if needed)

---

## Environment Variables

### Build-time Variables

| Variable | Source | Usage |
|----------|--------|-------|
| `import.meta.env.BASE_URL` | Astro config `base` | Asset paths, links |
| `import.meta.env.PROD` | Astro | Production checks |
| `import.meta.env.DEV` | Astro | Development checks |

### Runtime Variables

No runtime environment variables needed - fully static site.

---

## Performance Optimization

### Build Optimizations

1. **Static Generation**: All pages pre-rendered
2. **Asset Hashing**: Cache-busting filenames
3. **Code Splitting**: JS loaded per component hydration
4. **CSS Minification**: Tailwind + PostCSS
5. **Image Optimization**: WebP, responsive sizes via `astro:assets`
6. **Font Optimization**: `font-display: swap`, preload

### Runtime Optimizations

1. **No Framework Runtime**: Pure HTML/CSS + minimal JS
2. **Lazy Loading**: Images, IntersectionObserver
3. **Passive Listeners**: Scroll/resize handlers
4. **RequestAnimationFrame**: Smooth animations
5. **Debounced Handlers**: Resize/scroll throttling

---

## Troubleshooting

### Common Build Issues

#### 1. Node Version Mismatch
```bash
# Check version
node --version

# Use nvm to switch
nvm use 22
```

#### 2. Dependency Conflicts
```bash
# Clean install
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

#### 3. TypeScript Errors
```bash
# Run type check
pnpm astro check
```

#### 4. Tailwind Styles Missing
```bash
# Verify global.css import in Layout.astro
import '../styles/global.css';
```

#### 5. Base Path Issues
```bash
# Check astro.config.mjs
base: '/portfolio'  # Must match repository name
```

### Deployment Issues

#### 1. 404 on Refresh
- **Cause**: SPA routing without server
- **Fix**: GitHub Pages serves `404.html` as fallback (configured)

#### 2. Assets Not Loading
- **Cause**: Incorrect `base` path
- **Fix**: Verify `base: '/portfolio'` matches repo name

#### 3. Fonts Not Loading
- **Cause**: CSP blocking Google Fonts
- **Fix**: Fonts self-hosted via CSS `@font-face`

#### 4. Sitemap Wrong URLs
- **Cause**: `site` config incorrect
- **Fix**: Verify `site: 'https://alexvaquero19.github.io'`

---

## CI/CD Pipeline

### Recommended GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI

on: [push, pull_request]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm run lint        # If lint script exists
      - run: pnpm run typecheck   # If typecheck script exists
      - run: pnpm build
```

### Adding Scripts to package.json

```json
{
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro",
    "lint": "eslint src --ext .astro,.ts,.js",
    "typecheck": "astro check",
    "format": "prettier --write src/"
  }
}
```

---

## Monitoring & Analytics

### Current Setup
- No analytics tracking (privacy-focused)
- GitHub Pages provides basic traffic stats

### Adding Analytics (Optional)

```astro
<!-- In Layout.astro head -->
<script defer data-domain="alexvaquero19.github.io" src="https://plausible.io/js/script.js"></script>
```

Or Google Analytics:
```astro
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Security Considerations

### Headers (via GitHub Pages)
GitHub Pages automatically sets:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`

### Content Security Policy
Inline scripts allowed for:
- Astro hydration scripts
- Theme initialization (prevents flash)
- `is:inline` scripts in components

### External Resources
- Fonts: Self-hosted via CSS (no external requests)
- Icons: FontAwesome CSS bundled
- Images: Local, optimized
- Links: `rel="noopener noreferrer"` on external links

---

## Rollback Procedure

### Via GitHub Actions
1. Go to **Actions** tab
2. Find previous successful deployment
3. Click **Re-run jobs**

### Via Git
```bash
# Revert to previous commit
git revert HEAD
git push origin main

# Or reset and force push (careful!)
git reset --hard <commit-hash>
git push origin main --force
```

---

## Checklist for New Deployments

- [ ] All changes committed and pushed
- [ ] Build passes locally (`pnpm build`)
- [ ] Preview looks correct (`pnpm preview`)
- [ ] No TypeScript errors (`pnpm astro check`)
- [ ] No console errors in preview
- [ ] Responsive design verified
- [ ] Dark/light mode works
- [ ] Language toggle works
- [ ] All links functional
- [ ] Images load correctly
- [ ] PDFs accessible
- [ ] GitHub Actions workflow passes
- [ ] Live site verified at https://alexvaquero19.github.io/portfolio/