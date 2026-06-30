"use client";
import { motion } from "framer-motion";
import { VIEWPORT } from "@/lib/animations";

export default function Footer() {
  return (
    <footer
      className="border-t py-20 px-6 md:px-12"
      style={{
        background: "var(--bg-deep)",
        borderColor: "rgba(212,175,55,0.08)",
      }}
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center"
                style={{ border: "1px solid rgba(212,175,55,0.5)", background: "rgba(212,175,55,0.08)" }}>
                <div className="w-2 h-2 rounded-full" style={{ background: "#D4AF37" }} />
              </div>
              <span
                className="text-white text-[28px] tracking-[0.15em]"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
              >
                Mellow
              </span>
            </div>
            <p
              className="text-white/35 text-[14px] font-light leading-[1.8] max-w-[260px]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              A sacred sanctuary where ancient healing wisdom, chromotherapy, and luminous luxury
              converge to restore your most essential self.
            </p>
          </div>

          {[
            {
              title: "Sanctuary",
              links: ["The Healing Path", "Signature Rituals", "The Spaces", "Our Story"],
              hrefs: ["#healing-path", "#experiences", "#gallery", "#story"],
            },
            {
              title: "Reserve",
              links: ["Membership", "Day Visits", "Retreats", "Gifting"],
              hrefs: ["#membership", "#booking", "#booking", "#booking"],
            },
          ].map((col) => (
            <div key={col.title}>
              <p
                className="text-[11px] tracking-[0.2em] uppercase text-[#D4AF37] mb-6"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {col.title}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link, i) => (
                  <li key={i}>
                    <motion.a
                      href={col.hrefs[i]}
                      className="text-[14px] text-white/35 no-underline hover:text-white/80 transition-colors duration-300 block"
                      style={{ fontFamily: "var(--font-inter)", cursor: "none" }}
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-5 pt-8 border-t"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <p
            className="text-[12px] text-white/25"
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            © 2026 Mellow Sanctuary. All rights reserved. Crafted with reverence.
          </p>
          <div className="flex gap-4">
            {["◈", "◇", "○"].map((icon, i) => (
              <motion.a
                key={i}
                href="#"
                className="w-9 h-9 flex items-center justify-center text-white/30 no-underline text-[14px] transition-colors hover:text-[#D4AF37]"
                style={{ border: "1px solid rgba(212,175,55,0.12)", cursor: "none" }}
                whileHover={{ borderColor: "rgba(212,175,55,0.4)", scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
