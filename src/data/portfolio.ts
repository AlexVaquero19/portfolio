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

export const about = {
  tagline: "Crafting Robust with .NET",
  description: "I'm a Software Developer with 4+ years of experience building mission-critical applications for aerospace and logistics industries. I transform complex requirements into scalable, high-performance solutions.",
  story: [
    "I fell in love with programming during my vocational training, where I discovered the joy of <strong class='text-slate-900 dark:text-white'>solving complex problems with elegant code</strong>.",
    "What drives me? The challenge of taking messy, real-world requirements and transforming them into <strong class='text-slate-900 dark:text-white'>clean, scalable, and maintainable solutions</strong>. I've built emergency management systems for maritime rescue, desktop applications for Airbus aerospace systems, and logistics platforms handling thousands of daily transactions.",
    "I specialize in the <strong class='text-brand-500'>.NET ecosystem</strong> because it offers the perfect balance of power, flexibility, and enterprise reliability. From Blazor web apps to WPF desktop solutions, I leverage modern frameworks to build software that <strong class='text-slate-900 dark:text-white'>actually works under pressure</strong>.",
    "Beyond code, I'm passionate about <strong class='text-slate-900 dark:text-white'>continuous learning</strong>. Technology evolves rapidly, and I make it a priority to stay current with industry trends, best practices, and emerging tools."
  ],
  expertise: [
    {
      icon: "fas fa-rocket",
      title: "Full-Stack .NET Development",
      description: "Building robust web applications with Blazor, ASP.NET, and modern frontend frameworks. From database design to UI/UX.",
      color: "from-brand-500/10 to-cyan-500/10",
      borderColor: "border-brand-500/20",
      bgColor: "bg-brand-500"
    },
    {
      icon: "fas fa-cogs",
      title: "API & Microservices",
      description: "Designing RESTful APIs and SOAP services that power enterprise systems. Clean architecture, optimal performance.",
      color: "from-blue-500/10 to-purple-500/10",
      borderColor: "border-blue-500/20",
      bgColor: "bg-blue-500"
    },
    {
      icon: "fas fa-database",
      title: "Database Architecture",
      description: "SQL Server optimization, complex queries, and data modeling for high-performance applications.",
      color: "from-purple-500/10 to-pink-500/10",
      borderColor: "border-purple-500/20",
      bgColor: "bg-purple-500"
    },
    {
      icon: "fas fa-code-branch",
      title: "Agile & DevOps",
      description: "Working in agile teams with Git workflows, CI/CD pipelines, and modern development practices.",
      color: "from-orange-500/10 to-red-500/10",
      borderColor: "border-orange-500/20",
      bgColor: "bg-orange-500"
    }
  ]
};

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

