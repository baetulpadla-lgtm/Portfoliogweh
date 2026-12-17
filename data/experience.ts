export interface Milestone {
  period: string;
  role: string;
  company: string;
  location: string;
  type: "Leadership" | "Organization" | "Program";
  description: string;
  highlights: string[];
  skills: string[];
}

export interface Achievement {
  id: string;
  rank: string;
  title: string;
  event: string;
  issuer: string;
  year: string;
  category: "Competition" | "Certification";
  description: string;
  accent: string;
}

export interface GearCategory {
  title: string;
  tagline: string;
  items: {
    name: string;
    level: "Expert" | "Advanced" | "Proficient";
    category: string;
    note?: string;
  }[];
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "wise-innovera-2026",
    rank: "3RD WINNER",
    title: "National UI/UX Design Competition",
    event: "WISE INNOVERA 2026",
    issuer: "Universitas Widyatama",
    year: "2026",
    category: "Competition",
    description:
      "3rd Place Winner in a national UI/UX mobile app design competition, focusing on creating user-friendly and functional mobile interface designs (Mention APPS).",
    accent: "from-[#F6C86E] to-[#D97706]",
  },
  {
    id: "adse-2025",
    rank: "CERTIFIED",
    title: "Data Science Training & Certification",
    event: "ASEAN Data Science Explorers (ADSE) 2025",
    issuer: "ASEAN Foundation & SAP",
    year: "2025",
    category: "Certification",
    description:
      "Completed the ASEAN Data Science Explorers program, learning data analysis fundamentals and exploring how data solves real-world challenges in ASEAN communities.",
    accent: "from-[#1ED760] to-[#059669]",
  },
];

export const MILESTONES: Milestone[] = [
  {
    period: "2025 - Present",
    role: "MENTION Team Lead",
    company: "SMK TI BAZMA",
    location: "Bogor, Indonesia",
    type: "Leadership",
    description:
      "Lead a nine-member student media team that grew from managing school social channels into client social media, event branding, company profiles, and national-event production.",
    highlights: [
      "BAZMA Pertamina: Create Instagram feed posts and Reels aligned with the brand identity and content strategy.",
      "HIMPANA: Coordinate event production across photography, videography, live operations, and visual design.",
      "SMK TI BAZMA: Produce school social content, student-admission campaigns, and profile media.",
    ],
    skills: [
      "Creative Direction",
      "Graphic Design",
      "UI/UX Prototyping",
      "Photography",
      "Video Editing",
    ],
  },
  {
    period: "2024 - 2025",
    role: "Head of Entrepreneurship",
    company: "OSIS SMK TI BAZMA",
    location: "Bogor, Indonesia",
    type: "Organization",
    description:
      "Manage student council event budgets and coordinate fundraising for school events.",
    highlights: [],
    skills: ["Budget Management", "Team Leadership", "Program Planning"],
  },
  {
    period: "2024 - 2025",
    role: "Marketing",
    company: "Ruang Tunggu Student Entrepreneurship Program",
    location: "Bogor, Indonesia",
    type: "Program",
    description:
      "Promote and sell coffee through a student entrepreneurship program.",
    highlights: [],
    skills: ["Marketing", "Customer Communication", "Sales"],
  },
  {
    period: "2023 - 2024",
    role: "Security and Order Division Member",
    company: "OSIS SMK TI BAZMA",
    location: "Bogor, Indonesia",
    type: "Organization",
    description:
      "Help maintain order at school activities and student council events.",
    highlights: [],
    skills: ["Discipline", "Event Operations", "Teamwork"],
  },
];

export const TECH_GEAR: GearCategory[] = [
  {
    title: "01 / Web & Programming",
    tagline: "Building responsive interfaces, full-stack web apps, and REST APIs",
    items: [
      { name: "Next.js & React", level: "Expert", category: "Framework", note: "App Router, Server Components, Client State" },
      { name: "TypeScript & JavaScript", level: "Expert", category: "Language", note: "Type-safe full-stack development" },
      { name: "Tailwind CSS & shadcn/ui", level: "Expert", category: "Styling", note: "Design systems, responsive layouts" },
      { name: "Laravel & PHP", level: "Advanced", category: "Backend", note: "Blade templates, MVC, CRUD systems" },
      { name: "Prisma, PostgreSQL & MongoDB", level: "Advanced", category: "Database", note: "Relational & NoSQL data modeling" },
    ],
  },
  {
    title: "02 / Design & Visual",
    tagline: "UI/UX prototyping, graphic design, photo manipulation, and video",
    items: [
      { name: "Figma", level: "Expert", category: "UI/UX", note: "User flows, wireframes, design systems, prototypes" },
      { name: "Adobe Illustrator & Photoshop", level: "Expert", category: "Graphic", note: "Brand assets, posters, photo manipulation" },
      { name: "Canva & Affinity", level: "Expert", category: "Visual", note: "Social media kits, publications, X-banners" },
      { name: "CapCut", level: "Advanced", category: "Video", note: "Event aftermovies, reels, motion pacing" },
    ],
  },
  {
    title: "03 / 3D & Game Exploration",
    tagline: "Interactive gameplay logic, C# scripting, and 3D modeling",
    items: [
      { name: "Unity & C# Scripting", level: "Proficient", category: "Game Dev", note: "Gameplay mechanics, interaction systems" },
      { name: "Blender (3D Modeling)", level: "Proficient", category: "3D", note: "3D asset modeling and scene concepts" },
    ],
  },
];
