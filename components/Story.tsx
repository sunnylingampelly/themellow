"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { VIEWPORT } from "@/lib/animations";

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={ref}
      id="story"
      className="relative py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg,var(--bg-deep),var(--bg-mid))" }}
    >
      {/* Parallax orbs */}
      <motion.div
        className="absolute top-1/4 left-[-150px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse,rgba(108,99,255,0.06) 0%,transparent 70%)",
          filter: "blur(40px)",
          y: y1,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-[-100px] w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse,rgba(181,23,158,0.06) 0%,transparent 70%)",
          filter: "blur(40px)",
          y: y2,
        }}
      />

      <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.span
          className="block text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mb-14"
          style={{ fontFamily: "var(--font-jakarta)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
        >
          The Sanctuary Story
        </motion.span>

        {/* Quote */}
        <motion.div
          className="relative mb-14"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="absolute -top-8 -left-10 select-none pointer-events-none"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: 200,
              lineHeight: 0.6,
              color: "rgba(212,175,55,0.04)",
            }}
          >
            &ldquo;
          </div>
          <blockquote
            className="relative z-10 text-white/80 leading-[1.6]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(22px,3vw,44px)",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            "I didn't want to build another spa. I wanted to build a place that
            reminds people of something they have forgotten — that their body is the
            most extraordinary technology in existence."
          </blockquote>
        </motion.div>

        <motion.p
          className="text-[13px] tracking-[0.18em] uppercase text-[#D4AF37]"
          style={{ fontFamily: "var(--font-jakarta)" }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          — Founder, Mellow Sanctuary
        </motion.p>

        {/* Divider */}
        <motion.div
          className="mx-auto my-16 h-px max-w-xs"
          style={{ background: "linear-gradient(90deg,transparent,rgba(212,175,55,0.3),transparent)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Body text */}
        <div
          className="text-left grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          <motion.p
            className="text-[16px] font-light leading-[1.9] text-white/40"
            style={{ fontFamily: "var(--font-inter)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            Mellow was born from a decade of obsessive study — of Ayurvedic ashrams
            in Kerala, of Japanese forest bathing research, of chromotherapy clinics
            in Vienna, of the architecture of medieval stained glass and its documented
            effect on the human nervous system.
          </motion.p>
          <motion.p
            className="text-[16px] font-light leading-[1.9] text-white/40"
            style={{ fontFamily: "var(--font-inter)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            We don't believe in generic wellness. We believe in deep, scientifically
            grounded, aesthetically extraordinary transformation. Every square centimetre
            of Mellow was designed with the same uncompromising attention that Aman
            gives to its resorts — because your nervous system deserves nothing less.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