export const experience = [
  {
    position: "C# .NET Programmer",
    company: "Airbus Crisa",
    period: "January 2025 - Present",
    location: "Madrid",
    current: true,
    achievements: [
      "Building <strong class='text-slate-900 dark:text-white'>modern web applications with Blazor and .NET 8</strong> for internal aerospace systems",
      "Implementing <strong class='text-slate-900 dark:text-white'>MudBlazor and Radzen component libraries</strong> for enhanced UX",
      "Managing and optimizing <strong class='text-slate-900 dark:text-white'>SQL Server databases</strong> for mission-critical applications",
      "Implemented <strong class='text-slate-900 dark:text-white'>unit and integration tests</strong> to ensure software quality",
      "Developed the interface for the <strong class='text-slate-900 dark:text-white'>new corporate intranet </strong> with Blazor and .NET 8 to improve user experience and operational efficiency",
      "Optimized SQL queries and stored procedures to improve application performance and reduce response times"
    ],
    technologies: ["Blazor", ".NET 8", "SQL Server", "MudBlazor"],
    icon: "fa-solid fa-satellite",
    iconColor: "text-brand-500"
  },
  {
    position: "C# .NET Programmer",
    company: "FM Logistic",
    period: "July 2023 - December 2024",
    location: "Toledo",
    current: false,
    achievements: [
      "Maintained internal ASP.NET Framework application <strong class='text-slate-900 dark:text-white'>serving 500+ daily users</strong>",
      "Developed and maintained <strong class='text-slate-900 dark:text-white'>RESTful web services in .NET 6</strong> and .NET Framework",
      "Created custom features for new clients, <strong class='text-slate-900 dark:text-white'>improving operational efficiency by 30%</strong>"
    ],
    technologies: ["ASP.NET", ".NET 6", "Web Services"],
    icon: "fa-solid fa-truck",
    iconColor: "text-amber-500"
  },
  {
    position: "C# .NET Programmer",
    company: "Orbital Critical Systems (Airbus)",
    period: "March 2022 - July 2023",
    location: "Madrid",
    current: false,
    achievements: [
      "Developed <strong class='text-slate-900 dark:text-white'>WPF desktop applications with .NET 6</strong> for aerospace critical systems",
      "Worked in <strong class='text-slate-900 dark:text-white'>Agile methodology</strong> with sprint planning and daily standups",
      "Implemented <strong class='text-slate-900 dark:text-white'>MVVM pattern with Material Design</strong> for intuitive interfaces"
    ],                           
    technologies: ["WPF", ".NET 6", "MVVM", "Agile"],
    icon: "fas fa-rocket",
    iconColor: "text-purple-500"
  },
  {
    position: "C# .NET Programmer",
    company: "GMV",
    period: "September 2021 - March 2022",
    location: "Madrid",
    current: false,
    achievements: [
      "Built <strong class='text-slate-900 dark:text-white'>emergency management system for Spanish maritime rescue</strong> with C# .NET and SQL Server",
      "Created <strong class='text-slate-900 dark:text-white'>Python web scraping scripts</strong> to collect vessel data and images",
      "Developed <strong class='text-slate-900 dark:text-white'>public-facing web portal</strong> with SOAP API for emergency data access"
    ],
    technologies: ["C# .NET", "Python", "SQL Server", "SOAP"],
    icon: "fas fa-anchor",
    iconColor: "text-blue-500"
  }
];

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
  {
    degree: "English B2-C1 Certificate",
    institution: "Language Official School",
    type: "Professional Working Proficiency",
    year: "2021",
    icon: "fas fa-language",
    bg: "bg-blue-500",
    gradient: "from-brand-500/5 to-blue-500/5",
    border: "border-blue-500/20"
  },
  {
    degree: "Network & Microcomputer Systems",
    institution: "Centro Hease Villaverde",
    type: "Medium Vocational Training (CFGM)",
    year: "2018",
    icon: "fas fa-network-wired",
    bg: "bg-purple-500",
    gradient: "from-brand-500/5 to-purple-500/5",
    border: "border-purple-500/20"
  }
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
  {
    name: "HTML5, CSS3 & JavaScript",
    platform: "Udemy",
    icon: "fas fa-code",
    text: "text-orange-500",
    bg: "bg-orange-500/5",
    gradient: "from-brand-500/5 to-orange-500/5",
    border: "border-orange-500/20"
  },
  {
    name: "Python Application Development",
    platform: "Formadores IT",
    icon: "fa-brands fa-python",
    text: "text-green-500",
    bg: "bg-green-500/5",
    gradient: "from-brand-500/5 to-green-500/5",
    border: "border-green-500/20"
  }
];

export const skills = {
  backend: [
    { name: "C# .NET", level: "EXPERT", icon: "fas fa-circle", color: "text-brand-500 dark:text-brand-800" },
    { name: "Blazor", level: "EXPERT", icon: "fas fa-circle", color: "text-brand-500 dark:text-brand-800" },
    { name: "ASP.NET", level: "EXPERT", icon: "fas fa-circle", color: "text-brand-500 dark:text-brand-800" },
    { name: "Python", level: "ADVANCED", icon: "fas fa-circle", color: "text-cyan-700" },
    { name: "Astro", level: "INTERMEDIATE", icon: "fas fa-circle", color: "text-slate-600" },
    { name: "PHP & Symfony", level: "INTERMEDIATE", icon: "fas fa-circle", color: "text-slate-600" }
  ],
  frontend: [
    { name: "HTML5", level: "EXPERT", icon: "fab fa-html5", color: "text-orange-500" },
    { name: "CSS3 & SASS", level: "EXPERT", icon: "fab fa-css3-alt", color: "text-blue-500" },
    { name: "JavaScript", level: "ADVANCED", icon: "fab fa-js", color: "text-yellow-500" },
    { name: "Bootstrap / Tailwind", level: "ADVANCED", icon: "fab fa-bootstrap", color: "text-purple-500" },
    { name: "jQuery", level: "ADVANCED", icon: "fas fa-code", color: "text-cyan-700" },
    { name: "MudBlazor / Radzen", level: "ADVANCED", icon: "fas fa-layer-group", color: "text-brand-500 dark:text-brand-800" }
  ],
  database: [
    { name: "SQL Server", level: "EXPERT", icon: "fas fa-database", color: "text-red-500" },
    { name: "Git", level: "EXPERT", icon: "fab fa-git-alt", color: "text-orange-500" },
    { name: "GitHub", level: "EXPERT", icon: "fab fa-github", color: "text-slate-900 dark:text-white" },
    { name: "REST APIs", level: "EXPERT", icon: "fas fa-network-wired", color: "text-green-500" },
    { name: "MySQL", level: "ADVANCED", icon: "fas fa-database", color: "text-blue-500" },
    { name: "SOAP", level: "ADVANCED", icon: "fas fa-code", color: "text-purple-500" }
  ]
};

