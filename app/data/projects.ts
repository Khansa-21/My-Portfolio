export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: string;
  role: string;
  description: string;
  whyItMatters: string;
  systemDetails: [string, string][];
  image: string;
  imageAlt: string;
  liveUrl: string | null;
  sourceUrl: string;
  sourceLabel: string;
  stack: string[];
  highlights: string[];
  architecture: { title: string; detail: string }[];
  notes: string[];
};

export const projects: Project[] = [
  {
    slug: "university-resource-hub",
    number: "01",
    title: "University Resource Hub",
    category: "Full-stack university booking system",
    status: "Portfolio project · Live demo",
    role: "Solo developer",
    description:
      "A booking system for university labs and shared equipment with availability checks, approvals, waitlists, training rules, and QR check-in.",
    whyItMatters:
      "Designed to replace manual booking records with a clearer process for finding, reserving, approving, and checking in to shared resources.",
    systemDetails: [
      [
        "Core logic",
        "The API checks roles, training eligibility, booking duration, and time overlap before a reservation is approved or queued.",
      ],
      [
        "Outcome",
        "A deployed portfolio demo with the frontend on Vercel, backend on Azure App Service, and Azure SQL Database.",
      ],
    ],
    image: "/projects/resource-hub-home.png",
    imageAlt:
      "University Resource Hub homepage for booking labs and equipment.",
    liveUrl: "https://lab-booking-project.vercel.app/",
    sourceUrl: "https://github.com/Khansa-21/lab-booking-project",
    sourceLabel: "Source code",
    stack: [
      "Angular 22",
      "SCSS",
      "TypeScript",
      "Express 5",
      "SQL Server",
      "Sequelize",
      "Azure",
    ],
    highlights: [
      "Student, teacher, and admin role-based access",
      "Overlap validation, waitlist promotion, and no-show release",
      "Training eligibility, QR check-in, and Brevo email flows",
    ],
    architecture: [
      {
        title: "Frontend",
        detail: "Angular 22 application hosted on Vercel",
      },
      {
        title: "Application API",
        detail: "Express 5 and TypeScript backend on Azure App Service",
      },
      {
        title: "Database",
        detail: "Azure SQL Database accessed through Sequelize ORM",
      },
    ],
    notes: ["Frontend on Vercel · API on Azure App Service"],
  },
  {
    slug: "flowcodify",
    number: "02",
    title: "Flowcodify",
    category: "Final Year Project · Team project",
    status: "Final-year team project · Live demo",
    role: "Backend Developer",
    description:
      "A visual-to-code workspace that turns prompts, flowcharts, and wireframes into editable and previewable applications.",
    whyItMatters:
      "It helps turn an early visual idea into an editable starting point for a web application.",
    systemDetails: [
      [
        "Core logic",
        "Visual workspace requests are handled through backend services, authentication, data models, and AI integrations.",
      ],
      [
        "Outcome",
        "A live team project that supports prompt, flowchart, and wireframe workflows.",
      ],
    ],
    image: "/projects/flowcodify-home.jpeg",
    imageAlt: "Flowcodify homepage showing visual-to-code workspace features.",
    liveUrl: "https://www.flowcodify.app/",
    sourceUrl: "https://github.com/Khansa-21/Flowcodify-FYP",
    sourceLabel: "Source code",
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Stripe",
      "OpenAI API",
    ],
    highlights: [
      "Prompt-to-code, flowchart-to-code, and wireframe-to-code workspaces",
      "Authentication, GitHub integration, and project workspace support",
      "Backend APIs, database models, AI integration and Payment gateway",
    ],
    architecture: [
      {
        title: "Workspace",
        detail: "React and Vite client with visual editors and live previews",
      },
      {
        title: "Application API",
        detail: "Node.js and Express services for authentication and projects",
      },
      {
        title: "Data and services",
        detail: "MongoDB, OpenAI API, GitHub OAuth, and code runner support",
      },
    ],
    notes: ["Backend development in a team project"],
  },
  {
    slug: "subvio",
    number: "03",
    title: "Subvio",
    category: "Subscription tracker",
    status: "Personal project · In development",
    role: "Solo developer",
    description:
      "A subscription tracker for recording recurring services, reviewing spending, managing renewal dates, and sending reminders.",
    whyItMatters:
      "It helps users understand recurring costs and act before subscriptions renew or become overdue.",
    systemDetails: [
      [
        "Core logic",
        "The API manages subscriptions, protected sessions, payment webhooks, reminder workflows, and smart import review.",
      ],
      [
        "Outcome",
        "An MIT-licensed project in active development with Swagger and OpenAPI documentation included.",
      ],
    ],
    image: "/projects/subvio-home.png",
    imageAlt:
      "Subvio subscription tracker homepage with dark and gold interface.",
    liveUrl: null,
    sourceUrl: "https://github.com/Khansa-21/SUBVIO",
    sourceLabel: "Source code",
    stack: [
      "React",
      "Tailwind CSS",
      "Express 5",
      "MongoDB",
      "Stripe",
      "Upstash",
      "Arcjet",
      "Swagger",
    ],
    highlights: [
      "Subscription management, search, export, and smart import review",
      "Stripe Checkout with server-side webhook handling",
      "Renewal reminders, Brevo email, Arcjet protection, and Swagger docs",
    ],
    architecture: [
      {
        title: "Frontend",
        detail: "React client with Redux state and protected dashboard routes",
      },
      {
        title: "Application API",
        detail: "Express 5 API with JWT in HTTP-only cookies",
      },
      {
        title: "Data and services",
        detail: "MongoDB, Stripe, Upstash, Brevo, Arcjet, and Swagger",
      },
    ],
    notes: ["MIT licensed"],
  },
  {
    slug: "brandless-watches",
    number: "04",
    title: "Brandless Watches",
    category: "Frontend commerce experience",
    status: "Personal project · Live demo",
    role: "Solo frontend developer",
    description:
      "A polished watch storefront built around product discovery, a persistent cart, and a clear checkout journey.",
    whyItMatters:
      "It shows how a focused frontend can guide users from browsing products to placing an order without adding unnecessary complexity.",
    notes: ["Solo frontend project · Live on Netlify"],
    image: "/projects/brandless-watches.png",
    imageAlt: "Brandless Watches storefront",
    liveUrl: "https://watchbrand.netlify.app",
    sourceUrl: "https://github.com/Khansa-21/brandless-watch-commerce",
    sourceLabel: "Source code",
    stack: ["React", "CSS", "React Context", "LocalStorage"],
    highlights: [
      "Search, category, brand, color, and price filters",
      "Product pages with recommendations and purchase information",
      "Persistent cart, checkout totals, and COD confirmation",
      "Responsive layouts, theme switching, and WhatsApp order handoff",
    ],
    architecture: [
      {
        title: "Storefront",
        detail:
          "React pages handle product browsing, filtering, product details, and responsive layouts.",
      },
      {
        title: "Cart state",
        detail:
          "React Context manages cart items, quantities, checkout totals, and order state.",
      },
      {
        title: "Browser storage",
        detail:
          "LocalStorage keeps cart data and the selected color theme after a browser refresh.",
      },
    ],
    systemDetails: [
      [
        "Frontend",
        "React provides storefront pages, responsive layouts, and interface behavior.",
      ],
      [
        "Product catalog",
        "A local product data source supplies searchable products, categories, colors, brands, and prices.",
      ],
      [
        "Cart state",
        "React Context manages cart updates, quantity merging, calculated totals, and checkout information.",
      ],
      [
        "Persistence",
        "LocalStorage preserves the cart and theme preference without a database for this frontend demo.",
      ],
    ],
  },
  {
    slug: "tech-daily-digest-agent",
    number: "05",
    title: "Tech Daily Digest Agent",
    category: "RSS-powered digest · Python",
    status: "NEXLEVR internship project",
    role: "Developer · NEXLEVR internship",
    description:
      "A Python tool that reads five technology RSS feeds and writes a dated Markdown digest with story links and brand-post ideas.",
    whyItMatters:
      "It turns updates from multiple technology feeds into a readable, source-linked brief. Optional AI summaries build on the feed-based mode.",
    systemDetails: [
      [
        "Input",
        "Reads five technology RSS feeds and uses useful summaries supplied by the feeds by default.",
      ],
      [
        "Output",
        "Writes a five-story Markdown digest with source links and brand-post ideas; it does not publish to social accounts.",
      ],
    ],
    image: "/projects/tech-daily-digest-agent.svg",
    imageAlt:
      "Illustrated cover showing technology feeds flowing into a daily digest.",
    liveUrl: null,
    sourceUrl: "https://github.com/Khansa-21/tech-daily-digest-agent",
    sourceLabel: "Source code",
    stack: [
      "Python",
      "RSS",
      "Markdown",
      "Gemini API (optional)",
      "OpenAI API (optional)",
    ],
    highlights: [
      "Collects stories from five technology RSS feeds",
      "Creates a dated Markdown digest with story source links",
      "Supports optional AI summaries and does not invent missing feed summaries",
    ],
    architecture: [
      {
        title: "Feed input",
        detail: "Reads five technology RSS feeds and their available summaries.",
      },
      {
        title: "Digest output",
        detail:
          "Generates a dated Markdown file with five stories, source links, and brand-post ideas.",
      },
      {
        title: "Optional AI",
        detail:
          "Gemini or OpenAI can be enabled for AI-generated summaries; the default mode uses feed summaries.",
      },
    ],
    notes: ["NEXLEVR internship project · Local CLI, no hosted demo"],
  },
  {
    slug: "product-price-assistant",
    number: "06",
    title: "Product Price Assistant",
    category: "AI tool calling · Python CLI",
    status: "NEXLEVR internship project",
    role: "Developer · NEXLEVR internship",
    description:
      "A Python CLI that answers product-price questions by asking Gemini to call a local catalog lookup instead of guessing prices.",
    whyItMatters:
      "Grounding price answers in a local product catalog keeps them tied to available data rather than model guesses.",
    systemDetails: [
      [
        "Tool loop",
        "Gemini can request the product lookup function; the script runs it and sends the result back to the model.",
      ],
      [
        "Catalog",
        "The lookup reads product names and prices from products.json and returns a match or a not-found result.",
      ],
    ],
    image: "/projects/product-price-assistant.svg",
    imageAlt:
      "Illustrated cover showing a product-price question answered from a local catalog.",
    liveUrl: null,
    sourceUrl: "https://github.com/Khansa-21/product-price-assistant",
    sourceLabel: "Source code",
    stack: ["Python", "Google Gemini API", "Function calling", "JSON"],
    highlights: [
      "Uses Gemini function calling to request product-price lookups",
      "Reads prices from a local products.json catalog",
      "Returns catalog results to the model for a grounded final answer",
    ],
    architecture: [
      {
        title: "CLI",
        detail: "Accepts a product-price question and starts the conversation.",
      },
      {
        title: "Gemini",
        detail:
          "Chooses whether to request the available product lookup function.",
      },
      {
        title: "Local catalog",
        detail:
          "Looks up product names and prices in products.json and returns the result.",
      },
    ],
    notes: ["NEXLEVR internship project · Local CLI, no hosted demo"],
  },
];
