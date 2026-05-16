"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { processSteps } from "@/data/services";
import { testimonials } from "@/data/testimonials";

export function ProcessSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="process"
      ref={ref}
      style={{ background: "var(--bg-2)", padding: "120px 40px", overflow: "hidden" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label" style={{ display: "block", textAlign: "center" }}>
            The Process
          </span>
          <h2
            className="font-semibold tracking-tight"
            style={{
              fontSize: "clamp(32px, 5vw, 58px)",
              color: "var(--white)",
              lineHeight: 1.1,
            }}
          >
            From Idea to{" "}
            <span style={{ color: "var(--gold)" }}>Launch</span>
            <br />
            in 6 Chapters.
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            className="absolute top-7 left-7 right-7 h-[1px] hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), rgba(201,168,76,0.25), transparent)",
            }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <motion.div
                  className="w-14 h-14 rounded-full border flex items-center justify-center text-xl mb-5 relative z-10 transition-all duration-300"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--bg-3)",
                  }}
                  whileHover={{
                    borderColor: "var(--gold)",
                    background: "rgba(201,168,76,0.1)",
                    scale: 1.1,
                    transition: { duration: 0.25 },
                  }}
                >
                  {step.icon}
                </motion.div>
                <span
                  className="block text-[10px] tracking-[0.2em] mb-1.5"
                  style={{ color: "var(--gold-dim)" }}
                >
                  {step.number}
                </span>
                <h4
                  className="text-[13px] font-semibold mb-2"
                  style={{ color: "var(--white)" }}
                >
                  {step.title}
                </h4>
                <p
                  className="text-[11px] leading-[1.6]"
                  style={{ color: "var(--text-3)" }}
                >
                  {step.subtitle}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="proof"
      ref={ref}
      style={{ background: "var(--bg)", padding: "120px 40px" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label" style={{ display: "block", textAlign: "center" }}>
            Social Proof
          </span>
          <h2
            className="font-semibold tracking-tight"
            style={{
              fontSize: "clamp(32px, 5vw, 58px)",
              color: "var(--white)",
              lineHeight: 1.1,
            }}
          >
            Results That{" "}
            <span style={{ color: "var(--gold)" }}>Speak.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              className="relative rounded-2xl border p-8 transition-all duration-400"
              style={{
                background: "var(--bg-3)",
                borderColor: "var(--border)",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -4,
                borderColor: "rgba(201,168,76,0.2)",
                transition: { duration: 0.3 },
              }}
            >
              {/* Metric */}
              <div className="absolute top-6 right-6 text-right">
                <div
                  className="text-2xl font-bold tracking-tight"
                  style={{ color: "var(--gold)" }}
                >
                  {t.metric}
                </div>
                <div
                  className="text-[10px] uppercase tracking-[0.1em]"
                  style={{ color: "var(--text-3)" }}
                >
                  {t.metricLabel}
                </div>
              </div>

              {/* Quote mark */}
              <div
                className="text-5xl font-serif mb-3 leading-none opacity-30"
                style={{ color: "var(--gold)" }}
              >
                "
              </div>

              <p
                className="text-[14px] leading-[1.8] mb-6 italic"
                style={{ color: "var(--text-2)" }}
              >
                {t.quote}
              </p>

              {/* Arabic quote */}
              {t.quoteAr && (
                <p
                  className="font-ar text-[12px] leading-relaxed mb-6 pb-6 border-b"
                  style={{
                    color: "var(--gold-dim)",
                    direction: "rtl",
                    textAlign: "right",
                    borderColor: "var(--border)",
                    fontStyle: "italic",
                  }}
                >
                  {t.quoteAr}
                </p>
              )}

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--gold-dim), var(--gold))",
                    color: "#0A0A0B",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="text-[14px] font-semibold"
                    style={{ color: "var(--white)" }}
                  >
                    {t.author}
                  </div>
                  <div
                    className="text-[12px]"
                    style={{ color: "var(--text-3)" }}
                  >
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
