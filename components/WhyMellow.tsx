"use client";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { VIEWPORT, slideLeft, slideRight, fadeUp, staggerContainer } from "@/lib/animations";

const stats = [
  { num: 12, suffix: "+", label: "Years of Research" },
  { num: 40, suffix: "K", label: "Souls Restored" },
  { num: 98, suffix: "%", label: "Return Rate" },
  { num: 6, suffix: "", label: "Global Awards" },
];

const features = [
  { icon: "🧬", title: "Bioresonance Design", desc: "Our spaces are built around the science of bioarchitecture — where geometry, material, and light frequency affect cellular biology directly.", color: "#7AE582" },
  { icon: "🌈", title: "Chromotherapy Protocol", desc: "Each treatment room channels specific wavelengths of visible light — a therapeutic method validated by 30 years of peer-reviewed research.", color: "#48CAE4" },
  { icon: "🌱", title: "Wildcrafted Pharmacopoeia", desc: "Every botanical is hand-harvested by our own team, cold-pressed on-site, and tested to nanogram purity.", color: "#FFB347" },
  { icon: "🤍", title: "Master Practitioners Only", desc: "Every therapist holds dual qualifications in Western clinical therapy and at least one recognised Eastern healing tradition.", color: "#D4AF37" },
];

function Counter({ num, suffix }: { num: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * num));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, num]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function WhyMellow() {
  return (
    <section id="why-mellow" className="py-36" style={{ background: "var(--bg-deep)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left */}
          <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT} variants={slideLeft}>
            <motion.span
              className="block text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
              variants={fadeUp}
            >
              Why Mellow
            </motion.span>
            <motion.h2
              variants={fadeUp}
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(40px,5vw,72px)",
                fontWeight: 300,
                lineHeight: 1.1,
                marginBottom: 24,
              }}
            >
              Where Science Meets the{" "}
              <em
                className="not-italic"
                style={{
                  background: "linear-gradient(135deg,#D4AF37,#E8C84A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Sacred
              </em>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-white/40 text-[16px] font-light leading-[1.85]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Mellow is not a day spa. It is a living architectural ecosystem —
              a place where every material, every frequency, every scent has been
              chosen to accelerate your body's innate intelligence.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-10 mt-14"
              variants={staggerContainer}
            >
              {stats.map((s) => (
                <motion.div key={s.label} variants={fadeUp}>
                  <div
                    className="counter text-[60px] font-light leading-none gold-text"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    <Counter num={s.num} suffix={s.suffix} />
                  </div>
                  <div
                    className="text-[12px] tracking-[0.1em] uppercase text-white/35 mt-2"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right */}
          <motion.div
            className="flex flex-col gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={staggerContainer}
          >
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="relative p-8 glass border transition-all duration-300"
                style={{ cursor: "none" }}
                variants={slideRight}
                whileHover={{
                  borderColor: f.color + "50",
                  background: "var(--bg-deep)",
                  x: 4,
                }}
              >
                {/* Hover left accent */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-px origin-top"
                  style={{ background: f.color }}
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.4 }}
                />

                <div
                  className="flex items-center gap-3 mb-3"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: 22,
                    fontWeight: 400,
                  }}
                >
                  <span className="text-xl">{f.icon}</span>
                  {f.title}
                </div>
                <p
                  className="text-[14px] font-light leading-[1.75] text-white/40"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
