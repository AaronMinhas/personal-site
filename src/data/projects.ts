export interface Project {
  title: string;
  startYear: number;
  endYear?: number; // Omit for ongoing projects.
  course?: string;
  summary?: string;
  description: string;
  details: string;
  images?: { src: string; alt: string; label?: string; compareThemes?: boolean }[];
  links?: { label: string; href: string }[];
  tags: string[];
}

export const projects: Project[] = [
  {
    title: "Homelab",
    summary: "My self-hosted infrastructure.",
    startYear: 2025,
    description:
      "I run Jellyfin and Home Assistant on Linux virtual machines hosted on ESXi. They share storage on a Synology NAS.",
    details:
      "I set up DNS and Traefik so I can reach each service by name over HTTPS. Uptime Kuma lets me know when a service goes down.",
    tags: ["linux", "esxi", "docker", "traefik"],
  },
  {
    title: "Dynamic Fit",
    course: "COMP4050",
    summary: "A 3D bin packing optimiser for warehouse order fulfilment.",
    startYear: 2026,
    endYear: 2026,
    description:
      "I was Scrum Master for the team that built FitPortal. Warehouse staff use it to enter orders, check which boxes are in stock and review packing plans.",
    details:
      "I built sign-in with Supabase and added role checks to the FastAPI backend. Any staff member can draft an order. Only supervisors and admins can finalise it, which updates the box inventory.",
    images: [
      {
        src: "/images/projects/dynamic-fit.png",
        label: "115 items in five boxes",
        alt: "FitPortal’s order details screen showing 115 items packed into five boxes",
      },
      {
        src: "/images/projects/fitportal-overview.png",
        label: "Order status dashboard",
        alt: "FitPortal dashboard listing orders and their optimisation status",
      },
      {
        src: "/images/projects/order-lifecycle.svg",
        label: "Order lifecycle",
        alt: "How a draft order moves through optimisation to finalisation, including holds and archiving",
      },
      {
        src: "/images/projects/fitportal-architecture.svg",
        label: "FitPortal architecture",
        alt: "How the React portal connects to Supabase Auth, FastAPI, PostgreSQL, FitSolver and FitVisualiser",
      },
      {
        src: "/images/projects/database-tables.svg",
        label: "FitPortal database tables",
        alt: "The six portal tables and how orders relate to items and saved packing plans",
      },
      {
        src: "/images/projects/visualiser-handoff.svg",
        label: "I worked with the solver and visualiser teams so staff could open a single 3D packing plan with a short-lived link, keeping login tokens out of the URL.",
        alt: "How a short-lived link lets FitVisualiser retrieve one saved packing plan from the portal API",
      },
      {
        src: "/images/projects/fitvisualiser-packed-order.png",
        label: "Visualiser team’s 3D view",
        alt: "A packed order displayed in FitVisualiser after the handoff from FitPortal",
      },
    ],
    links: [
      { label: "FitPortal source", href: "https://github.com/AaronMinhas/comp4050-portal" },
      { label: "Full project", href: "https://github.com/Wasif-ZA/dynamic-fit" },
    ],
    tags: ["python", "fastapi", "supabase", "docker"],
  },
  {
    title: "This Website",
    summary: "My personal site, built with Astro.",
    startYear: 2025,
    description:
      "I wanted a simple homepage and a place to document what I’m working on. I built the site with Astro and TypeScript and host it on Cloudflare Workers.",
    details:
      "Drag the divider above to compare themes. The preview loads two copies of the homepage, one light and one dark, so I never have to retake a screenshot.",
    images: [
      {
        src: "/",
        compareThemes: true,
        alt: "My homepage in light mode on the left and dark mode on the right",
      },
    ],
    links: [{ label: "Source code", href: "https://github.com/AaronMinhas/personal-site" }],
    tags: ["astro", "typescript", "cloudflare"],
  },
  {
    title: "Autonomous Bridge",
    course: "ENGG3000",
    summary: "An ESP32-based drawbridge with automated traffic and boat detection.",
    startYear: 2025,
    endYear: 2025,
    description:
      "I wrote the state machine that stops traffic, lifts the deck for a boat and reopens the road once the deck is down.",
    details:
      "I used FreeRTOS to run the control loop on one ESP32 core and handle networking on the other. I also helped build a dashboard that let us simulate a crossing without the hardware.",
    images: [
      {
        src: "/images/projects/bridge-model.jpeg",
        label: "The model with the deck lowered",
        alt: "Model drawbridge with arched supports, traffic lights and ultrasonic sensors",
      },
      {
        src: "/images/projects/bridge-team.jpeg",
        label: "Our team with the bridge and test boat",
        alt: "The bridge team with the model, control dashboard and test boat in the workshop",
      },
      {
        src: "/images/projects/bridge.png",
        label: "Bridge dashboard in test mode",
        alt: "Bridge dashboard in test mode showing signals, sensor readings and the activity log",
      },
    ],
    links: [{ label: "Source code", href: "https://github.com/AaronMinhas/ENGG_TuePM" }],
    tags: ["c++", "esp32", "freertos", "websockets"],
  },
  {
    title: "BladeRunner",
    course: "ENGG2000",
    summary: "A carriage control system with wireless communication and onboard sensors.",
    startYear: 2024,
    endYear: 2024,
    description:
      "I wrote a Python relay that takes commands from the central controller over UDP, forwards them to the carriage’s ESP32 over TCP and sends replies back.",
    details:
      "I also worked on the motor and sensor firmware. During testing, the LEDs told us which way the carriage was moving. Green meant forward and blue meant reverse.",
    images: [
      {
        src: "/images/projects/bladerunner-track.jpeg",
        label: "Both carriages on the test rail",
        alt: "Black and white BladeRunner carriages suspended from the test rail with blue LEDs lit",
      },
      {
        src: "/images/projects/bladerunner-detail.jpeg",
        label: "Status lights on carriage 95",
        alt: "Close-up of the carriage rollers, mounting brackets and red status lights",
      },
    ],
    links: [
      { label: "Source code", href: "https://github.com/ToasteeAus/ENGG_WedPM_Comm_1" },
      { label: "Demo on LinkedIn", href: "https://www.linkedin.com/posts/aaronminhas_thread-13-this-is-our-engg3000-project-activity-7256434810741547008-Emoi" },
    ],
    tags: ["python", "c++", "esp32"],
  },
];
