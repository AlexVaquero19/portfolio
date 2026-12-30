# Data Structure Documentation

## Overview

The portfolio uses a **centralized data architecture** where all content is defined in TypeScript files under `src/data/`. This approach provides type safety, easy maintenance, and seamless i18n integration.

## Data Files

| File | Purpose | Exports |
|------|---------|---------|
| `portfolio.ts` | Main content data | `personalInfo`, `about`, `experience`, `education`, `courses`, `skills`, `tools`, `interests`, `projects`, `yearsOfExperience`, `stats` |
| `portfolio-i18n.ts` | HTML/content translations | `htmlTranslations`, `contentTranslations` |
| `i18n.ts` | UI string translations | `translations` |

---

## Core Data Structures

### Personal Information

```typescript
// src/data/portfolio.ts
export const personalInfo = {
  name: "Alejandro Vaquero Toba",
  title: "Software Developer",
  email: "vaquero.alejandro19@gmail.com",
  location: "Madrid, Spain",
  birthDate: "19/04/1999",
  github: "https://github.com/AlexVaquero19",
  linkedin: "https://www.linkedin.com/in/alexvaquero19/",
  portfolio: "https://alexvaquero19.github.io/portfolio/",
};
```

**Usage**: Header, Hero, Footer, Projects (GitHub link)

---

### About Section

```typescript
export const about = {
  tagline: "Crafting Robust with .NET",
  description: "I'm a Software Developer with 4+ years...",
  story: [
    "I fell in love with programming during my vocational training...",
    "What drives me? The challenge of taking messy, real-world requirements...",
    "I specialize in the <strong>.NET ecosystem</strong>...",
    "Beyond code, I'm passionate about <strong>continuous learning</strong>..."
  ],
  expertise: [
    {
      icon: "fas fa-rocket",
      title: "Full-Stack .NET Development",
      description: "Building robust web applications with Blazor, ASP.NET...",
      color: "from-brand-500/10 to-cyan-500/10",
      borderColor: "border-brand-500/20",
      bgColor: "bg-brand-500"
    },
    // ... 3 more expertise areas
  ]
};
```

**Usage**: Hero (tagline, description), About (story, expertise)

---

### Experience (Professional Timeline)

```typescript
export const experience = [
  {
    position: "C# .NET Programmer",
    company: "Airbus Crisa",
    period: "January 2025 - Present",
    location: "Madrid",
    current: true,
    achievements: [
      "Building <strong>modern web applications with Blazor and .NET 8</strong>...",
      "Implementing <strong>MudBlazor and Radzen component libraries</strong>...",
      // ... more achievements
    ],
    technologies: ["Blazor", ".NET 8", "SQL Server", "MudBlazor"],
    icon: "fa-solid fa-satellite",
    iconColor: "text-brand-500"
  },
  // ... 3 more positions
];
```

**Fields**:
- `position`: Job title
- `company`: Employer name
- `period`: Employment duration
- `location`: Work location
- `current`: Boolean for current role (shows "CURRENT" badge)
- `achievements`: Array of HTML strings with `<strong>` highlights
- `technologies`: Tech stack tags
- `icon`: FontAwesome icon class
- `iconColor`: Tailwind text color class

**Usage**: Experience component (timeline)

---

### Education & Certifications

```typescript
export const education = [
  {
    degree: "Web Application Development",
    institution: "IES Domenico Scarlatti",
    type: "Higher Vocational Training (CFGS)",
    year: "2021",
    icon: "fas fa-graduation-cap",
    bg: "bg-brand-500",
    gradient: "from-brand-500/5 to-brand-500/5",
    border: "border-brand-500/20"
  },
  // ... 2 more entries
];

export const courses = [
  {
    name: "SQL From Zero",
    platform: "OpenWebinars",
    icon: "fas fa-database",
    text: "text-red-500",
    bg: "bg-red-500/5",
    gradient: "from-brand-500/5 to-red-500/5",
    border: "border-red-500/20"
  },
  // ... 2 more courses
];
```

**Usage**: Education component (degrees + continuous learning)

---

### Skills

```typescript
export const skills = {
  backend: [
    { name: "C# .NET", level: "EXPERT", icon: "fas fa-circle", color: "text-brand-500 dark:text-brand-800" },
    { name: "Blazor", level: "EXPERT", icon: "fas fa-circle", color: "text-brand-500 dark:text-brand-800" },
    // ... more skills
  ],
  frontend: [
    { name: "HTML5", level: "EXPERT", icon: "fab fa-html5", color: "text-orange-500" },
    // ... more skills
  ],
  database: [
    { name: "SQL Server", level: "EXPERT", icon: "fas fa-database", color: "text-red-500" },
    // ... more skills
  ]
};
```

