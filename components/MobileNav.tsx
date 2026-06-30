"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_H   = 64;
const FAB_H   = 56;  /* fits inside NAV_H with 4px margin top+bottom */
const GAP_W   = 72;

/* ── Icons ── */
function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 8.5L10 3l7 5.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V8.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M7 18v-5h6v5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  );
}
function JourneyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M10 6v4l3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
function ServicesIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 6h12M4 10h8M4 14h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
function ReviewsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 3l1.85 3.75L16 7.5l-3 2.92.7 4.08L10 12.4l-3.7 2.1.7-4.08L4 7.5l4.15-.75L10 3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  );
}

const ACTIONS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/919999999999",
    bg: "#25D366",
    shadow: "rgba(37,211,102,0.55)",
    /* Official WhatsApp logo — speech-bubble + phone silhouette */
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    label: "Call",
    href: "tel:+919999999999",
    bg: "linear-gradient(135deg,#48CAE4,#0077B6)",
    shadow: "rgba(72,202,228,0.5)",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M6.6 10.8A15.4 15.4 0 0013.2 17.4l2.05-2.05a1 1 0 011.02-.24 11.48 11.48 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.58 3.57a1 1 0 01-.25 1.03L6.6 10.8z"
          stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

function NavItem({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: () => React.ReactElement;
}) {
  return (
    <a href={href} style={{ textDecoration: "none" }}
      className="flex flex-col items-center justify-center gap-[4px] py-2">
      <span style={{ color: "rgba(255,255,255,0.38)" }}><Icon /></span>
      <span style={{
        fontFamily: "var(--font-jakarta)", fontSize: 9,
        letterSpacing: "0.12em", textTransform: "uppercase",
        color: "rgba(255,255,255,0.30)",
      }}>
        {label}
      </span>
    </a>
  );
}

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  /* FAB sits inside the nav bar, perfectly centred vertically */
  const fabBottom    = (NAV_H - FAB_H) / 2;           /* 4px — flush with icon centres */
  const actionBottom = NAV_H + 12;                    /* action buttons just above nav */

  return (
    <>
      {/* ── Backdrop ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 md:hidden"
            style={{ zIndex: 760, background: "rgba(7,18,13,0.82)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/*
       * ── Action buttons (WhatsApp / Call) — vertical column, centered ──
       * Outer <div> is NOT a motion element so transform: translateX(-50%)
       * is safe here (Framer won't overwrite it).
       * Each inner motion.div handles its own spring entrance.
       */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed flex flex-col items-center gap-4 md:hidden"
            style={{
              zIndex: 820,
              bottom: actionBottom,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            {ACTIONS.map((a, i) => (
              <motion.div
                key={a.label}
                className="flex flex-col items-center gap-[6px]"
                initial={{ opacity: 0, y: 28, scale: 0.55 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.55 }}
                transition={{ type: "spring", stiffness: 480, damping: 26, delay: i * 0.08 }}
              >
                <motion.a
                  href={a.href}
                  className="flex items-center justify-center"
                  style={{
                    width: 58, height: 58, borderRadius: "50%",
                    background: a.bg,
                    boxShadow: `0 6px 24px ${a.shadow}`,
                    textDecoration: "none",
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  {a.icon}
                </motion.a>
                <span style={{
                  fontFamily: "var(--font-jakarta)", fontSize: 9,
                  letterSpacing: "0.16em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.75)",
                }}>
                  {a.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/*
       * ── FAB ──
       * KEY FIX: Framer Motion's animate={{ rotate, scale }} manages the CSS
       * transform internally and WIPES OUT any transform: translateX(-50%) set
       * in style={}, shifting the button off-centre.
       *
       * Solution: outer <div> handles exact pixel positioning with no transforms.
       *           left = 50vw − half FAB width = perfect centre, always.
       *           Inner motion.button owns only rotate / scale animations.
       */}
      <div
        className="fixed md:hidden"
        style={{
          left: `calc(50% - ${FAB_H / 2}px)`,   /* 50vw − 28px = true centre */
          bottom: fabBottom,
          width: FAB_H,
          height: FAB_H,
          zIndex: 810,
        }}
      >
        <motion.button
          className="flex items-center justify-center w-full h-full"
          style={{
            borderRadius: "50%",
            background: open
              ? "linear-gradient(135deg,#b89a28,#c9a82e)"
              : "linear-gradient(135deg,#D4AF37 0%,#F0C94A 50%,#D4AF37 100%)",
            border: "3px solid #07120D",
            boxShadow: open
              ? "0 0 0 2px rgba(212,175,55,0.7), 0 4px 18px rgba(212,175,55,0.45)"
              : "0 0 0 2px rgba(212,175,55,0.45), 0 8px 32px rgba(212,175,55,0.65), 0 2px 8px rgba(0,0,0,0.5)",
            cursor: "pointer",
            padding: 0,
          }}
          onClick={() => setOpen(v => !v)}
          animate={{ rotate: open ? 45 : 0, scale: open ? 0.88 : 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          whileTap={{ scale: 0.85 }}
          aria-label="Book"
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.svg key="x" width="18" height="18" viewBox="0 0 18 18" fill="none"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}>
                <path d="M4 4l10 10M14 4L4 14" stroke="#07120D" strokeWidth="2.2" strokeLinecap="round"/>
              </motion.svg>
            ) : (
              <motion.span key="lbl"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{
                  fontFamily: "var(--font-jakarta)", fontSize: 10, fontWeight: 700,
                  letterSpacing: "0.12em", color: "#07120D", userSelect: "none",
                }}>
                BOOK
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ── Nav bar ── */}
      {/*
       * "grid" in className — NOT in style={} — so md:hidden can override it.
       * Inline display: values always beat Tailwind classes; keeping display
       * in className lets the breakpoint utility win.
       */}
      <nav
        className="fixed bottom-0 left-0 right-0 grid md:hidden"
        style={{
          zIndex: 800,
          height: NAV_H,
          gridTemplateColumns: `1fr 1fr ${GAP_W}px 1fr 1fr`,   /* centre cell = FAB_H + 16px breathing room */
          alignItems: "stretch",
          background: "#07120D",
          borderTop: "1px solid rgba(212,175,55,0.16)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <NavItem href="#"             label="Home"     Icon={HomeIcon} />
        <NavItem href="#healing-path" label="Journey"  Icon={JourneyIcon} />
        <div /> {/* visual gap under FAB */}
        <NavItem href="#experiences"  label="Services" Icon={ServicesIcon} />
        <NavItem href="#reviews"      label="Reviews"  Icon={ReviewsIcon} />
      </nav>
    </>
  );
}
