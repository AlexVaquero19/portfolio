import { translations } from '../data/i18n';
import { htmlTranslations, contentTranslations } from '../data/portfolio-i18n';
import { getYearsOfExperience } from '../data/portfolio';

// Pre-merge translation dictionaries for performance
const mergedTranslations = {
  en: { ...translations.en, ...contentTranslations.en },
  es: { ...translations.es, ...contentTranslations.es }
};

// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// Mobile Menu Logic
const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Toggle Mobile Menu
function toggleMenu(forceClose = false) {
  const shouldClose = forceClose || mobileMenu.classList.contains('active');
  mobileMenu.classList.toggle('active', !shouldClose);
  document.body.classList.toggle('overflow-hidden', !shouldClose);
  
  if (!shouldClose) {
    // Focus first focusable element when opening
    const firstFocusable = mobileMenu.querySelector('a, button');
    firstFocusable?.focus();
  }
}

menuOpen.addEventListener('click', () => toggleMenu(false));
menuClose.addEventListener('click', () => toggleMenu(true));
mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(true)));

// Close mobile menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
    toggleMenu(true);
  }
});

// Close mobile menu on click outside
mobileMenu.addEventListener('click', (e) => {
  if (e.target === mobileMenu) {
    toggleMenu(true);
  }
});

// Sync Theme Icon on Load
function syncIcon() {
  if (document.documentElement.classList.contains('dark')) {
    themeIcon.classList.replace('fa-moon', 'fa-sun');
  } else {
    themeIcon.classList.replace('fa-sun', 'fa-moon');
  }
}

syncIcon();

// Remove preload class on next frame so transitions only run on user interaction
// This matches the inline script in Layout.astro which adds 'preload' to documentElement
requestAnimationFrame(() => {
  document.documentElement.classList.remove('preload');
});

// Theme Toggle Handler with circular View Transition reveal
themeBtn.addEventListener('click', (event) => {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    syncIcon();
  };

  // Animate icon spin/pop
  if (themeIcon) {
    themeIcon.classList.add('theme-icon-spin');
    setTimeout(() => themeIcon.classList.remove('theme-icon-spin'), 450);
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || prefersReducedMotion) {
    toggleTheme();
    return;
  }

  const rect = themeBtn.getBoundingClientRect();
  const x = event.clientX || rect.left + rect.width / 2;
  const y = event.clientY || rect.top + rect.height / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(toggleTheme);
  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 550,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: '::view-transition-new(root)'
      }
    );
  });
});

// Enhanced Scroll Animations with Intersection Observer
const observerOptions = { 
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('opacity-100', 'translate-y-0');
      entry.target.classList.remove('opacity-0', 'translate-y-10');
      
      // Trigger counter animation for stats
      if (entry.target.hasAttribute('data-stat-number')) {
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

// Observe stat numbers for counter animation
document.querySelectorAll('[data-stat-number]').forEach(stat => {
  observer.observe(stat);
});

// Smooth Scroll for Anchor Links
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
      // Close mobile menu if open
      toggleMenu(true);
    }
  });
});

// Counter Animation for Stats
function animateCounter(element) {
  const target = parseInt(element.textContent.replace(/\D/g, ''));
  const duration = 2000;
  const increment = target / (duration / 16);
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
  
  // Only animate if not already animated
  if (!element.classList.contains('animated')) {
    element.classList.add('animated');
    updateCounter();
  }
}

// Active Navigation Link Highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function highlightNavigation() {
  let current = '';
  const scrollPos = window.scrollY + 150;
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

// Scroll Progress Bar & Back to Top Button
const scrollProgress = document.getElementById('scroll-progress');
const backToTopBtn = document.getElementById('back-to-top');
const navbar = document.querySelector('nav');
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

  // Navbar scroll shadow
  if (navbar) {
    if (scrollTop <= 0) {
      navbar.classList.remove('shadow-lg');
    } else {
      navbar.classList.add('shadow-lg');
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

// Copy Email with Toast
const copyToast = document.getElementById('copy-toast');
let toastTimeout;

document.querySelectorAll('[data-copy-email]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const email = btn.getAttribute('data-copy-email');
    try {
      await navigator.clipboard.writeText(email);
      showCopyToast();
    } catch {
      // Fallback for older browsers - try modern approach first
      try {
        await copyToClipboardFallback(email);
        showCopyToast();
      } catch {
        // Silently fail if clipboard API not available
        console.warn('Clipboard API not available');
      }
    }
  });
});

function copyToClipboardFallback(text) {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      const successful = document.execCommand('copy');
      document.body.removeChild(input);
      if (successful) resolve();
      else reject(new Error('execCommand failed'));
    } catch {
      document.body.removeChild(input);
      reject(new Error('execCommand not supported'));
    }
  });
}

function showCopyToast() {
  if (copyToast) {
    copyToast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
    copyToast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      copyToast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      copyToast.classList.remove('opacity-100', 'translate-y-0');
    }, 2200);
  }
}

// Language Toggle (EN / ES) with localStorage persistence
const langBtn = document.getElementById('lang-toggle');

function applyLanguage(lang) {
  const dict = mergedTranslations[lang] || mergedTranslations.en;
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

// Initialize - highlight navigation on load
// Note: preload class is removed by requestAnimationFrame callback above (matches Layout.astro inline script)
document.addEventListener('DOMContentLoaded', () => {
  highlightNavigation();
});