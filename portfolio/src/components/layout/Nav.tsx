"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Projects", href: "#storybook" },
  { label: "Automation", href: "#automation" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-500"
        style={{
          padding: scrolled ? "14px 40px" : "20px 40px",
          background: scrolled
            ? "rgba(10,10,11,0.92)"
            : "linear-gradient(180deg, rgba(10,10,11,0.85) 0%, transparent 100%)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Brand */}
        <button
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <span
            className="text-sm font-bold tracking-[0.06em]"
            style={{ color: "var(--gold)" }}
          >
            ◆ AL BUILDER
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-[11px] tracking-[0.12em] uppercase transition-colors duration-300 hover:text-gold"
              style={{ color: "var(--text-2)" }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("#final-cta")}
            className="hidden md:flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] px-5 py-2 rounded-full border transition-all duration-300"
            style={{
              borderColor: "var(--gold-border-2)",
              color: "var(--gold)",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.background =
                "rgba(201,168,76,0.1)";
              (e.target as HTMLElement).style.borderColor = "var(--gold)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.background = "transparent";
              (e.target as HTMLElement).style.borderColor =
                "var(--gold-border-2)";
            }}
          >
            Book a Call →
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              className="block w-5 h-[1px] transition-all duration-300"
              style={{
                background: "var(--text-2)",
                transform: menuOpen
                  ? "rotate(45deg) translate(3px, 3px)"
                  : "none",
              }}
            />
            <span
              className="block w-5 h-[1px] transition-all duration-300"
              style={{
                background: "var(--text-2)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-[1px] transition-all duration-300"
              style={{
                background: "var(--text-2)",
                transform: menuOpen
                  ? "rotate(-45deg) translate(3px, -3px)"
                  : "none",
              }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{ background: "rgba(10,10,11,0.98)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {navLinks.map((link, i) => (
            <motion.button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-2xl font-light tracking-wider"
              style={{ color: "var(--text)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              {link.label}
            </motion.button>
          ))}
          <motion.button
            onClick={() => scrollTo("#final-cta")}
            className="mt-4 px-8 py-3 rounded-full text-sm font-medium"
            style={{ background: "var(--gold)", color: "#0A0A0B" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: navLinks.length * 0.08 }}
          >
            Book a Call →
          </motion.button>
        </motion.div>
      )}
    </>
  );
}
