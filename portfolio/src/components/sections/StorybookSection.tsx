"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";

function MockupScreen({ projectId }: { projectId: string }) {
  const configs: Record<string, React.ReactNode> = {
    promptifill: (
      <>
        <div
          className="flex items-center gap-2 px-3 py-2 border-b"
          style={{ borderColor: "var(--border)", background: "var(--bg-3)" }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div
              key={c}
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: c }}
            />
          ))}
          <div
            className="flex-1 h-3 rounded ml-2"
            style={{ background: "var(--surface)" }}
          />
        </div>
        <div className="flex-1 p-3 flex flex-col gap-2">
          <div
            className="h-2 rounded-full w-3/5"
            style={{
              background:
                "linear-gradient(90deg, var(--gold-dim), var(--gold))",
            }}
          />
          <div
            className="h-2 rounded-full w-4/5"
            style={{ background: "var(--surface-2)" }}
          />
          <div
            className="h-2 rounded-full w-2/5"
            style={{ background: "var(--surface-2)" }}
          />
          <div className="grid grid-cols-2 gap-2 mt-1">
            <div
              className="h-10 rounded-lg"
              style={{ background: "var(--surface)" }}
            />
            <div
              className="h-10 rounded-lg"
              style={{ background: "var(--surface)" }}
            />
          </div>
          <div
            className="h-2 rounded-full w-3/4"
            style={{ background: "var(--surface-2)" }}
          />
          <div
            className="h-2 rounded-full w-1/3"
            style={{ background: "var(--surface-2)" }}
          />
        </div>
      </>
    ),
    orderflow: (
      <>
        <div
          className="flex items-center gap-2 px-3 py-2 border-b"
          style={{ borderColor: "var(--border)", background: "var(--bg-3)" }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div
              key={c}
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: c }}
            />
          ))}
          <div
            className="flex-1 h-3 rounded ml-2"
            style={{ background: "var(--surface)" }}
          />
        </div>
        <div className="flex-1 p-3 flex flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-12 rounded-lg"
                style={{ background: "var(--surface)" }}
              />
            ))}
          </div>
          <div
            className="h-2 rounded-full w-3/5 mt-1"
            style={{
              background:
                "linear-gradient(90deg, var(--gold-dim), var(--gold))",
            }}
          />
          <div
            className="h-2 rounded-full w-4/5"
            style={{ background: "var(--surface-2)" }}
          />
          <div
            className="h-2 rounded-full w-1/3"
            style={{ background: "var(--surface-2)" }}
          />
          <div
            className="h-8 rounded-lg mt-1 w-1/2"
            style={{ background: "var(--surface)" }}
          />
        </div>
      </>
    ),
    "company-saas": (
      <>
        <div
          className="flex items-center gap-2 px-3 py-2 border-b"
          style={{ borderColor: "var(--border)", background: "var(--bg-3)" }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div
              key={c}
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: c }}
            />
          ))}
          <div
            className="flex-1 h-3 rounded ml-2"
            style={{ background: "var(--surface)" }}
          />
        </div>
        <div className="flex-1 flex gap-2 p-2">
          <div
            className="w-14 rounded-lg flex-shrink-0"
            style={{ background: "var(--surface)" }}
          />
          <div className="flex-1 flex flex-col gap-2 pt-1">
            <div
              className="h-2 rounded-full w-3/5"
              style={{
                background:
                  "linear-gradient(90deg, var(--gold-dim), var(--gold))",
              }}
            />
            <div
              className="h-2 rounded-full w-4/5"
              style={{ background: "var(--surface-2)" }}
            />
            <div
              className="h-2 rounded-full w-2/5"
              style={{ background: "var(--surface-2)" }}
            />
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div
                className="h-8 rounded-lg"
                style={{ background: "var(--surface)" }}
              />
              <div
                className="h-8 rounded-lg"
                style={{ background: "var(--surface)" }}
              />
            </div>
          </div>
        </div>
      </>
    ),
    "bizmind-pro": (
      <>
        <div
          className="flex items-center gap-2 px-3 py-2 border-b"
          style={{ borderColor: "var(--border)", background: "var(--bg-3)" }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div
              key={c}
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: c }}
            />
          ))}
          <div
            className="flex-1 h-3 rounded ml-2"
            style={{ background: "var(--surface)" }}
          />
        </div>
        <div className="flex-1 p-3 flex flex-col gap-2">
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-8 rounded-lg"
                style={{ background: "var(--surface)" }}
              />
            ))}
          </div>
          <div
            className="h-2 rounded-full w-2/3 mt-1"
            style={{
              background:
                "linear-gradient(90deg, var(--gold-dim), var(--gold))",
            }}
          />
          <div
            className="flex-1 rounded-lg min-h-[40px]"
            style={{ background: "var(--surface)" }}
          />
          <div
            className="h-2 rounded-full w-1/2"
            style={{ background: "var(--surface-2)" }}
          />
        </div>
      </>
    ),
  };

  return (
    <div
      className="w-full flex flex-col rounded-xl border overflow-hidden"
      style={{
        background: "var(--bg-2)",
        borderColor: "var(--border)",
        aspectRatio: "16/9",
      }}
    >
      {configs[projectId] ?? configs["promptifill"]}
    </div>
  );
}

