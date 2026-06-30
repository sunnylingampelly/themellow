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
            Book Your Appointment · Jubilee Hills, Hyderabad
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
            Reserve your luxury spa treatment in Jubilee Hills, Hyderabad. Our team
            will confirm your appointment within 4 hours — or book instantly via WhatsApp.
          </motion.p>

          {/* Quick contact strip */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.35 }}
          >
            <a
              href="https://wa.me/919999999999?text=Hi%20Mellow%20Spa%2C%20I%27d%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                background: "#25D366", color: "#fff",
                fontFamily: "var(--font-jakarta)", fontSize: 12,
                letterSpacing: "0.1em", textTransform: "uppercase" as const,
                textDecoration: "none", padding: "12px 22px",
                boxShadow: "0 4px 16px rgba(37,211,102,0.4)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
            <a
              href="tel:+919999999999"
              style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                border: "1px solid rgba(212,175,55,0.3)", color: "rgba(255,255,255,0.65)",
                fontFamily: "var(--font-jakarta)", fontSize: 12,
                letterSpacing: "0.1em", textTransform: "uppercase" as const,
                textDecoration: "none", padding: "12px 22px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6.6 10.8A15.4 15.4 0 0013.2 17.4l2.05-2.05a1 1 0 011.02-.24 11.48 11.48 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.58 3.57a1 1 0 01-.25 1.03L6.6 10.8z"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Call Now
            </a>
          </motion.div>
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
                        <option value="">Select a Service</option>
                        <option>Aromatherapy Massage — 60 min · ₹2,500</option>
                        <option>Balinese Flow Massage — 90 min · ₹3,500</option>
                        <option>Deep Tissue Massage — 90 min · ₹3,500</option>
                        <option>Swedish Body Massage — 75 min · ₹2,700</option>
                        <option>Thai Balance Massage — 90 min · ₹3,500</option>
                        <option>Couple Spa Ritual — 90 min · ₹3,100 pp</option>
                        <option>Custom Bespoke Journey</option>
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
