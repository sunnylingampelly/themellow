"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SRC = "/images/nastelbom-spa-434509.mp3";

function EqBars() {
  return (
    <div className="flex items-end gap-[3px] h-4">
      {[0.6, 1, 0.75, 0.9, 0.5].map((h, i) => (
        <motion.div key={i} className="w-[3px] rounded-full"
          style={{ background: "#D4AF37", minHeight: 3 }}
          animate={{ height: [`${h * 16}px`, `${(1 - h * 0.4) * 16}px`, `${h * 16}px`] }}
          transition={{ duration: 0.6 + i * 0.12, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
        />
      ))}
    </div>
  );
}

export default function MusicPlayer() {
  const [playing, setPlaying]   = useState(false);
  const [expanded, setExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  /* Autoplay on mount — try immediately; if browser blocks it,
     play on the first user interaction (scroll / click / touch) */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;

    const start = () => {
      audio.play()
        .then(() => { setPlaying(true); cleanup(); })
        .catch(() => {});
    };

    const EVENTS = ["scroll", "click", "keydown", "touchstart", "mousemove"] as const;
    let used = false;
    const onInteract = () => {
      if (used) return;
      used = true;
      start();
    };
    const cleanup = () => EVENTS.forEach(e => window.removeEventListener(e, onInteract));

    const t = setTimeout(() => {
      audio.play()
        .then(() => { setPlaying(true); cleanup(); })
        .catch(() => {
          // Browser blocked silent autoplay — wait for first interaction
          EVENTS.forEach(e => window.addEventListener(e, onInteract, { once: true, passive: true }));
        });
    }, 400);

    return () => { clearTimeout(t); cleanup(); };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().catch(() => {}); setPlaying(true); }
  };

  return (
    /* Mobile: top-right, inside the nav bar height · Desktop: bottom-left */
    <div
      className="fixed z-[600] flex items-center gap-3
                 top-0 right-4 h-16
                 md:top-auto md:right-auto md:h-auto md:bottom-7 md:left-7"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <audio ref={audioRef} src={SRC} loop preload="auto" />

      {/* Button */}
      <motion.button
        onClick={toggle}
        className="music-btn relative flex items-center justify-center rounded-full border"
        style={{
          background: "rgba(7,18,13,0.96)",
          borderColor: playing ? "#D4AF37" : "rgba(212,175,55,0.35)",
          cursor: "none",
          boxShadow: playing
            ? "0 0 22px rgba(212,175,55,0.4), 0 4px 18px rgba(0,0,0,0.55)"
            : "0 4px 18px rgba(0,0,0,0.45)",
        }}
        whileHover={{ scale: 1.1, borderColor: "#D4AF37" }}
        whileTap={{ scale: 0.9 }}
        aria-label={playing ? "Pause" : "Play"}
      >
        <AnimatePresence>
          {playing && (
            <motion.div className="absolute inset-0 rounded-full border border-[#D4AF37]"
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 1.9, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
          )}
        </AnimatePresence>

        {playing ? (
          <div className="flex gap-[5px]">
            <div className="w-[3px] h-[14px] rounded-full bg-[#D4AF37]" />
            <div className="w-[3px] h-[14px] rounded-full bg-[#D4AF37]" />
          </div>
        ) : (
          <div style={{
            width: 0, height: 0,
            borderTop: "7px solid transparent",
            borderBottom: "7px solid transparent",
            borderLeft: "12px solid #D4AF37",
            marginLeft: 3,
          }} />
        )}
      </motion.button>

      {/* Hover label — desktop only (hidden on touch/mobile) */}
      <AnimatePresence>
        {expanded && (
          <motion.div className="hidden md:flex items-center gap-3 rounded-full px-4 py-2"
            style={{ background: "rgba(7,18,13,0.96)", border: "1px solid rgba(212,175,55,0.18)" }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {playing ? <EqBars /> : (
              <div className="flex items-end gap-[3px] h-4">
                {[10, 6, 10, 6, 10].map((h, i) => (
                  <div key={i} className="w-[3px] rounded-full"
                    style={{ height: h, background: "rgba(212,175,55,0.28)" }} />
                ))}
              </div>
            )}
            <span className="text-[11px] tracking-[0.15em] uppercase whitespace-nowrap"
              style={{ fontFamily: "var(--font-jakarta)", color: playing ? "#D4AF37" : "rgba(212,175,55,0.4)" }}>
              {playing ? "Ambient Sounds" : "Play Ambient"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
