export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces built with modern, component-based frameworks.",
    items: ["TypeScript", "Next.js", "React", "Vue", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description: "APIs and server-side logic for application flows.",
    items: ["Node.js", "Express", "REST API"],
  },
  {
    title: "Database",
    description: "Relational data, schema design, and data access.",
    items: ["PostgreSQL", "MySQL", "Prisma", "Supabase"],
  },
  {
    title: "Mobile",
    description: "Cross-platform mobile application development.",
    items: ["React Native"],
  },
  {
    title: "Real-time & IoT",
    description: "Live data transport and device integration.",
    items: ["Socket.IO", "Redis", "Server-Sent Events", "ESP32"],
  },
  {
    title: "Tools",
    description: "Version control, collaboration, and deployment.",
    items: ["Git", "GitHub", "Vercel"],
  },
];
