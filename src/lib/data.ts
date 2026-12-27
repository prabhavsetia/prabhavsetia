export const personalInfo = {
  name: "Prabhav Setia",
  initials: "PS",
  roles: ["GenAI Engineer", "LLM & RAG Engineer", "Software Engineer"],
  location: "Gurugram, India",
  headline: "Software Engineer — AI Automation Platform at Accenture | GenAI, LLM, RAG, LangChain, Python",
};

export const aboutContent = {
  paragraphs: [
    "I'm a Software Engineer at Accenture with a focus on turning messy, manual enterprise workflows into clean, automated systems. Over the past 3 years, I've gone from writing my first React components to leading GenAI automation initiatives — LangChain and RAG pipelines included — that handle hundreds of support tickets daily with minimal human intervention.",
    "My work sits at the intersection of full-stack development and intelligent automation. I've built enterprise CMS platforms, operational dashboards, and AI-driven workflow systems — always with an eye toward reducing the gap between what humans do repeatedly and what machines should handle instead.",
    "I believe in writing code that's clear enough to not need comments, building systems that are simple enough to not need documentation, and automating everything that wastes someone's time.",
  ],
  stats: [
    { number: "3+", label: "Years of enterprise engineering experience" },
    { number: "78+", label: "Person-hours saved per day through automation" },
    { number: "290+", label: "Tickets processed daily by AI workflows" },
    { number: "94%", label: "Reduction in ticket handling time" },
  ],
};

