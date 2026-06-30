"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { VIEWPORT } from "@/lib/animations";

const inputClass =
  "w-full bg-white/[0.03] border border-white/[0.08] text-white/80 placeholder-white/20 px-5 py-4 text-[14px] font-light outline-none transition-all duration-300 focus:border-[#D4AF37] focus:bg-[rgba(212,175,55,0.03)]";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section id="booking" className="py-36" style={{ background: "var(--bg-deep)" }}>
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.span
            className="block text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mb-5"
            style={{ fontFamily: "var(--font-jakarta)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
          >
            Reserve Your Experience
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
            Your Healing{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg,#7AE582,#48CAE4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Begins Here
            </em>
          </motion.h2>
          <motion.p
            className="text-white/40 text-[16px] font-light leading-[1.8] max-w-md mx-auto mt-6"
            style={{ fontFamily: "var(--font-inter)" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.25 }}
          >
            Each visit is personally curated. Our team will contact you within
            4 hours to design your bespoke healing journey.
          </motion.p>
        </div>

        <motion.div
          className="relative overflow-hidden"
          style={{
            background: "var(--bg-mid)",
            border: "1px solid rgba(212,175,55,0.12)",
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Rainbow top border */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg,#FF6B6B,#FFB347,#FFD93D,#7AE582,#48CAE4,#6C63FF,#B5179E)",
            }}
          />

          <div className="p-12 md:p-16">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="flex flex-col items-center justify-center py-16 gap-6 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="text-6xl"
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.15, 1] }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    🌿
                  </motion.div>
                  <h3
                    className="gold-text"
                    style={{ fontFamily: "var(--font-cormorant)", fontSize: 40, fontWeight: 300 }}
                  >
                    Your Journey Awaits
                  </h3>
                  <p className="text-white/50 text-[15px]" style={{ fontFamily: "var(--font-inter)" }}>
                    We'll reach out within 4 hours to begin crafting your experience.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] tracking-[0.2em] uppercase text-white/30" style={{ fontFamily: "var(--font-jakarta)" }}>
                        First Name
                      </label>
                      <input className={inputClass} style={{ fontFamily: "var(--font-inter)" }} type="text" placeholder="Serena" required />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] tracking-[0.2em] uppercase text-white/30" style={{ fontFamily: "var(--font-jakarta)" }}>
                        Last Name
                      </label>
                      <input className={inputClass} style={{ fontFamily: "var(--font-inter)" }} type="text" placeholder="Montgomery" required />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] tracking-[0.2em] uppercase text-white/30" style={{ fontFamily: "var(--font-jakarta)" }}>
                        Email
                      </label>
                      <input className={inputClass} style={{ fontFamily: "var(--font-inter)" }} type="email" placeholder="serena@example.com" required />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[11px] tracking-[0.2em] uppercase text-white/30" style={{ fontFamily: "var(--font-jakarta)" }}>
                        Preferred Date
                      </label>
                      <input className={inputClass} style={{ fontFamily: "var(--font-inter)", colorScheme: "dark" }} type="date" required />
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-[11px] tracking-[0.2em] uppercase text-white/30" style={{ fontFamily: "var(--font-jakarta)" }}>
                        Ritual of Interest
                      </label>
                      <select className={inputClass} style={{ fontFamily: "var(--font-inter)", appearance: "none" }}>
                        <option value="">Select a Ritual</option>
                        <option>Forest Canopy Deep Tissue</option>
                        <option>Prismatic Light Facial</option>
                        <option>Chakra Sound Journey</option>
                        <option>Sacred Bloom Ceremony</option>
                        <option>Thermal Mineral Flotation</option>
                        <option>Golden Abhyanga Ceremony</option>
                        <option>Full Healing Day Journey</option>
                        <option>Weekend Retreat Programme</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-[11px] tracking-[0.2em] uppercase text-white/30" style={{ fontFamily: "var(--font-jakarta)" }}>
                        Your Healing Intention
                      </label>
                      <textarea
                        className={inputClass}
                        style={{ fontFamily: "var(--font-inter)", resize: "vertical", minHeight: 120 }}
                        placeholder="Share anything about what you're seeking to restore, release, or discover..."
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full py-5 mt-2 text-[14px] tracking-[0.15em] uppercase font-medium relative overflow-hidden"
                    style={{
                      fontFamily: "var(--font-jakarta)",
                      background: "linear-gradient(135deg,#D4AF37,#E8C84A,#D4AF37)",
                      backgroundSize: "200% auto",
                      color: "#07120D",
                      cursor: "none",
                      boxShadow: "0 8px 32px rgba(212,175,55,0.25)",
                    }}
                    whileHover={{
                      backgroundPosition: "right center",
                      boxShadow: "0 16px 48px rgba(212,175,55,0.4)",
                    }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-white/15"
                      initial={{ x: "-100%", skewX: -20 }}
                      whileHover={{ x: "150%" }}
                      transition={{ duration: 0.7 }}
                    />
                    Initiate My Journey
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
