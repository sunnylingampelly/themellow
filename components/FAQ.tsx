"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { VIEWPORT, fadeUp, staggerContainer } from "@/lib/animations";

const faqs: { question: string; answer: string }[] = [
  {
    question: "Where is Mellow Spa located in Hyderabad?",
    answer:
      "Mellow Spa is located in Jubilee Hills, Hyderabad — one of the city's most prestigious neighbourhoods, easily accessible from Banjara Hills, HITEC City, Madhapur, and Gachibowli. We are approximately 10 minutes from the Financial District. Complimentary valet parking is available at our main entrance. Our team can provide detailed directions upon booking via WhatsApp or phone.",
  },
  {
    question: "What types of massages does Mellow Spa offer in Hyderabad?",
    answer:
      "Mellow Spa offers six signature treatments: Aromatherapy Massage (60 min, ₹2,500), Balinese Flow Massage (90 min, ₹3,500), Deep Tissue Massage (90 min, ₹3,500), Swedish Body Massage (75 min, ₹2,700), Thai Balance Massage (90 min, ₹3,500), and our Couple Spa Ritual (90 min, ₹3,100 per person). All sessions are customised by dual-certified master practitioners using premium organic oils.",
  },
  {
    question: "How do I book an appointment at Mellow Spa?",
    answer:
      "You can book your appointment at Mellow Spa by calling us on +91 99999 99999, messaging us on WhatsApp (quickest response), or filling out our online booking form on this page. We recommend booking 24–48 hours in advance to secure your preferred time and therapist. Walk-in bookings are subject to availability.",
  },
  {
    question: "What should I expect on my first visit to Mellow Spa?",
    answer:
      "Your first visit begins with a private wellness consultation — an unhurried conversation with your practitioner to understand your body's state, tension areas, and healing intention. You are then guided through our arrival ritual: a warm herbal foot soak and breathwork induction, before entering your private treatment suite. We invite you to arrive 30 minutes early to fully settle before your session begins.",
  },
  {
    question: "Can I customise my treatment?",
    answer:
      "Every treatment at Mellow is, by nature, customised. Our practitioners adapt pressure, rhythm, botanical selection, and technique in real time based on your body's response. You are also welcome to speak with us before your visit — our team will co-design a bespoke ritual that addresses your specific needs, whether physical recovery, stress relief, or deep relaxation.",
  },
  {
    question: "Do you offer couple spa packages in Hyderabad?",
    answer:
      "Yes. Our Couple Spa Ritual takes place in a private double suite in Jubilee Hills. Both guests receive synchronised treatments side by side, followed by an aromatic bath ritual and a private relaxation lounge session. It is one of our most beloved experiences — ideal for anniversaries, birthdays, or simply time together. Priced at ₹3,100 per person. Book via WhatsApp or call us to customise the experience.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We ask for a minimum of 24 hours' notice for individual bookings and 48 hours for couple or group experiences. Cancellations made within this window incur a 50% charge of the treatment value, as your suite is held exclusively for you. We understand life is unpredictable — if something urgent arises, please contact us directly and we will do our best to reschedule.",
  },
  {
    question: "Is parking available at Mellow Spa Jubilee Hills?",
    answer:
      "Complimentary valet parking is available at our main entrance on Road No. 36, Jubilee Hills, throughout our operating hours. For guests arriving by cab or auto, our concierge team can coordinate arrivals. We are also accessible via the metro — our team provides detailed directions upon booking confirmation.",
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
      aria-label="Frequently Asked Questions about Mellow Spa Hyderabad"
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
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                  style={{
                    all: "unset",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "24px 0",
                    cursor: "pointer",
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
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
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
