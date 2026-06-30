"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { VIEWPORT } from "@/lib/animations";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const scale1 = useTransform(scrollYProgress, [0, 1], [0.7, 1.1]);
  const scale2 = useTransform(scrollYProgress, [0, 1], [0.8, 1.15]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [15, -15]);

  return (
    <section
      ref={ref}
      id="final-cta"
      className="relative py-48 text-center overflow-hidden"
      style={{ background: "linear-gradient(180deg,var(--bg-deep),var(--bg-mid) 50%,var(--bg-deep))" }}
    >
      {/* Parallax orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse,rgba(108,99,255,0.07) 0%,transparent 70%)",
          filter: "blur(60px)",
          scale: scale1,
          rotate: rotate1,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse,rgba(181,23,158,0.07) 0%,transparent 70%)",
          filter: "blur(60px)",
          scale: scale2,
          rotate: rotate2,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse,rgba(212,175,55,0.04) 0%,transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 px-6">
        {/* Stained glass shards */}
        {[
          { color: "rgba(122,229,130,0.12)", x: "10%", y: "20%", size: 200, delay: 0 },
          { color: "rgba(72,202,228,0.1)", x: "80%", y: "15%", size: 160, delay: 2 },
          { color: "rgba(255,107,107,0.1)", x: "15%", y: "70%", size: 180, delay: 4 },
          { color: "rgba(108,99,255,0.1)", x: "75%", y: "65%", size: 220, delay: 6 },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: s.size,
              height: s.size,
              left: s.x,
              top: s.y,
              background: `radial-gradient(ellipse,${s.color} 0%,transparent 70%)`,
              filter: "blur(30px)",
            }}
            animate={{
              y: [0, -25, 0],
              rotate: [0, 5, -5, 0],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: s.delay,
            }}
          />
        ))}

        <motion.h2
          className="mb-10"
          initial={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={VIEWPORT}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(56px,9vw,116px)",
            fontWeight: 300,
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
          }}
        >
          The Forest<br />Awaits You
        </motion.h2>

        <motion.p
          className="text-white/40 text-[17px] font-light leading-[1.8] max-w-[420px] mx-auto mb-14"
          style={{ fontFamily: "var(--font-inter)" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.3, duration: 0.9 }}
        >
          Every journey into Mellow begins with a single, quiet decision:
          to choose yourself completely.
        </motion.p>

        <motion.div
          className="flex items-center gap-5 flex-wrap justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <motion.a
            href="#booking"
            className="relative overflow-hidden px-12 py-5 text-[13px] tracking-[0.14em] uppercase no-underline font-medium"
            style={{
              fontFamily: "var(--font-jakarta)",
              background: "linear-gradient(135deg,#D4AF37,#E8C84A,#D4AF37)",
              backgroundSize: "200% auto",
              color: "#07120D",
              cursor: "none",
              boxShadow: "0 0 50px rgba(212,175,55,0.3)",
            }}
            whileHover={{
              backgroundPosition: "right center",
              boxShadow: "0 0 80px rgba(212,175,55,0.5)",
              scale: 1.03,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.span
              className="absolute inset-0 bg-white/15"
              initial={{ x: "-100%", skewX: -20 }}
              whileHover={{ x: "150%" }}
              transition={{ duration: 0.6 }}
            />
            Begin Your Journey
          </motion.a>

          <motion.a
            href="#healing-path"
            className="px-12 py-5 text-[13px] tracking-[0.14em] uppercase no-underline text-white/60 border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300"
            style={{ fontFamily: "var(--font-jakarta)", cursor: "none" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore the Path
          </motion.a>
        </motion.div>

        <motion.p
          className="mt-12 text-[12px] text-white/25 tracking-wide"
          style={{ fontFamily: "var(--font-jakarta)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.8 }}
        >
          Private consultations available &nbsp;·&nbsp; Corporate wellness programmes upon enquiry
        </motion.p>
      </div>
    </section>
  );
}