export const tools = [
  { name: "Visual Studio", icon: "fas fa-code", color: "text-purple-500", bg: 'bg-purple-500/5', gradient: 'from-brand-500/5 to-purple-500/5', border: 'border-purple-500/20' },
  { name: "VS Code", icon: "fas fa-code", color: "text-blue-500", bg: 'bg-blue-500/5', gradient: 'from-brand-500/5 to-blue-500/5', border: 'border-blue-500/20' },
  { name: "DBeaver", icon: "fas fa-database", color: "text-orange-500", bg: 'bg-orange-500/5', gradient: 'from-brand-500/5 to-orange-500/5', border: 'border-orange-500/20' },
  { name: "Postman", icon: "fas fa-paper-plane", color: "text-amber-500", bg: 'bg-amber-500/5', gradient: 'from-brand-500/5 to-amber-500/5', border: 'border-amber-500/20' }
];

export const interests = [
  { name: "Video Games", icon: "fas fa-gamepad" },
  { name: "Basketball", icon: "fas fa-basketball-ball" },
  { name: "Photography", icon: "fas fa-camera" },
  { name: "Always Learning", icon: "fa-solid fa-book", italic: true }
];

export const projects = [
  {
    title: "Maritime Emergency Data Catalog",
    company: "Spanish Maritime Rescue Services",
    description: "Public data portal providing access to 6+ years of maritime emergency and rescue operations across Spain. Built for Spanish Maritime Rescue Services.",
    featured: true,
    status: "Production",
    link: "https://datos.salvamentomaritimo.es/Emergencias",
    linkType: "external",
    achievements: [
      "Developed complete SOAP API for emergency data distribution",
      "Created public web interface with multiple export formats (CSV, JSON, XML)",
      "Implemented Python web scraping for automated vessel data collection",
      "Optimized performance for fast loading and smooth interactions"
    ],
    technologies: ["ASP.NET", "SOAP API", "SQL Server", "Python", "Selenium"],
    mainTech: "ASP.NET"
  },
  {
    title: "Emergencies & Rescue Operations Dashboard",
    description: "Interactive dashboard for visualizing maritime emergencies and rescue operations data. Built with Astro.",
    featured: false,
    status: "Open Source",
    link: "https://alexVaquero19.github.io/Emergencias-Salvamento-Maritimo",
    linkType: "external",
    achievements: [
      "Responsive design for desktop and mobile",
      "Implemented filtering and search functionality for emergency records",
      "Integrated Leaflet.js for dynamic mapping of emergency locations",
      "Implemented Chart.js for visual representation of emergency statistics",
      "Developed with Astro for a modern, fast, and SEO-friendly web experience"
    ],
    technologies: ["Astro", "Tailwind CSS", "Chart.js", "Leaflet.js"]
  },
  {
    title: "Expenses Monitor",
    description: "A personal finance management application that allows users to track and categorize their expenses. Built with Astro and IndexedDB.",
    featured: false,
    status: "Open Source",
    link: "https://alexvaquero19.github.io/ExpensesMonitor/",
    linkType: "external",
    achievements: [
      "Implemented IndexedDB for offline data storage and retrieval",
      "Designed intuitive UI for easy expense tracking and categorization",
      "Integrated Chart.js for visual representation of expenses over time",
      "Optimized performance for fast loading and smooth interactions"
    ],
    technologies: ["Astro", "JavaScript", "Chart.js", "IndexedDB", "Tailwind CSS"]
  },
  {
    title: "Weather App",
    description: "A simple weather application that fetches and displays current weather information based on user location. Built with Astro and OpenWeatherMap API.",
    featured: false,
    wide: true,
    status: "Open Source",
    link: "https://alexvaquero19.github.io/WeatherApp/",
    linkType: "external",
    achievements: [
      "Implemented geolocation to fetch user location",
      "Integrated OpenWeatherMap API for real-time weather data",
      "Designed responsive UI with Tailwind CSS",
      "Optimized performance for fast loading times"
    ],
    technologies: ["Astro", "JavaScript", "OpenWeatherMap API", "Tailwind CSS", "Chart.js", "Leaflet.js", "Rainviewer"]
  }
];