**Skill Levels**: `EXPERT` | `ADVANCED` | `INTERMEDIATE`

**Level Colors** (defined in Skills.astro):
- EXPERT: `bg-brand-500 dark:bg-brand-800`
- ADVANCED: `bg-cyan-700`
- INTERMEDIATE: `bg-slate-600`

**Usage**: Skills component (categorized display)

---

### Development Tools

```typescript
export const tools = [
  {
    name: "Visual Studio",
    icon: "fas fa-code",
    color: "text-purple-500",
    bg: 'bg-purple-500/5',
    gradient: 'from-brand-500/5 to-purple-500/5',
    border: 'border-purple-500/20'
  },
  // ... 3 more tools
];
```

**Usage**: Skills component (Development Environment section)

---

### Personal Interests

```typescript
export const interests = [
  { name: "Video Games", icon: "fas fa-gamepad" },
  { name: "Basketball", icon: "fas fa-basketball-ball" },
  { name: "Photography", icon: "fas fa-camera" },
  { name: "Always Learning", icon: "fa-solid fa-book", italic: true }
];
```

**Usage**: Skills component (Beyond Coding section)

---

### Projects

```typescript
export const projects = [
  {
    title: "Maritime Emergency Data Catalog",
    company: "Spanish Maritime Rescue Services",
    description: "Public data portal providing access to 6+ years...",
    featured: true,
    status: "Production",
    link: "https://datos.salvamentomaritimo.es/Emergencias",
    linkType: "external",
    achievements: [
      "Developed complete SOAP API for emergency data distribution",
      "Created public web interface with multiple export formats...",
      // ... more achievements
    ],
    technologies: ["ASP.NET", "SOAP API", "SQL Server", "Python", "Selenium"],
    mainTech: "ASP.NET"
  },
  // ... 3 more projects
];
```

**Project Status Values**: `Production` | `Open Source` | `Education`

**Status Styling** (defined in Projects.astro):
| Status | Badge Color | Gradient | Border |
|--------|-------------|----------|--------|
| Production | `bg-brand-500` | `from-brand-500/5 to-brand-500/5` | `border-brand-500/20` |
| Open Source | `bg-purple-500` | `from-brand-500/5 to-purple-500/5` | `border-purple-500/20` |
| Education | `bg-blue-500` | `from-brand-500/5 to-blue-500/5` | `border-blue-500/20` |

**Fields**:
- `featured`: Boolean - renders as large card (7/12 columns)
- `wide`: Boolean - renders as wide card (7/12 columns) for non-featured
- `linkType`: `github` | `external` - determines icon

**Usage**: Projects component (filterable grid)

---

### Utility Functions

```typescript
export function getYearsOfExperience(startYear = 2021, startMonth = 8): number {
  const now = new Date();
  let years = now.getFullYear() - startYear;
  if (now.getMonth() < startMonth) {
    years -= 1;
  }
  return Math.max(years, 1);
}

export const yearsOfExperience = getYearsOfExperience();

export const stats = [
  { value: `${yearsOfExperience}+`, label: "Years Experience" }
];
```

**Usage**: Hero (stats counter), Hero description (i18n placeholder `__YEARS__`)

---

## Internationalization (i18n) Data

### UI Translations (`i18n.ts`)

```typescript
export const translations: Record<'en' | 'es', Record<string, string>> = {
  en: {
    'nav.about': 'About',
    'nav.experience': 'Experience',
    // ... all UI strings
  },
  es: {
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    // ... all UI strings
  }
};
```

**Key Categories**:
- Navigation: `nav.*`
- Hero: `hero.*`
- About: `about.*`
- Experience: `experience.*`
- Education: `education.*`
- Skills: `skills.*`
- Projects: `projects.*`
- Footer: `footer.*`

**Usage**: `data-i18n` attributes in components

---

### HTML Content Translations (`portfolio-i18n.ts`)

```typescript
export const htmlTranslations: Record<'en' | 'es', Record<string, string>> = {
  en: {
    'hero.description': 'I\'m a Software Developer with <strong>__YEARS__+ years</strong>...',
    'about.story.0': 'I fell in love with programming...',
    // ... HTML content with <strong> tags
  },
  es: { ... }
};

export const contentTranslations: Record<'en' | 'es', Record<string, string>> = {
  en: {
    'about.exp.0.title': 'Full-Stack .NET Development',
    'about.exp.0.desc': 'Building robust web applications...',
    // ... plain text content
  },
  es: { ... }
};
```

