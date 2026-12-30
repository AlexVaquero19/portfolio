# Component Documentation

## Overview

The portfolio consists of **9 Astro components** organized in a single-page layout. Each component is a self-contained section with its own styling and minimal client-side JavaScript dependencies.

---

## Component Reference

### 1. Layout.astro
**File**: `src/layouts/Layout.astro`  
**Role**: Root layout wrapper for all pages

#### Props Interface
```typescript
interface Props {
  title?: string;
  description?: string;
}
```

#### Defaults
- `title`: "Alejandro Vaquero Toba | .NET Software Developer - Madrid"
- `description`: "Software Developer specializing in C# .NET with 4+ years building aerospace and logistics solutions. Currently at Airbus Crisa developing Blazor applications."

#### Responsibilities
- HTML document structure (doctype, html, head, body)
- SEO meta tags (title, description, Open Graph, Twitter Cards)
- Favicon and font loading
- Global styles and FontAwesome CSS
- Theme initialization script (prevents flash)
- Scroll progress bar
- Back-to-top button
- Copy toast notification
- Global script loading (`main.js`)

#### Key Features
```astro
<!-- Theme flash prevention (inline script) -->
<script is:inline>
  (() => {
    const theme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (!theme && prefersDark);
    document.documentElement.classList.add('preload');
    document.documentElement.classList.toggle('dark', isDark);
  })();
</script>

<!-- Scroll progress bar -->
<div id="scroll-progress" class="fixed top-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-brand-500 to-cyan-400 z-[120] will-change-transform" style="transform: scaleX(0);"></div>

<!-- Back to top button -->
<button id="back-to-top" aria-label="Back to top" class="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/30 flex items-center justify-center opacity-0 pointer-events-none translate-y-4 transition-all duration-300 hover:scale-110 hover:bg-brand-600 cursor-pointer">
  <i class="fas fa-arrow-up"></i>
</button>

<!-- Copy toast -->
<div id="copy-toast" role="status" aria-live="polite" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[130] px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold shadow-xl opacity-0 pointer-events-none translate-y-4 transition-all duration-300">
  <i class="fas fa-check mr-2 text-brand-400"></i><span data-i18n="toast.copied">Email copied!</span>
</div>
```

#### Slots
- Default slot for page content

---

### 2. Header.astro
**File**: `src/components/Header.astro`  
**Role**: Fixed navigation bar with mobile menu

#### Imports
```astro
import { personalInfo } from '../data/portfolio';
```

#### Structure
```html
<nav class="fixed top-0 w-full z-[100] border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-brand-950/70 backdrop-blur-xl">
  <!-- Logo -->
  <div class="font-display font-bold text-2xl tracking-tighter text-slate-900 dark:text-white">
    ALEJANDRO<span class="text-brand-500">.</span>
  </div>
  
  <!-- Desktop Navigation -->
  <div class="hidden md:flex items-center space-x-10 text-sm font-semibold uppercase tracking-widest">
    <a href="#about" data-i18n="nav.about">About</a>
    <a href="#experience" data-i18n="nav.experience">Experience</a>
    <a href="#education" data-i18n="nav.education">Education</a>
    <a href="#skills" data-i18n="nav.skills">Skills</a>
    <a href="#projects" data-i18n="nav.projects">Projects</a>
  </div>
  
  <!-- Controls -->
  <div class="flex items-center gap-2">
    <button id="lang-toggle" class="h-10 px-3 rounded-full bg-slate-100 dark:bg-slate-800 ...">EN</button>
    <button id="theme-toggle" class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 ...">
      <i id="theme-icon" class="fas fa-sun text-slate-600 dark:text-brand-500"></i>
    </button>
    <button id="menu-open" class="md:hidden w-10 h-10 ...">
      <i class="fas fa-bars"></i>
    </button>
  </div>
</nav>

<!-- Mobile Menu Overlay -->
<div id="mobile-menu" class="fixed inset-0 z-[110] bg-white dark:bg-brand-950 md:hidden flex flex-col p-8">
  <!-- Close button, navigation links, social links -->
</div>
```

#### Client-Side Interactions (handled in `main.js`)
- **Theme Toggle**: Toggles `dark` class on `<html>`, persists to `localStorage`
- **Language Toggle**: Switches EN/ES, persists to `localStorage`
- **Mobile Menu**: Opens/closes overlay, locks body scroll

