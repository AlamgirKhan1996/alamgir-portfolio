"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const GRID = 60;
    let animFrame: number;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      pulse: number;
    }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < 12; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 1,
          alpha: Math.random() * 0.4 + 0.1,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    };

    const draw = (t: number) => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = "rgba(201,168,76,0.08)";
      ctx.lineWidth = 0.5;
      for (let x = 0; x <= W; x += GRID) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y <= H; y += GRID) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Grid dots
      for (let x = 0; x <= W; x += GRID) {
        for (let y = 0; y <= H; y += GRID) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(201,168,76,0.3)";
          ctx.fill();
        }
      }

      // Floating particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.02;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const pulsedAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${pulsedAlpha})`;
        ctx.fill();

        // Trail
        ctx.beginPath();
        ctx.arc(p.x - p.vx * 8, p.y - p.vy * 8, p.size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${pulsedAlpha * 0.3})`;
        ctx.fill();
      });

      // Subtle scanning line
      const scanY = (t * 0.05) % H;
      const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      scanGrad.addColorStop(0, "transparent");
      scanGrad.addColorStop(0.5, "rgba(201,168,76,0.03)");
      scanGrad.addColorStop(1, "transparent");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 40, W, 80);

      animFrame = requestAnimationFrame(draw);
    };

    resize();
    initParticles();
    animFrame = requestAnimationFrame(draw);

    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    return () => cancelAnimationFrame(animFrame);
  }, []);

  const scrollToProjects = () => {
    document.querySelector("#storybook")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToCTA = () => {
    document.querySelector("#final-cta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ padding: "0 40px" }}
    >
      {/* Animated canvas grid */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.5 }}
      />

      {/* Radial glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "900px",
          height: "900px",
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "-20%",
          right: "-10%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 65%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-10"
          style={{
            borderColor: "var(--gold-border-2)",
            background: "rgba(10,10,11,0.6)",
            backdropFilter: "blur(10px)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "var(--gold)" }}
          />
          <span
            className="text-[11px] tracking-[0.2em] uppercase"
            style={{ color: "var(--gold)" }}
          >
            Available for Projects · Riyadh &amp; GCC
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-bold leading-[1.05] tracking-tighter mb-4"
          style={{
            fontSize: "clamp(48px, 7.5vw, 96px)",
            color: "var(--white)",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          I Build{" "}
          <span
            className="relative inline-block"
            style={{ color: "var(--gold)" }}
          >
            AI-Powered
            <span
              className="absolute bottom-0 left-0 right-0 h-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, var(--gold), transparent)",
              }}
            />
          </span>
          <br />
          Systems for{" "}
          <span style={{ color: "var(--text-2)" }}>Saudi</span>
          <br />
          Businesses.
        </motion.h1>

        {/* Arabic subtitle */}
        <motion.div
          className="font-ar mb-6"
          style={{
            fontSize: "clamp(18px, 2.5vw, 28px)",
            color: "var(--gold-dim)",
            fontWeight: 300,
            letterSpacing: "0.02em",
            direction: "rtl",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          أبني أنظمة الذكاء الاصطناعي للأعمال السعودية
        </motion.div>

        {/* Subheadline */}
        <motion.p
          className="mx-auto mb-12"
          style={{
            fontSize: "clamp(15px, 1.8vw, 19px)",
            color: "var(--text-2)",
            maxWidth: "620px",
            lineHeight: 1.75,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          AI landing pages · automation workflows · SaaS systems · Arabic RTL
          experiences. Built for the modern GCC market.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            onClick={scrollToProjects}
            className="px-8 py-4 rounded-full font-semibold tracking-wide transition-all duration-300"
            style={{
              background: "var(--gold)",
              color: "#0A0A0B",
              fontSize: "15px",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = "var(--gold-2)";
              el.style.transform = "translateY(-2px)";
              el.style.boxShadow = "0 16px 40px rgba(201,168,76,0.3)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "var(--gold)";
              el.style.transform = "none";
              el.style.boxShadow = "none";
            }}
          >
            Explore Projects ↓
          </button>
          <button
            onClick={scrollToCTA}
            className="px-8 py-4 rounded-full font-normal tracking-wide transition-all duration-300"
            style={{
              background: "transparent",
              color: "var(--text)",
              fontSize: "15px",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "var(--gold)";
              el.style.color = "var(--gold)";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(255,255,255,0.15)";
              el.style.color = "var(--text)";
              el.style.transform = "none";
            }}
          >
            Book a Call →
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
      >
        <span
          className="text-[10px] tracking-[0.25em] uppercase"
          style={{ color: "var(--text-3)" }}
        >
          Scroll
        </span>
        <div
          className="w-[1px] h-14 scroll-line-anim"
          style={{
            background: "linear-gradient(180deg, var(--gold), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
