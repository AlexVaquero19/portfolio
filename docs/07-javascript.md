# JavaScript Documentation

## Overview

The portfolio uses a **single client-side JavaScript module** (`src/scripts/main.js`) that handles all interactive functionality. The script is loaded in the Layout component and runs on every page. It follows modern ES Module patterns and uses vanilla JavaScript with no external dependencies.

---

## Module Structure

```javascript
// src/scripts/main.js
import { translations } from '../data/i18n';
import { htmlTranslations, contentTranslations } from '../data/portfolio-i18n';
import { getYearsOfExperience } from '../data/portfolio';

// 1. Theme Toggle Logic
// 2. Mobile Menu Logic
// 3. Scroll Animations (IntersectionObserver)
// 4. Smooth Scroll for Anchor Links
// 5. Counter Animation for Stats
// 6. Active Navigation Link Highlighting
// 7. Parallax Effect for Hero Section
// 8. Button Ripple Effect
// 9. Lazy Load Images
// 10. Navbar Scroll Effect
// 11. Enhanced Card Hover Effects (3D Tilt)
// 12. Performance Optimization: Debounce
// 13. Initialization
// 14. Scroll Progress Bar & Back to Top Button
// 15. Copy Email with Toast
// 16. Project Filters
// 17. Language Toggle (EN/ES)
```

---

## Feature Details

### 1. Theme Toggle

**Elements**:
- Button: `#theme-toggle`
- Icon: `#theme-icon` (FontAwesome sun/moon)

**Behavior**:
- Toggles `dark` class on `<html>` element
- Persists to `localStorage` (`theme` key)
- Syncs icon (sun ↔ moon)
- Respects system preference on first visit

```javascript
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

function syncIcon() {
    if (document.documentElement.classList.contains('dark')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
}

themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    syncIcon();
});
```

**Initialization** (inline in Layout.astro):
```javascript
(() => {
    const theme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (!theme && prefersDark);
    document.documentElement.classList.add('preload');
    document.documentElement.classList.toggle('dark', isDark);
})();
```

---

### 2. Mobile Menu

**Elements**:
- Open: `#menu-open`
- Close: `#menu-close`
- Overlay: `#mobile-menu`
- Links: `.mobile-link`

**Behavior**:
- Toggles `active` class on overlay
- Locks body scroll (`overflow-hidden`)
- Closes on link click
- Hidden on desktop (`md:hidden`)

```javascript
const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('overflow-hidden');
}

menuOpen.addEventListener('click', toggleMenu);
menuClose.addEventListener('click', toggleMenu);
mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
```

**CSS Transition** (global.css):
```css
#mobile-menu {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform: translateX(100%);
}
#mobile-menu.active {
    transform: translateX(0);
}
```

---

### 3. Scroll Animations (IntersectionObserver)

**Purpose**: Fade-in sections on scroll, trigger counter animations

**Configuration**:
```javascript
const observerOptions = { 
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'  // Trigger 100px before element enters viewport
};
```

**Setup**:
```javascript
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            
            // Trigger counter animation for stats
            if (entry.target.classList.contains('stat-number')) {
                animateCounter(entry.target);
            }
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach((section, index) => {
    section.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-300');
    section.style.transitionDelay = `${index * 50}ms`;
    observer.observe(section);
});
```

**Initial CSS State** (applied via JS):
```css
opacity-0 translate-y-10 transition-all duration-300
```

**Animated State**:
```css
opacity-100 translate-y-0
```

---

### 4. Smooth Scroll for Anchor Links

```javascript
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 100; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
```

---

### 5. Counter Animation for Stats

**Target**: Elements with `.stat-number` class (Hero stats)

```javascript
function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;  // 2 seconds
    const increment = target / (duration / 16);  // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = element.textContent.replace(/\d+/, target);
        }
    };
    
    // Only animate once
    if (!element.classList.contains('animated')) {
        element.classList.add('animated');
        updateCounter();
    }
}

// Auto-detect stat numbers
document.querySelectorAll('section .text-4xl.md\\:text-5xl').forEach(stat => {
    if (/^\d+\+?%?$/.test(stat.textContent.trim())) {
        stat.classList.add('stat-number');
        observer.observe(stat);
    }
});
```

