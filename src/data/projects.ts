import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "kebunku",
    name: "Kebunku",
    category: "Mobile App · IoT · Backend",
    description:
      "An IoT-based hydroponic monitoring and management system connecting sensor data from ESP32 with a mobile application and backend services.",
    overview: [
      "Kebunku is an IoT-based hydroponic monitoring and management system. Sensor data from ESP32 devices is processed by backend services and surfaced in a React Native (Expo) mobile application.",
      "The system spans device integration, a Node.js and Express API, a PostgreSQL database managed through Prisma, and a real-time layer built with Redis and Socket.IO.",
    ],
    problem: ["[Add problem statement]"],
    build: [
      {
        title: "Mobile application",
        detail: "React Native (Expo) mobile application.",
      },
      {
        title: "Backend API",
        detail: "Node.js, Express, and TypeScript services.",
      },
      {
        title: "Database layer",
        detail: "Prisma with PostgreSQL.",
      },
      {
        title: "Real-time layer",
        detail: "Redis and Socket.IO for live communication.",
      },
      {
        title: "IoT integration",
        detail: "ESP32 sensor devices connected to the backend.",
      },
    ],
    architecture: {
      summary:
        "Sensor readings move from ESP32 devices through the backend API into the database, while the real-time layer delivers updates to the mobile application.",
      flow: [
        {
          label: "ESP32 + Sensors",
          detail: "Hydroponic sensor devices",
        },
        {
          label: "Backend API",
          detail: "Node.js · Express · TypeScript",
        },
        {
          label: "Database",
          detail: "Prisma · PostgreSQL",
        },
        {
          label: "Real-time Layer",
          detail: "Redis · Socket.IO",
        },
        {
          label: "Mobile Application",
          detail: "React Native (Expo)",
        },
      ],
    },
    challenges: [
      {
        title: "Delivering sensor updates to the mobile app",
        challenge:
          "ESP32 sensor data needs to reach the mobile application without the client repeatedly requesting updates.",
        approach:
          "Real-time communication between the backend and the mobile application using Socket.IO, with Redis supporting the real-time layer.",
        solution: "[Add implementation details]",
      },
    ],
    solutions: ["[Add solution details]"],
    contribution: ["[Add your specific contribution]"],
    techStack: [
      { label: "Mobile", items: ["React Native (Expo)"] },
      { label: "Backend", items: ["Node.js", "Express", "TypeScript"] },
      { label: "Database", items: ["Prisma", "PostgreSQL"] },
      { label: "Real-time", items: ["Redis", "Socket.IO"] },
      { label: "IoT", items: ["ESP32"] },
    ],
    tags: ["React Native", "Node.js", "Socket.IO", "PostgreSQL", "ESP32"],
    preview: {
      kind: "mobile",
      src: "/projects/kebunku-preview.png",
      alt: "Kebunku mobile application interface preview",
      caption: "Mobile telemetry interface for hydroponic sensor monitoring and pump automation.",
    },
    screenshots: [
      {
        kind: "mobile",
        src: "/projects/kebunku-preview.png",
        alt: "Kebunku telemetry & sensor dashboard",
        caption: "Sensor monitoring dashboard (pH, TDS, temperature, and pump controls)",
      },
    ],
    links: {},
    showVideo: true,
    featured: true,
    order: 1,
  },
  {
    slug: "warung-seblak-mamah-zahwa",
    name: "Warung Seblak Mamah Zahwa",
    category: "Full-Stack Web Application",
    description:
      "A full-stack ordering and management system for an UMKM, including customer ordering, admin management, payment verification, stock monitoring, and real-time order updates.",
    overview: [
      "Warung Seblak Mamah Zahwa is a full-stack ordering and management system for an UMKM. It covers customer ordering, admin management, payment verification, stock monitoring, and order management.",
      "The frontend is built with Next.js and TypeScript, backed by an Express API and Prisma. Data is stored in PostgreSQL through Supabase, and order updates are delivered with Server-Sent Events.",
    ],
    problem: ["[Add problem statement]"],
    build: [
      {
        title: "Customer ordering",
        detail: "[Add ordering flow details]",
      },
      {
        title: "Admin management",
        detail: "[Add admin capabilities]",
      },
      {
        title: "Payment verification",
        detail: "[Add verification flow details]",
      },
      {
        title: "Stock monitoring",
        detail: "[Add stock tracking details]",
      },
      {
        title: "Order management",
        detail: "[Add order lifecycle details]",
      },
      {
        title: "Real-time order updates",
        detail: "Delivered with Server-Sent Events.",
      },
    ],
    architecture: {
      summary:
        "Orders flow from the Next.js client to the Express API, through Prisma into PostgreSQL/Supabase. Status updates are pushed back to the client with Server-Sent Events.",
      flow: [
        { label: "Customer", detail: "Next.js web client" },
        { label: "Next.js", detail: "TypeScript frontend" },
        { label: "Express API", detail: "Application and business logic" },
        { label: "Prisma", detail: "Database access layer" },
        {
          label: "PostgreSQL / Supabase",
          detail: "Persistent storage",
        },
      ],
      realtime: {
        title: "Real-time order updates",
        flow: [
          { label: "Order status change" },
          { label: "Express API" },
          { label: "Server-Sent Events" },
          { label: "Client receives update" },
        ],
      },
    },
    challenges: [
      {
        title: "Real-time order updates without polling",
        challenge:
          "Order status changes need to reach the client interface without continuously polling the API.",
        approach:
          "A Server-Sent Events stream from the Express API to the Next.js client.",
        solution:
          "Order updates are pushed to connected clients over SSE instead of repeated polling requests.",
      },
    ],
    solutions: [
      "Order status changes are delivered through Server-Sent Events, keeping the interface updated without a polling loop.",
      "[Add other solution details]",
    ],
    contribution: ["[Add your specific contribution]"],
    techStack: [
      { label: "Frontend", items: ["Next.js", "TypeScript"] },
      { label: "Backend", items: ["Express"] },
      {
        label: "Database",
        items: ["Prisma", "PostgreSQL", "Supabase"],
      },
      { label: "Real-time", items: ["Server-Sent Events"] },
    ],
    tags: ["Next.js", "Express", "Prisma", "Supabase", "SSE"],
    preview: {
      kind: "web",
      src: "/projects/warung-seblak-preview.png",
      alt: "Warung Seblak Mamah Zahwa web dashboard preview",
      caption: "Web dashboard and customer ordering interface with real-time SSE updates.",
    },
    screenshots: [
      {
        kind: "web",
        src: "/projects/warung-seblak-preview.png",
        alt: "Warung Seblak Mamah Zahwa order management",
        caption: "Order management interface with real-time status updates",
      },
    ],
    links: {},
    featured: true,
    order: 2,
  },
];

export const orderedProjects = [...projects].sort(
  (a, b) => a.order - b.order,
);

export const featuredProjects = orderedProjects.filter(
  (project) => project.featured,
);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProject(slug: string): Project | undefined {
  if (orderedProjects.length < 2) return undefined;

  const currentIndex = orderedProjects.findIndex(
    (project) => project.slug === slug,
  );

  if (currentIndex === -1) return undefined;

  return orderedProjects[(currentIndex + 1) % orderedProjects.length];
}
