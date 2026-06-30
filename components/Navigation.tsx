"use client";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "Journey",     href: "#healing-path" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery",     href: "#gallery" },
  { label: "Story",       href: "#story" },
  { label: "Membership",  href: "#membership" },
];

export default function Navigation() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.nav className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-5 py-4 md:px-10 md:py-5" aria-label="Main navigation">
        {/* Solid dark bg — no blur */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: bgOpacity,
            background: "rgba(7,18,13,0.96)",
            borderBottom: "1px solid rgba(212,175,55,0.08)",
          }}
        />

        {/* Logo */}
        <Link href="#" className="relative z-10 flex items-center gap-3 no-underline" style={{ cursor: "none" }}>
          {/* Small gold leaf mark — no rainbow spinner */}
          <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center"
            style={{ border: "1px solid rgba(212,175,55,0.6)", background: "rgba(212,175,55,0.1)" }}>
            <div className="w-2 h-2 rounded-full" style={{ background: "#D4AF37" }} />
          </div>
          <span className="text-white tracking-[0.18em]"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: 26, fontWeight: 300 }}>
            Mellow
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-9 relative z-10" role="list">
          {links.map((l) => (
            <motion.a key={l.label} href={l.href}
              className="text-white/55 no-underline text-[12px] tracking-[0.1em] uppercase transition-colors hover:text-[#D4AF37]"
              style={{ fontFamily: "var(--font-jakarta)", cursor: "none" }}
              whileHover={{ y: -1 }}>
              {l.label}
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.a href="#booking"
          className="hidden md:inline-block relative z-10 text-[#D4AF37] border border-[#D4AF37] px-6 py-3 text-[12px] tracking-[0.1em] uppercase no-underline overflow-hidden group"
          style={{ fontFamily: "var(--font-jakarta)", cursor: "none" }}
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <motion.span className="absolute inset-0 bg-[#D4AF37]"
            initial={{ x: "-100%" }} whileHover={{ x: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} />
          <span className="relative z-10 group-hover:text-[#07120D] transition-colors duration-300">
            Reserve
          </span>
        </motion.a>

        {/* Hamburger — hidden on mobile (bottom nav used instead) */}
        <button className="hidden relative z-10 flex flex-col gap-[5px] bg-transparent border-none p-1"
          style={{ cursor: "none" }} onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
          {[0, 1, 2].map((i) => (
            <motion.span key={i} className="block w-6 h-px bg-white/70"
              animate={menuOpen ? (i === 0 ? { rotate: 45, y: 6 } : i === 2 ? { rotate: -45, y: -6 } : { opacity: 0 }) : { rotate: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }} />
          ))}
        </button>
      </motion.nav>

      {/* Mobile menu — solid, no blur */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[490] flex flex-col items-center justify-center gap-10"
            style={{ background: "rgba(7,18,13,0.99)" }}
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            {links.map((l, i) => (
              <motion.a key={l.label} href={l.href}
                className="text-white/85 no-underline hover:text-[#D4AF37] transition-colors"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(32px,8vw,54px)", fontWeight: 300, cursor: "none" }}
                initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setMenuOpen(false)}>
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
