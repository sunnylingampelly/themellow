"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { VIEWPORT } from "@/lib/animations";

const highlights = [
  { label: "Private suites — no shared treatment rooms, ever" },
  { label: "Dual-certified master practitioners — East & West" },
  { label: "Premium organic oils, cold-pressed & purity-tested" },
  { label: "Hyderabad's top-rated luxury spa since 2018" },
];

export default function HealingPath() {
  const [imgErr, setImgErr] = useState(false);

  return (
    <section
      id="healing-path"
      className="relative overflow-hidden"
      style={{ background: "var(--bg-deep)", minHeight: "100vh" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2" style={{ minHeight: "100vh" }}>

        {/* ── LEFT — Reception Photo ── */}
        <motion.div
          className="relative overflow-hidden"
          style={{ minHeight: "clamp(280px, 55vw, 65vh)" }}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Photo / fallback gradient */}
          {imgErr ? (
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(145deg,#071510 0%,#1a3a28 45%,#0d2318 70%,#07120d 100%)",
              }}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/images/reception.webp"
              alt="Mellow Reception"
              className="absolute inset-0 w-full h-full object-cover"
              onError={() => setImgErr(true)}
            />
          )}

          {/* Right-edge fade into bg */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg,transparent 55%,var(--bg-deep) 100%), linear-gradient(180deg,rgba(4,10,7,0.35) 0%,transparent 25%,transparent 75%,rgba(4,10,7,0.55) 100%)",
            }}
          />

          {/* Gold corner accents */}
          <div className="absolute top-8 left-8 pointer-events-none">
            <div
              style={{
                width: 44,
                height: 44,
                borderTop: "1px solid rgba(212,175,55,0.55)",
                borderLeft: "1px solid rgba(212,175,55,0.55)",
              }}
            />
          </div>
          <div className="absolute bottom-8 left-8 pointer-events-none">
            <div
              style={{
                width: 44,
                height: 44,
                borderBottom: "1px solid rgba(212,175,55,0.55)",
                borderLeft: "1px solid rgba(212,175,55,0.55)",
              }}
            />
          </div>

          {/* Badge */}
          <motion.div
            className="absolute bottom-6 left-4 md:bottom-10 md:left-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                background: "rgba(7,18,13,0.92)",
                border: "1px solid rgba(212,175,55,0.22)",
                padding: "16px 26px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-jakarta)",
                  fontSize: 10,
                  letterSpacing: "0.26em",
                  color: "#D4AF37",
                  textTransform: "uppercase",
                  marginBottom: 5,
                }}
              >
                Est. 2018 · India
              </div>
              <div
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: 24,
                  color: "white",
                  fontWeight: 300,
                  letterSpacing: "0.04em",
                }}
              >
                Mellow Sanctuary
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── RIGHT — Content ── */}
        <motion.div
          className="flex flex-col justify-center px-5 py-12 md:px-8 lg:px-16 xl:px-20"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Tag */}
          <motion.span
            style={{
              fontFamily: "var(--font-jakarta)",
              fontSize: 11,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#D4AF37",
              display: "block",
              marginBottom: 22,
            }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.1 }}
          >
            Welcome to Mellow · Jubilee Hills, Hyderabad
          </motion.span>

          {/* Heading */}
          <motion.h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(36px, 4vw, 60px)",
              fontWeight: 300,
              lineHeight: 1.1,
              marginBottom: 24,
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.18 }}
          >
            Hyderabad&apos;s Premier<br />
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg,#D4AF37,#E8C84A,#FFD93D)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Luxury Spa
            </em>
          </motion.h2>

          {/* Body */}
          <motion.p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "clamp(14px, 3.5vw, 16px)",
              lineHeight: 1.85,
              color: "rgba(255,255,255,0.45)",
              fontWeight: 300,
              marginBottom: 38,
              maxWidth: "min(460px, 100%)",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.26 }}
          >
            Step into Mellow&apos;s sanctuary in Jubilee Hills and surrender to a world apart.
            Our dual-certified master practitioners weave aromatherapy, deep tissue, and
            ancient healing rituals to unlock your body&apos;s most restored, radiant self.
          </motion.p>

          {/* Highlights */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 48 }}>
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: 14 }}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: 0.32 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Gold dot */}
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#D4AF37",
                    flexShrink: 0,
                    boxShadow: "0 0 8px rgba(212,175,55,0.6)",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: 14,
                    color: "rgba(255,255,255,0.55)",
                    fontWeight: 300,
                    letterSpacing: "0.01em",
                  }}
                >
                  {h.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <div
            style={{
              height: 1,
              background: "linear-gradient(90deg,rgba(212,175,55,0.3),transparent)",
              marginBottom: 36,
              maxWidth: "min(460px, 100%)",
            }}
          />

          {/* Book Now CTA */}
          <motion.a
            href="#booking"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 28px",
              background: "linear-gradient(135deg,#D4AF37,#E8C84A,#D4AF37)",
              backgroundSize: "200% auto",
              color: "#07120D",
              fontFamily: "var(--font-jakarta)",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              textDecoration: "none",
              cursor: "none",
              alignSelf: "flex-start",
              boxShadow: "0 0 40px rgba(212,175,55,0.35), 0 6px 28px rgba(0,0,0,0.45)",
              position: "relative",
              overflow: "hidden",
            }}
            whileHover={{
              scale: 1.04,
              boxShadow: "0 0 64px rgba(212,175,55,0.5), 0 8px 32px rgba(0,0,0,0.5)",
            }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.55 }}
          >
            {/* Shimmer sweep */}
            <motion.span
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(255,255,255,0.22)",
                skewX: -15,
              }}
              initial={{ x: "-100%" }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.6 }}
            />
            Book Now
            {/* Arrow */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              style={{ flexShrink: 0, position: "relative" }}
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="#07120D"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>

          {/* Sub-note */}
          <motion.p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 12,
              color: "rgba(255,255,255,0.28)",
              marginTop: 16,
              letterSpacing: "0.04em",
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.7 }}
          >
            Complimentary consultation · No commitment required
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
