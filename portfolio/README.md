# ◆ Alamgir — AI Builder Portfolio

> **World-class cinematic portfolio for an AI Automation Engineer & Full-Stack SaaS Developer focused on Saudi & GCC businesses.**

Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Dark premium UI, cinematic gradients, glassmorphism, and a signature **Digital Storybook** project experience.

---

## ✨ Features

- **Cinematic Hero** — animated grid canvas with floating particles and scan lines
- **Digital Storybook** — interactive page-flip project showcase (data-driven, zero hardcoding)
- **JSON-driven projects** — add new projects by editing `src/data/projects.ts` only
- **Bilingual (AR/EN)** — Arabic RTL-native with Cairo + Tajawal fonts
- **Premium animations** — Framer Motion throughout with scroll-triggered reveals
- **SEO optimized** — metadata, Open Graph, Twitter cards, structured data (JSON-LD)
- **Performance first** — Next.js 15 with Turbopack, optimized fonts, minimal bundle
- **Production-ready** — security headers, type-safe, ESLint configured

---

## 🚀 Quick Start

```bash
# 1. Clone / unzip the project
cd alamgir-portfolio

# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.example .env.local

# 4. Edit your env variables (site URL, WhatsApp number, etc.)
nano .env.local

# 5. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout, metadata, SEO, fonts
│   └── page.tsx            ← Main page (assembles all sections)
├── components/
│   ├── ui/
│   │   └── Loader.tsx      ← Cinematic loading experience
│   ├── layout/
│   │   └── Nav.tsx         ← Fixed navigation with scroll effects
│   └── sections/
│       ├── HeroSection.tsx         ← Fullscreen hero with canvas grid
│       ├── StorySection.tsx        ← Founder story with stat cards
│       ├── StorybookSection.tsx    ← ⭐ Signature page-flip projects
│       ├── ServicesSection.tsx     ← Automation + Services grids
│       ├── ProofSection.tsx        ← Process timeline + Testimonials
│       └── CTASection.tsx          ← Final CTA + Footer
├── data/
│   ├── projects.ts         ← 📋 ALL PROJECT DATA HERE
│   ├── services.ts         ← Services, automation flows, process steps
│   └── testimonials.ts     ← Testimonials / proof
├── hooks/                  ← Custom React hooks (extend as needed)
└── styles/
    └── globals.css         ← CSS variables + global styles
```

---

## ➕ Adding a New Project

Edit **`src/data/projects.ts`** and add to the `projects` array:

```typescript
{
  id: "my-new-project",
  slug: "my-new-project",
  page: 5,
  label: "E-Commerce",
  title: "LUX TIME",
  titleAr: "لوكس تايم",
  tagline: "Premium Watch E-Commerce for Saudi Market",
  description: "A luxury watch store...",
  descriptionAr: "متجر ساعات فاخر...",
  challenge: "Saudi luxury buyers had no...",
  solution: "Built with Moyasar payments...",
  stack: ["Next.js", "Moyasar", "Mada", "Apple Pay", "Supabase"],
  metrics: [
    { value: "SAR", label: "Local Payments" },
    { value: "3x", label: "Conversion Rate" },
    { value: "AR", label: "Arabic First" },
    { value: "∞", label: "Product Scale" },
  ],
  outcome: "Launched GCC's first luxury watch...",
  accentColor: "#C9A84C",
  ctaLabel: "View Store",
  ctaHref: "https://luxtime.sa",
  category: "E-Commerce",
}
```

The Storybook section renders it automatically. **No UI changes needed.** ✅

---

## 🎨 Design System

### Colors (CSS Variables)
```css
--gold: #C9A84C          /* Primary gold accent */
--gold-2: #E8C97A        /* Lighter gold */
--gold-dim: #8B6F2E      /* Dimmed gold for subtle text */
--bg: #0A0A0B            /* Deepest background */
--bg-2: #111114          /* Section backgrounds */
--bg-3: #161619          /* Card backgrounds */
--surface: #1E1E24       /* UI surface elements */
--text: #F0EDE6          /* Primary text */
--text-2: #B8B4AA        /* Secondary text */
--text-3: #6B6860        /* Muted/placeholder text */
```

### Fonts
- **English:** Geist (headings + body)
- **Arabic:** Cairo + Tajawal (bilingual content)

---

## 🌐 Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments on every push.

**Recommended settings:**
- Framework: Next.js
- Build Command: `npm run build`
- Output Directory: `.next`
- Region: Bahrain (`me-1`) for GCC-optimized edge delivery

---

## 📋 Customization Checklist

- [ ] Update `src/data/projects.ts` with your real projects
- [ ] Update `src/data/testimonials.ts` with real client quotes
- [ ] Set your WhatsApp number in `.env.local`
- [ ] Set your Cal.com / Calendly link in `.env.local`
- [ ] Update social links in `CTASection.tsx` and `Footer`
- [ ] Add your Google Analytics ID in `.env.local`
- [ ] Replace OG image at `public/og-image.png` (1200×630px)
- [ ] Update JSON-LD structured data in `layout.tsx`
- [ ] Add your real name and domain in `layout.tsx` metadata

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Fonts | Geist, Cairo (Google Fonts) |
| Deployment | Vercel (Bahrain edge) |
| Architecture | Modular, data-driven |

---

## 📞 Contact

Built by **Alamgir** — AI Builder & Solo Founder, Riyadh, Saudi Arabia 🇸🇦

- WhatsApp: [+966 XXX XXX XXX](https://wa.me/966000000000)
- LinkedIn: [linkedin.com/in/alamgir](https://linkedin.com/in/alamgir)
- Instagram: [@alamgir](https://instagram.com/alamgir)
