export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  year: string;
  description: string;

  // Extended SEO content for dedicated pages
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];

  // Rich content
  problem: string;
  solution: string;
  features: string[];
  techStack: { name: string; role: string }[];
  architecture: string;
  category?: string;

  // Links
  live?: string;
  github?: string;

  // Image index
  imageIndex: number;
}

export const projects: ProjectData[] = [
  {
    id: "PROJECT 01",
    slug: "lpu-events",
    title: "LPU Events",
    tagline: "University Event Listing & Booking Platform",
    year: "2025",
    description:
      "A centralized university event-listing platform designed to help students discover university events and participate in them. Includes event browsing and participation booking functionality, developed through the complete lifecycle from idea to deployment.",
    seoTitle:
      "LPU Events — University Event Listing Platform | Ansh Singh Project",
    seoDescription:
      "LPU Events is a centralized university event-listing platform built by Ansh Singh with React, TypeScript, and Supabase, featuring event discovery, browsing, and participation booking from idea to deployment.",
    seoKeywords: [
      "LPU Events",
      "university event platform",
      "event listing portal",
      "participation booking",
      "React TypeScript project",
      "Lovely Professional University",
      "Ansh Singh project",
      "student event platform",
      "full-stack web development",
    ],
    problem:
      "University students often miss out on hackathons, cultural festivals, academic workshops, and guest lectures due to fragmented communication channels, disparate posters, and lack of a single unified discovery and registration point.",
    solution:
      "Designed and engineered a centralized event discovery and participation platform where university events are categorized, scheduled, and easily accessible. Students can browse ongoing and upcoming events, view schedules, and register directly.",
    features: [
      "Centralized university event listing & real-time discovery",
      "Interactive category-based event browsing and filtering",
      "Seamless participation booking and registration workflow",
      "Responsive, high-performance interface with liquid-glass aesthetic",
      "End-to-end project lifecycle management from conception to deployment",
    ],
    techStack: [
      { name: "React.js", role: "Component architecture and interactive UI" },
      { name: "TypeScript", role: "Type-safe application state and data structures" },
      { name: "Vite", role: "High-speed frontend build tooling" },
      { name: "Supabase / DBMS", role: "Event data storage and relational management" },
      { name: "Tailwind CSS", role: "Modern responsive utility-first styling" },
    ],
    architecture:
      "Modular client-side single page architecture communicating with relational database services for instant event indexing, responsive state management, and real-time client validation.",
    github: "https://github.com/anshsingh01337",
    imageIndex: 0,
  },
  {
    id: "PROJECT 02",
    slug: "campuslink",
    title: "CampusLink",
    tagline: "Campus Networking & Student Collaboration Portal",
    year: "2025",
    description:
      "A dedicated campus networking and student collaboration portal designed to connect peers, share resources, and streamline academic interaction across campus communities.",
    seoTitle:
      "CampusLink — Student Collaboration & Networking Portal | Ansh Singh",
    seoDescription:
      "CampusLink is a campus collaboration platform created by Ansh Singh to enable student peer networking, academic resource sharing, and community engagement.",
    seoKeywords: [
      "CampusLink",
      "student collaboration",
      "campus networking",
      "resource sharing",
      "React web application",
      "Ansh Singh",
      "LPU student projects",
    ],
    problem:
      "Students in large university environments need an efficient, dedicated avenue to connect with peers working on similar subjects, share study resources, and collaborate on technical initiatives.",
    solution:
      "Built CampusLink to provide intuitive peer collaboration spaces, structured resource sharing hubs, and community discussions tailored specifically for university peers.",
    features: [
      "Student peer networking and study group discovery",
      "Structured subject resource and document sharing",
      "Interactive discussion channels and academic updates",
      "Clean, mobile-first responsive user interface",
    ],
    techStack: [
      { name: "React.js", role: "Dynamic view rendering and state management" },
      { name: "JavaScript (ES6+)", role: "Client-side logic and event handling" },
      { name: "CSS3", role: "Custom animations and responsive layout styles" },
      { name: "HTML5", role: "Semantic document structuring and accessibility" },
    ],
    architecture:
      "Component-driven React frontend with modular views for resource feeds, channel browsing, and interactive member directories.",
    github: "https://github.com/anshsingh01337",
    imageIndex: 1,
  },
  {
    id: "PROJECT 03",
    slug: "citizen-portal-spa",
    title: "Citizen Portal SPA",
    tagline: "Citizen Services & Public Information Single Page App",
    year: "2025",
    description:
      "A responsive Single Page Application focused on providing an accessible, streamlined citizen-facing portal experience with intuitive navigation and service access.",
    seoTitle:
      "Citizen Portal SPA — Public Service Information Portal | Ansh Singh",
    seoDescription:
      "Citizen Portal SPA is a responsive single-page application engineered by Ansh Singh, offering intuitive citizen service discovery, public request tracking, and accessibility.",
    seoKeywords: [
      "Citizen Portal SPA",
      "single page application",
      "public services portal",
      "React SPA",
      "responsive web app",
      "Ansh Singh",
    ],
    problem:
      "Traditional public service portals are often cluttered, slow to navigate, and difficult to access across varying screen sizes and connection speeds.",
    solution:
      "Developed a modern single page application with instant page transitions, accessible typography, clear categorizations, and simplified service workflows.",
    features: [
      "Fast client-side routing for zero-delay page navigation",
      "Public service categorization and searchable directory",
      "Interactive request simulation and status review",
      "Fully responsive and accessible layout across all device viewports",
    ],
    techStack: [
      { name: "React.js", role: "Single Page Application core architecture" },
      { name: "JavaScript", role: "Data handling and routing interactions" },
      { name: "Responsive CSS", role: "Flexible grid and media query layouts" },
      { name: "Web APIs", role: "Client-side service endpoints simulation" },
    ],
    architecture:
      "Single-page client application architecture leveraging component isolation, predictable state flows, and modular service definitions.",
    github: "https://github.com/anshsingh01337",
    imageIndex: 2,
  },
  {
    id: "PROJECT 04",
    slug: "ai-roadmap",
    title: "AI Roadmap Explorer",
    tagline: "Interactive Learning Pathways & Knowledge Guide",
    year: "2025",
    description:
      "An interactive learning portal and roadmap explorer guiding developers through core AI concepts, learning milestones, and structured programming pathways.",
    seoTitle:
      "AI Roadmap Explorer — Interactive Learning Pathways | Ansh Singh",
    seoDescription:
      "AI Roadmap Explorer is an interactive guide developed by Ansh Singh to map out structured learning milestones in programming, mathematics, and artificial intelligence fundamentals.",
    seoKeywords: [
      "AI Roadmap Explorer",
      "learning roadmap",
      "AI fundamentals",
      "interactive knowledge guide",
      "JavaScript web app",
      "Ansh Singh",
    ],
    problem:
      "Navigating the rapidly growing field of AI and software engineering can be overwhelming for students without a structured, step-by-step roadmap.",
    solution:
      "Created an interactive visual guide that breaks down learning milestones into clear, sequential modules with curated resources and checkpoint tracking.",
    features: [
      "Step-by-step visual pathways for software and AI fundamentals",
      "Modular milestone cards with concept summaries",
      "Curated learning references and practice checkpoints",
      "Engaging interactive navigation with smooth animations",
    ],
    techStack: [
      { name: "JavaScript", role: "Interactive node graphs and filter logic" },
      { name: "HTML5", role: "Semantic structure and milestone hierarchy" },
      { name: "CSS3", role: "Custom themes, glassmorphism, and transition effects" },
    ],
    architecture:
      "Modular frontend architecture organizing structured roadmap datasets into navigable interactive views.",
    github: "https://github.com/anshsingh01337",
    imageIndex: 3,
  },
  {
    id: "PROJECT 05",
    slug: "dbms-logic",
    title: "DBMS & Logic Fundamentals",
    tagline: "Database Schemas & Problem Solving Modules",
    year: "2025",
    description:
      "A structured collection of practical DBMS schemas, SQL query modules, and Python problem-solving implementations demonstrating core computer science concepts.",
    seoTitle:
      "DBMS & Logic Fundamentals — Database & Problem Solving | Ansh Singh",
    seoDescription:
      "A showcase of practical DBMS schemas, SQL query implementations, and Python algorithms developed by Ansh Singh.",
    seoKeywords: [
      "DBMS",
      "SQL Fundamentals",
      "Python programming",
      "Database design",
      "Problem Solving",
      "Ansh Singh",
    ],
    problem:
      "Solidifying theoretical database principles and programming logic requires structured hands-on implementation of relational schemas and algorithmic challenges.",
    solution:
      "Built a suite of normalized relational database schemas, complex SQL query patterns, and algorithmic problem-solving scripts in Python and C.",
    features: [
      "Normalized relational database schemas (1NF, 2NF, 3NF)",
      "Complex SQL joins, subqueries, and aggregation patterns",
      "Algorithmic problem-solving implementations in Python and C",
      "Clean modular code structure and comprehensive documentation",
    ],
    techStack: [
      { name: "Python", role: "Algorithmic logic and data structure scripting" },
      { name: "SQL", role: "Relational querying, schema DDL/DML execution" },
      { name: "DBMS", role: "Relational database concepts and entity modeling" },
      { name: "C", role: "Foundational data structures and memory logic" },
    ],
    architecture:
      "Structured computational repository containing relational schemas, SQL scripts, and algorithmic solutions with clear documentation.",
    github: "https://github.com/anshsingh01337",
    imageIndex: 4,
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}
