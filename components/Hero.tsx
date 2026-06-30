"use client";
import {
  motion, useScroll, useTransform, useSpring,
  useMotionValue, useVelocity, useAnimation, MotionValue,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";

function Img({ src, flip = false }: { src: string; flip?: boolean }) {
  const [err, setErr] = useState(false);
  if (err) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img src={src} alt=""
      className="absolute inset-0 w-full h-full object-cover"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      onError={() => setErr(true)} />
  );
}

function Cloud({
  src, sv, pos, flip = false,
  xAnim, yAnim, scaleAnim, fadeRange, zIndex = 20,
  parallaxStrength = 0,
  mouseX, mouseY,
}: {
  src: string; sv: MotionValue<number>; pos: React.CSSProperties;
  flip?: boolean;
  xAnim: [string, string]; yAnim: [string, string];
  scaleAnim: [number, number, number]; fadeRange: [number, number]; zIndex?: number;
  parallaxStrength?: number;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}) {
  const rawX     = useTransform(sv, [0, 1], xAnim);
  const rawY     = useTransform(sv, [0, 1], yAnim);
  const rawScale = useTransform(sv, [0, 0.35, 1], scaleAnim);
  const opacity  = useTransform(sv, fadeRange, [1, 0]);

  const x     = useSpring(rawX,     { stiffness: 52, damping: 22 });
  const y     = useSpring(rawY,     { stiffness: 52, damping: 22 });
  const scale = useSpring(rawScale, { stiffness: 52, damping: 22 });

  const pxRaw = mouseX ? useTransform(mouseX, (v) => v * parallaxStrength) : useMotionValue(0);
  const pyRaw = mouseY ? useTransform(mouseY, (v) => v * parallaxStrength) : useMotionValue(0);
  const px = useSpring(pxRaw, { stiffness: 22, damping: 20 });
  const py = useSpring(pyRaw, { stiffness: 22, damping: 20 });

  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{
        ...pos, zIndex, x, y, scale, opacity,
        WebkitMaskImage: "radial-gradient(ellipse 82% 82% at 50% 50%, black 18%, rgba(0,0,0,0.85) 42%, rgba(0,0,0,0.4) 65%, transparent 88%)",
        maskImage:       "radial-gradient(ellipse 82% 82% at 50% 50%, black 18%, rgba(0,0,0,0.85) 42%, rgba(0,0,0,0.4) 65%, transparent 88%)",
      }}
    >
      <motion.div className="absolute inset-0" style={{ x: px, y: py }}>
        <Img src={src} flip={flip} />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: sv } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const velX   = useVelocity(mouseX);
  const velY   = useVelocity(mouseY);
  const shakeControls = useAnimation();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let cooldown = false;
    const unsub = velX.on("change", () => {
      if (cooldown) return;
      const speed = Math.sqrt(velX.get() ** 2 + velY.get() ** 2);
      if (speed > 2200) {
        cooldown = true;
        shakeControls.start({
          x: [0, -4, 4, -3, 3, -1.5, 1.5, 0],
          y: [0, -2, 2, -1.5, 1.5, -0.5, 0.5, 0],
          transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
        });
        setTimeout(() => { cooldown = false; }, 900);
      }
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      unsub();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Scroll-driven transforms (desktop) ── */
  const contentOpacity = useTransform(sv, [0.30, 0.62], [0, 1]);
  const contentY       = useTransform(sv, [0.30, 0.62], ["48px", "0px"]);
  const contentBlur    = useTransform(sv, [0.30, 0.62], [10, 0]);
  const scrollHintOp   = useTransform(sv, [0, 0.14], [1, 0]);
  const lineScale      = useTransform(sv, [0.33, 0.62], [0, 1]);
  const vignetteOp     = useTransform(sv, [0.22, 0.58], [0, 1]);
  const bgScale        = useTransform(sv, [0, 0.7], [1.0, 1.22]);
  /* Compute filter as a MotionValue (must be done outside JSX for hooks rules) */
  const blurFilter     = useTransform(contentBlur, (v) => `blur(${v}px)`);

  const cloudProps = { sv, mouseX, mouseY };

  return (
    /*
     * --hero-outer is 270vh on desktop / 100vh on mobile (globals.css).
     * On mobile the section is exactly one screen, so sv stays at 0 —
     * the scroll-based opacity stays 0. The CSS classes (.hero-mobile-content,
     * .hero-vignette etc.) use !important to override those inline values,
     * making the content immediately visible with a CSS entrance animation.
     */
    <section ref={ref} id="hero" style={{ height: "var(--hero-outer, 270vh)", position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", width: "100%", overflow: "hidden" }}>

        {/* Background — Ken Burns zoom on scroll */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0" style={{ background: "#071510" }} />
          <motion.div
            className="absolute inset-0"
            style={{ scale: bgScale, transformOrigin: "50% 50%", willChange: "transform" }}
          >
            <Img src="/images/mellow-hero.webp" />
          </motion.div>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "linear-gradient(180deg, rgba(4,10,7,0.48) 0%, transparent 18%, transparent 70%, rgba(4,10,7,0.58) 100%)",
          }} />
        </div>

        {/* Dark vignette — .hero-vignette forces opacity on mobile via CSS */}
        <motion.div
          className="hero-vignette absolute inset-0 pointer-events-none z-[18]"
          style={{
            opacity: vignetteOp,
            background:
              "radial-gradient(ellipse 48% 44% at 50% 52%, rgba(4,10,7,0.86) 0%, rgba(4,10,7,0.60) 38%, rgba(4,10,7,0.18) 60%, transparent 72%)",
          }}
        />

        {/* ════ CLOUD LAYERS ════ */}
        <motion.div className="absolute inset-0 z-[20]" animate={shakeControls}>

          <Cloud {...cloudProps}
            src="/images/cloud-3.webp"
            pos={{ top: "-12%", left: "-14%", width: "60%", height: "60vh" }}
            xAnim={["0%", "-30%"]} yAnim={["0%", "-28%"]}
            scaleAnim={[1, 1.08, 0.95]} fadeRange={[0.32, 0.72]} zIndex={4}
            parallaxStrength={-0.022} />

          <Cloud {...cloudProps} flip
            src="/images/cloud-3.webp"
            pos={{ top: "-12%", right: "-14%", width: "60%", height: "60vh" }}
            xAnim={["0%", "30%"]} yAnim={["0%", "-28%"]}
            scaleAnim={[1, 1.08, 0.95]} fadeRange={[0.32, 0.72]} zIndex={4}
            parallaxStrength={0.022} />

          <Cloud {...cloudProps}
            src="/images/cloud-2.webp"
            pos={{ top: "0%", left: "50%", transform: "translateX(-50%)", width: "80%", height: "38vh" }}
            xAnim={["0%", "0%"]} yAnim={["0%", "-32%"]}
            scaleAnim={[1, 1.12, 1.0]} fadeRange={[0.28, 0.66]} zIndex={5}
            parallaxStrength={-0.008} />

          <Cloud {...cloudProps}
            src="/images/cloud-1.webp"
            pos={{ bottom: "-8%", left: "-10%", width: "65%", height: "44vh" }}
            xAnim={["0%", "-32%"]} yAnim={["0%", "20%"]}
            scaleAnim={[1, 1.10, 1.04]} fadeRange={[0.38, 0.78]} zIndex={3}
            parallaxStrength={0.018} />

          <Cloud {...cloudProps} flip
            src="/images/cloud-1.webp"
            pos={{ bottom: "-8%", right: "-10%", width: "65%", height: "44vh" }}
            xAnim={["0%", "32%"]} yAnim={["0%", "20%"]}
            scaleAnim={[1, 1.10, 1.04]} fadeRange={[0.38, 0.78]} zIndex={3}
            parallaxStrength={-0.018} />

          <Cloud {...cloudProps} flip
            src="/images/cloud-2.webp"
            pos={{ bottom: "2%", left: "50%", transform: "translateX(-50%)", width: "75%", height: "36vh" }}
            xAnim={["0%", "0%"]} yAnim={["0%", "28%"]}
            scaleAnim={[1, 1.08, 1.0]} fadeRange={[0.40, 0.80]} zIndex={3}
            parallaxStrength={0.010} />

        </motion.div>

        {/* ════ CONTENT ════
         *
         * .hero-mobile-wrap  → CSS entrance animation on mobile (opacity 0→1, y 22→0)
         * .hero-mobile-content → !important overrides Framer Motion's scroll-based
         *   opacity/transform so content is always visible on mobile.
         */}
        <div className="hero-mobile-wrap absolute inset-0 z-30">
          <motion.div
            className="hero-mobile-content absolute inset-0 flex flex-col items-center justify-center text-center px-5 md:px-6"
            style={{
              opacity: contentOpacity,
              y: contentY,
              filter: blurFilter,
            }}
          >
            {/* Badge — .hero-badge-line forces scaleX(1) on mobile */}
            <div className="flex items-center gap-2 mb-5 md:gap-4 md:mb-8">
              <motion.div className="hero-badge-line h-px w-0 min-[380px]:w-10 md:w-12" style={{
                background: "linear-gradient(90deg, transparent, #D4AF37)",
                scaleX: lineScale, transformOrigin: "right",
              }} />
              <span
                className="text-[9px] tracking-[0.14em] min-[380px]:text-[10px] min-[380px]:tracking-[0.22em] md:text-[11px] md:tracking-[0.28em] uppercase text-[#D4AF37]"
                style={{ fontFamily: "var(--font-jakarta)", whiteSpace: "nowrap" }}>
                Sacred Healing Sanctuary
              </span>
              <motion.div className="hero-badge-line h-px w-0 min-[380px]:w-10 md:w-12" style={{
                background: "linear-gradient(90deg, #D4AF37, transparent)",
                scaleX: lineScale, transformOrigin: "left",
              }} />
            </div>

            <h1 className="text-white mb-2" style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(34px, 7vw, 88px)",
              fontWeight: 300, lineHeight: 0.95, letterSpacing: "-0.02em",
              textShadow: "0 2px 32px rgba(0,0,0,0.7), 0 0 80px rgba(0,0,0,0.4)",
            }}>
              Step Into<br />The Light
            </h1>

            <span className="block mb-7 md:mb-10" style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(28px, 5.5vw, 76px)",
              fontWeight: 300, fontStyle: "italic",
              letterSpacing: "0.04em", lineHeight: 1.1,
              background: "linear-gradient(135deg,#FF6B6B,#FFB347,#FFD93D,#7AE582,#48CAE4,#6C63FF,#B5179E)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              filter: "drop-shadow(0 2px 20px rgba(0,0,0,0.5))",
            }}>
              Mellow
            </span>

            <p className="text-white/78 text-[13px] md:text-[16px] max-w-[440px] leading-[1.8] mb-6 md:mb-8 font-light"
              style={{ fontFamily: "var(--font-inter)", textShadow: "0 1px 16px rgba(0,0,0,0.65)" }}>
              Jubilee Hills&apos; finest luxury spa — where ancient healing wisdom, aromatherapy,
              and luminous care converge to restore your most essential self.
            </p>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-7 md:mb-10">
              {[
                { icon: "★", value: "4.9", label: "Google Rating" },
                { icon: "✦", value: "320+", label: "Happy Guests" },
                { icon: "◈", value: "7+", label: "Years of Excellence" },
                { icon: "◇", value: "100%", label: "Certified Therapists" },
              ].map((t) => (
                <div key={t.label} className="flex items-center gap-1.5">
                  <span style={{ color: "#D4AF37", fontSize: 10 }}>{t.icon}</span>
                  <span style={{ fontFamily: "var(--font-jakarta)", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.9)", textShadow: "0 1px 8px rgba(0,0,0,0.7)" }}>
                    {t.value}
                  </span>
                  <span style={{ fontFamily: "var(--font-inter)", fontSize: 10, color: "rgba(255,255,255,0.45)", textShadow: "0 1px 8px rgba(0,0,0,0.7)" }}>
                    {t.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 md:gap-5 flex-wrap justify-center">
              <motion.a href="#booking"
                className="relative overflow-hidden px-6 py-3 md:px-10 md:py-4 text-[11px] md:text-[13px] tracking-[0.12em] uppercase no-underline font-medium"
                style={{
                  fontFamily: "var(--font-jakarta)",
                  background: "linear-gradient(135deg,#D4AF37,#E8C84A,#D4AF37)",
                  backgroundSize: "200% auto", color: "#07120D",
                  boxShadow: "0 0 36px rgba(212,175,55,0.4), 0 4px 20px rgba(0,0,0,0.5)",
                }}
                whileHover={{ scale: 1.04, boxShadow: "0 0 60px rgba(212,175,55,0.55), 0 4px 28px rgba(0,0,0,0.5)" }}
                whileTap={{ scale: 0.97 }}>
                <motion.span className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%", skewX: -15 }} whileHover={{ x: "200%" }}
                  transition={{ duration: 0.55 }} />
                Begin Your Journey
              </motion.a>
              <motion.a href="#experiences"
                className="px-6 py-3 md:px-10 md:py-4 text-[11px] md:text-[13px] tracking-[0.12em] uppercase no-underline text-white font-light border border-white/30 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300"
                style={{ fontFamily: "var(--font-jakarta)", boxShadow: "0 2px 16px rgba(0,0,0,0.4)" }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                Explore Rituals
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom dark fade */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none z-50"
          style={{
            height: 220,
            background:
              "linear-gradient(180deg, transparent 0%, rgba(7,18,13,0.55) 45%, var(--bg-deep) 100%)",
          }}
        />

        {/* Scroll hint — hidden on mobile via .hero-scroll-hint */}
        <motion.div
          className="hero-scroll-hint absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-[55] pointer-events-none"
          style={{ opacity: scrollHintOp }}>
          <span className="text-[10px] tracking-[0.25em] uppercase text-white/50"
            style={{ fontFamily: "var(--font-jakarta)" }}>Scroll</span>
          <div className="relative w-px h-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[rgba(212,175,55,0.5)] to-transparent" />
            <motion.div className="absolute top-0 left-0 right-0 h-full bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
