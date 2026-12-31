export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "Frontend" | "Backend";
  role: string;
  techStack: string[];
  summary: string;
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  featured: boolean;
  accentColor: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  personal: {
    name: "Kanisha Mohan",
    shortName: "Kanisha",
    role: "Web Developer & UI/AI Crafter",
    tagline:
      "Designing and building modern websites, interactive web apps, and AI-powered digital experiences with Next.js, React, TypeScript, and Node.js.",
    location: "Salem, Tamil Nadu, India",
    email: "kanishacs894@gmail.com",
    phone: "+91 83000 53737",
    linkedin: "https://linkedin.com/in/kanisha-mohan-2b179737a",
    github: "https://github.com/KanishaMohan",
    availability: "Available for Freelance & Custom Web Builds",
  },

  summary:
    "I design and engineer modern websites, full-stack web applications, and AI-powered digital products using React.js, Next.js, TypeScript, and Node.js. Whether partnering with clients on custom freelance builds or collaborating with product teams, I focus on clean architecture, smooth user interfaces, reliable REST APIs, and thorough QA.",

  stats: [
    { label: "Industry Internships", value: "2" },
    { label: "Shipped Web Apps", value: "4+" },
    { label: "Tech Stacks", value: "15+" },
    { label: "Wrestling & Judo", value: "National" },
  ],

  skills: [
    {
      category: "Frontend",
      items: [
        "Next.js",
        "React.js",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Material UI",
        "Framer Motion",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js (Next.js API Routes)",
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "REST APIs",
        "JWT Authentication",
      ],
    },
    {
      category: "Databases",
      items: ["MongoDB (Mongoose)", "MySQL"],
    },
    {
      category: "Tools & Design",
      items: [
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
        "IntelliJ",
        "Figma",
        "Framer",
        "FlutterFlow",
      ],
    },
    {
      category: "Testing & AI",
      items: ["Manual Testing", "API Testing (Postman)", "Google Gemini API"],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      slug: "directino-solutions-academy",
      title: "Directino Solutions",
      subtitle: "Full-Stack Academy Platform with AI Course Studio",
      category: "Full-Stack",
      role: "Frontend & Full-Stack Developer (Remote)",
      techStack: [
        "Next.js",
        "React",
        "TypeScript",
        "MongoDB",
        "Tailwind CSS",
        "Framer Motion",
        "Google Gemini",
      ],
      summary:
        "A full-stack learning platform featuring a public website, course catalog, student classroom, and role-based Admin, Student, and Trainer dashboards — powered by an AI Course Studio.",
      highlights: [
        "Built the complete frontend with Next.js (App Router), React, TypeScript, Tailwind CSS, and Framer Motion.",
        "Developed the Admin Course Studio interface for AI-generated courses, converting PDFs into lessons, quizzes, and flashcards using Google Gemini.",
        "Developed backend APIs and Mongoose models for course management and automatic PDF certificate generation using Next.js API Routes and MongoDB.",
      ],
      liveUrl: "https://student-app-new.vercel.app",
      imageUrl: "/projects/directino-solutions.jpg",
      featured: true,
      accentColor: "from-indigo-500/20 to-cyan-500/20",
    },
    {
      slug: "mednxt-hospital-management",
      title: "MedNxt",
      subtitle: "Hospital Management System",
      category: "Frontend",
      role: "Frontend Developer (Remote)",
      techStack: ["React.js", "TypeScript", "Material UI", "Git", "GitHub"],
      summary:
        "A comprehensive healthcare management interface covering patient registration, live queues, medical history, and inpatient ward operations.",
      highlights: [
        "Built frontend pages from scratch for Dashboard, Patient Registration, Patient Queue, Patient History, and IPD & Ward Management modules.",
        "Implemented reusable components, form validation, service-layer architecture, mock data integration, and a responsive UI.",
        "Managed collaborative source control and clean branching workflows with Git and GitHub.",
      ],
      liveUrl: "https://mednxt.netlify.app",
      imageUrl: "/projects/mednxt-hospital.jpg",
      featured: true,
      accentColor: "from-cyan-500/20 to-emerald-500/20",
    },
    {
      slug: "arasan-electricals-ecommerce",
      title: "Arasan Electricals & Hardware",
      subtitle: "E-Commerce REST Backend & Storefront",
      category: "Backend",
      role: "Backend & API Developer",
      techStack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "Postman"],
      summary:
        "A scalable e-commerce backend built with layered Spring Boot architecture, powering product catalogs, authentication, and shopping cart operations.",
      highlights: [
        "Built REST APIs for product management, category management, user authentication, and shopping cart operations.",
        "Used Spring Data JPA with layered architecture for clean database access and entity relationships in MySQL.",
        "Thoroughly tested and documented API endpoints using Postman.",
      ],
      liveUrl: "https://arasanelectronics.netlify.app/",
      imageUrl: "/projects/arasan-ecommerce.jpg",
      featured: true,
      accentColor: "from-amber-500/20 to-orange-500/20",
    },
    {
      slug: "bus-reservation-system",
      title: "Bus Reservation System",
      subtitle: "Interactive Bus Search & Seat Booking App",
      category: "Frontend",
      role: "React.js Frontend Developer",
      techStack: [
        "React.js",
        "Material UI",
        "React Router",
        "REST APIs",
        "Git",
        "GitHub",
      ],
      summary:
        "A responsive bus ticket booking application enabling travelers to search routes, select seats interactively, and manage bookings with authenticated flows.",
      highlights: [
        "Developed the Bus Reservation System frontend using React.js and Material UI.",
        "Built responsive user interfaces for bus search, interactive seat booking, and user authentication.",
        "Integrated REST APIs for real-time data fetching, configured React Router for multi-view navigation, and managed version control with Git and GitHub.",
      ],
      imageUrl: "/projects/bus-reservation.jpg",
      featured: true,
      accentColor: "from-violet-500/20 to-fuchsia-500/20",
    },
  ] satisfies Project[],

  experience: [
    {
      role: "Freelance Web & Full-Stack Developer",
      company: "Independent / Client Projects",
      location: "Remote",
      period: "2026 – Present",
      highlights: [
        "Partner with clients to design and launch custom business websites and web apps.",
        "Build end-to-end features connecting Next.js frontends with Node.js APIs and databases.",
        "Implement custom AI chat and content tools tailored to client workflows.",
      ],
      tags: ["Next.js", "React.js", "Node.js", "Framer Motion", "Gemini AI"],
    },
    {
      role: "Software Testing Intern",
      company: "ThinkTime Technologies",
      location: "Malur, Tamil Nadu",
      period: "July 2025 – Oct 2025",
      highlights: [
        "Executed manual and API test cases using Postman, identifying and reporting 20+ defects to ensure software quality.",
        "Reviewed and refined UI layouts and navigation flows, reducing user task completion time by ~20% (based on internal testing).",
        "Enhanced React.js components and integrated REST APIs, resolving 10+ UI issues and improving frontend responsiveness.",
      ],
      tags: ["Postman", "API Testing", "Manual Testing", "React.js", "REST APIs"],
    },
    {
      role: "Web Development Intern",
      company: "LM Tech",
      location: "Salem, Tamil Nadu",
      period: "June 2024 – July 2024",
      highlights: [
        "Developed 10+ reusable React.js components, improving code reusability and reducing development time for responsive web pages.",
        "Implemented UI features using HTML, CSS, and JavaScript for 8+ responsive web pages, improving cross-browser compatibility.",
        "Created 10+ wireframes and interactive prototypes in Figma and Framer, helping the team finalize UI requirements 1–2 weeks faster.",
      ],
      tags: ["React.js", "HTML/CSS/JS", "Figma", "Framer", "Responsive UI"],
    },
  ] satisfies Experience[],

  education: {
    degree: "B.Sc. Computer Science",
    institution: "Govt. Arts College for Women, Salem",
    period: "Aug 2022 – May 2025",
    score: "70%",
  },

  achievements: [
    "Sports Secretary of the College Student Council; represented the college at the national level in wrestling.",
    "Won state-level and university-level medals and certificates in Judo.",
    "English Typing – Lower and Higher Grades.",
  ],
};