export default function StorybookSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const active = projects[activeIdx];

  return (
    <section
      id="storybook"
      ref={ref}
      style={{ background: "var(--bg)", padding: "120px 40px" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label" style={{ display: "block", textAlign: "center" }}>
            Digital Storybook
          </span>
          <div
            className="w-12 h-[1px] mx-auto my-4"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--gold), transparent)",
            }}
          />
          <h2
            className="font-semibold tracking-tight"
            style={{
              fontSize: "clamp(36px, 5vw, 60px)",
              color: "var(--white)",
              lineHeight: 1.1,
              marginBottom: "16px",
            }}
          >
            Every Project,
            <br />a <span style={{ color: "var(--gold)" }}>Chapter.</span>
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "var(--text-2)",
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.75,
            }}
          >
            Flip through the projects. Each page reveals the challenge,
            solution, stack, and real business impact.
          </p>
        </motion.div>

        {/* Tab navigation */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {projects.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActiveIdx(i)}
              className="px-6 py-2.5 rounded-full border text-[13px] transition-all duration-300"
              style={{
                borderColor:
                  activeIdx === i ? "var(--gold)" : "var(--border-2)",
                color: activeIdx === i ? "var(--gold)" : "var(--text-2)",
                background:
                  activeIdx === i ? "rgba(201,168,76,0.08)" : "transparent",
                fontWeight: activeIdx === i ? 500 : 400,
              }}
            >
              <span style={{ color: activeIdx === i ? "var(--gold-dim)" : "var(--text-3)" }}>
                {String(i + 1).padStart(2, "0")}{" "}
              </span>
              {p.title}
            </button>
          ))}
        </motion.div>

        {/* Book page */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl border overflow-hidden"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-3)",
              }}
              initial={{
                opacity: 0,
                rotateY: -8,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                rotateY: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                rotateY: 8,
                scale: 0.97,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderColor: "var(--border)",
                background: "var(--bg-3)",
                perspective: "1200px",
              }}
            >
              {/* Left page */}
              <div
                className="flex flex-col justify-between p-10 lg:p-14"
                style={{ borderRight: "1px solid var(--border)" }}
              >
                <div>
                  <div
                    className="text-[11px] tracking-[0.3em] uppercase mb-8"
                    style={{ color: "var(--text-3)" }}
                  >
                    Page {String(active.page).padStart(2, "0")} · {active.category}
                  </div>
                  <div
                    className="text-[11px] tracking-[0.25em] uppercase mb-3"
                    style={{ color: "var(--gold)" }}
                  >
                    {active.label}
                  </div>
                  <h3
                    className="font-bold leading-[1.15] tracking-tight mb-5"
                    style={{
                      fontSize: "clamp(24px, 3vw, 36px)",
                      color: "var(--white)",
                    }}
                  >
                    {active.tagline}
                  </h3>
                  <p
                    className="mb-7"
                    style={{
                      fontSize: "14px",
                      color: "var(--text-2)",
                      lineHeight: 1.8,
                    }}
                  >
                    {active.description}
                  </p>

                  {/* Arabic */}
                  <p
                    className="font-ar mb-6 text-[13px]"
                    style={{
                      color: "var(--gold-dim)",
                      direction: "rtl",
                      textAlign: "right",
                    }}
                  >
                    {active.descriptionAr}
                  </p>

                  {/* Stack chips */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {active.stack.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 rounded-full border text-[11px] tracking-wide"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--text-2)",
                          background: "var(--surface)",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={active.ctaHref}
                  className="inline-flex items-center gap-2 self-start px-6 py-3 rounded-full border text-[13px] font-medium transition-all duration-300"
                  style={{
                    borderColor: "var(--gold-border-2)",
                    color: "var(--gold)",
                    background: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(201,168,76,0.1)";
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--gold)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--gold-border-2)";
                  }}
                >
                  {active.ctaLabel}{" "}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>

              {/* Right page */}
              <div className="flex flex-col gap-6 p-10 lg:p-14">
                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  {active.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border p-5 text-center"
                      style={{
                        background: "var(--surface)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <span
                        className="block text-3xl font-bold tracking-tight mb-1"
                        style={{ color: "var(--gold)" }}
                      >
                        {m.value}
                      </span>
                      <span
                        className="text-[10px] uppercase tracking-[0.12em]"
                        style={{ color: "var(--text-3)" }}
                      >
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Challenge / Solution */}
                <div className="flex flex-col gap-3">
                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      borderLeft: "2px solid var(--gold-dim)",
                    }}
                  >
                    <div
                      className="text-[10px] tracking-[0.2em] uppercase mb-2"
                      style={{ color: "var(--gold)" }}
                    >
                      Challenge
                    </div>
                    <p
                      className="text-[13px] leading-[1.7]"
                      style={{ color: "var(--text-2)" }}
                    >
                      {active.challenge}
                    </p>
                  </div>
                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      borderLeft: "2px solid var(--gold)",
                    }}
                  >
                    <div
                      className="text-[10px] tracking-[0.2em] uppercase mb-2"
                      style={{ color: "var(--gold)" }}
                    >
                      Solution
                    </div>
                    <p
                      className="text-[13px] leading-[1.7]"
                      style={{ color: "var(--text-2)" }}
                    >
                      {active.solution}
                    </p>
                  </div>
                </div>

                {/* Mockup */}
                <div
                  className="rounded-2xl border p-4 flex items-center justify-center"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <MockupScreen projectId={active.id} />
                </div>

                {/* Outcome */}
                <div
                  className="text-[12px] leading-relaxed px-1"
                  style={{ color: "var(--text-3)" }}
                >
                  <span style={{ color: "var(--gold-dim)" }}>Outcome: </span>
                  {active.outcome}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
