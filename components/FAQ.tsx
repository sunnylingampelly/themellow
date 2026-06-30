"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { VIEWPORT, fadeUp, staggerContainer } from "@/lib/animations";

const faqs: { question: string; answer: string }[] = [
  {
    question: "What should I expect on my first visit?",
    answer:
      "Your first visit begins with a private wellness consultation — a calm, unhurried conversation with one of our practitioners to understand your body's current state, stress patterns, and intention for the session. You will then be guided through our arrival ritual: a warm herbal foot soak, a breathwork induction, and a brief tour of your treatment suite. We ask that you arrive with nothing expected — only openness. Your therapist will craft the session around you in real time.",
  },
  {
    question: "How early should I arrive before my treatment?",
    answer:
      "We invite you to arrive at least 30 minutes before your scheduled treatment. This allows time for our arrival ritual, which is considered an integral part of your healing journey — not a formality. For first-time guests and half-day or full-day experiences, we recommend arriving 45 to 60 minutes early. Arriving hurried disrupts the nervous system's ability to fully receive the work.",
  },
  {
    question: "Can I customise my treatment?",
    answer:
      "Every treatment at Mellow is, by nature, customised. Our practitioners are trained to read your body's signals in the room and adapt pressure, rhythm, botanical selection, and intention accordingly. You are also welcome to speak with us in advance — our team will happily co-design a bespoke ritual that addresses your specific needs, whether physical, emotional, or energetic. There are no rigid menus here.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We ask for a minimum of 24 hours' notice for individual bookings and 48 hours for half-day or full-day experiences. Cancellations made within this window will incur a 50% charge of the treatment value, as your appointment time is held exclusively for you and cannot be filled at short notice. We understand that life is unpredictable — if something urgent arises, please contact us directly and we will do our best to accommodate a reschedule.",
  },
  {
    question: "Do you offer gift cards or packages?",
    answer:
      "Yes. Our gift cards are presented in hand-pressed paper envelopes and can be loaded with any value or tied to a specific experience. We also offer curated packages — The Restoration Weekend, The Sacred Couple's Ritual, and The Annual Membership — each designed to deepen the practice over time rather than offer a single encounter. Packages include priority booking, complimentary seasonal add-ons, and access to our members-only evening events.",
  },
  {
    question: "Is there an age restriction for treatments?",
    answer:
      "Our treatments are designed for guests aged 18 and above. For guests between 16 and 17, we offer a curated selection of lighter, non-therapeutic bodywork treatments with written parental or guardian consent. We do not offer treatments for children under 16. We take this approach to ensure that every guest has the emotional readiness and body awareness to fully engage with and benefit from the work.",
  },
  {
    question: "What should I wear during my treatment?",
    answer:
      "You will be provided with a robe, slippers, and disposable underwear upon arrival. During most treatments, guests are unclothed beneath a warm linen drape — only the area being worked on is ever uncovered, and modesty is maintained at all times. For Thai Balance and movement-based sessions, we recommend loose, breathable clothing, which can also be provided on request. Your comfort and sovereignty over your own body are paramount.",
  },
  {
    question: "Do you have parking or valet service?",
    answer:
      "Complimentary valet parking is available at our main entrance and operates throughout our opening hours. We also have a private underground car park for guests booking half-day and full-day experiences. For those arriving by taxi or private car, our concierge team can coordinate arrivals and departures discreetly. We are also located a short walk from the nearest metro station — our team can provide detailed directions upon booking.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i));

  return (
    <section
      id="faq"
      className="py-28"
      style={{ background: "var(--bg-deep)" }}
    >
      <div className="max-w-[860px] mx-auto px-6 md:px-12">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.span
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-jakarta)",
              fontSize: 10,
              letterSpacing: "0.28em",
              textTransform: "uppercase" as const,
              color: "#D4AF37",
              display: "block",
              marginBottom: 20,
            }}
          >
            Frequently Asked
          </motion.span>

          <motion.h2
            variants={fadeUp}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(40px, 5vw, 68px)",
              fontWeight: 300,
              lineHeight: 1.1,
              color: "white",
            }}
          >
            Questions &{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #E8C84A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Answers
            </em>
          </motion.h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={staggerContainer}
        >
          {faqs.map((faq, i) => {
            const isOpen = open === i;

            return (
              <motion.div
                key={i}
                variants={fadeUp}
                style={{
                  borderBottom: "1px solid rgba(212,175,55,0.1)",
                  ...(i === 0
                    ? { borderTop: "1px solid rgba(212,175,55,0.1)" }
                    : {}),
                }}
              >
                {/* Question button */}
                <button
                  onClick={() => toggle(i)}
                  style={{
                    all: "unset",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "24px 0",
                    cursor: "none",
                    gap: 24,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "clamp(18px, 2.2vw, 24px)",
                      fontWeight: 400,
                      lineHeight: 1.3,
                      color: isOpen ? "#D4AF37" : "white",
                      transition: "color 0.3s ease",
                      textAlign: "left",
                    }}
                  >
                    {faq.question}
                  </span>

                  <span
                    style={{
                      fontFamily: "var(--font-jakarta)",
                      fontSize: 20,
                      lineHeight: 1,
                      flexShrink: 0,
                      color: isOpen ? "#D4AF37" : "#D4AF37",
                      transition: "color 0.3s ease",
                      width: 24,
                      textAlign: "center",
                    }}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Answer panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p
                        style={{
                          fontFamily: "var(--font-inter)",
                          fontSize: 15,
                          lineHeight: 1.85,
                          color: "rgba(255,255,255,0.5)",
                          padding: "0 0 24px 0",
                          maxWidth: 680,
                          margin: 0,
                        }}
                      >
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