---

### 6. Active Navigation Link Highlighting

**Purpose**: Highlight current section in navigation

```javascript
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function highlightNavigation() {
    let current = '';
    const scrollPos = window.scrollY + 150;  // Offset for header
    const isAtBottom = window.scrollY + document.documentElement.clientHeight >= document.documentElement.scrollHeight - 2;

    if (isAtBottom && sections.length > 0) {
        current = sections[sections.length - 1].getAttribute('id');
    } else {
        sections.forEach(section => {
            if (scrollPos >= section.offsetTop) {
                current = section.getAttribute('id');
            }
        });
    }

    navLinks.forEach(link => {
        link.classList.remove('text-brand-500', 'drop-shadow-[0_0_8px_rgba(76,151,155,0.65)]');
        if (current && link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-brand-500', 'drop-shadow-[0_0_8px_rgba(76,151,155,0.65)]');
        }
    });
}
```

**Highlight Styles**:
- `text-brand-500` - Brand color text
- `drop-shadow-[0_0_8px_rgba(76,151,155,0.65)]` - Glow effect

---

### 7. Parallax Effect

**Target**: Elements with `.parallax` class and `data-speed` attribute

```javascript
function parallaxScroll() {
    const scrolled = window.scrollY;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
}

window.addEventListener('scroll', () => {
    requestAnimationFrame(parallaxScroll);
});
```

**Usage in HTML**:
```html
<div class="parallax" data-speed="0.3">Content</div>
```

---

### 8. Button Ripple Effect

**Target**: Buttons and links with rounded-full class (excluding fixed buttons)

```javascript
document.querySelectorAll('a[class*="rounded-full"], button:not(#back-to-top)').forEach(button => {
    button.classList.add('btn-ripple');
});
```

**CSS** (global.css):
```css
@keyframes ripple {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(4); opacity: 0; }
}

.btn-ripple {
    position: relative;
    overflow: hidden;
}

.btn-ripple::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 10px;
    height: 10px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    transform: translate(-50%, -50%) scale(0);
    pointer-events: none;
}

.btn-ripple:active::after {
    animation: ripple 0.6s ease-out;
}
```

---

### 9. Lazy Load Images

```javascript
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    imageObserver.observe(img);
});
```

**CSS**:
```css
img[loading="lazy"] { opacity: 0; }
img.loaded { opacity: 1; transition: opacity 0.3s ease; }
```

---

### 10. Navbar Scroll Effect

```javascript
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY <= 0) {
        navbar.classList.remove('shadow-lg');
    } else {
        navbar.classList.add('shadow-lg');
    }
});
```

---

### 11. 3D Card Tilt Effect

**Target**: Elements with `.bento-card` or `.card-3d` class

```javascript
document.querySelectorAll('.bento-card, .card-3d').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});
```

---

### 12. Debounce Utility

```javascript
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
```

**Usage**: Scroll/resize handlers

---

### 13. Initialization

```javascript
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('preload');
    highlightNavigation();
});
```

**Note**: `preload` class prevents transitions on initial load (set in Layout inline script)

---

### 14. Scroll Progress Bar & Back to Top

**Elements**:
- Progress: `#scroll-progress`
- Button: `#back-to-top`

```javascript
const scrollProgress = document.getElementById('scroll-progress');
const backToTopBtn = document.getElementById('back-to-top');
let isScrollTicking = false;

function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let progress = docHeight > 0 ? scrollTop / docHeight : 0;

    if (docHeight > 0 && scrollTop >= docHeight - 2) {
        progress = 1;
    }

    progress = Math.min(1, Math.max(0, progress));

    if (scrollProgress) {
        scrollProgress.style.transform = `scaleX(${progress})`;
    }

    if (backToTopBtn) {
        if (scrollTop > 400) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            backToTopBtn.classList.add('opacity-100', 'translate-y-0');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
            backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
        }
    }

    highlightNavigation();
    isScrollTicking = false;
}

function scheduleScrollUI() {
    if (!isScrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        isScrollTicking = true;
    }
}

window.addEventListener('scroll', scheduleScrollUI, { passive: true });
window.addEventListener('resize', scheduleScrollUI, { passive: true });
window.addEventListener('load', updateScrollUI);
updateScrollUI();

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
```

