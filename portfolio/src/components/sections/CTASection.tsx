"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function FinalCTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="final-cta"
      ref={ref}
      className="relative text-center overflow-hidden"
      style={{ background: "var(--bg-2)", padding: "140px 40px" }}
    >
      {/* Top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--gold-border), transparent)",
        }}
      />

      {/* Center glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "700px",
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="section-label"
            style={{ display: "block", textAlign: "center" }}
          >
            Let&apos;s Build Together
          </span>
          <div
            className="w-12 h-[1px] mx-auto my-4"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--gold), transparent)",
            }}
          />
        </motion.div>

        <motion.h2
          className="font-bold tracking-tighter mb-6"
          style={{
            fontSize: "clamp(36px, 6vw, 72px)",
            color: "var(--white)",
            lineHeight: 1.05,
            marginTop: "16px",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Ready to Build a<br />
          <span style={{ color: "var(--gold)" }}>Smarter Digital</span>
          <br />
          Experience?
        </motion.h2>

        <motion.div
          className="font-ar mb-8 text-xl"
          style={{
            color: "var(--gold)",
            fontWeight: 300,
            direction: "rtl",
            opacity: 0.75,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 0.75, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          هل أنت مستعد لبناء تجربة رقمية أذكى؟
        </motion.div>

        <motion.p
          className="mx-auto mb-12"
          style={{
            fontSize: "16px",
            color: "var(--text-2)",
            maxWidth: "500px",
            lineHeight: 1.8,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Whether you need an AI landing page, a full SaaS product, or an
          automation system — let&apos;s make it happen. Bilingual. Fast. Built
          for GCC.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* WhatsApp */}
          <a
            href="https://wa.me/966000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-full font-medium text-[14px] tracking-wide transition-all duration-300"
            style={{ background: "#25D366", color: "#fff" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#22c55e";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 16px 40px rgba(37,211,102,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#25D366";
              (e.currentTarget as HTMLElement).style.transform = "none";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Me
          </a>

          {/* Book Consultation */}
          <a
            href="#"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-full font-medium text-[14px] tracking-wide transition-all duration-300"
            style={{ background: "var(--gold)", color: "#0A0A0B" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--gold-2)";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow =
                "0 16px 40px rgba(201,168,76,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--gold)";
              (e.currentTarget as HTMLElement).style.transform = "none";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            📅 Book Consultation
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/alamgir"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[14px] tracking-wide transition-all duration-300"
            style={{
              background: "transparent",
              color: "var(--text)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
              (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "rgba(255,255,255,0.15)";
              (e.currentTarget as HTMLElement).style.color = "var(--text)";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      className="flex flex-col sm:flex-row items-center justify-between gap-5 px-10 py-8 border-t"
      style={{
        background: "var(--bg)",
        borderColor: "var(--border)",
      }}
    >
      <div className="text-[13px] tracking-wide" style={{ color: "var(--gold)" }}>
        ◆ AL BUILDER · Riyadh, KSA 🇸🇦
      </div>
      <div className="text-[12px]" style={{ color: "var(--text-3)" }}>
        © 2025 · AI-Powered · Built in Next.js 15 · GCC-Focused
      </div>
      <div className="flex gap-6">
        {["GitHub", "Instagram", "LinkedIn"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-[12px] transition-colors duration-300 hover:text-gold"
            style={{ color: "var(--text-3)", textDecoration: "none" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--gold)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--text-3)")
            }
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
