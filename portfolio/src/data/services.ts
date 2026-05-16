export interface Service {
  id: string;
  number: string;
  icon: string;
  title: string;
  titleAr: string;
  description: string;
  features: string[];
  startingPrice?: string;
}

export const services: Service[] = [
  {
    id: "ai-landing-pages",
    number: "01",
    icon: "🧠",
    title: "AI Landing Pages",
    titleAr: "صفحات هبوط مدعومة بالذكاء الاصطناعي",
    description:
      "Cinematic, conversion-optimized landing pages powered by AI personalization. Arabic RTL built-in. Optimized for Saudi audiences and GCC search — not translated, built native.",
    features: [
      "Full Arabic RTL architecture",
      "AI-personalized copy",
      "GCC SEO optimization",
      "Mobile-first responsive",
      "Framer Motion animations",
      "Google Analytics + Meta Pixel",
    ],
  },
  {
    id: "ai-automation",
    number: "02",
    icon: "⚙️",
    title: "AI Automation Systems",
    titleAr: "أنظمة الأتمتة بالذكاء الاصطناعي",
    description:
      "End-to-end workflow automation using n8n, Claude AI, and webhook infrastructure. Eliminate manual operations. Scale without headcount. Your business runs 24/7.",
    features: [
      "n8n workflow design",
      "WhatsApp Business API",
      "Lead pipeline automation",
      "Webhook infrastructure",
      "CRM integration",
      "AI email sequences",
    ],
  },
  {
    id: "saas-development",
    number: "03",
    icon: "🚀",
    title: "SaaS Development",
    titleAr: "تطوير منصات SaaS المتكاملة",
    description:
      "Full-stack SaaS products from zero to launch. Auth, payments, subscriptions, multi-tenancy, dashboards — production-ready in weeks, not months.",
    features: [
      "Next.js 15 + TypeScript",
      "Prisma + PostgreSQL",
      "Authentication (NextAuth)",
      "Subscription payments",
      "Admin dashboards",
      "Multi-tenant architecture",
    ],
  },
  {
    id: "arabic-rtl-ux",
    number: "04",
    icon: "🌐",
    title: "Arabic RTL UX",
    titleAr: "تجارب رقمية عربية أصيلة",
    description:
      "Truly bilingual, culturally-aware digital experiences. Not a LTR site with a translation layer — a RTL-first architecture that feels native to Arabic speakers from line one.",
    features: [
      "RTL-first CSS architecture",
      "Cairo + Tajawal typography",
      "Bidirectional content",
      "Arabic-aware components",
      "Cultural UX considerations",
      "GCC market adaptation",
    ],
  },
];

export const automationFlows = [
  {
    id: "n8n-workflows",
    icon: "🤖",
    title: "n8n AI Workflows",
    description:
      "Complex multi-step automations connecting your tools, APIs, and AI models. Trigger-based, webhook-driven, fully monitored.",
    flow: ["Trigger", "AI Process", "Transform", "Output"],
  },
  {
    id: "whatsapp-systems",
    icon: "💬",
    title: "WhatsApp Systems",
    description:
      "Automated WhatsApp order notifications, customer follow-ups, lead capture, and business messaging — in Arabic and English.",
    flow: ["Customer", "WhatsApp API", "Business Logic", "Response"],
  },
  {
    id: "lead-pipelines",
    icon: "⚡",
    title: "Lead Pipelines",
    description:
      "Automated lead capture, scoring, CRM sync, and follow-up sequences. No lead falls through the cracks ever again.",
    flow: ["Lead In", "Score", "CRM Sync", "Nurture"],
  },
  {
    id: "webhook-infra",
    icon: "🔗",
    title: "Webhook Infrastructure",
    description:
      "Real-time webhook systems connecting payments, orders, users, and notifications into a unified operational backbone.",
    flow: ["Event", "Webhook", "Validate", "Action"],
  },
];

export const processSteps = [
  {
    number: "01",
    icon: "🔍",
    title: "Discovery",
    subtitle: "Business goals, market context, target audience, competitive landscape",
  },
  {
    number: "02",
    icon: "🎯",
    title: "Strategy",
    subtitle: "Architecture planning, tech stack selection, roadmap definition",
  },
  {
    number: "03",
    icon: "🏗️",
    title: "Build",
    subtitle: "Full-stack development, UI/UX implementation, QA testing",
  },
  {
    number: "04",
    icon: "⚡",
    title: "Automation",
    subtitle: "Workflow automation, AI integration, webhook systems",
  },
  {
    number: "05",
    icon: "🚀",
    title: "Launch",
    subtitle: "Deploy, SEO optimization, monitoring setup, go-live",
  },
  {
    number: "06",
    icon: "📈",
    title: "Optimize",
    subtitle: "Analytics review, performance iterations, scale planning",
  },
];