**Performance Notes**:
- `requestAnimationFrame` for smooth updates
- `passive: true` for scroll listeners
- Throttled via `isScrollTicking` flag
- Runs on scroll, resize, and load

---

### 15. Copy Email with Toast

**Target**: Elements with `data-copy-email` attribute

```javascript
const copyToast = document.getElementById('copy-toast');
let toastTimeout;

document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', async () => {
        const email = btn.getAttribute('data-copy-email');
        try {
            await navigator.clipboard.writeText(email);
        } catch {
            // Fallback for older browsers
            const input = document.createElement('input');
            input.value = email;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            input.remove();
        }

        if (copyToast) {
            copyToast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            copyToast.classList.add('opacity-100', 'translate-y-0');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                copyToast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
                copyToast.classList.remove('opacity-100', 'translate-y-0');
            }, 2200);
        }
    });
});
```

**Toast Element** (Layout.astro):
```html
<div id="copy-toast" role="status" aria-live="polite" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[130] px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold shadow-xl opacity-0 pointer-events-none translate-y-4 transition-all duration-300">
  <i class="fas fa-check mr-2 text-brand-400"></i><span data-i18n="toast.copied">Email copied!</span>
</div>
```

---

### 16. Project Filters

**Elements**:
- Buttons: `.project-filter-btn` with `data-project-filter`
- Cards: `.project-card` with `data-project-status`

```javascript
const filterBtns = document.querySelectorAll('.project-filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-project-filter');

        // Update button styles
        filterBtns.forEach(b => {
            b.classList.remove('bg-brand-500', 'text-white', 'border-brand-500');
            b.classList.add('border-slate-300', 'dark:border-slate-700', 'text-slate-600', 'dark:text-slate-400', 'hover:border-brand-500', 'hover:text-brand-500');
        });
        btn.classList.add('bg-brand-500', 'text-white', 'border-brand-500');
        btn.classList.remove('border-slate-300', 'dark:border-slate-700', 'text-slate-600', 'dark:text-slate-400', 'hover:border-brand-500', 'hover:text-brand-500');

        // Filter cards
        projectCards.forEach(card => {
            const status = card.getAttribute('data-project-status');
            if (filter === 'All' || status === filter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});
```

**Filter Values**: `All`, `Production`, `Open Source`, `Education`

---

### 17. Language Toggle

**Element**: `#lang-toggle`

```javascript
const langBtn = document.getElementById('lang-toggle');

function applyLanguage(lang) {
    const dict = { ...(translations[lang] || translations.en), ...(contentTranslations[lang] || contentTranslations.en) };
    const htmlDict = htmlTranslations[lang] || htmlTranslations.en;
    const years = getYearsOfExperience();

    document.documentElement.lang = lang;
    if (langBtn) langBtn.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (htmlDict[key]) el.innerHTML = htmlDict[key].replace(/__YEARS__/g, String(years));
    });
}

const savedLang = localStorage.getItem('lang') || 'en';
applyLanguage(savedLang);

if (langBtn) {
    langBtn.addEventListener('click', () => {
        const nextLang = document.documentElement.lang === 'es' ? 'en' : 'es';
        localStorage.setItem('lang', nextLang);
        applyLanguage(nextLang);
    });
}
```

---

## Event Listeners Summary

