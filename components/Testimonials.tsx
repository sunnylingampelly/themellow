"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { VIEWPORT } from "@/lib/animations";

const testimonials = [
  {
    text: "I came for a weekend and stayed three weeks. Mellow doesn't just relax you — it restructures you. I left as a genuinely different person.",
    name: "Serena M.",
    role: "Creative Director, London",
    icon: "🌿",
    accent: "#7AE582",
  },
  {
    text: "The Prismatic Light Facial changed my understanding of what skincare can be. Three months later, my dermatologist cannot explain what happened to my skin.",
    name: "Dr. Amara K.",
    role: "Consultant, New York",
    icon: "💎",
    accent: "#48CAE4",
  },
  {
    text: "There is no word for what Mellow is. The closest I can get is sacred. Every Aman and Six Senses I've visited in 20 years of travel — Mellow surpasses them all.",
    name: "James R.",
    role: "Travel Writer, Singapore",
    icon: "✨",
    accent: "#B5179E",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="py-36" style={{ background: "var(--bg-deep)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span
            className="block text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mb-5"
            style={{ fontFamily: "var(--font-jakarta)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
          >
            Guest Voices
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(40px,5vw,72px)",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            Words From{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg,#FF6B6B,#FFB347)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Those Who've Returned
            </em>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="relative p-10 glass overflow-hidden"
              style={{ cursor: "none" }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, borderColor: t.accent + "40" }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: `linear-gradient(90deg,${t.accent} 0%,transparent 100%)` }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, si) => (
                  <motion.span
                    key={si}
                    className="text-[#D4AF37] text-sm"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={VIEWPORT}
                    transition={{ delay: i * 0.12 + si * 0.06 }}
                  >
                    ★
                  </motion.span>
                ))}
              </div>

              <p
                className="text-white/75 leading-[1.7] mb-8"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: 20, fontWeight: 300, fontStyle: "italic" }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                  style={{
                    border: `1px solid ${t.accent}30`,
                    background: `${t.accent}08`,
                  }}
                >
                  {t.icon}
                </div>
                <div>
                  <div className="text-[14px] font-medium text-white" style={{ fontFamily: "var(--font-jakarta)" }}>
                    {t.name}
                  </div>
                  <div className="text-[12px] text-white/35 mt-0.5" style={{ fontFamily: "var(--font-inter)" }}>
                    {t.role}
                  </div>
                </div>
              </div>

              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 pointer-events-none opacity-0"
                style={{ background: `radial-gradient(ellipse at 50% 100%,${t.accent}08 0%,transparent 60%)` }}
                whileHover={{ opacity: 1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
