export interface Project {
  id: string;
  slug: string;
  page: number;
  label: string;
  title: string;
  titleAr: string;
  tagline: string;
  description: string;
  descriptionAr: string;
  challenge: string;
  solution: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  outcome: string;
  accentColor: string;
  ctaLabel: string;
  ctaHref: string;
  category: string;
}

export const projects: Project[] = [
  {
    id: "promptifill",
    slug: "promptifill",
    page: 1,
    label: "AI SaaS",
    title: "PromptiFill",
    titleAr: "برومبت فيل",
    tagline: "AI Prompt Generator That Thinks Like a Marketer",
    description:
      "A full-stack SaaS where users generate, score, and save AI prompts across 10 categories. Bilingual Arabic/English. Subscription-gated with Whop payments and Claude AI at its core.",
    descriptionAr:
      "منصة SaaS متكاملة لتوليد نصوص الذكاء الاصطناعي بالعربية والإنجليزية",
    challenge:
      "Arabic-speaking marketers had zero AI prompt tools built for their language and business context. Every existing tool was designed for Western audiences and failed at RTL, cultural nuance, and Arabic SEO needs.",
    solution:
      "Built a dual-model SaaS using Claude Sonnet for generation and Haiku for scoring — with full RTL UI, Arabic-native prompts across 10 categories, Google OAuth, and automated Whop subscription webhooks for instant tier upgrades.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Claude API",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Whop Payments",
      "Tailwind CSS",
      "Vercel",
      "RTL Support",
    ],
    metrics: [
      { value: "10", label: "Prompt Categories" },
      { value: "3", label: "Subscription Tiers" },
      { value: "2", label: "AI Models (Sonnet + Haiku)" },
      { value: "2", label: "Languages (AR + EN)" },
    ],
    outcome:
      "First Arabic-native AI prompt SaaS in the GCC market. Fully automated subscription lifecycle with zero manual intervention.",
    accentColor: "#C9A84C",
    ctaLabel: "View Live Product",
    ctaHref: "#",
    category: "SaaS",
  },
  {
    id: "orderflow",
    slug: "orderflow",
    page: 2,
    label: "Restaurant Tech",
    title: "OrderFlow",
    titleAr: "أوردر فلو",
    tagline: "WhatsApp-Powered Digital Ordering for Saudi Restaurants",
    description:
      "A complete digital ordering system with QR-code menus, customer-facing ordering flows, owner admin dashboards, and real-time WhatsApp notifications. Built specifically for the Saudi F&B market.",
    descriptionAr: "نظام طلب رقمي متكامل للمطاعم السعودية عبر واتساب",
    challenge:
      "Saudi restaurants were stuck relying on paper menus, phone calls, and WhatsApp screenshots. No automation, no analytics, no brand presence — losing orders and customer data every single day.",
    solution:
      "QR-code-driven ordering pages, real-time WhatsApp notifications to restaurant owners, bilingual customer menus in Arabic and English, and an admin dashboard with full order history — all priced in SAR.",
    stack: [
      "Next.js",
      "TypeScript",
      "WhatsApp Business API",
      "Prisma",
      "PostgreSQL",
      "Railway",
      "Vercel",
      "Arabic RTL",
      "Moyasar (SAR)",
      "Tailwind CSS",
    ],
    metrics: [
      { value: "3", label: "Pricing Tiers (SAR)" },
      { value: "2x", label: "Faster Order Processing" },
      { value: "RT", label: "WhatsApp Notifications" },
      { value: "0", label: "Manual Steps Required" },
    ],
    outcome:
      "Restaurant owners go live in 24 hours. Orders processed 2x faster. Full digital paper trail replacing WhatsApp chaos.",
    accentColor: "#C9A84C",
    ctaLabel: "View Case Study",
    ctaHref: "#",
    category: "B2B SaaS",
  },
  {
    id: "company-saas",
    slug: "company-management-saas",
    page: 3,
    label: "Enterprise SaaS",
    title: "Company Management SaaS",
    titleAr: "منصة إدارة الشركات",
    tagline: "Multi-Tenant Enterprise Platform with AI Employees",
    description:
      "A full enterprise SaaS with role-based access control, AI-powered employee integration via Claude, Arabic RTL dashboard, onboarding wizards, notification systems, and a complete pre-launch checklist system.",
    descriptionAr: "منصة SaaS متعددة المستأجرين مع موظفين مدعومين بالذكاء الاصطناعي",
    challenge:
      "GCC enterprises had no multi-tenant SaaS solution with Arabic-first UX, built-in AI automation for internal workflows, and RBAC — forcing them to use Western tools that ignored their language and compliance needs.",
    solution:
      "Architected a full multi-tenant platform with Claude-powered AI employees, role-based dashboards per user type, Arabic RTL throughout, onboarding wizards, real-time notification infrastructure, and a modular feature system built to scale.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Claude API",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Multi-tenancy",
      "RBAC",
      "Arabic RTL",
      "Vercel",
      "Railway",
    ],
    metrics: [
      { value: "MT", label: "Multi-Tenant Architecture" },
      { value: "AI", label: "Employees Built In" },
      { value: "RBAC", label: "Role-Based Access" },
      { value: "RTL", label: "Arabic-First UI" },
    ],
    outcome:
      "Enterprise-grade SaaS shipped and deployed. AI employee modules reduce internal ops workload by automating repetitive tasks.",
    accentColor: "#C9A84C",
    ctaLabel: "View Architecture",
    ctaHref: "#",
    category: "Enterprise",
  },
  {
    id: "bizmind-pro",
    slug: "bizmind-pro",
    page: 4,
    label: "AI Business Platform",
    title: "BizMind Pro",
    titleAr: "بيزمايند برو",
    tagline: "7-Module AI Business Intelligence Platform for GCC Founders",
    description:
      "A seven-module AI business platform targeting GCC and MENA business owners — CEO advisory chat, ad analysis, cash flow tracking, content generation, competitor radar, and pricing optimization.",
    descriptionAr: "منصة ذكاء أعمال بسبعة وحدات للمؤسسين في دول الخليج",
    challenge:
      "GCC founders had no AI-powered business intelligence tool that understood their market — existing tools gave generic Western advice with no awareness of Saudi regulations, VAT, or GCC competitive dynamics.",
    solution:
      "Built 7 AI modules powered by Claude: CEO Advisory Chat, Ad Copy Analyzer, Cash Flow Tracker, Content Generator, Competitor Radar, Pricing Optimizer, and Business Insights Dashboard — all with Arabic support.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Claude API",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Chart.js",
      "Arabic RTL",
      "Tailwind CSS",
    ],
    metrics: [
      { value: "7", label: "AI Business Modules" },
      { value: "GCC", label: "Market Focused" },
      { value: "RT", label: "AI Advisory Chat" },
      { value: "2", label: "Languages" },
    ],
    outcome:
      "First GCC-native AI business intelligence suite. Founders get market-aware AI advice in Arabic and English.",
    accentColor: "#C9A84C",
    ctaLabel: "Explore Platform",
    ctaHref: "#",
    category: "AI Platform",
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getFeaturedProjects = () => projects.slice(0, 3);
