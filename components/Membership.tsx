"use client";
import { motion } from "framer-motion";
import { VIEWPORT, fadeUp, staggerContainer } from "@/lib/animations";

const tiers = [
  {
    tier: "Seeker",
    name: "The Forest Path",
    price: "380",
    period: "/month",
    features: [
      "4 signature treatments per month",
      "Unlimited thermal pool access",
      "Monthly wellness consultation",
      "Member-only seasonal rituals",
      "15% retreat booking discount",
    ],
    featured: false,
    cta: "Begin Seeking",
  },
  {
    tier: "Sanctuary",
    name: "The Sacred Chamber",
    price: "890",
    period: "/month",
    features: [
      "Unlimited signature treatments",
      "Dedicated personal therapist",
      "Bespoke wellness programme",
      "Priority new ritual access",
      "One 3-night annual retreat",
      "Complimentary guest passes (2)",
      "Quarterly health assessment",
    ],
    featured: true,
    cta: "Enter the Sanctuary",
  },
  {
    tier: "Luminary",
    name: "The Golden Light",
    price: "2,400",
    period: "/month",
    features: [
      "Exclusive private suite access",
      "Personal wellness concierge 24/7",
      "Two annual retreat experiences",
      "Bespoke botanical formulations",
      "Global sanctuary access (8 partners)",
      "Private event & space hire",
      "Gifting for 4 guests per quarter",
    ],
    featured: false,
    cta: "Ascend to Luminary",
  },
];

export default function Membership() {
  return (
    <section
      id="membership"
      className="py-36"
      style={{ background: "linear-gradient(180deg,var(--bg-mid),var(--bg-deep))" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span
            className="block text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mb-5"
            style={{ fontFamily: "var(--font-jakarta)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
          >
            Membership & Retreats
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
            Choose Your{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg,#D4AF37,#E8C84A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Path of Return
            </em>
          </motion.h2>
          <motion.p
            className="text-white/40 text-[16px] font-light leading-[1.8] max-w-lg mx-auto mt-6"
            style={{ fontFamily: "var(--font-inter)" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.25 }}
          >
            Membership is not a subscription. It is a sacred commitment
            to your own renewal — met with absolute dedication from our team.
          </motion.p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: "1px", background: "rgba(212,175,55,0.08)" }}
        >
          {tiers.map((t, i) => (
            <motion.div
              key={i}
              className="relative flex flex-col p-14"
              style={{
                background: t.featured ? "rgba(14,26,20,0.95)" : "var(--bg-deep)",
                borderTop: t.featured ? "2px solid #D4AF37" : "2px solid transparent",
                cursor: "none",
              }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.85, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={!t.featured ? { background: "#0E1A14" } : {}}
            >
              {t.featured && (
                <motion.div
                  className="absolute top-4 right-4 text-[10px] tracking-[0.12em] uppercase px-3 py-1.5"
                  style={{
                    fontFamily: "var(--font-jakarta)",
                    background: "#D4AF37",
                    color: "#07120D",
                    fontWeight: 600,
                  }}
                  animate={{ boxShadow: ["0 0 12px rgba(212,175,55,0.3)", "0 0 24px rgba(212,175,55,0.5)", "0 0 12px rgba(212,175,55,0.3)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Most Popular
                </motion.div>
              )}

              <p
                className="text-[11px] tracking-[0.22em] uppercase text-white/35 mb-5"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {t.tier}
              </p>
              <h3
                className="mb-6"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: 36, fontWeight: 300 }}
              >
                {t.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-2">
                <span
                  className="text-[20px] gold-text"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  £
                </span>
                <span
                  className="gold-text leading-none"
                  style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(40px,5vw,58px)", fontWeight: 300 }}
                >
                  {t.price}
                </span>
                <span className="text-[13px] text-white/35 ml-1">{t.period}</span>
              </div>

              <div className="h-px my-8" style={{ background: "rgba(212,175,55,0.1)" }} />

              <ul className="flex flex-col gap-4 mb-12 flex-1">
                {t.features.map((f, fi) => (
                  <motion.li
                    key={fi}
                    className="flex items-start gap-3 text-[14px] font-light text-white/45"
                    style={{ fontFamily: "var(--font-inter)" }}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={VIEWPORT}
                    transition={{ delay: i * 0.1 + fi * 0.06 }}
                  >
                    <span className="text-[#D4AF37] text-[8px] mt-[6px] flex-shrink-0">◆</span>
                    {f}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className="w-full py-4 text-[13px] tracking-[0.1em] uppercase font-medium"
                style={{
                  fontFamily: "var(--font-jakarta)",
                  background: t.featured ? "#D4AF37" : "transparent",
                  border: "1px solid #D4AF37",
                  color: t.featured ? "#07120D" : "#D4AF37",
                  cursor: "none",
                }}
                whileHover={{
                  background: "#D4AF37",
                  color: "#07120D",
                  boxShadow: "0 8px 32px rgba(212,175,55,0.3)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                {t.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
