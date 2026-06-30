"use client";
import { motion } from "framer-motion";
import { VIEWPORT, fadeUp, staggerContainer, staggerFast } from "@/lib/animations";

interface Review {
  text: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  avatarBg: string;
  accent: string;
}

const reviews: Review[] = [
  {
    text: "Mellow is the finest spa I've experienced in Hyderabad — and I've tried them all. The Balinese massage is extraordinary. Booked again before I left the building.",
    name: "Priya K.",
    role: "Entrepreneur",
    location: "Jubilee Hills, Hyderabad",
    avatar: "P",
    avatarBg: "#48CAE4",
    accent: "#48CAE4",
  },
  {
    text: "My chronic back pain of three years — gone after two Deep Tissue sessions. The therapists at Mellow are genuinely certified and incredibly skilled. Worth every rupee.",
    name: "Ravi S.",
    role: "Software Engineer",
    location: "HITEC City, Hyderabad",
    avatar: "R",
    avatarBg: "#7AE582",
    accent: "#7AE582",
  },
  {
    text: "Brought my wife for our anniversary — the Couple Spa Ritual was breathtaking. Private suite, synchronised treatments, total silence. Best spa experience in Hyderabad, period.",
    name: "Arun & Deepa M.",
    role: "Business Owners",
    location: "Banjara Hills, Hyderabad",
    avatar: "A",
    avatarBg: "#FFB347",
    accent: "#FFB347",
  },
  {
    text: "The Aromatherapy session dissolved months of work stress I didn't know I was still carrying. The ambience, the oils, the care — Mellow Jubilee Hills is in a class of its own.",
    name: "Ananya R.",
    role: "Architect",
    location: "Madhapur, Hyderabad",
    avatar: "N",
    avatarBg: "#B5179E",
    accent: "#B5179E",
  },
];

function StarRow({ accent }: { accent: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerFast}
      className="flex gap-1 mb-5"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          variants={fadeUp}
          style={{
            color: "#D4AF37",
            fontSize: 14,
            lineHeight: 1,
          }}
        >
          ★
        </motion.span>
      ))}
    </motion.div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "var(--bg-deep)",
        padding: 40,
        position: "relative",
        overflow: "hidden",
        cursor: "none",
      }}
    >
      {/* Top accent border — extends on hover */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          overflow: "hidden",
        }}
      >
        {/* Static base: left 40% with fade to transparent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "40%",
            height: "100%",
            background: `linear-gradient(90deg, ${review.accent}, transparent)`,
          }}
        />
        {/* Hover extension: slides in to full width */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `linear-gradient(90deg, ${review.accent}, transparent)`,
            transformOrigin: "left",
          }}
        />
      </div>

      {/* Stars */}
      <StarRow accent={review.accent} />

      {/* Opening quote mark */}
      <div
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: 80,
          lineHeight: 0.8,
          color: review.accent,
          marginBottom: -10,
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        &ldquo;
      </div>

      {/* Review text */}
      <p
        style={{
          fontFamily: "var(--font-cormorant)",
          fontStyle: "italic",
          fontSize: 20,
          fontWeight: 300,
          lineHeight: 1.7,
          color: "rgba(255,255,255,0.8)",
          marginBottom: 32,
        }}
      >
        {review.text}
      </p>

      {/* Bottom row: avatar + name + role */}
      <div className="flex items-center gap-4">
        {/* Avatar circle */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: review.avatarBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontFamily: "var(--font-jakarta)",
            fontSize: 16,
            fontWeight: 600,
            color: "#07120D",
          }}
        >
          {review.avatar}
        </div>

        <div>
          <div
            style={{
              fontFamily: "var(--font-jakarta)",
              fontSize: 13,
              color: "white",
              marginBottom: 3,
            }}
          >
            {review.name}
          </div>
          <div
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 12,
              color: "rgba(255,255,255,0.35)",
            }}
          >
            {review.role} · {review.location}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-28"
      style={{ background: "var(--bg-mid)" }}
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-12">

        {/* Header — left aligned */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.span
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-jakarta)",
              fontSize: 10,
              letterSpacing: "0.28em",
              textTransform: "uppercase" as const,
              color: "#D4AF37",
              display: "block",
              marginBottom: 20,
            }}
          >
            Guest Voices · Jubilee Hills, Hyderabad
          </motion.span>

          <motion.h2
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(40px, 5vw, 72px)",
              fontWeight: 300,
              lineHeight: 1.1,
              color: "white",
            }}
          >
            Words From
            <br />
            <em
              className="not-italic"
              style={{
                background:
                  "linear-gradient(135deg, #FF6B6B, #FFB347, #FFD93D, #7AE582)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Those Who&apos;ve Returned
            </em>
          </motion.h2>

          {/* Google aggregate rating badge */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-5 mt-8 flex-wrap"
          >
            <div
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                padding: "10px 18px",
              }}
            >
              {/* Google "G" mark */}
              <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google" role="img">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  {[0,1,2,3,4].map(i => (
                    <span key={i} style={{ color: "#D4AF37", fontSize: 13, lineHeight: 1 }}>★</span>
                  ))}
                  <span style={{ fontFamily: "var(--font-jakarta)", fontSize: 13, color: "white", marginLeft: 4, fontWeight: 600 }}>4.9</span>
                </div>
                <div style={{ fontFamily: "var(--font-inter)", fontSize: 11, color: "rgba(255,255,255,0.38)", marginTop: 2 }}>
                  320+ Google Reviews
                </div>
              </div>
            </div>
            <div style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: "rgba(255,255,255,0.35)" }}>
              Best Luxury Spa in Jubilee Hills, Hyderabad
            </div>
          </motion.div>
        </motion.div>

        {/* 2×2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, i) => (
            <ReviewCard key={i} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