**Key Differences**:
- `htmlTranslations`: Contains HTML markup (`<strong>`, etc.), supports `__YEARS__` placeholder
- `contentTranslations`: Plain text, no HTML

**Usage**: 
- `data-i18n-html` → `htmlTranslations`
- `data-i18n` → merged `translations` + `contentTranslations`

---

## Data Flow in Components

### Import Pattern

```astro
---
// Component imports only what it needs
import { personalInfo, about, stats, yearsOfExperience } from '../data/portfolio';
import { experience } from '../data/portfolio';
import { education, courses } from '../data/portfolio';
import { skills, tools, interests } from '../data/portfolio';
import { projects, personalInfo } from '../data/portfolio';
---
```

### Rendering Pattern

```astro
<!-- Direct property access -->
<h1>{personalInfo.name}</h1>

<!-- Array mapping -->
{experience.map((job, index) => (
  <div>{job.position}</div>
))}

<!-- Conditional rendering -->
{job.current && <span>CURRENT</span>}

<!-- Nested mapping -->
{job.achievements.map((achievement, achIndex) => (
  <li>{achievement}</li>
))}
```

---

## TypeScript Types (Implicit)

While not explicitly defined, the data follows these implicit interfaces:

```typescript
interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  location: string;
  birthDate: string;
  github: string;
  linkedin: string;
  portfolio: string;
}

interface About {
  tagline: string;
  description: string;
  story: string[];
  expertise: ExpertiseItem[];
}

interface ExpertiseItem {
  icon: string;
  title: string;
  description: string;
  color: string;
  borderColor: string;
  bgColor: string;
}

interface ExperienceItem {
  position: string;
  company: string;
  period: string;
  location: string;
  current: boolean;
  achievements: string[];
  technologies: string[];
  icon: string;
  iconColor: string;
}

interface EducationItem {
  degree: string;
  institution: string;
  type: string;
  year: string;
  icon: string;
  bg: string;
  gradient: string;
  border: string;
}

interface CourseItem {
  name: string;
  platform: string;
  icon: string;
  text: string;
  bg: string;
  gradient: string;
  border: string;
}

interface SkillItem {
  name: string;
  level: 'EXPERT' | 'ADVANCED' | 'INTERMEDIATE';
  icon: string;
  color: string;
}

interface ToolItem {
  name: string;
  icon: string;
  color: string;
  bg: string;
  gradient: string;
  border: string;
}

interface InterestItem {
  name: string;
  icon: string;
  italic?: boolean;
}

interface ProjectItem {
  title: string;
  company?: string;
  description: string;
  featured: boolean;
  status: 'Production' | 'Open Source' | 'Education';
  link: string;
  linkType: 'github' | 'external';
  achievements: string[];
  technologies: string[];
  mainTech?: string;
  wide?: boolean;
}
```

---

## Adding New Content

### Adding a New Project

1. Add entry to `projects` array in `portfolio.ts`
2. Add translations to `portfolio-i18n.ts`:
   - `contentTranslations`: `proj.N.title`, `proj.N.desc`, `proj.N.ach.X`
   - `htmlTranslations`: if achievements need `<strong>` tags
3. Ensure `status` matches one of: `Production`, `Open Source`, `Education`

### Adding a New Skill

1. Add to appropriate category in `skills` object in `portfolio.ts`
2. Add translation keys to `contentTranslations` if needed
3. Choose appropriate `level` and `icon`

### Adding a New Experience Entry

1. Add to `experience` array in `portfolio.ts`
2. Add translations to `contentTranslations`:
   - `exp.N.position`, `exp.N.period`
   - `exp.N.ach.X` for each achievement
3. Set `current: true` for current role (only one)

---

## Data Validation Checklist

- [ ] All `personalInfo` URLs are valid HTTPS
- [ ] `experience` array ordered reverse-chronologically
- [ ] Only one `current: true` in experience
- [ ] `projects` has exactly one `featured: true`
- [ ] All `status` values match defined types
- [ ] All translation keys exist in both `en` and `es`
- [ ] `__YEARS__` placeholder only in `hero.description`
- [ ] FontAwesome icons use correct prefix (`fas`, `fab`, `fa-solid`)
- [ ] Tailwind color classes are valid