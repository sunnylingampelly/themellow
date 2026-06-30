"use client";
import { useEffect, useRef } from "react";

const COLORS = [
  "rgba(255,107,107,",
  "rgba(255,179,71,",
  "rgba(255,217,61,",
  "rgba(122,229,130,",
  "rgba(72,202,228,",
  "rgba(108,99,255,",
  "rgba(181,23,158,",
  "rgba(212,175,55,",
];

export default function ForestCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let W = 0, H = 0, raf: number;

    function resize() {
      W = canvas!.width = window.innerWidth;
      H = canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    // Orbs
    const orbs = Array.from({ length: 14 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 120 + Math.random() * 280,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      op: 0.04 + Math.random() * 0.1,
      phase: Math.random() * Math.PI * 2,
      speed: 0.0004 + Math.random() * 0.0008,
    }));

    // Light rays
    const rays = Array.from({ length: 5 }, (_, i) => ({
      x: 0.1 + i * 0.2,
      angle: -0.25 + i * 0.04,
      width: 60 + Math.random() * 80,
      op: 0.012 + Math.random() * 0.016,
      phase: Math.random() * Math.PI * 2,
      speed: 0.0002 + Math.random() * 0.0003,
    }));

    let t = 0;

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Orbs
      for (const o of orbs) {
        const ox = Math.sin(t * o.speed + o.phase) * 0.06;
        const oy = Math.cos(t * o.speed * 1.4 + o.phase) * 0.05;
        const px = (o.x + ox) * W;
        const py = (o.y + oy) * H;
        const pulse = 0.85 + Math.sin(t * o.speed * 2.5 + o.phase) * 0.15;
        const g = ctx.createRadialGradient(px, py, 0, px, py, o.r * pulse);
        g.addColorStop(0, o.color + o.op * 1.6 + ")");
        g.addColorStop(0.5, o.color + o.op + ")");
        g.addColorStop(1, o.color + "0)");
        ctx.beginPath();
        ctx.arc(px, py, o.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      // Rays
      ctx.save();
      for (const r of rays) {
        const angleWobble = r.angle + Math.sin(t * r.speed + r.phase) * 0.05;
        const cx = r.x * W;
        const grad = ctx.createLinearGradient(cx, 0, cx + Math.tan(angleWobble) * H * 2, H * 2);
        grad.addColorStop(0, `rgba(212,175,55,0)`);
        grad.addColorStop(0.2, `rgba(212,175,55,${r.op})`);
        grad.addColorStop(0.8, `rgba(212,175,55,${r.op * 0.6})`);
        grad.addColorStop(1, `rgba(212,175,55,0)`);
        ctx.save();
        ctx.setTransform(1, Math.tan(angleWobble) * 0.3, 0, 1, 0, 0);
        ctx.fillStyle = grad;
        ctx.fillRect(cx - r.width / 2, 0, r.width, H * 3);
        ctx.restore();
      }
      ctx.restore();

      t++;
      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.88 }}
    />
  );
}