#### Accessibility
- `aria-label` on all icon buttons
- Semantic `<nav>` element
- Focus-visible styles via global CSS
- Mobile menu uses `z-[110]` for proper layering

---

### 3. Hero.astro
**File**: `src/components/Hero.astro`  
**Role**: Landing section with profile, stats, CTAs

#### Imports
```astro
import { personalInfo, about, stats, yearsOfExperience } from '../data/portfolio';
import { Image } from 'astro:assets';
import ImageFromMe from '../../public/img/me.webp';
```

#### Structure
```html
<section class="max-w-10/12 mx-auto px-6 mb-32">
  <div class="flex flex-col md:flex-row items-center gap-16">
    <!-- Text Content -->
    <div class="flex-1 space-y-8">
      <h1 class="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white">
        <span data-i18n="hero.tagline1">{about.tagline.split('with .NET')[0]}</span><br />
        <span class="text-gradient" data-i18n="hero.tagline2">Enterprise Solutions</span><br />
        <span data-i18n="hero.tagline3">with .NET</span>
      </h1>
      
      <p class="text-xl text-slate-600 dark:text-slate-400 max-w-4xl leading-relaxed" data-i18n-html="hero.description">
        I'm a Software Developer with <strong class="text-brand-500">{yearsOfExperience}+ years</strong> of experience...
      </p>
      
      <!-- Contact Info -->
      <div class="flex flex-col flex-wrap sm:flex-row gap-3 text-sm items-start sm:items-center">
        <button type="button" data-copy-email={personalInfo.email} class="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-brand-500 transition-colors group cursor-pointer" title="Click to copy email">
          <i class="fas fa-envelope group-hover:scale-[1.2] transition-transform"></i>
          {personalInfo.email}
        </button>
        <span class="hidden sm:block text-slate-300 dark:text-slate-700">•</span>
        <span class="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <i class="fas fa-map-marker-alt"></i>
          {personalInfo.location}
        </span>
      </div>
      
      <!-- Resume CTAs -->
      <div class="flex flex-wrap items-center gap-4 pt-4">
        <a href={`${base}/files/Curriculum_Alejandro_Vaquero_Toba_EN.pdf`} target="_blank" rel="noopener noreferrer" class="px-6 py-4 rounded-full border-2 border-slate-300 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 font-bold transition-all hover:scale-105">
          <i class="fa-solid fa-file-pdf"></i> <span data-i18n="hero.resumeEn">Resume (EN)</span>
        </a>
        <a href={`${base}/files/Curriculum_Alejandro_Vaquero_Toba_ES.pdf`} target="_blank" rel="noopener noreferrer" class="px-6 py-4 rounded-full border-2 border-slate-300 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 font-bold transition-all hover:scale-105">
          <i class="fa-solid fa-file-pdf"></i> <span data-i18n="hero.resumeEs">CV (ES)</span>
        </a>
      </div>
      
      <!-- Social Links -->
      <div class="flex gap-4 pt-2">
        <a href={personalInfo.github} aria-label="Github" target="_blank" rel="noopener noreferrer" class="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center dark:hover:border-brand-500 justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-xl hover:scale-110 hover:border-brand-500">
          <i class="fab fa-github"></i>
        </a>
        <a href={personalInfo.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" class="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 flex items-center dark:hover:border-brand-500 justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-xl hover:scale-110 hover:border-brand-500">
          <i class="fab fa-linkedin-in"></i>
        </a>
      </div>
    </div>
    
    <!-- Profile Image + Stats -->
    <div class="relative group">
      <div class="absolute -inset-4 bg-gradient-to-r from-brand-500 to-cyan-500 rounded-full opacity-20 group-hover:opacity-30 blur-2xl transition-opacity"></div>
      <Image src={ImageFromMe} format="webp" width={384} height={536} widths={[384, 768]} sizes="(max-width: 768px) 288px, 384px" class="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-2xl" alt={personalInfo.name} fetchpriority="high" loading="eager" />
      
      <div class="text-center p-4 rounded-2xl bg-gradient-to-br from-brand-500/10 to-brand-500/10 border border-brand-500/20">
        {stats.map((stat) => (
          <div class="text-4xl md:text-5xl font-bold text-brand-500 mb-2 stat-number">{stat.value}</div>
          <div class="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider" data-i18n="hero.yearsLabel">{stat.label}</div>
        ))}
      </div>
    </div>
  </div>
</section>
```

