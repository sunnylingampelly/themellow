"use client";
import { motion } from "framer-motion";

const services = [
  { label: "Aromatherapy Massage", href: "#experiences" },
  { label: "Balinese Flow Massage", href: "#experiences" },
  { label: "Deep Tissue Massage", href: "#experiences" },
  { label: "Swedish Body Massage", href: "#experiences" },
  { label: "Thai Balance Massage", href: "#experiences" },
  { label: "Couple Spa Ritual", href: "#experiences" },
];

const quickLinks = [
  { label: "About Mellow", href: "#healing-path" },
  { label: "Our Services", href: "#experiences" },
  { label: "Why Mellow", href: "#why-mellow" },
  { label: "Guest Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Appointment", href: "#booking" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/mellowspahyd",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mellowspahyd",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919999999999",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
  },
];

const hours = [
  { days: "Mon – Fri", time: "10:00 AM – 9:00 PM" },
  { days: "Sat – Sun", time: "9:00 AM – 10:00 PM" },
  { days: "Public Holidays", time: "10:00 AM – 8:00 PM" },
];

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      className="text-[13px] text-white/35 no-underline hover:text-white/80 transition-colors duration-300 block"
      style={{ fontFamily: "var(--font-inter)" }}
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.a>
  );
}

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        background: "var(--bg-deep)",
        borderColor: "rgba(212,175,55,0.08)",
      }}
      aria-label="Site footer"
    >
      {/* Main grid */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center"
                style={{ border: "1px solid rgba(212,175,55,0.5)", background: "rgba(212,175,55,0.08)" }}
              >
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
              className="text-white/35 text-[13px] font-light leading-[1.85] mb-6"
              style={{ fontFamily: "var(--font-inter)", maxWidth: 240 }}
            >
              A luxury spa sanctuary in Jubilee Hills, Hyderabad — where ancient healing wisdom,
              chromotherapy, and luminous care converge to restore your most essential self.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center text-white/40 no-underline transition-colors hover:text-[#D4AF37]"
                  style={{ border: "1px solid rgba(212,175,55,0.12)" }}
                  whileHover={{ borderColor: "rgba(212,175,55,0.45)", scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p
              className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37] mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Our Services
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {services.map((s) => (
                <li key={s.label}>
                  <FooterLink href={s.href}>{s.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <p
              className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37] mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Quick Links
            </p>
            <ul className="flex flex-col gap-3" role="list">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <p
              className="text-[10px] tracking-[0.22em] uppercase text-[#D4AF37] mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Visit Us
            </p>

            {/* Address */}
            <address
              className="not-italic mb-5"
              style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.8 }}
            >
              Road No. 36, Jubilee Hills<br />
              Hyderabad, Telangana 500033<br />
              India
            </address>

            {/* Phone + WhatsApp */}
            <div className="flex flex-col gap-2 mb-5">
              <a
                href="tel:+919999999999"
                className="no-underline text-[13px] text-white/38 hover:text-[#D4AF37] transition-colors duration-300"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                +91 99999 99999
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline text-[13px] text-white/38 hover:text-[#25D366] transition-colors duration-300 flex items-center gap-2"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                <span style={{ color: "#25D366", fontSize: 10 }}>●</span>
                WhatsApp Booking
              </a>
            </div>

            {/* Hours */}
            <div className="flex flex-col gap-2 mb-5">
              {hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 text-[12px]" style={{ fontFamily: "var(--font-inter)" }}>
                  <span style={{ color: "rgba(255,255,255,0.35)" }}>{h.days}</span>
                  <span style={{ color: "rgba(255,255,255,0.55)" }}>{h.time}</span>
                </div>
              ))}
            </div>

            {/* Google Maps link */}
            <a
              href="https://maps.google.com/?q=Mellow+Spa+Jubilee+Hills+Hyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline inline-flex items-center gap-2 text-[11px] tracking-[0.1em] uppercase text-[#D4AF37] hover:opacity-75 transition-opacity"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              Get Directions
            </a>
          </div>
        </div>

        {/* Gold divider */}
        <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.15) 30%, rgba(212,175,55,0.15) 70%, transparent)", marginBottom: 28 }} />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/25" style={{ fontFamily: "var(--font-jakarta)" }}>
          <p>© {new Date().getFullYear()} Mellow Spa, Jubilee Hills, Hyderabad. All rights reserved.</p>
          <nav aria-label="Legal links">
            <ul className="flex gap-5 list-none" role="list">
              {["Privacy Policy", "Terms of Service", "Cancellation Policy"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="no-underline text-white/25 hover:text-white/60 transition-colors duration-300"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