export interface ExperienceEntry {
  role: string;
  company: string;
  dateRange: string;
  highlights: string[];
  isCurrent: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    role: "Software Engineer — AI Automation Platform",
    company: "Accenture",
    dateRange: "Dec 2025 — Present",
    highlights: [
      "Architected an AI-driven L1/L2 support automation platform spanning 33 Siemens service groups",
      "Designed PostgreSQL schema, REST contracts for 6 microservices, and RAG pipelines with LangChain and PostgreSQL vector search",
      "Processing 290+ tickets/day; reduced resolution effort 94% (16 min to under 1 min), saving 78+ operational hours/day",
      "Leading sprint planning and PR reviews for 3 junior developers; owning production support",
    ],
    isCurrent: true,
  },
  {
    role: "Associate Software Engineer",
    company: "Accenture",
    dateRange: "Sep 2023 — Nov 2025",
    highlights: [
      "Built 4 REST APIs for the Enterprise Admin Cockpit (access provisioning, health checks, billing retrieval)",
      "Developed a React.js + TypeScript portal for a no-code drag-and-drop agent builder supporting 30,000+ users",
      "Contributed to a CMS-backed platform serving 60,000+ end users",
      "Implemented authentication workflows and role-based access control",
    ],
    isCurrent: false,
  },
  {
    role: "B.Tech Computer Science (IoT)",
    company: "Chandigarh University",
    dateRange: "Jun 2019 — Jun 2023",
    highlights: [
      "Specialized in Internet of Things and software development",
      "Built full-stack projects and gained foundation in system design",
    ],
    isCurrent: false,
  },
];

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  metrics?: ProjectMetric[];
  isFeatured: boolean;
  modal: {
    badge: string;
    problem: string;
    approach: string;
    impactMetrics: ProjectMetric[];
    techStack: string[];
  };
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: "ai-automation",
    name: "AI-Driven Workflow Automation",
    description:
      "Led development of AI automation for enterprise L1 support — handling 290+ tickets daily across 33 Siemens service groups in a 24x7 environment.",
    tags: ["LangChain", "RAG", "Python", "LLM"],
    metrics: [
      { value: "16m → 1m", label: "Handling time" },
      { value: "78+ hrs", label: "Saved daily" },
      { value: "290+", label: "Tickets/day" },
    ],
    isFeatured: true,
    modal: {
      badge: "Featured Project",
      problem:
        "Enterprise L1 support operations were handling 290+ tickets per day across 33 Siemens service groups in a 24x7 environment. Each ticket required approximately 16 minutes of manual effort — queue analysis, assignment, knowledge-base research, work-note generation, response drafting, and resolution handling.",
      approach:
        "Designed automated ticket-processing workflows capable of performing queue analysis, ticket assignment, knowledge-base research, work-note generation, response drafting, and resolution/escalation handling with minimal human intervention. Integrated multiple enterprise knowledge systems including KB repositories, Wiki platforms, Confluence, and SharePoint.",
      impactMetrics: [
        { value: "94%", label: "Handling time reduction" },
        { value: "78+ hrs", label: "Saved per day" },
        { value: "290+", label: "Tickets processed daily" },
        { value: "33", label: "Siemens service groups" },
      ],
      techStack: [
        "Python",
        "TypeScript",
        "Node.js",
        "REST APIs",
        "LangChain",
        "RAG",
        "PostgreSQL Vector Search",
      ],
    },
  },
  {
    id: "admin-cockpit",
    name: "Enterprise Admin Cockpit",
    description:
      "Self-service operational tooling for 20 platform admins — enabling independent debugging across SDC environments with temporary access provisioning, health checks, and billing retrieval.",
    tags: ["React.js", "TypeScript", "REST APIs", "Azure"],
    isFeatured: false,
    modal: {
      badge: "Enterprise Project",
      problem:
        "Platform admins had no self-service way to debug customer issues across SDC environments. Every investigation required support team escalation, creating bottlenecks that stretched debugging turnaround from hours to days.",
      approach:
        "Designed and developed 4 REST APIs covering temporary access provisioning, owner/deputy management, Snowflake project health checks, and billing retrieval. Built a React.js + TypeScript admin portal with role-based access control, enabling 20 admins to independently diagnose and resolve issues without escalation.",
      impactMetrics: [
        { value: "20", label: "Platform admins enabled" },
        { value: "4", label: "REST APIs built" },
        { value: "Hrs → Min", label: "Debug turnaround" },
      ],
      techStack: [
        "React.js",
        "TypeScript",
        "REST APIs",
        "Azure",
        "Role-Based Auth",
      ],
    },
  },
  {
    id: "cms-platform",
    name: "SDC Cloud CMS Platform",
    description:
      "Content management and self-service publishing platform serving 60,000+ end users — powering service onboarding for Siemens GPT, Snowflake, and LLM Gateway.",
    tags: ["React.js", "Node.js", "MongoDB", "Express.js"],
    isFeatured: false,
    modal: {
      badge: "Enterprise Project",
      problem:
        "Siemens' Data & AI ecosystem needed a centralized platform to onboard and manage services like Siemens GPT, Snowflake, and LLM Gateway. Service onboarding was manual and inconsistent — no unified catalog, no approval workflows, and no self-service publishing for service teams.",
      approach:
        "Developed a full-stack CMS with self-service publishing workflows on a MERN stack architecture. Built a no-code drag-and-drop agent builder interface supporting 50–70 operators, rich content editing with approval workflows, and a service catalog enabling teams to independently onboard and manage their offerings.",
      impactMetrics: [
        { value: "60,000+", label: "End users served" },
        { value: "30,000+", label: "Platform users" },
        { value: "50–70", label: "Active operators" },
      ],
      techStack: [
        "React.js",
        "Node.js",
        "MongoDB",
        "Express.js",
        "REST APIs",
      ],
    },
  },
  {
    id: "shubhjyotish",
    name: "ShubhJyotish — Vedic Astrology Platform",
    description:
      "Full-stack service marketplace for Vedic astrology and numerology — featuring real-time booking, secure payments, user dashboards, and an admin management console.",
    tags: ["React.js", "Node.js", "MongoDB", "JWT Auth"],
    isFeatured: false,
    modal: {
      badge: "Personal Project",
      problem:
        "Traditional astrology and numerology services relied on fragmented communication channels — phone calls, WhatsApp, and manual scheduling — with no unified platform for discovery, booking, payment processing, or consultation tracking.",
      approach:
        "Engineered a production-grade service marketplace from the ground up with a React.js frontend, Node.js/Express backend, and MongoDB database. Implemented end-to-end user flows including JWT-authenticated accounts, service catalog with filtering, real-time booking engine, and a dedicated admin console for service and order management.",
      impactMetrics: [
        { value: "6+", label: "RESTful API endpoints" },
        { value: "JWT", label: "Secure authentication" },
        { value: "Live", label: "Production on Vercel" },
      ],
      techStack: [
        "React.js",
        "Node.js",
        "MongoDB",
        "Express.js",
        "REST APIs",
        "JWT Auth",
      ],
    },
    links: [
      { label: "Live Demo", href: "https://shubhjyotish.vercel.app/" },
    ],
  },
];

export interface SkillCategory {
  name: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "GenAI & LLM",
    items: ["LangChain", "RAG Pipelines", "LLM Integration", "AI Agents", "Prompt Engineering", "Vector Search"],
  },
  {
    name: "Languages & Backend",
    items: ["Python", "TypeScript", "Node.js", "FastAPI", "REST APIs", "Microservices"],
  },
  {
    name: "Frontend",
    items: ["React.js", "JavaScript", "HTML5 / CSS3", "State Mgmt"],
  },
  {
    name: "Data & Cloud",
    items: ["PostgreSQL", "MongoDB", "Azure", "Docker", "CI/CD"],
  },
  {
    name: "Tools & Methods",
    items: ["Git / GitHub", "Jira", "Postman", "Agile / Scrum", "Release Mgmt"],
  },
];

export const contactLinks = [
  { label: "Email", href: "mailto:prabhav.setia21@gmail.com", icon: "mail" },
  { label: "LinkedIn", href: "https://linkedin.com/in/prabhavsetia", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/prabhavsetia", icon: "github" },
];
