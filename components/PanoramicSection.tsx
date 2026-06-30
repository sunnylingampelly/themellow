"use client";
import {
  motion, useScroll, useTransform, useSpring, useMotionValue,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { fadeUp, staggerContainer } from "@/lib/animations";

/* ── Helpers ── */
function BgImage() {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div className="absolute inset-0 w-full h-full"
        style={{ background: "linear-gradient(180deg,#07120D 0%,#1a3a22 40%,#07120D 100%)" }} />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/mellow-pano.webp" alt=""
    className="absolute inset-0 w-full h-full object-cover" onError={() => setErr(true)} />;
}

export default function PanoramicSection() {
  const ref = useRef<HTMLElement>(null);

  /* Scroll progress: 0 = section enters viewport bottom, 1 = exits top */
  const { scrollYProgress: sv } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  /* ── Mouse tracking — delta from screen centre ── */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Mouse springs — slower / dreamier than the hero ── */
  const mxA = useSpring(useTransform(mouseX, v => v * 0.022), { stiffness: 14, damping: 28 });
  const myA = useSpring(useTransform(mouseY, v => v * 0.022), { stiffness: 14, damping: 28 });
  const mxB = useSpring(useTransform(mouseX, v => v * -0.016), { stiffness: 10, damping: 30 });
  const myB = useSpring(useTransform(mouseY, v => v * -0.014), { stiffness: 10, damping: 30 });
  const mxC = useSpring(useTransform(mouseX, v => v * 0.011), { stiffness: 8, damping: 32 });
  const myC = useSpring(useTransform(mouseY, v => v * 0.011), { stiffness: 8, damping: 32 });
  const mxFog = useSpring(useTransform(mouseX, v => v * 0.006), { stiffness: 6, damping: 34 });

  /* ── Scroll-driven parallax per layer ── */
  const bgY     = useSpring(useTransform(sv, [0, 1], ["0%",  "-22%"]), { stiffness: 30, damping: 30 });
  const c3X     = useTransform(sv, [0, 1], ["0%", "-10%"]);
  const c3Y     = useTransform(sv, [0, 1], ["0%", "-18%"]);
  const c2X     = useTransform(sv, [0, 1], ["0%",  "10%"]);
  const c2Y     = useTransform(sv, [0, 1], ["0%", "-14%"]);
  const c1X     = useTransform(sv, [0, 1], ["0%",  "-7%"]);
  const c1Y     = useTransform(sv, [0, 1], ["0%",  "14%"]);
  const fogY    = useTransform(sv, [0.2, 1], ["0%", "-30%"]);
  const textY   = useTransform(sv, [0, 0.7], ["0%",  "-6%"]);
  const textOp  = useTransform(sv, [0.55, 0.85], [1, 0]);

  /* Image scale: starts slightly zoomed so parallax never reveals edges */
  const bgScale = useTransform(sv, [0, 1], [1.18, 1.0]);

  return (
    <section
      ref={ref}
      id="panoramic"
      style={{ height: "100vh", position: "relative", overflow: "hidden" }}
    >
      {/* ── Background — parallax + subtle scale ── */}
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY, scale: bgScale, transformOrigin: "50% 50%", willChange: "transform" }}
      >
        <BgImage />
      </motion.div>

      {/* ── Dark overlay ── */}
      <div className="absolute inset-0 pointer-events-none" style={{
        zIndex: 1,
        background: "linear-gradient(180deg,rgba(4,10,7,0.5) 0%,transparent 28%,transparent 58%,rgba(4,10,7,0.78) 100%)",
      }} />

      {/* ── Cloud 3 — top-left | scroll drifts left+up, mouse layer A ── */}
      <motion.div className="absolute pointer-events-none"
        style={{ top: "-8%", left: "-5%", width: "48%", height: "44%", zIndex: 8, x: mxA, y: myA }}>
        <motion.div style={{ x: c3X, y: c3Y, width: "100%", height: "100%" }}>
          <motion.img src="/images/cloud-3.webp" alt=""
            style={{ position:"absolute", inset:0, width:"100%", height:"100%",
              objectFit:"cover", filter:"brightness(0.65) saturate(0.5)" }}
            animate={{ x:["0%","1.2%","0%"], y:["0%","1.8%","0%"] }}
            transition={{ duration:14, repeat:Infinity, ease:"easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* ── Cloud 2 — top-right flipped | scroll drifts right+up, mouse layer B ── */}
      <motion.div className="absolute pointer-events-none"
        style={{ top:"-5%", right:"-5%", width:"52%", height:"42%", zIndex:8, x:mxB, y:myB }}>
        <motion.div style={{ x:c2X, y:c2Y, width:"100%", height:"100%" }}>
          <motion.img src="/images/cloud-2.webp" alt=""
            style={{ position:"absolute", inset:0, width:"100%", height:"100%",
              objectFit:"cover", filter:"brightness(0.60) saturate(0.45)", transform:"scaleX(-1)" }}
            animate={{ x:["0%","-1%","0%"], y:["0%","1.5%","0%"] }}
            transition={{ duration:10, repeat:Infinity, ease:"easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* ── Cloud 1 — bottom-left | scroll drifts left+down, mouse layer C ── */}
      <motion.div className="absolute pointer-events-none"
        style={{ bottom:"-8%", left:"-8%", width:"58%", height:"38%", zIndex:8, x:mxC, y:myC }}>
        <motion.div style={{ x:c1X, y:c1Y, width:"100%", height:"100%" }}>
          <motion.img src="/images/cloud-1.webp" alt=""
            style={{ position:"absolute", inset:0, width:"100%", height:"100%",
              objectFit:"cover", filter:"brightness(0.55) saturate(0.4)" }}
            animate={{ x:["0%","1.5%","0%"], y:["0%","-1.8%","0%"] }}
            transition={{ duration:12, repeat:Infinity, ease:"easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* ── Fog — rises from bottom, very slow mouse ── */}
      <motion.div className="absolute pointer-events-none"
        style={{ bottom:0, left:"-5%", width:"110%", height:"48%", zIndex:10, x:mxFog }}>
        <motion.div style={{ y:fogY, width:"100%", height:"100%" }}>
          <motion.img src="/images/fog-5.webp" alt=""
            style={{ position:"absolute", inset:0, width:"100%", height:"100%",
              objectFit:"cover", objectPosition:"center top",
              filter:"brightness(0.75) saturate(0.5)" }}
            animate={{ y:["0%","-4%","0%"] }}
            transition={{ duration:9, repeat:Infinity, ease:"easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* ── Top & bottom edge fades ── */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{
        height:90, zIndex:15,
        background:"linear-gradient(180deg,var(--bg-deep) 0%,transparent 100%)",
      }} />
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{
        height:130, zIndex:15,
        background:"linear-gradient(0deg,var(--bg-deep) 0%,transparent 100%)",
      }} />

      {/* ── Centre text — scrolls slightly + fades out as section exits ── */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{ zIndex:20, y:textY, opacity:textOp }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once:true, margin:"-80px" }}
        variants={staggerContainer}
      >
        <motion.span variants={fadeUp} style={{
          fontFamily:"var(--font-jakarta)", fontSize:10,
          letterSpacing:"0.28em", textTransform:"uppercase",
          color:"#D4AF37", display:"block", marginBottom:24,
        }}>
          The Mellow World
        </motion.span>

        <motion.h2 variants={fadeUp} className="text-white" style={{
          fontFamily:"var(--font-cormorant)",
          fontSize:"clamp(52px,6vw,96px)",
          fontWeight:300, lineHeight:0.95, marginBottom:36,
          textShadow:"0 2px 48px rgba(0,0,0,0.65), 0 0 100px rgba(0,0,0,0.3)",
        }}>
          Where Every Breath<br />Becomes Sacred
        </motion.h2>

        <motion.div variants={fadeUp} style={{
          width:60, height:1,
          background:"linear-gradient(90deg,transparent,#D4AF37,transparent)",
          margin:"0 auto",
        }} />
      </motion.div>
    </section>
  );
}
