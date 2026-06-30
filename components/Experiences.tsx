"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { VIEWPORT } from "@/lib/animations";

const services = [
  {
    n: "01", title: "Aromatherapy Massage",
    desc: "Pure essential oils from ancient botanical lineages applied to open every sensory pathway. Our signature aromatherapy massage in Jubilee Hills, Hyderabad is the perfect antidote to stress and fatigue.",
    duration: "60 min", price: "₹2,500", color: "#7AE582", tag: "Aroma",
  },
  {
    n: "02", title: "Balinese Flow",
    desc: "Long flowing strokes, skin rolling, and gentle stretches rooted in Balinese tradition — restoring circulation and inner stillness. Hyderabad's most authentic Balinese massage experience.",
    duration: "90 min", price: "₹3,500", color: "#48CAE4", tag: "Balinese",
  },
  {
    n: "03", title: "Deep Tissue Massage",
    desc: "Targeted deep-tissue work to release chronic tension at its structural root. Recommended for back pain, muscle recovery, and long-term postural relief — Hyderabad's premier deep tissue therapy.",
    duration: "90 min", price: "₹3,500", color: "#B5179E", tag: "Deep Tissue",
  },
  {
    n: "04", title: "Swedish Body Massage",
    desc: "Classic effleurage and petrissage strokes retuned for modern nervous systems — the gold standard of total body relaxation. Our most popular massage in Jubilee Hills.",
    duration: "75 min", price: "₹2,700", color: "#FFB347", tag: "Swedish",
  },
  {
    n: "05", title: "Thai Balance Massage",
    desc: "Assisted yoga postures and rhythmic acupressure along Sen energy lines — restoring flow, flexibility, and vital force. Authentic Thai massage by certified practitioners in Hyderabad.",
    duration: "90 min", price: "₹3,500", color: "#6C63FF", tag: "Thai",
  },
  {
    n: "06", title: "Couple Spa Ritual",
    desc: "A shared sanctuary experience for two in a private suite — synchronised treatments, aromatic bath rituals, and post-session relaxation. The most sought-after couple spa in Jubilee Hills, Hyderabad.",
    duration: "90 min", price: "₹3,100 pp", color: "#D4AF37", tag: "Couple",
  },
];

