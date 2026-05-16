"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { services, automationFlows } from "@/data/services";

export function AutomationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="automation"
      ref={ref}
      style={{ background: "var(--bg-2)", padding: "120px 40px" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="max-w-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">Automation Systems</span>
          <h2
            className="font-semibold tracking-tight mb-4"
            style={{
              fontSize: "clamp(32px, 4.5vw, 52px)",
              color: "var(--white)",
              lineHeight: 1.1,
            }}
          >
            Workflows That Run{" "}
            <span style={{ color: "var(--gold)" }}>While You Sleep.</span>
          </h2>
          <p style={{ fontSize: "16px", color: "var(--text-2)", lineHeight: 1.75 }}>
            I build intelligent automation infrastructure — from WhatsApp
            pipelines to AI-driven lead systems — so your business operates 24/7
            without manual intervention.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {automationFlows.map((flow, i) => (
            <motion.div
              key={flow.id}
              className="relative rounded-2xl border p-7 cursor-default overflow-hidden transition-all duration-400"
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
                y: -6,
                borderColor: "rgba(201,168,76,0.3)",
                transition: { duration: 0.3 },
              }}
            >
              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 opacity-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(201,168,76,0.04), transparent)",
                }}
                whileHover={{ opacity: 1 }}
              />

              <div
                className="w-12 h-12 rounded-xl border flex items-center justify-center text-2xl mb-5"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface)",
                }}
              >
                {flow.icon}
              </div>
              <h3
                className="text-[18px] font-semibold mb-2"
                style={{ color: "var(--white)" }}
              >
                {flow.title}
              </h3>
              <p
                className="text-[13px] leading-[1.7] mb-5"
                style={{ color: "var(--text-2)" }}
              >
                {flow.description}
              </p>

              {/* Flow nodes */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {flow.flow.map((node, j) => (
                  <span key={node} className="flex items-center gap-1.5">
                    <span
                      className="px-2.5 py-1 rounded-full border text-[10px] tracking-wide"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--text-3)",
                        background: "var(--surface)",
                      }}
                    >
                      {node}
                    </span>
                    {j < flow.flow.length - 1 && (
                      <span
                        className="text-[10px]"
                        style={{ color: "var(--gold-dim)" }}
                      >
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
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
            What I Build
          </span>
          <h2
            className="font-semibold tracking-tight"
            style={{
              fontSize: "clamp(32px, 5vw, 58px)",
              color: "var(--white)",
              lineHeight: 1.1,
            }}
          >
            Services Engineered
            <br />
            for <span style={{ color: "var(--gold)" }}>GCC Growth.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              className="relative rounded-2xl border p-8 overflow-hidden cursor-default"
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
                y: -8,
                boxShadow: "0 32px 60px rgba(0,0,0,0.4)",
                transition: { duration: 0.35 },
              }}
            >
              {/* Bottom gold line on hover */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--gold), transparent)",
                }}
                whileHover={{ opacity: 1 }}
              />

              <span
                className="block text-[11px] tracking-[0.3em] uppercase mb-5"
                style={{ color: "var(--gold-dim)" }}
              >
                {service.number}
              </span>
              <div
                className="w-14 h-14 rounded-xl border flex items-center justify-center text-2xl mb-6 transition-all duration-300"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface)",
                }}
              >
                {service.icon}
              </div>
              <h3
                className="text-[19px] font-semibold mb-3"
                style={{ color: "var(--white)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-[13px] leading-[1.75] mb-4"
                style={{ color: "var(--text-2)" }}
              >
                {service.description}
              </p>

              {/* Feature list */}
              <ul className="flex flex-col gap-1.5 mb-5">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-[12px]"
                    style={{ color: "var(--text-3)" }}
                  >
                    <span style={{ color: "var(--gold-dim)" }}>◆</span> {f}
                  </li>
                ))}
              </ul>

              <div
                className="font-ar text-[13px] mt-auto pt-4 border-t"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--gold-dim)",
                  direction: "rtl",
                  textAlign: "right",
                }}
              >
                {service.titleAr}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
