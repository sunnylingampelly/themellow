"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { VIEWPORT } from "@/lib/animations";

const stats = [
  { value: 8200, suffix: "+", label: "Guests Restored", color: "#7AE582" },
  { value: 7,    suffix: " yrs", label: "Years of Mastery", color: "#48CAE4" },
  { value: 98,   suffix: "%",   label: "Return Rate",      color: "#FFB347" },
  { value: 6,    suffix: "",    label: "Global Awards",    color: "#D4AF37" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function StatsStrip() {
  return (
    <section
      style={{
        background: "var(--bg-mid)",
        borderTop: "1px solid rgba(212,175,55,0.08)",
        borderBottom: "1px solid rgba(212,175,55,0.08)",
      }}
    >
      <div
        className="max-w-[1400px] mx-auto px-6 md:px-10"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
      >
        {stats.map((s, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center justify-center text-center py-14"
            style={{
              borderRight: i < stats.length - 1 ? "1px solid rgba(212,175,55,0.08)" : "none",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Big number */}
            <div
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(42px, 4.5vw, 68px)",
                fontWeight: 300,
                lineHeight: 1,
                color: s.color,
                marginBottom: 10,
                letterSpacing: "-0.01em",
              }}
            >
              <Counter value={s.value} suffix={s.suffix} />
            </div>

            {/* Thin gold line */}
            <motion.div
              style={{
                width: 32,
                height: 1,
                background: `linear-gradient(90deg, transparent, ${s.color}80, transparent)`,
                marginBottom: 10,
              }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
            />

            {/* Label */}
            <span
              style={{
                fontFamily: "var(--font-jakarta)",
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
