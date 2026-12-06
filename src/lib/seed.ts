import type { Inquiry, Post, Project, Service, SiteSettings } from "./types";

export const seedSettings: SiteSettings = {
  company: "Turn2Grow",
  shortName: "T2G",
  email: "hello@turn2grow.com",
  phone: "+1 (555) 204-7269",
  location: "Remote · Worldwide",
  heroTitle: "THE NEXT GENERATION OF DIGITAL GROWTH",
  heroText:
    "We turn ambitious ideas into real, working platforms — ones that attract customers, earn trust, and scale with your business.",
  aboutTitle: "WE DON'T BUILD AVERAGE. WE BUILD WHAT GROWS.",
  aboutText:
    "Turn2Grow is a software development partner for companies that refuse to blend in. We combine sharp strategy, thoughtful design, and engineering that holds up under real traffic.",
  stats: [
    { value: "99%", label: "Uptime across platforms" },
    { value: "95%", label: "Pages faster than industry average" },
    { value: "2X", label: "Faster delivery cycles" },
  ],
  socials: {
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
};

export const seedServices: Service[] = [
  {
    slug: "web-development",
    title: "Modern Web Development",
    tagline: "BUILT TO PERFORM",
    description:
      "Fast, accessible, conversion-focused websites and web apps built with Next.js, React and modern tooling.",
    icon: "code",
    features: ["Next.js & React apps", "Headless CMS integrations", "Design systems", "Core Web Vitals optimization"],
    order: 1,
  },
  {
    slug: "seo-growth",
    title: "SEO That Compounds",
    tagline: "DISCOVERED BY DESIGN",
    description:
      "Technical SEO, content architecture and structured data that help your business get found — and stay found.",
    icon: "search",
    features: ["Technical audits", "Content strategy", "Schema & metadata", "Analytics & reporting"],
    order: 2,
  },
  {
    slug: "custom-platforms",
    title: "Custom Platforms",
    tagline: "BUILT AROUND YOU",
    description:
      "Dashboards, portals and internal tools that replace spreadsheets and give your team real leverage.",
    icon: "layers",
    features: ["Role-based access", "Real-time data", "Third-party APIs", "Automation workflows"],
    order: 3,
  },
  {
    slug: "cloud-devops",
    title: "Cloud & Performance",
    tagline: "SCALE WITHOUT DRAMA",
    description:
      "Deployment pipelines, observability and infrastructure that keep your product fast under pressure.",
    icon: "cloud",
    features: ["CI/CD pipelines", "Edge caching", "Monitoring & alerts", "Security hardening"],
    order: 4,
  },
];

export const seedProjects: Project[] = [
  {
    title: "Northstar Analytics",
    slug: "northstar-analytics",
    category: "SaaS Platform",
    summary: "A real-time analytics dashboard that turns messy data into daily decisions.",
    description:
      "We rebuilt Northstar's analytics suite from the ground up with a streaming data pipeline, role-based workspaces and a dashboard that loads in under a second — even with millions of events.",
    image: "/art/project-1.svg",
    tags: ["Next.js", "MongoDB", "Charts", "Realtime"],
    link: "#",
    year: "2026",
    featured: true,
    order: 1,
  },
  {
    title: "Vela Commerce",
    slug: "vela-commerce",
    category: "E-Commerce",
    summary: "A headless storefront engineered for speed and a 38% lift in conversions.",
    description:
      "A composable commerce experience with instant search, edge-rendered product pages and a checkout that never gets in the way. Designed to grow with the catalog, not against it.",
    image: "/art/project-2.svg",
    tags: ["Headless", "Stripe", "Edge", "SEO"],
    link: "#",
    year: "2025",
    featured: true,
    order: 2,
  },
  {
    title: "Orbit Field Service",
    slug: "orbit-field-service",
    category: "Operations",
    summary: "Dispatch, tracking and invoicing in one platform for field teams.",
    description:
      "Orbit replaced a patchwork of spreadsheets and messaging threads with one operational hub: live job assignment, GPS check-ins, offline-capable mobile views and automated invoicing.",
    image: "/art/project-3.svg",
    tags: ["Mobile", "Maps", "Automation", "MongoDB"],
    link: "#",
    year: "2025",
    featured: true,
    order: 3,
  },
  {
    title: "Halo Health Portal",
    slug: "halo-health-portal",
    category: "Healthcare",
    summary: "A secure patient portal with zero-trust access and a calmer experience.",
    description:
      "A HIPAA-minded patient experience with encrypted records, audit trails and an interface that makes booking, messaging and results feel effortless.",
    image: "/art/project-4.svg",
    tags: ["Security", "Auth", "Accessibility", "API"],
    link: "#",
    year: "2024",
    featured: true,
    order: 4,
  },
  {
    title: "Studio Kinfolk",
    slug: "studio-kinfolk",
    category: "Brand & Web",
    summary: "An editorial portfolio that makes a creative studio impossible to ignore.",
    description:
      "A motion-rich portfolio with a custom CMS, case-study templates and image pipelines tuned for a flawless score on every device.",
    image: "/art/project-5.svg",
    tags: ["Design", "CMS", "Motion", "Performance"],
    link: "#",
    year: "2024",
    featured: false,
    order: 5,
  },
  {
    title: "Gridline Workflow",
    slug: "gridline-workflow",
    category: "Internal Tools",
    summary: "Automated approvals that saved a logistics team 20 hours a week.",
    description:
      "A lightweight internal tool connecting email, inventory and accounting — with rules that remove repetitive admin work and a clear audit trail for every action.",
    image: "/art/project-6.svg",
    tags: ["Automation", "Integrations", "Dashboards"],
    link: "#",
    year: "2024",
    featured: false,
    order: 6,
  },
];

export const seedPosts: Post[] = [
  {
    title: "Why the MERN Stack Still Powers Modern Web Apps",
    slug: "why-mern-stack-powers-modern-web-apps",
    excerpt: "A practical look at why MongoDB, Express, React and Node remain a dependable foundation for product teams.",
    category: "Engineering",
    readTime: "6 min read",
    image: "/art/blog-1.svg",
    published: true,
    content: `## A stack that stays out of your way

When you build a product that has to change every week, the stack matters less than how quickly your team can move. MERN keeps that friction low: one language across the stack, a flexible document database, and a UI layer with an enormous ecosystem.

## Flexible data from day one

MongoDB lets you model data around how your product actually works. Early-stage products change shape constantly — rigid schemas turn every pivot into a migration project.

- Iterate on features without rewriting the database
- Store structured and semi-structured content side by side
- Scale reads with indexes that match real queries

## React keeps the interface predictable

Component-driven UI means the second feature is easier than the first. Pair it with a framework like Next.js and you get server rendering, routing and performance budgets built in.

## The verdict

MERN isn't fashionable. It is dependable, hireable and fast to ship with — which is exactly what growing businesses need.`,
  },
  {
    title: "Core Web Vitals Are a Business Metric",
    slug: "core-web-vitals-are-a-business-metric",
    excerpt: "Speed isn't a developer vanity metric. Here's how performance shows up in revenue, retention and rankings.",
    category: "Performance",
    readTime: "5 min read",
    image: "/art/blog-2.svg",
    published: true,
    content: `## Speed is part of the product

A slow page is a broken first impression. Visitors don't see your architecture — they feel the delay, and they leave.

## What actually moves the needle

- Serve the right image size for every viewport
- Render critical content on the server
- Remove third-party scripts that block the main thread
- Cache aggressively at the edge

## Measure before you optimize

Field data beats lab data. Start with real user monitoring, find the slowest journey, and fix the thing that actually costs you customers.

Performance is not a feature you add at the end. It is a decision you make at the start.`,
  },
  {
    title: "Designing Dashboards People Actually Use",
    slug: "designing-dashboards-people-actually-use",
    excerpt: "Most dashboards are data dumps. A useful one answers a question in under five seconds.",
    category: "Product",
    readTime: "7 min read",
    image: "/art/blog-3.svg",
    published: true,
    content: `## Start with the decision

Before choosing a chart, ask what decision the user makes after looking at it. If there's no decision, there's no dashboard.

## A simple hierarchy

1. The headline number they check every morning
2. The trend that explains whether it's good or bad
3. The drill-down that tells them what to do next

## Make the state obvious

Use color sparingly and consistently. Empty states, loading states and errors deserve as much care as the happy path.

Good dashboards don't impress. They inform.`,
  },
  {
    title: "A Practical Guide to Secure APIs",
    slug: "practical-guide-to-secure-apis",
    excerpt: "Authentication, authorization and the small habits that stop the most common production incidents.",
    category: "Security",
    readTime: "8 min read",
    image: "/art/blog-4.svg",
    published: true,
    content: `## Trust nothing by default

Zero trust isn't a product you buy — it's a set of assumptions you make. Validate input at every boundary and assume every request is hostile until proven otherwise.

## The basics that matter

- Hash passwords with a modern algorithm
- Keep secrets out of source control
- Set short-lived, httpOnly session cookies
- Rate-limit expensive endpoints

## Log for the incident you haven't seen yet

Useful logs make the difference between a five-minute fix and a weekend. Record what changed, who changed it, and when.`,
  },
  {
    title: "When Should You Build Custom Software?",
    slug: "when-should-you-build-custom-software",
    excerpt: "Off-the-shelf tools are great — until they become the bottleneck. Here's how to know when it's time.",
    category: "Strategy",
    readTime: "6 min read",
    image: "/art/blog-5.svg",
    published: true,
    content: `## Start with the constraint

Custom software makes sense when a tool limits how you serve customers, not because a feature list looks exciting.

## Signs it's time

- Your team has built a spreadsheet on top of a spreadsheet
- A manual process is growing faster than your headcount
- The tool's roadmap doesn't include what your business needs

## Start smaller than you think

Build the narrowest thing that removes the constraint, then expand. The goal is leverage, not a giant launch.`,
  },
  {
    title: "How We Ship in Two-Week Cycles",
    slug: "how-we-ship-in-two-week-cycles",
    excerpt: "Our delivery rhythm, explained — from the first workshop to the first release and everything after.",
    category: "Process",
    readTime: "4 min read",
    image: "/art/blog-6.svg",
    published: true,
    content: `## Week zero is the most important

We start by agreeing on what success looks like. A measurable goal beats a long feature list every time.

## The rhythm

- Monday: review priorities and demo what's ready
- Midweek: unblock decisions before they become delays
- Friday: ship to a real environment, even if it's small

## Feedback beats guesswork

Short cycles surface wrong assumptions early. That is the whole point — not to be busy, but to learn quickly.`,
  },
];

export const seedInquiries: Inquiry[] = [];
