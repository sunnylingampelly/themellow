"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { VIEWPORT } from "@/lib/animations";

const items = [
  {
    label: "The Forest Atrium",
    bg: "var(--bg-mid)",
    accent: "#7AE582",
    icon: "🌿",
    style: { gridColumn: "span 5", gridRow: "1" },
  },
  {
    label: "Chromatic Pools",
    bg: "var(--bg-deep)",
    accent: "#6C63FF",
    icon: "💧",
    style: { gridColumn: "span 3", gridRow: "1" },
  },
  {
    label: "The Glass Chamber",
    bg: "var(--bg-mid)",
    accent: "#D4AF37",
    icon: "✨",
    style: { gridColumn: "span 4", gridRow: "span 2" },
  },
  {
    label: "Sound Sanctuary",
    bg: "var(--bg-deep)",
    accent: "#B5179E",
    icon: "🔮",
    style: { gridColumn: "span 3", gridRow: "2" },
  },
  {
    label: "The Sacred Garden",
    bg: "var(--bg-mid)",
    accent: "#FF6B6B",
    icon: "🌸",
    style: { gridColumn: "span 5", gridRow: "2" },
  },
];

// Individual gallery item — hooks used at top level of component, not in map
function GalleryItem({
  item,
  index,
  scrollYProgress,
}: {
  item: (typeof items)[0];
  index: number;
  scrollYProgress: any;
}) {
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 === 0 ? -20 : 20, index % 2 === 0 ? 20 : -20]
  );

  return (
    <motion.div
      className="relative overflow-hidden group"
      style={{ ...item.style, y, minHeight: 240 }}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.01 }}
    >
      {/* Solid dark base */}
      <div className="absolute inset-0" style={{ background: item.bg }} />
      {/* Accent glow on hover only */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(ellipse at 30% 70%, ${item.accent}18 0%, transparent 65%)` }}
      />
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, ${item.accent}60, transparent)` }} />
      <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
        <div className="text-5xl opacity-50 group-hover:opacity-90 transition-opacity duration-500">
          {item.icon}
        </div>
        <span
          className="text-white/65 group-hover:text-white transition-colors duration-300"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: 20,
            fontWeight: 300,
            fontStyle: "italic",
          }}
        >
          {item.label}
        </span>
      </div>
      <div
        className="absolute bottom-0 left-0 h-px transition-all duration-500 w-0 group-hover:w-full"
        style={{ background: `linear-gradient(90deg, ${item.accent}80, transparent)` }}
      />
    </motion.div>
  );
}

export default function Gallery() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} id="gallery" className="py-32" style={{ background: "var(--bg-mid)" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.span
            className="block text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mb-5"
            style={{ fontFamily: "var(--font-jakarta)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7 }}
          >
            The Sanctuary
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(40px,5vw,72px)",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            Spaces That{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg,#48CAE4,#6C63FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Hold You Gently
            </em>
          </motion.h2>
        </div>

        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: "repeat(12, 1fr)", gridTemplateRows: "280px 280px" }}
        >
          {items.map((item, i) => (
            <GalleryItem
              key={i}
              item={item}
              index={i}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
