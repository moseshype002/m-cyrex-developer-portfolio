/**
 * CENTRAL PORTFOLIO CONFIGURATION
 * =================================
 * Edit this single file to update almost all personal information on the website.
 * After changing values here, restart the dev server (or rebuild) to see updates.
 */

export const portfolio = {
  // ─────────────────────────────────────────────
  // PERSONAL IDENTITY
  // ─────────────────────────────────────────────
 name: "Moses Onoja Benjamin",
title: "Full-Stack Software Developer",
tagline: "Building Modern Web Applications and Digital Solutions.",
  shortIntro:
  "I'm a Full-Stack Software Developer specializing in React, JavaScript, Node.js, Express.js and MongoDB. I build responsive web applications, business management systems and practical digital solutions.",

  // Availability status shown in the Hero
  availability: {
    status: "available", // "available" | "busy" | "not-looking"
    text: "Available for new opportunities",
  },

  // ─────────────────────────────────────────────
  // CONTACT & SOCIAL
  // ─────────────────────────────────────────────
  email: "mosesbenjamin1985@gmail.com",
  phone: "+2348112608579",
  whatsapp: "https://wa.me/2348112608579", // replace with full international number without +
  linkedin: "https://www.linkedin.com/in/moses-onoja-web-solutions",
  github: "https://github.com/yourusername",
  twitter: "", // optional
  website: "", // optional personal site

  // ─────────────────────────────────────────────
  // ABOUT
  // ─────────────────────────────────────────────
  about: {
  paragraphs: [
    "I am Moses Onoja Benjamin, a Full-Stack Software Developer focused on building modern web applications and practical digital solutions. I work with technologies such as JavaScript, React, Node.js, Express.js and MongoDB to develop applications that address real-world business needs.",

    "I enjoy working across both frontend and backend development, from creating responsive user interfaces to building REST APIs, integrating databases and implementing application functionality. I also work with third-party APIs to connect applications with external services.",

    "My development experience includes business management platforms, web applications, dashboards and digital services. I value clean code, problem-solving, continuous learning and building software that is useful, reliable and easy to maintain."
  ],
},

  // ─────────────────────────────────────────────
  // TECHNICAL SKILLS
  // ─────────────────────────────────────────────
  skills: {
    frontend: [
      { name: "HTML5", icon: "Code2" },
      { name: "CSS3", icon: "Palette" },
      { name: "JavaScript", icon: "Braces" },
      { name: "React", icon: "Atom" },
      { name: "Responsive Web Design", icon: "Smartphone" },
    ],
    backend: [
      { name: "Node.js", icon: "Server" },
      { name: "Express.js", icon: "Network" },
      { name: "REST APIs", icon: "Webhook" },
    ],
    database: [
      { name: "MongoDB", icon: "Database" },
    ],
    tools: [
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "FolderGit2" },
      { name: "Visual Studio Code", icon: "Code" },
      { name: "AI-assisted development tools", icon: "Sparkles" },
    ],
    additional: [
      { name: "Graphic Design", icon: "PenTool" },
      { name: "Video Editing", icon: "Clapperboard" },
    ],
  },

  // ─────────────────────────────────────────────
  // PROJECTS
  // ─────────────────────────────────────────────
  projects: [
    {
      id: "tallygo",
      title: "TallyGo",
      description:
        "A comprehensive business-management platform for managing customers, debts, invoices, expenses, inventory, staff, branches and day-to-day business operations.",
      longDescription:
        "TallyGo is designed to help small and medium businesses track customers, manage outstanding debts, generate invoices, control expenses, monitor inventory levels, and coordinate staff across multiple branches from a single platform.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      status: "In Development", // "Live" | "In Development" | "Completed" | "Concept"
      image: "/images/projects/tallygo.jpg", // place screenshot in public/images/projects/
      liveUrl: "", // leave empty if not yet available
      githubUrl: "", // leave empty if private / not ready
      featured: true,
    },
    {
      id: "tallygo-intelligence",
      title: "TallyGo Intelligence",
      description:
        "An analytical platform focused on data intelligence, financial analysis, business intelligence and research analysis.",
      longDescription:
        "TallyGo Intelligence provides tools for deeper financial insights, business performance analytics and research-oriented data exploration, helping decision makers move from raw data to actionable intelligence.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Charting libraries"],
      status: "In Development",
      image: "/images/projects/tallygo-intelligence.jpg",
      liveUrl: "",
      githubUrl: "",
      featured: true,
    },
     {
      id: "Freight Plus",
      title: "FreightPlus SHIP . TRACK . DELIVER",
      description:
        "A modern cargo and logistics management platform featuring live GPS shipment tracking, cargo monitoring, delivery updates and integrated customer communication.",
      longDescription:
         "Freight Plus is a cargo and shipment management platform designed to improve visibility, communication and coordination throughout the shipping and delivery process. Customers can monitor shipments through live GPS tracking, follow cargo movement, receive delivery updates and communicate with shipment support teams through an integrated messaging system.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Charting libraries"],
      status: "Completed",
      image: "/images/projects/freightplus.jpeg",
      liveUrl: "https://freightplus-shipment-tracking.onrender.com/",
      githubUrl: "",
      featured: true,
    },

     {
      id: "NEXORA BANK",
      title: "NexoraBank",
      description:
       "A multi-currency digital banking platform designed to simplify international money management through multiple currency wallets, cross-border transfers, spending tools and savings features.",
      longDescription:
        "Nexora Bank is a modern fintech banking platform designed to help users manage money across multiple currencies and international markets. The platform is designed to support USD, GBP, EUR and JPY wallets, allowing users to receive, hold and manage funds in different currencies. It also incorporates money transfer functionality and Spend and Save features to support everyday financial management and savings goals.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Charting libraries"],
      status: "Completed",
      image: "/images/projects/NexoraBank.jpeg",
      liveUrl: "https://nexorabank.vercel.app/",
      githubUrl: "",
      featured: true,
    },
     {
      id: "APEX CAPITAL",
      title: "APEX CAPITAL BROKERAGE",
      description:
       "A modern investment and brokerage platform designed to simplify financial market access through investment services, portfolio management, market insights and trading tools.",
      longDescription:
       "Apex Capital is a financial brokerage platform designed to provide users with access to investment opportunities and financial market services through a modern digital experience. It aims to simplify how users explore financial markets, manage investment portfolios and monitor market activities. The platform brings together investment account management, portfolio monitoring, market information and trading-related tools in one place.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Charting libraries"],
      status: "Completed",
      image: "/images/projects/APEXCAPITAL.png",
      liveUrl: "https://apex-capital-brokerage.online/",
      githubUrl: "",
      featured: true,
    },
    // Add more projects by copying the structure above
  ],

  // ─────────────────────────────────────────────
  // SERVICES
  // ─────────────────────────────────────────────
  services: [
    {
      title: "Full-Stack Web Development",
      description:
        "End-to-end development of modern web applications — from frontend interfaces to backend APIs and databases.",
      icon: "Layers",
    },
    {
      title: "Frontend Development",
      description:
        "Clean, responsive and accessible user interfaces built with React and modern CSS practices.",
      icon: "Layout",
    },
    {
      title: "Backend Development",
      description:
        "Robust server-side logic, REST APIs and business logic using Node.js and Express.",
      icon: "Server",
    },
    {
      title: "API Integration",
      description:
        "Connecting applications to third-party services and designing well-structured internal APIs.",
      icon: "Webhook",
    },
    {
      title: "Business Dashboards",
      description:
        "Custom dashboards that surface the metrics and operational data your business needs.",
      icon: "BarChart3",
    },
    {
      title: "Database Integration",
      description:
        "Designing and integrating MongoDB (and other databases) for reliable data storage and retrieval.",
      icon: "Database",
    },
    {
      title: "Graphic Design",
      description:
        "Visual design support for branding, UI assets and marketing materials.",
      icon: "PenTool",
    },
    {
      title: "Video Editing",
      description:
        "Editing and production of promotional, tutorial and product videos.",
      icon: "Clapperboard",
    },
  ],

  // ─────────────────────────────────────────────
  // EXPERIENCE
  // ─────────────────────────────────────────────
  experience: [
    // Example entry — replace with real experience
    // {
    //   role: "Full-Stack Developer",
    //   company: "Company Name",
    //   period: "2023 – Present",
    //   description: "Description of responsibilities and impact.",
    //   technologies: ["React", "Node.js", "MongoDB"],
    // },
  ],

  // ─────────────────────────────────────────────
  // EDUCATION
  // ─────────────────────────────────────────────
 education: [
  {
    degree: "HND, Science Laboratory Technology",
    institution: "The Federal Polytechnic, Bida, Nigeria",
    period: "2026",
    description: "Higher National Diploma in Science Laboratory Technology.",
  },
  // Add more education entries as needed
  ],

  // ─────────────────────────────────────────────
  // CERTIFICATIONS & TRAINING
  // ─────────────────────────────────────────────
  certifications: [
    // {
    //   name: "Certification Name",
    //   issuer: "Issuing Organisation",
    //   year: "2024",
    //   credentialUrl: "",
    // },
  ],
};

export default portfolio;
