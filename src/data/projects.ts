import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "kebunku",
    name: "Kebunku",
    category: "Mobile App · IoT · Backend",
    description:
      "An IoT-based hydroponic monitoring and management system connecting sensor data from ESP32 devices with a mobile application and backend services.",
    overview: [
      "Kebunku is an IoT-based hydroponic monitoring and management system. ESP32 devices read water temperature, pH, nutrient concentration, and water level, then send the readings to a backend that stores them and pushes them to a React Native (Expo) mobile app.",
      "The system spans device firmware, an Express + TypeScript API, a PostgreSQL database managed through Prisma, and a real-time layer built with Redis and Socket.IO.",
    ],
    problem: [
      "Small hydroponic growers check pH, nutrient concentration (PPM), water temperature, and water level by hand. Readings are sporadic, and pumps run on fixed schedules instead of following the actual condition of the water.",
      "Without recorded sensor history, it is hard to tell whether a change in nutrients or pump timing helped the plants.",
    ],
    build: [
      {
        title: "Mobile application",
        detail:
          "React Native (Expo) app with 10 screens, Zustand state, and React Navigation for live monitoring, alerts, and analytics.",
      },
      {
        title: "Backend API",
        detail:
          "Express v5 REST API in TypeScript with 12 feature modules, JWT access and refresh tokens, Zod validation, Helmet, and rate limiting.",
      },
      {
        title: "Database layer",
        detail:
          "Prisma with PostgreSQL for sensor readings, devices, plant types, alerts, and users.",
      },
      {
        title: "Real-time layer",
        detail:
          "Redis and Socket.IO push new sensor readings and alerts to the app.",
      },
      {
        title: "IoT integration",
        detail:
          "ESP32 firmware (PlatformIO) reads DS18B20, PH-4502C, TDS, HC-SR04, and ACS712 sensors, drives a pump relay, and provisions WiFi and API key through a captive portal.",
      },
      {
        title: "Background jobs",
        detail:
          "Cron jobs aggregate daily data, evaluate alert thresholds, and clean up old records.",
      },
    ],
    architecture: {
      summary:
        "Sensor readings move from ESP32 devices through the Express API into PostgreSQL, while the real-time layer delivers updates to the mobile application.",
      flow: [
        {
          label: "ESP32 + Sensors",
          detail: "DS18B20 · PH-4502C · TDS · HC-SR04 · ACS712",
        },
        {
          label: "Backend API",
          detail: "Express · TypeScript · JWT",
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
          detail: "React Native (Expo) · Zustand",
        },
      ],
      notes: [
        "ESP32 devices post readings to the REST API; the API stores them and publishes the update over Socket.IO.",
        "Alert rules compare each reading against per-plant-type pH and PPM ranges stored in the database.",
      ],
    },
    challenges: [
      {
        title: "Delivering sensor updates to the mobile app",
        challenge:
          "ESP32 sensor data needs to reach the mobile application without the client repeatedly requesting updates.",
        approach:
          "Real-time communication between the backend and the mobile application using Socket.IO, with Redis supporting the real-time layer.",
        solution:
          "The API publishes each stored reading over Socket.IO rooms scoped to the user's devices, and Redis keeps events in sync across backend instances.",
      },
      {
        title: "Bringing a new device online without a reflash",
        challenge:
          "Setting WiFi credentials and an API key on an ESP32 normally means connecting it to a computer and rebuilding the firmware.",
        approach: "A captive portal served by the ESP32 itself.",
        solution:
          "The firmware starts its own access point, serves a small config page, and saves the WiFi details and API key to NVS so a new device is provisioned from a phone.",
      },
    ],
    solutions: [
      "Sensor readings are stored in PostgreSQL and pushed to the app over Socket.IO, so the dashboard updates without polling.",
      "Per-plant-type pH and PPM ranges drive alert thresholds, and on-device sensor offsets are adjustable from the app.",
      "Daily cron jobs aggregate readings and prune old data to keep queries fast.",
    ],
    contribution: [
      "Built the Express + TypeScript backend, including authentication, the device and monitoring modules, and the Socket.IO real-time layer.",
      "Built the React Native (Expo) app with the monitoring, analytics, and alert screens.",
      "Wrote the ESP32 firmware for the sensor stack and the captive-portal provisioning flow.",
    ],
    techStack: [
      {
        label: "Mobile",
        items: [
          "React Native (Expo)",
          "Zustand",
          "React Navigation",
          "React Native Chart Kit",
        ],
      },
      {
        label: "Backend",
        items: ["Node.js", "Express", "TypeScript", "Zod", "JWT"],
      },
      { label: "Database", items: ["Prisma", "PostgreSQL"] },
      { label: "Real-time", items: ["Redis", "Socket.IO"] },
      {
        label: "IoT",
        items: [
          "ESP32",
          "Arduino (PlatformIO)",
          "DS18B20",
          "PH-4502C",
          "TDS",
          "HC-SR04",
          "ACS712",
        ],
      },
    ],
    tags: ["React Native", "Express", "Socket.IO", "PostgreSQL", "ESP32", "TypeScript"],
    preview: {
      kind: "mobile",
      src: "/projects/kebunku/dashboard.jpeg",
      alt: "Kebunku mobile application interface preview",
      caption:
        "Mobile telemetry interface for hydroponic sensor monitoring and pump control.",
    },
    screenshots: [
      {
        kind: "mobile",
        src: "/projects/kebunku/dashboard.jpeg",
        alt: "Kebunku dashboard with health index and sensor cards",
        caption:
          "Dashboard with a health index and live pH, temperature, PPM, and water-level cards.",
      },
      {
        kind: "mobile",
        src: "/projects/kebunku/monitoring.jpeg",
        alt: "Kebunku monitoring screen with sensor charts",
        caption: "Sensor monitoring with history charts and pump controls.",
      },
      {
        kind: "mobile",
        src: "/projects/kebunku/analytics.jpeg",
        alt: "Kebunku analytics overview",
        caption: "Analytics with daily and weekly trends and generated insights.",
      },
      {
        kind: "mobile",
        src: "/projects/kebunku/profile.jpeg",
        alt: "Kebunku profile and settings",
        caption: "Plant catalog, device settings, and profile.",
      },
    ],
    links: {
      github: "https://github.com/Rasa50/Kebunku",
    },
    showVideo: true,
    featured: true,
    order: 1,
  },
  {
    slug: "padel-venue",
    name: "Padel Venue Platform",
    category: "Full-Stack Web App · Booking System",
    description:
      "A single-venue padel court booking platform with player, cashier, manager, and owner roles, plus live match scoring and an in-app photobooth.",
    overview: [
      "The platform runs one padel venue and adapts its interface to four roles: players book courts, cashiers record walk-in transactions, managers run daily operations, and the owner sets schedules, pricing policy, and loyalty rules.",
      "Beyond booking, it adds a social layer: hosts record matches on a tap-to-score board, spectators follow live scores with a party code, and players turn match photos into framed strips they can share.",
    ],
    problem: [
      "Court bookings were taken over chat and phone, so double bookings and lost slots were common.",
      "Online and walk-in sales lived in separate places, and the owner had no single view of occupancy, revenue, or busy versus quiet hours.",
    ],
    build: [
      {
        title: "Role-based access",
        detail:
          "Player, cashier, manager, super admin, and owner roles enforced in the API and reflected in the interface.",
      },
      {
        title: "Booking and slot locking",
        detail:
          "Date, court, and time-slot selection with temporary slot locks and a database check that blocks double bookings.",
      },
      {
        title: "Offline cashier",
        detail:
          "Walk-in and phone bookings with cash, QRIS, transfer, or card payment, plus an optional check-in at the time of sale.",
      },
      {
        title: "Activity and live score",
        detail:
          "Hosts create matches, score point by point with undo and redo, and lock the final result.",
      },
      {
        title: "Join Party",
        detail:
          "A short party code lets guests watch a live match read-only from their own device.",
      },
      {
        title: "Photobooth",
        detail:
          "Front and back camera capture, an optional 3/5/10-second timer, 1–3 shots, per-photo zoom and crop on a frame, then export as a 1080×1350 or 1080×1920 strip.",
      },
      {
        title: "Owner reporting",
        detail:
          "Revenue, expenses, gross profit, occupancy, and CSV export for the owner dashboard.",
      },
    ],
    architecture: {
      summary:
        "Next.js App Router hosts both the interface and the route handlers in one deployable. Data is stored in a local SQLite database through better-sqlite3, with modules separated by domain so the data layer can move to PostgreSQL and Redis later.",
      flow: [
        {
          label: "Customer / Staff",
          detail: "Next.js web client",
        },
        {
          label: "Route Handlers",
          detail: "Auth · bookings · payments · matches · photobooth",
        },
        {
          label: "Domain Modules",
          detail: "Booking · activity · loyalty · reporting",
        },
        {
          label: "SQLite",
          detail: "better-sqlite3 local database",
        },
      ],
      realtime: {
        title: "Live score",
        flow: [
          { label: "Host scores", detail: "Scoreboard page" },
          { label: "Match event saved", detail: "match_events table" },
          { label: "Polling", detail: "Every 2 seconds" },
          { label: "Spectator", detail: "Join Party view" },
        ],
      },
      notes: [
        "Slot availability is checked in the API, so two overlapping checkouts cannot confirm the same court and time.",
        "Match scores are stored as point-by-point events, which powers undo, redo, score locking, and the live feed.",
        "Photobooth images are composed on the client with canvas, then stored on the server.",
      ],
    },
    challenges: [
      {
        title: "Preventing double bookings",
        challenge:
          "Two people can open the same slot at the same time; a UI-only check still lets both confirm.",
        approach:
          "Validate availability in the API and hold a slot lock during checkout.",
        solution:
          "The booking handler re-checks the slot against the database inside the transaction and rejects a second confirmation.",
      },
      {
        title: "Scoring padel rules correctly",
        challenge:
          "Padel scoring (15–30–40, golden point, tie-breaks, best of three) is easy to get subtly wrong while a host taps quickly during a match.",
        approach: "Model each tap as an event instead of overwriting a total.",
        solution:
          "Scores are derived from an ordered event log, so undo and redo are exact and the spectator feed replays the same events.",
      },
      {
        title: "Composing photobooth strips in the browser",
        challenge:
          "Photos need to be cropped onto transparent slots in an admin-uploaded frame without a server-side image pipeline.",
        approach:
          "Draw the frame and the shots onto a canvas at a fixed output size.",
        solution:
          "Transparent regions of the frame are treated as photo slots, and per-photo zoom and position are applied on the canvas before export.",
      },
    ],
    solutions: [
      "Slot availability is enforced in the API, so a court cannot be double-booked even when two checkouts overlap.",
      "Scores come from an event log, which keeps undo, redo, score locking, and the spectator view consistent.",
      "The photobooth runs fully on the client and exports a fixed-resolution strip for social sharing.",
    ],
    contribution: [
      "Built the Next.js app with route handlers for auth, bookings, availability, matches, photobooth, and reports.",
      "Implemented the host scoreboard with point-by-point events, undo and redo, and a spectator live view.",
      "Implemented the photobooth capture and canvas composition flow.",
      "Built the cashier and owner reporting screens with CSV export.",
    ],
    techStack: [
      {
        label: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
      },
      { label: "Backend", items: ["Next.js Route Handlers", "Node.js"] },
      { label: "Data", items: ["better-sqlite3"] },
      { label: "Auth", items: ["bcryptjs", "JWT sessions"] },
      {
        label: "Media & Docs",
        items: ["Canvas API", "qrcode", "jsQR", "jsPDF"],
      },
    ],
    tags: ["Next.js", "TypeScript", "SQLite", "GSAP", "Canvas API", "RBAC"],
    preview: {
      kind: "web",
      src: "/projects/padelbase/Customer/landing-page.png",
      alt: "Padel venue booking platform landing page",
      caption:
        "Animated landing page for court booking, built with GSAP and ScrollTrigger.",
    },
    screenshots: [
      {
        kind: "web",
        src: "/projects/padelbase/Customer/landing-page.png",
        alt: "Padel venue landing page hero",
        caption: "Public landing page with court, pricing, and booking sections.",
      },
      {
        kind: "web",
        src: "/projects/padelbase/Customer/booking.png",
        alt: "Padel court booking flow",
        caption: "Court and time-slot booking with availability checks.",
      },
      {
        kind: "web",
        src: "/projects/padelbase/Customer/user-home.png",
        alt: "Padel player home screen",
        caption: "Player home with upcoming bookings and quick actions.",
      },
      {
        kind: "web",
        src: "/projects/padelbase/Customer/scoreboard.png",
        alt: "Padel live scoreboard",
        caption: "Tap-to-score board for live padel matches.",
      },
      {
        kind: "web",
        src: "/projects/padelbase/Customer/photobooth.png",
        alt: "Padel photobooth screen",
        caption:
          "In-app photobooth that composes match photos into a shareable strip.",
      },
      {
        kind: "web",
        src: "/projects/padelbase/staff/dashboard.png",
        alt: "Padel staff dashboard",
        caption: "Staff dashboard for daily venue operations.",
      },
      {
        kind: "web",
        src: "/projects/padelbase/staff/kasir.png",
        alt: "Padel cashier screen",
        caption: "Cashier screen for walk-in bookings and payments.",
      },
      {
        kind: "web",
        src: "/projects/padelbase/owner/dashboard.png",
        alt: "Padel owner reporting dashboard",
        caption: "Owner dashboard with revenue, occupancy, and profit reporting.",
      },
    ],
    links: {},
    showVideo: false,
    featured: true,
    order: 2,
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
    problem: [
      "The warung took orders over chat and recorded them by hand, so order status, payment proof, and stock counts were spread across messages and paper.",
      "Staff needed to see new orders as they arrived without refreshing a page.",
    ],
    build: [
      {
        title: "Customer ordering",
        detail:
          "Browse the menu, build a seblak order with toppings and spice level, and pay by QRIS.",
      },
      {
        title: "Admin dashboard",
        detail:
          "Manage orders, products, toppings, ingredients, and stall information from one panel.",
      },
      {
        title: "Payment verification",
        detail:
          "Staff confirm QRIS payment proofs before an order moves to processing.",
      },
      {
        title: "Stock monitoring",
        detail:
          "Ingredient stock is tracked against menu items to flag shortages.",
      },
      {
        title: "Order management",
        detail:
          "Orders move through pending, processing, ready, and declined states.",
      },
      {
        title: "Real-time order updates",
        detail:
          "New and updated orders are pushed to the dashboard with Server-Sent Events.",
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
      {
        title: "Keeping stock consistent with orders",
        challenge:
          "Menu items are built from shared ingredients, so one order can reduce several stock counts.",
        approach:
          "Track ingredients separately from products and decrement them when an order is confirmed.",
        solution:
          "The Express API updates ingredient stock inside the same Prisma transaction that confirms the order.",
      },
    ],
    solutions: [
      "Order status changes are delivered over Server-Sent Events, keeping the interface updated without a polling loop.",
      "Ingredient stock is decremented inside the order transaction, so the menu reflects what is actually available.",
    ],
    contribution: [
      "Built the Next.js + TypeScript frontend with the customer menu, cart, order status, and admin dashboard.",
      "Built the Express + Prisma API for orders, products, toppings, ingredients, and dashboard data.",
      "Implemented the Server-Sent Events stream for live order updates.",
    ],
    techStack: [
      { label: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { label: "Backend", items: ["Express", "Node.js"] },
      {
        label: "Database",
        items: ["Prisma", "PostgreSQL", "Supabase"],
      },
      { label: "Real-time", items: ["Server-Sent Events"] },
    ],
    tags: ["Next.js", "Express", "Prisma", "Supabase", "SSE"],
    preview: {
      kind: "web",
      src: "/projects/wsmz/preview.png",
      alt: "Warung Seblak Mamah Zahwa customer landing page",
      caption:
        "Customer landing page with order tracking and the menu entry point.",
    },
    screenshots: [
      {
        kind: "web",
        src: "/projects/wsmz/preview.png",
        alt: "Warung Seblak Mamah Zahwa landing page",
        caption: "Customer landing page and order-tracking entry point.",
      },
      {
        kind: "web",
        src: "/projects/wsmz/menu-seblak.png",
        alt: "Warung Seblak menu with toppings and spice level",
        caption: "Seblak menu with toppings and spice options.",
      },
      {
        kind: "web",
        src: "/projects/wsmz/menu-makanan.png",
        alt: "Warung Seblak food menu",
        caption: "Food menu with products and prices.",
      },
      {
        kind: "web",
        src: "/projects/wsmz/menu-minuman.png",
        alt: "Warung Seblak drinks menu",
        caption: "Drinks menu with products and prices.",
      },
      {
        kind: "web",
        src: "/projects/wsmz/checkout.png",
        alt: "Warung Seblak checkout",
        caption: "Checkout with order summary and QRIS payment.",
      },
      {
        kind: "web",
        src: "/projects/wsmz/tracking-order.png",
        alt: "Warung Seblak order tracking",
        caption: "Order tracking with real-time status updates.",
      },
      {
        kind: "web",
        src: "/projects/wsmz/dashboard-admin.png",
        alt: "Warung Seblak admin dashboard",
        caption: "Admin dashboard for orders, products, payments, and stock.",
      },
    ],
    links: {
      github: "https://github.com/Rasa50/Frontend-WSMZ",
    },
    featured: true,
    order: 3,
  },
  {
    slug: "pelajarin",
    name: "PELAJARIN",
    category: "Next.js Web App · Adaptive UI · Gamified Learning",
    description:
      "A gamified learning web app for SMP and SMA students whose interface and difficulty adapt to preferences, device, progress, and time of day.",
    overview: [
      "PELAJARIN is a responsive web app for junior and senior high school students. It combines a Duolingo-style learning path with an interface that adapts its theme, text size, layout, and navigation to the student's preferences, device, and time of day.",
      "The same app serves three roles: students learn, teachers manage classes and grade weights, and parents follow their child's progress in a read-only dashboard.",
    ],
    problem: [
      "Learning apps adapt content difficulty but keep the same interface for everyone, so readability and engagement suffer in different contexts, such as studying on a phone in a moving vehicle versus at night on a laptop.",
      "Students, teachers, and parents also need different views of the same progress data without exposing the student's personal interface choices.",
    ],
    build: [
      {
        title: "Onboarding",
        detail:
          "Pick level and grade, subjects, theme, text size, and study habits, then optionally join a class with a teacher's code.",
      },
      {
        title: "Adaptive interface",
        detail:
          "Theme, text size, card order, and navigation switch between a bottom bar on phones and a side rail on wider screens.",
      },
      {
        title: "Gamified practice",
        detail:
          "Learning path, practice sets, instant feedback, XP, streaks, and level progression.",
      },
      {
        title: "Adaptive difficulty",
        detail:
          "Difficulty moves up, stays, or drops based on the last five answers in each subject.",
      },
      {
        title: "Teacher dashboard",
        detail:
          "Class summaries, per-student progress, hardest topics, grade weights, and class codes.",
      },
      {
        title: "Parent dashboard",
        detail:
          "Read-only cards with per-subject grades, progress, and recent activity, linked with a student code.",
      },
      {
        title: "Adaptation controls",
        detail:
          "A settings page explains and toggles each adaptation type and can reset to default.",
      },
    ],
    architecture: {
      summary:
        "A single Next.js App Router project uses route groups for the student, teacher, and parent areas. State lives in React context and demo data in local modules, so the prototype runs without a backend.",
      flow: [
        {
          label: "Student / Teacher / Parent",
          detail: "Next.js route groups",
        },
        {
          label: "React Context",
          detail: "Auth and app state",
        },
        {
          label: "Local data modules",
          detail: "Subjects · questions · gamification",
        },
        {
          label: "UI rules",
          detail: "Theme · layout · difficulty adaptation",
        },
      ],
      notes: [
        "Route groups (app), (teacher), and (parent) keep each role's navigation separate while sharing one layout system.",
        "Difficulty, XP, and grades are computed by plain functions in src/lib/gamification.ts.",
        "The prototype uses static data; the PRD plans a teacher content editor and a real database.",
      ],
    },
    challenges: [
      {
        title: "Adaptive UI without losing consistency",
        challenge:
          "The interface changes with time, device, and progress, but users must still recognize navigation and core actions.",
        approach:
          "Limit automatic changes to order, density, and theme, and keep manual settings above automatic ones.",
        solution:
          "Adaptation only reorders and re-densifies content, never hides core navigation, and every automatic change can be disabled from settings.",
      },
      {
        title: "Separating grades from gamification",
        challenge:
          "XP, levels, and grades measure different things; mixing them would let playtime inflate academic scores.",
        approach: "Keep two independent calculations.",
        solution:
          "XP and level track engagement, while grades use difficulty-weighted scoring per subject; neither feeds the other.",
      },
    ],
    solutions: [
      "Adaptation is rule-based and explainable, with controls that let students turn each type on or off.",
      "Difficulty adjusts per subject from the last five answers, so growth in one subject does not skew another.",
      "Grades are difficulty-weighted, so answering harder questions correctly is worth more than a raw percentage.",
    ],
    contribution: [
      "Built the responsive landing page, onboarding flow, and student dashboard with the shared design system.",
      "Implemented the adaptive layout rules for theme, text size, navigation, and card density.",
      "Implemented the gamification logic for XP, levels, streaks, and difficulty adjustment.",
      "Built the teacher and parent dashboards with role-based route groups.",
    ],
    techStack: [
      {
        label: "Frontend",
        items: ["Next.js 15", "React 19", "TypeScript"],
      },
      { label: "Styling", items: ["Tailwind CSS v4"] },
      { label: "State", items: ["React Context"] },
      { label: "Fonts", items: ["Baloo 2", "Plus Jakarta Sans"] },
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Adaptive UI",
      "Gamification",
    ],
    preview: {
      kind: "web",
      src: "/projects/pelajarin/landing-page.png",
      alt: "PELAJARIN adaptive learning landing page",
      caption:
        "Landing page introducing the adaptive learning experience for SMP and SMA students.",
    },
    screenshots: [
      {
        kind: "web",
        src: "/projects/pelajarin/landing-page.png",
        alt: "PELAJARIN landing page hero",
        caption: "Landing page explaining the adaptive UI and school roles.",
      },
      {
        kind: "web",
        src: "/projects/pelajarin/login-orangtua-guru.png",
        alt: "PELAJARIN teacher and parent login",
        caption: "Shared sign-in for teachers and parents.",
      },
      {
        kind: "web",
        src: "/projects/pelajarin/onboarding-siswa.png",
        alt: "PELAJARIN student onboarding",
        caption: "Student onboarding for level, subjects, and study preferences.",
      },
      {
        kind: "web",
        src: "/projects/pelajarin/siswa/beranda.png",
        alt: "PELAJARIN student home",
        caption:
          "Student dashboard with streak, XP, daily goal, and the next lesson.",
      },
      {
        kind: "web",
        src: "/projects/pelajarin/siswa/kelas.png",
        alt: "PELAJARIN student classes",
        caption: "Class and subject view.",
      },
      {
        kind: "web",
        src: "/projects/pelajarin/siswa/progres.png",
        alt: "PELAJARIN student progress",
        caption: "Progress view with XP and level tracking.",
      },
      {
        kind: "web",
        src: "/projects/pelajarin/guru/dashboard.png",
        alt: "PELAJARIN teacher dashboard",
        caption: "Teacher dashboard with class summaries and grade weights.",
      },
      {
        kind: "web",
        src: "/projects/pelajarin/orangtua/dashboard.png",
        alt: "PELAJARIN parent dashboard",
        caption: "Parent dashboard with read-only progress and grades.",
      },
    ],
    links: {
      github: "https://github.com/RIFKY26/pleajarinfix",
    },
    showVideo: false,
    featured: true,
    order: 4,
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
