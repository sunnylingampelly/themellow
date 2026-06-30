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
    text: "I came for a weekend and stayed three weeks. Mellow doesn't just relax you — it restructures you. I left as a genuinely different person.",
    name: "Serena M.",
    role: "Creative Director",
    location: "London",
    avatar: "S",
    avatarBg: "#7AE582",
    accent: "#7AE582",
  },
  {
    text: "The Balinese Flow changed everything I knew about massage. Three hours felt like thirty seconds. I booked again before I left the building.",
    name: "Priya K.",
    role: "Entrepreneur",
    location: "Mumbai",
    avatar: "P",
    avatarBg: "#48CAE4",
    accent: "#48CAE4",
  },
  {
    text: "There is no word for what Mellow is. The closest I can get is sacred. Every luxury resort I've visited in twenty years — Mellow surpasses them all.",
    name: "James R.",
    role: "Travel Writer",
    location: "Singapore",
    avatar: "J",
    avatarBg: "#FFB347",
    accent: "#FFB347",
  },
  {
    text: "The Aroma Therapy session dissolved three years of grief I didn't know I was still carrying. I wept, I laughed, I was reborn.",
    name: "Ananya S.",
    role: "Architect",
    location: "Bangalore",
    avatar: "A",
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
            Guest Voices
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
