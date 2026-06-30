"use client";
import { useEffect } from "react";

export function useLenis() {
  useEffect(() => {
    let lenis: any;

    async function init() {
      // Native scroll feels better on touch — Lenis only on pointer:fine (desktop)
      if (window.matchMedia("(pointer: coarse)").matches) return;

      const { default: Lenis } = await import("lenis");
      lenis = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // Connect Lenis with GSAP ScrollTrigger if available
      try {
        const { default: gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        gsap.registerPlugin(ScrollTrigger);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time: number) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      } catch {
        // GSAP not required
      }
    }

    init();

    return () => {
      if (lenis) lenis.destroy();
    };
  }, []);
}