| Event | Target | Handler | Passive |
|-------|--------|---------|---------|
| `click` | `#theme-toggle` | Theme toggle | No |
| `click` | `#menu-open` | Toggle menu | No |
| `click` | `#menu-close` | Toggle menu | No |
| `click` | `.mobile-link` | Toggle menu | No |
| `click` | `a[href^="#"]` | Smooth scroll | No |
| `click` | `[data-copy-email]` | Copy email | No |
| `click` | `.project-filter-btn` | Filter projects | No |
| `click` | `#lang-toggle` | Toggle language | No |
| `click` | `#back-to-top` | Scroll to top | No |
| `scroll` | `window` | Parallax, navbar, scroll UI | Yes |
| `scroll` | `window` | Highlight navigation | Yes |
| `resize` | `window` | Scroll UI | Yes |
| `load` | `window` | Scroll UI | No |
| `mousemove` | `.bento-card, .card-3d` | 3D tilt | No |
| `mouseleave` | `.bento-card, .card-3d` | Reset tilt | No |
| `DOMContentLoaded` | `document` | Init | No |

---

## Performance Considerations

### Optimizations Implemented
1. **Passive Scroll Listeners**: `{ passive: true }` for scroll/resize
2. **RequestAnimationFrame**: For parallax and scroll UI updates
3. **Debouncing**: Custom debounce for resize handlers
4. **IntersectionObserver**: For scroll animations and lazy loading
5. **Throttling**: `isScrollTicking` flag prevents duplicate RAF calls
6. **Event Delegation**: Single listeners for repeated patterns
7. **Early Returns**: Guard clauses in handlers

### Memory Management
- Observers disconnected after use (`unobserve`)
- Timeouts cleared before setting new ones
- No global state accumulation
- Event listeners on static elements only

### Bundle Size
- **No external dependencies** (vanilla JS only)
- **Tree-shakeable**: Only used imports from data files
- **Minified** by Astro build process
- **Code-split**: Loaded as module in Layout

---

## Browser APIs Used

| API | Purpose | Fallback |
|-----|---------|----------|
| `localStorage` | Theme/language persistence | Default values |
| `matchMedia` | System preference detection | Default to light/en |
| `IntersectionObserver` | Scroll animations, lazy loading | None (modern browsers) |
| `navigator.clipboard` | Copy email | `document.execCommand('copy')` |
| `requestAnimationFrame` | Smooth animations | Native |
| `classList` | Class manipulation | Native |
| `dataset` | Data attributes | Native |

---

## Debugging Tips

### Console Commands
```javascript
// Check current theme
document.documentElement.classList.contains('dark')

// Check current language
document.documentElement.lang

// Force language
applyLanguage('es')

// Force theme
document.documentElement.classList.toggle('dark')

// Check scroll progress
document.getElementById('scroll-progress').style.transform

// List all observed elements
// (IntersectionObserver doesn't expose this directly)
```

### Common Issues
1. **Theme flash on load**: Check inline script in Layout.astro runs before paint
2. **Language not persisting**: Verify localStorage not blocked
3. **Animations not triggering**: Check IntersectionObserver threshold/rootMargin
4. **Copy not working**: Requires HTTPS or localhost; check clipboard permissions
5. **Mobile menu not closing**: Verify `mobileLinks` selector matches

---

## Extending JavaScript Functionality

### Adding New Interactive Feature

1. **Add element IDs/classes** in component
2. **Add handler function** in main.js
3. **Register event listener** in initialization
4. **Add styles** in global.css if needed
5. **Test** across breakpoints and themes

### Example: Add Dark Mode Toggle Keyboard Shortcut
```javascript
// In main.js
document.addEventListener('keydown', (e) => {
    if (e.key === 'd' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        themeBtn.click();
    }
});
```

### Example: Add Reading Progress Indicator
```javascript
// New element in Layout
<div id="reading-progress" class="fixed top-0 left-0 h-1 w-full bg-brand-500 transform origin-left scale-x-0 z-50"></div>

// In main.js
function updateReadingProgress() {
    const article = document.querySelector('main');
    if (!article) return;
    
    const scrollTop = window.scrollY;
    const articleTop = article.offsetTop;
    const articleHeight = article.offsetHeight;
    const viewportHeight = window.innerHeight;
    
    const progress = Math.min(1, Math.max(0, (scrollTop - articleTop + viewportHeight) / articleHeight));
    document.getElementById('reading-progress').style.transform = `scaleX(${progress})`;
}

window.addEventListener('scroll', () => requestAnimationFrame(updateReadingProgress), { passive: true });