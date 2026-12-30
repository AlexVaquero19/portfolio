import { translations } from '../data/i18n';
import { htmlTranslations, contentTranslations } from '../data/portfolio-i18n';
import { getYearsOfExperience } from '../data/portfolio';

// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// Mobile Menu Logic
const menuOpen = document.getElementById('menu-open');
const menuClose = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Toggle Mobile Menu
function toggleMenu() {
    mobileMenu.classList.toggle('active');
    document.body.classList.toggle('overflow-hidden');
}

menuOpen.addEventListener('click', toggleMenu);
menuClose.addEventListener('click', toggleMenu);
mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));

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
requestAnimationFrame(() => {
    document.documentElement.classList.remove('preload');
});

// Theme Toggle Handler
themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    syncIcon();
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

// Add stat-number class to stats
document.querySelectorAll('section .text-4xl.md\\:text-5xl').forEach(stat => {
    if (/^\d+\+?%?$/.test(stat.textContent.trim())) {
        stat.classList.add('stat-number');
        observer.observe(stat);
    }
});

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

// Parallax Effect for Hero Section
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

// Add Ripple Effect to Buttons (skip fixed-position buttons like #back-to-top)
document.querySelectorAll('a[class*="rounded-full"], button:not(#back-to-top)').forEach(button => {
    button.classList.add('btn-ripple');
});

// Lazy Load Images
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

// Navbar Scroll Effect
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    if (window.scrollY <= 0) {
        navbar.classList.remove('shadow-lg');
    } else {
        navbar.classList.add('shadow-lg');
    }
});

// Enhanced Card Hover Effects with 3D Tilt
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

// Performance Optimization: Debounce Scroll Events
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

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('preload');
    highlightNavigation();
});

// Scroll Progress Bar & Back to Top Button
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

// Copy Email with Toast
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

// Project Filters
const filterBtns = document.querySelectorAll('.project-filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-project-filter');

        filterBtns.forEach(b => {
            b.classList.remove('bg-brand-500', 'text-white', 'border-brand-500');
            b.classList.add('border-slate-300', 'dark:border-slate-700', 'text-slate-600', 'dark:text-slate-400', 'hover:border-brand-500', 'hover:text-brand-500');
        });
        btn.classList.add('bg-brand-500', 'text-white', 'border-brand-500');
        btn.classList.remove('border-slate-300', 'dark:border-slate-700', 'text-slate-600', 'dark:text-slate-400', 'hover:border-brand-500', 'hover:text-brand-500');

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

// Language Toggle (EN / ES) with localStorage persistence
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