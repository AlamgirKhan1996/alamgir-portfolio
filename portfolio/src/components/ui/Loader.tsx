"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = [20, 45, 70, 90, 100];
    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setVisible(false), 400);
      }
    }, 280);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8"
          style={{ background: "var(--bg)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              className="w-16 h-16 rounded-2xl border flex items-center justify-center"
              style={{
                borderColor: "var(--gold-border-2)",
                background: "var(--surface)",
              }}
            >
              <span
                className="text-2xl font-bold"
                style={{ color: "var(--gold)" }}
              >
                ◆
              </span>
            </div>
            {/* Rotating ring */}
            <motion.div
              className="absolute -inset-2 rounded-3xl border"
              style={{ borderColor: "var(--gold-border)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Brand */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="text-xs tracking-[0.4em] uppercase mb-1"
              style={{ color: "var(--gold)" }}
            >
              AL BUILDER
            </div>
            <div
              className="text-xs tracking-[0.2em]"
              style={{ color: "var(--text-3)" }}
            >
              AI-Powered · GCC-Focused
            </div>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="w-48 relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <div
              className="h-[1px] w-full rounded-full overflow-hidden"
              style={{ background: "var(--surface-2)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, var(--gold-dim), var(--gold), var(--gold-2))",
                }}
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>
            <div
              className="text-center text-[10px] tracking-[0.2em] mt-3"
              style={{ color: "var(--text-3)" }}
            >
              {progress < 100
                ? "Initializing experience..."
                : "Welcome."}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