function ServiceRow({ s, i }: { s: (typeof services)[0]; i: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      style={{ position: "relative", overflow: "hidden", cursor: "none" }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.75, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
    >
      {/* Background + hover tint */}
      <motion.div className="absolute inset-0" style={{ background: "var(--bg-deep)" }} />
      <motion.div
        className="absolute inset-0"
        style={{ background: `radial-gradient(ellipse 60% 100% at 0% 50%, ${s.color}0a 0%, transparent 70%)` }}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Left colour bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0"
        style={{ width: 3, background: s.color, transformOrigin: "top", originY: "top" }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.55, delay: i * 0.07 + 0.18, ease: [0.22, 1, 0.36, 1] }}
        animate={{ opacity: open ? 1 : 0.35 }}
      />

      {/* Watermark number */}
      <div style={{
        position: "absolute", right: 48, top: "50%", transform: "translateY(-50%)",
        fontFamily: "var(--font-cormorant)", fontSize: 130, fontWeight: 300,
        lineHeight: 1, userSelect: "none", pointerEvents: "none",
        color: s.color, opacity: open ? 0.07 : 0.04,
        transition: "opacity 0.4s",
      }}>
        {s.n}
      </div>

      {/* Main row */}
      <div style={{
        position: "relative", zIndex: 2,
        padding: "clamp(20px,3vw,38px) clamp(18px,4vw,52px) clamp(20px,3vw,38px) clamp(18px,3vw,40px)",
        display: "flex", alignItems: "center", gap: 0,
      }}>

        {/* ── MOBILE layout: number+title left, price right ── */}
        <div className="flex md:hidden w-full items-center gap-3">
          <span style={{ fontFamily:"var(--font-jakarta)", fontSize:10, letterSpacing:"0.22em", color:s.color, flexShrink:0 }}>{s.n}</span>
          <div style={{ flex:1, minWidth:0 }}>
            <h3 style={{ fontFamily:"var(--font-cormorant)", fontSize:22, fontWeight:300, color:"white", margin:0, lineHeight:1.15 }}>{s.title}</h3>
            <AnimatePresence>
              {open && (
                <motion.p style={{ fontFamily:"var(--font-inter)", fontSize:12.5, lineHeight:1.7, color:"rgba(255,255,255,0.45)", fontWeight:300, margin:0 }}
                  initial={{ height:0, opacity:0, marginTop:0 }} animate={{ height:"auto", opacity:1, marginTop:7 }}
                  exit={{ height:0, opacity:0, marginTop:0 }} transition={{ duration:0.35 }}>
                  {s.desc}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <div style={{ flexShrink:0, textAlign:"right" }}>
            <div style={{ fontFamily:"var(--font-cormorant)", fontSize:20, fontWeight:300, color:s.color }}>{s.price}</div>
            <div style={{ fontFamily:"var(--font-jakarta)", fontSize:9, color:"rgba(255,255,255,0.28)", letterSpacing:"0.1em" }}>{s.duration}</div>
          </div>
        </div>

        {/* ── DESKTOP layout ── */}
        {/* Index number */}
        <motion.span
          className="hidden md:block"
          style={{
            fontFamily: "var(--font-jakarta)", fontSize: 10,
            letterSpacing: "0.25em", minWidth: 36, flexShrink: 0,
            color: s.color, opacity: open ? 1 : 0.55,
            transition: "opacity 0.3s",
          }}
        >
          {s.n}
        </motion.span>

        {/* Tag pill */}
        <div className="hidden md:block" style={{
          fontFamily: "var(--font-jakarta)", fontSize: 8,
          letterSpacing: "0.24em", textTransform: "uppercase",
          color: s.color, border: `1px solid ${s.color}45`,
          padding: "3px 11px", background: `${s.color}10`,
          whiteSpace: "nowrap", flexShrink: 0, marginRight: 28,
        }}>
          {s.tag}
        </div>

        {/* Vertical divider */}
        <div className="hidden md:block" style={{ width: 1, height: 36, background: "rgba(212,175,55,0.12)", flexShrink: 0, marginRight: 32 }} />

        {/* Title + desc */}
        <div className="hidden md:block" style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(21px, 2vw, 30px)",
            fontWeight: 300, lineHeight: 1.15,
            color: open ? "white" : "rgba(255,255,255,0.85)",
            transition: "color 0.3s",
            margin: 0,
          }}>
            {s.title}
          </h3>

          <AnimatePresence>
            {open && (
              <motion.p
                style={{
                  fontFamily: "var(--font-inter)", fontSize: 13, lineHeight: 1.75,
                  color: "rgba(255,255,255,0.48)", fontWeight: 300, margin: 0,
                }}
                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                animate={{ height: "auto", opacity: 1, marginTop: 9 }}
                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                {s.desc}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Duration */}
        <div className="hidden md:block" style={{
          fontFamily: "var(--font-jakarta)", fontSize: 10,
          letterSpacing: "0.14em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.28)", flexShrink: 0,
          marginLeft: 32, marginRight: 24,
        }}>
          {s.duration}
        </div>

        {/* Vertical divider */}
        <div className="hidden md:block" style={{ width: 1, height: 28, background: "rgba(212,175,55,0.10)", flexShrink: 0, marginRight: 24 }} />

        {/* Price */}
        <div className="hidden md:block" style={{
          fontFamily: "var(--font-cormorant)", fontSize: "clamp(18px,1.6vw,24px)",
          fontWeight: 300, color: s.color, flexShrink: 0, minWidth: 88,
          textAlign: "right",
        }}>
          {s.price}
        </div>

        {/* Reserve link */}
        <motion.a
          href="#booking"
          className="hidden md:flex"
          style={{
            fontFamily: "var(--font-jakarta)", fontSize: 9,
            letterSpacing: "0.22em", textTransform: "uppercase",
            color: s.color, textDecoration: "none", cursor: "none",
            alignItems: "center", gap: 7,
            flexShrink: 0, marginLeft: 28,
          } as React.CSSProperties}
          animate={{ opacity: open ? 1 : 0, x: open ? 0 : 10 }}
          transition={{ duration: 0.28 }}
        >
          Reserve
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M1.5 5.5h8M6.5 2l3 3.5-3 3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.a>
      </div>

      {/* Bottom separator */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.10) 20%, rgba(212,175,55,0.10) 80%, transparent)" }} />
    </motion.article>
  );
}

export default function Experiences() {
  return (
    <section id="experiences" className="pt-8 pb-24" style={{ background: "var(--bg-deep)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="mb-12">
          <motion.span
            className="block text-[11px] tracking-[0.3em] uppercase text-[#D4AF37] mb-4"
            style={{ fontFamily: "var(--font-jakarta)" }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
          >
            Signature Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(38px, 5vw, 68px)",
              fontWeight: 300, lineHeight: 1.05,
            }}
          >
            Luxury Spa Treatments{" "}
            <em className="not-italic" style={{
              background: "linear-gradient(135deg,#FFB347,#FFD93D)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              in Hyderabad
            </em>
          </motion.h2>
        </div>

        {/* Cards — top border */}
        <div style={{ borderTop: "1px solid rgba(212,175,55,0.14)" }}>
          {services.map((s, i) => (
            <ServiceRow key={i} s={s} i={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.3 }}
        >
          <motion.a
            href="#booking"
            style={{
              fontFamily: "var(--font-jakarta)", fontSize: 11,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: "rgba(255,255,255,0.38)", textDecoration: "none",
              cursor: "none", display: "flex", alignItems: "center", gap: 12,
              padding: "14px 36px", border: "1px solid rgba(212,175,55,0.16)",
            }}
            whileHover={{ color: "#D4AF37", borderColor: "rgba(212,175,55,0.45)" }}
            transition={{ duration: 0.3 }}
          >
            View All Experiences
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5h9M7.5 3l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
