"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "3+", label: "SaaS Products Shipped" },
  { value: "GCC", label: "Market Focus" },
  { value: "AI", label: "Powered Stack" },
  { value: "RTL", label: "Native UX" },
];

const tags = [
  "Next.js 15",
  "Claude AI",
  "Arabic RTL",
  "Prisma + PostgreSQL",
  "GCC Payments",
  "n8n Automation",
  "WhatsApp API",
  "Framer Motion",
];

export default function StorySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="story"
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "var(--bg-2)", padding: "120px 40px" }}
    >
      {/* Subtle top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--gold-border), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left: Visual card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="relative rounded-2xl border p-8 gold-top"
            style={{
              background: "var(--bg-3)",
              borderColor: "var(--border)",
            }}
          >
            {/* Profile row */}
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, var(--gold-dim), var(--gold))",
                  color: "#0A0A0B",
                }}
              >
                A
              </div>
              <div>
                <div
                  className="text-[15px] font-semibold"
                  style={{ color: "var(--white)" }}
                >
                  Alamgir · أَلَمْگِير
                </div>
                <div
                  className="text-[12px]"
                  style={{ color: "var(--text-3)" }}
                >
                  AI Builder · Solo Founder · Riyadh, KSA 🇸🇦
                </div>
              </div>
            </div>

            {/* Bio card */}
            <div
              className="rounded-xl border p-4 mb-5 text-[13px] leading-relaxed"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-2)",
              }}
            >
              Building AI-powered SaaS for the GCC market. Bilingual by default.
              RTL-native. Arabic-first UX. Powered by Next.js + Claude AI.
              Shipping products that speak the language of Saudi business.
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div
                  key={s.value}
                  className="rounded-xl border p-4 text-center"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <span
                    className="block text-3xl font-bold tracking-tight mb-1"
                    style={{ color: "var(--gold)" }}
                  >
                    {s.value}
                  </span>
                  <span
                    className="text-[10px] uppercase tracking-[0.12em]"
                    style={{ color: "var(--text-3)" }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Text content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">The Founder Story</span>
          <h2
            className="font-semibold leading-[1.1] tracking-tight mb-6"
            style={{
              fontSize: "clamp(32px, 4.5vw, 52px)",
              color: "var(--white)",
            }}
          >
            Building the{" "}
            <span style={{ color: "var(--gold)" }}>Future</span> of
            <br />
            Saudi Digital Business.
          </h2>
          <p
            className="text-[15px] leading-[1.85] mb-4"
            style={{ color: "var(--text-2)" }}
          >
            I started with a simple observation: Saudi businesses were
            underserved by generic Western tech products. No Arabic RTL. No GCC
            payment rails. No cultural context. Just tools built for Silicon
            Valley that got dropped into the GCC and called "global."
          </p>
          <p
            className="text-[15px] leading-[1.85] mb-4"
            style={{ color: "var(--text-2)" }}
          >
            So I built it.{" "}
            <span style={{ color: "var(--gold)", fontWeight: 500 }}>
              AI-powered systems
            </span>{" "}
            that speak Arabic natively, integrate with Saudi payment
            infrastructure, and automate the operations that hold businesses
            back. Products that don&apos;t translate — they originate.
          </p>
          <p
            className="text-[15px] leading-[1.85] mb-8"
            style={{ color: "var(--text-2)" }}
          >
            From WhatsApp ordering systems for Riyadh restaurants to
            multi-tenant SaaS platforms for enterprise clients — every product I
            ship is built with{" "}
            <span style={{ color: "var(--gold)", fontWeight: 500 }}>
              one market in mind: yours.
            </span>
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full border text-[12px] tracking-wide transition-colors duration-300 cursor-default"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-2)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.borderColor =
                    "var(--gold-border-2)";
                  (e.target as HTMLElement).style.color = "var(--gold)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.borderColor = "var(--border)";
                  (e.target as HTMLElement).style.color = "var(--text-2)";
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