#### Key Features
- **Astro Image Optimization**: `astro:assets` with WebP, responsive widths, priority loading
- **Animated Stats**: Counter animation via `main.js` IntersectionObserver
- **Copy Email**: Button with `data-copy-email` attribute handled by `main.js`
- **Gradient Text**: `.text-gradient` class with CSS animation
- **Profile Glow**: CSS animation on hover

#### Responsive Behavior
- Mobile: Stacked (text above image)
- Desktop: Side-by-side (text left, image right)
- Image sizes: 288px (mobile), 384px (desktop)

---

### 4. About.astro
**File**: `src/components/About.astro`  
**Role**: Personal story and expertise areas

#### Imports
```astro
import { about } from '../data/portfolio';
```

#### Structure
```html
<section id="about" class="max-w-10/12 mx-auto px-6 mb-32">
  <div class="grid md:grid-cols-2 gap-16 items-start">
    <!-- Story -->
    <div>
      <h2 class="text-4xl md:text-5xl font-display font-bold mb-8 text-slate-900 dark:text-white">
        <span data-i18n="about.title1">About</span> <span class="text-brand-500" data-i18n="about.title2">Me</span>
      </h2>
      <div class="space-y-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
        {about.story.map((paragraph, i) => (
          <p data-i18n-html={`about.story.${i}`} set:html={paragraph} />
        ))}
      </div>
    </div>
    
    <!-- Expertise -->
    <div class="space-y-6">
      <h3 class="text-2xl font-bold mb-6 text-slate-900 dark:text-white"><span data-i18n="about.best1">What I Do</span> <span class="text-brand-500" data-i18n="about.best2">Best</span></h3>
      
      {about.expertise.map((item, i) => (
        <div class={`p-6 bg-gradient-to-br ${item.color} border ${item.borderColor} rounded-2xl hover:scale-105 transition-transform`}>
          <div class="flex items-center gap-4">
            <div class={`w-12 h-12 rounded-xl ${item.bgColor} flex items-center justify-center text-white text-xl flex-shrink-0`}>
              <i class={item.icon}></i>
            </div>
            <div>
              <h4 class="font-bold text-lg mb-2 text-slate-900 dark:text-white" data-i18n={`about.exp.${i}.title`}>{item.title}</h4>
              <p class="text-slate-600 dark:text-slate-400" data-i18n={`about.exp.${i}.desc`}>{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

#### Key Features
- **HTML Content Rendering**: `set:html` for paragraphs with `<strong>` tags
- **i18n HTML**: `data-i18n-html` for translated HTML content
- **Hover Effects**: `hover:scale-105` on expertise cards
- **Gradient Backgrounds**: Per-item gradient from data

---

### 5. Experience.astro
**File**: `src/components/Experience.astro`  
**Role**: Professional timeline with achievements

#### Imports
```astro
import { experience } from '../data/portfolio';
```

#### Structure
```html
<section id="experience" class="max-w-10/12 mx-auto px-6 mb-32">
  <h2 class="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
    <span data-i18n="experience.title1">Professional</span> <span class="text-brand-500" data-i18n="experience.title2">Journey</span>
  </h2>
  
  <div class="relative">
    <!-- Timeline Line (desktop only) -->
    <div class="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-brand-500 to-cyan-500 opacity-20"></div>
    
    <div class="space-y-12">
      {experience.map((job, index) => (
        <div class={`relative md:grid md:grid-cols-2 md:gap-12 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
          <!-- Left/Right: Job Info -->
          <div class={`flex flex-col ${index % 2 === 1 ? 'md:text-right md:order-2 items-start' : 'items-end'}`}>
            {job.current && (
              <div class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-green-100 dark:bg-green-500/10 border border-green-600 dark:border-green-700 text-green-800 dark:text-green-500 text-xs font-bold uppercase tracking-widest">
                <span class="relative flex h-2 w-2">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span data-i18n="experience.current">CURRENT</span>
              </div>
            )}
            <h3 class="text-2xl font-bold mb-2" data-i18n={`exp.${index}.position`}>{job.position}</h3>
            <p class="text-brand-500 font-bold mb-2">{job.company}</p>
            <p class="text-slate-500 dark:text-slate-400 text-sm mb-4" data-i18n={`exp.${index}.period`}>{job.period} • {job.location}</p>
          </div>
          
          <!-- Right/Left: Details Card -->
          <div class={`relative mt-4 md:mt-0 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
            <!-- Timeline Dot -->
            <div class={`absolute ${index % 2 === 1 ? 'md:left-auto md:right-0 md:translate-x-1/2' : 'left-1/2 md:left-0'} transform -translate-x-1/2 w-4 h-4 bg-brand-500 rounded-full border-4 border-white dark:border-brand-950 z-10 hidden md:block`}></div>
            
            <div class="p-6 bg-gradient-to-br from-brand-500/5 to-brand-500/5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:scale-105 transition-transform">
              <ul class="space-y-3 text-slate-600 dark:text-slate-400">
                {job.achievements.map((achievement, achIndex) => (
                  <li class="flex items-start gap-3">
                    <i class={`${job.icon} ${job.iconColor} mt-1`}></i>
                    <span data-i18n-html={`exp.${index}.ach.${achIndex}`} set:html={achievement.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900 dark:text-white">$1</strong>')} />
                  </li>
                ))}
              </ul>
              <div class="flex flex-wrap gap-2 mt-4">
                {job.technologies.map((tech) => (
                  <span class={`px-3 py-1 bg-gradient-to-br from-brand-200/10 to-cyan-200/10 dark:bg-slate-800 dark:border-0 rounded-full text-xs font-bold border-2 border-brand-500`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

#### Key Features
- **Alternating Layout**: Even/odd items swap sides on desktop
- **Timeline Visual**: Central line with dots (desktop only)
- **Current Badge**: Animated pulse indicator for current role
- **Achievement Highlighting**: Regex replacement for `<strong>` tags
- **Technology Tags**: Styled badges per job
- **Hover Scale**: Card scales on hover

#### Responsive Behavior
- Mobile: Single column, no timeline line
- Desktop: Two-column alternating grid with central timeline

---

### 6. Education.astro
**File**: `src/components/Education.astro`  
**Role**: Degrees, certifications, and courses

#### Imports
```astro
import { education, courses } from '../data/portfolio';
```

#### Structure
```html
<section id="education" class="max-w-10/12 mx-auto px-6 mb-32">
  <h2 class="text-4xl font-display font-bold mb-12 text-center">
    <span data-i18n="education.title1">Education &</span> <span class="text-brand-500" data-i18n="education.title2">Certifications</span>
  </h2>
  
  <!-- Degrees Grid -->
  <div class="grid md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 gap-6">
    {education.map((edu, i) => (
      <div class={`p-6 rounded-2xl border hover:scale-105 transition-transform bg-gradient-to-br ${edu.gradient} ${edu.border}`}>
        <div class={`w-12 h-12 ${edu.bg} rounded-xl flex items-center justify-center text-white text-2xl mb-4`}>
          <i class={edu.icon}></i>
        </div>
        <h3 class="font-bold text-lg mb-2" data-i18n={`edu.${i}.degree`}>{edu.degree}</h3>
        <p class="text-slate-500 dark:text-slate-400 text-sm mb-2" data-i18n={`edu.${i}.type`}>{edu.type}</p>
        <p class="text-brand-500 font-bold text-sm">{edu.institution} • {edu.year}</p>
      </div>
    ))}
  </div>
  
  <!-- Courses -->
  <div class="mt-12">
    <h3 class="text-2xl font-bold mb-6 text-center" data-i18n="education.learning">Continuous Learning</h3>
    <div class="grid md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 gap-4">
      {courses.map((course, i) => (
        <div class={`flex items-center gap-4 p-4 rounded-lg border bg-gradient-to-br ${course.gradient} ${course.border} ${course.bg} hover:scale-105 transition-transform`}>
          <i class={`${course.icon} text-2xl ${course.text}`}></i>
          <div>
            <p class="font-bold cursor-default" data-i18n={`course.${i}.name`}>{course.name}</p>
            <p class="text-sm text-slate-500 dark:text-slate-400 cursor-default">{course.platform}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

#### Key Features
- **Two Sections**: Formal education + continuous learning
- **Responsive Grid**: 3/2/1 columns based on breakpoint
- **Icon Containers**: Colored backgrounds with gradients
- **Hover Effects**: Scale transform on cards

---

### 7. Skills.astro
**File**: `src/components/Skills.astro`  
**Role**: Technical skills, tools, and interests

#### Imports & Local Data
```astro
import { skills, tools, interests } from '../data/portfolio';

const skillCategories = [
  { title: 'Backend & Frameworks', icon: 'fas fa-server', color: 'bg-brand-500', gradient: 'from-brand-500/5 to-cyan-500/5', border: 'border-brand-500/20', skills: skills.backend },
  { title: 'Frontend & UI', icon: 'fas fa-palette', color: 'bg-blue-500', gradient: 'from-blue-500/5 to-purple-500/5', border: 'border-blue-500/20', skills: skills.frontend },
  { title: 'Database & DevOps', icon: 'fas fa-database', color: 'bg-purple-500', gradient: 'from-purple-500/5 to-pink-500/5', border: 'border-purple-500/20', skills: skills.database }
];

const levelColors = {
  'EXPERT': 'bg-brand-500 dark:bg-brand-800',
  'ADVANCED': 'bg-cyan-700',
  'INTERMEDIATE': 'bg-slate-600'
};
```

#### Structure
```html
<section id="skills" class="max-w-10/12 mx-auto px-6 mb-32">
  <h2 class="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
    <span data-i18n="skills.title1">Technical</span> <span class="text-brand-500" data-i18n="skills.title2">Expertise</span>
  </h2>
  
  <!-- Skill Categories -->
  <div class="grid md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 gap-4">
    {skillCategories.map((category, i) => (
      <div class={`p-8 bg-gradient-to-br ${category.gradient} rounded-3xl border ${category.border}`}>
        <div class="flex items-center gap-3 mb-6">
          <div class={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center text-white text-xl`}>
            <i class={category.icon}></i>
          </div>
          <h3 class="text-2xl font-bold cursor-default" data-i18n={`skills.cat.${i}`}>{category.title}</h3>
        </div>
        <div class="space-y-4">
          {category.skills.map((skill) => (
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <i class={`${skill.icon} ${skill.color} text-xs`}></i>
                <span class="font-semibold">{skill.name}</span>
              </div>
              <span class={`text-xs ${levelColors[skill.level]} text-white px-3 py-1 rounded-full font-bold`}>
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
  
  <!-- Development Tools -->
  <div class="mt-12">
    <h3 class="text-2xl font-bold mb-6 text-center" data-i18n="skills.tools">Development Environment</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      {tools.map((tool) => (
        <div class={`flex items-center justify-center gap-3 p-4 rounded-2xl border bg-gradient-to-br ${tool.gradient} ${tool.border} hover:scale-105 transition-transform ${tool.bg}`}>
          <i class={`${tool.icon} text-2xl ${tool.color}`}></i>
          <span class="font-bold cursor-default">{tool.name}</span>
        </div>
      ))}
    </div>
  </div>
  
  <!-- Interests -->
  <div class="mt-12 p-10 rounded-[32px] bg-gradient-to-br from-brand-500/5 to-cyan-500/5 border border-brand-500/20">
    <h3 class="text-3xl font-display font-bold mb-8 text-center">
      <i class="fa-solid fa-heart text-brand-500"></i> <span data-i18n="skills.beyond1">Beyond</span> <span class="text-brand-500" data-i18n="skills.beyond2">Coding</span>
    </h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      {interests.map((interest, i) => (
        <div class={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border from-brand-500/5 to-brand-500/5 hover:scale-105 transition-transform border-brand-500/20 bg-brand-500/5`}>
          <i class={`${interest.icon} text-3xl text-brand-500`}></i>
          <p class={`font-bold cursor-default ${interest.italic ? 'italic' : ''}`} data-i18n={`interests.${i}`}>{interest.name}</p>
        </div>
      ))}
    </div>
  </div>
</section>
```

#### Key Features
- **Three Sub-sections**: Categories, Tools, Interests
- **Skill Level Badges**: Color-coded by proficiency
- **Icon + Name Layout**: Consistent across all sub-sections
- **Hover Effects**: Scale transform on all cards

---

### 8. Projects.astro
**File**: `src/components/Projects.astro`  
**Role**: Filterable project showcase

#### Imports & Local Data
```astro
import { projects, personalInfo } from '../data/portfolio';

const featured = projects.find(p => p.featured);
const others = projects.filter(p => !p.featured);

const statusColors: Record<string, string> = {
  'Production': 'bg-brand-500',
  'Open Source': 'bg-purple-500',
  'Education': 'bg-blue-500'
};

const statusGradientColors: Record<string, string> = {
  'Production': 'from-brand-500/5 to-brand-500/5',
  'Open Source': 'from-brand-500/5 to-purple-500/5',
  'Education': 'from-brand-500/5 to-blue-500/5'
};

const statusBorderColors: Record<string, string> = {
  'Production': 'border-brand-500/20',
  'Open Source': 'border-purple-500/20',
  'Education': 'border-blue-500/20'
};
```

#### Structure
```html
<section id="projects" class="max-w-10/12  mx-auto px-6 mb-12">
  <h2 class="text-4xl md:text-5xl font-display font-bold mb-8 text-center">
    <span data-i18n="projects.title1">Featured</span> <span class="text-brand-500" data-i18n="projects.title2">Projects</span>
  </h2>
  
  <!-- Filter Buttons -->
  <div class="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Filter projects">
    {[
      { id: 'All', key: 'projects.filterAll' },
      { id: 'Production', key: 'projects.filterProduction' },
      { id: 'Open Source', key: 'projects.filterOpenSource' },
      { id: 'Education', key: 'projects.filterEducation' },
    ].map((filter, idx) => (
      <button
        type="button"
        data-project-filter={filter.id}
        data-i18n={filter.key}
        class={`project-filter-btn px-5 py-2 rounded-full text-sm font-bold border transition-all cursor-pointer ${...}`}
      >
        {filter.id}
      </button>
    ))}
  </div>
  
  <!-- Project Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
    <!-- Featured Project (7/12 columns) -->
    {featured && (
      <div data-project-status={featured.status} class="project-card md:col-span-2 lg:col-span-7 group relative bg-gradient-to-br from-brand-500/10 to-cyan-500/10 rounded-[40px] overflow-hidden border-2 border-brand-500/30 hover:border-brand-500 transition-all">
        <!-- Content -->
      </div>
    )}
    
    <!-- Other Projects (5/12 or 7/12 columns) -->
    {others.map((project, i) => (
      <div data-project-status={project.status} class={`project-card group relative rounded-[40px] overflow-hidden border transition-all bg-gradient-to-br ${statusGradientColors[project.status]} ${project.wide ? 'md:col-span-2 lg:col-span-7' : 'lg:col-span-5'} ${statusBorderColors[project.status]}`}>
        <!-- Content -->
      </div>
    ))}
  </div>
  
  <!-- GitHub CTA -->
  <div class="mt-12 text-center">
    <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:scale-105 transition-transform">
      <i class="fab fa-github text-2xl"></i>
      <span data-i18n="projects.viewAll">View All Projects on GitHub</span>
      <i class="fas fa-arrow-right"></i>
    </a>
  </div>
</section>
```

#### Key Features
- **Filter System**: Client-side filtering by status (handled in `main.js`)
- **Featured Project**: Larger card (7/12 columns) with distinct styling
- **Responsive Grid**: CSS Grid with 12-column layout
- **Status-Based Styling**: Colors/gradients per project status
- **Wide Option**: `wide` prop for larger non-featured cards

#### Filter Logic (main.js)
```javascript
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-project-filter');
    // Update button styles
    // Show/hide cards based on data-project-status
  });
});
```

---

### 9. Footer.astro
**File**: `src/components/Footer.astro`  
**Role**: Contact information and copyright

#### Imports
```astro
import { personalInfo } from '../data/portfolio';
```

#### Structure
```html
<footer id="contact" class="bg-white dark:bg-slate-900 py-6 border-t border-slate-200 dark:border-slate-800">
  <div class="max-w-10/12 mx-auto px-6">
    <div class="flex flex-col md:flex-row justify-between items-center gap-4">
      <!-- Brand -->
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-brand-700 dark:bg-brand-800 flex items-center justify-center text-white text-sm font-bold">
          AV
        </div>
        <div>
          <p class="font-bold text-sm text-slate-900 dark:text-white">{personalInfo.name}</p>
          <p class="text-xs text-slate-500 dark:text-slate-400"><span data-i18n="footer.role">Software Developer</span> • {personalInfo.location}</p>
        </div>
      </div>
      
      <!-- Links -->
      <div class="flex items-center gap-6 text-sm">
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" class="text-slate-600 dark:text-slate-400 hover:text-brand-500 dark:hover:text-brand-600 transition-colors font-semibold">
          <i class="fab fa-github mr-2"></i>GitHub
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" class="text-slate-600 dark:text-slate-400 hover:text-brand-500 dark:hover:text-brand-600 transition-colors font-semibold">
          <i class="fab fa-linkedin-in mr-2"></i>LinkedIn
        </a>
        <a href={`mailto:${personalInfo.email}`} class="text-slate-600 dark:text-slate-400 hover:text-brand-500 dark:hover:text-brand-600 transition-colors font-semibold">
          <i class="fas fa-envelope mr-2"></i>Email
        </a>
      </div>
    </div>
    
    <!-- Copyright -->
    <div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
      <p>&copy; {new Date().getFullYear()} {personalInfo.name}</p>
    </div>
  </div>
</footer>
```

#### Key Features
- **Brand Mark**: "AV" initials in brand color circle
- **Contact Links**: GitHub, LinkedIn, Email with icons
- **Dynamic Year**: `new Date().getFullYear()` for copyright
- **i18n**: Role translation via `data-i18n`

---

### 10. 404.astro
**File**: `src/pages/404.astro`  
**Role**: Not found page

#### Structure
```html
<Layout title="404 - Page Not Found | Alejandro Vaquero Toba">
  <main class="min-h-screen flex items-center justify-center px-6">
    <div class="text-center space-y-6 max-w-lg">
      <p class="text-8xl md:text-9xl font-display font-bold text-gradient">404</p>
      <h1 class="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
        Page not found
      </h1>
      <p class="text-slate-600 dark:text-slate-400 text-lg">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div class="pt-4">
        <a href={`${import.meta.env.BASE_URL}/`} class="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-500 text-white font-bold hover:bg-brand-600 transition-all hover:scale-105">
          <i class="fas fa-arrow-left"></i>
          Back to Portfolio
        </a>
      </div>
    </div>
  </main>
</Layout>
```

---

## Component Communication

### Data Flow
```
portfolio.ts (source of truth)
    │
    ├──▶ Components (import & render)
    │
    └──▶ main.js (import for i18n, years calculation)
```

### Shared State (via DOM + localStorage)
| State | Managed By | Components Affected |
|-------|------------|---------------------|
| Theme | `main.js` + Layout inline script | All (via `dark` class on `<html>`) |
| Language | `main.js` | All (via `data-i18n` attributes) |
| Mobile Menu | `main.js` | Header only |
| Scroll Position | `main.js` | Layout (progress bar, back-to-top), Header (shadow) |

### Event Communication
- No custom events between components
- All client-side logic centralized in `main.js`
- Components expose IDs/classes for `main.js` to target

---

## Styling Conventions

### Class Organization
```astro
<!-- Layout classes first -->
<div class="max-w-10/12 mx-auto px-6 mb-32">

<!-- Spacing -->
<section class="mb-32">

<!-- Responsive -->
<div class="grid md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 gap-6">

<!-- State variants -->
<button class="hover:scale-105 transition-transform">
<div class="dark:bg-brand-950">

<!-- Custom utilities -->
<div class="text-gradient">
<div class="glass">
```

### Color Usage
- **Brand**: `brand-500` primary, full scale for gradients
- **Semantic**: `green` (current), `amber` (warning), `blue` (info)
- **Neutral**: `slate` for text/backgrounds
- **Dark Mode**: `dark:` prefix for all colors

### Animation Classes
- `transition-all duration-300` - Standard transitions
- `hover:scale-105` - Card hover
- `hover:scale-110` - Button/icon hover
- `animate-ping` - Current badge pulse
- Custom keyframes in `global.css`

---

## Adding New Components

### Checklist
1. Create `.astro` file in `src/components/`
2. Import required data from `portfolio.ts`
3. Add section ID for navigation (`id="section-name"`)
4. Add navigation link in `Header.astro`
5. Add i18n keys in `i18n.ts` and `portfolio-i18n.ts`
6. Add scroll animation class if needed (`opacity-0 translate-y-10`)
7. Test responsive behavior
8. Test dark/light mode
9. Test both languages

### Template
```astro
---
import { requiredData } from '../data/portfolio';
---

<section id="section-name" class="max-w-10/12 mx-auto px-6 mb-32">
  <h2 class="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
    <span data-i18n="section.title1">Section</span> <span class="text-brand-500" data-i18n="section.title2">Title</span>
  </h2>
  
  <!-- Content -->
</section>