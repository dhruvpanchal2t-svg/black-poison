"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

const faqs = [
  {
    q: "Does getting a tattoo hurt?",
    a: "Pain varies by person and body placement. Most clients describe it as a mild to moderate discomfort, similar to a scratching sensation. Our artists use techniques to minimize discomfort, and we offer numbing cream for sensitive areas. Areas like the forearm and upper arm tend to be less painful, while ribs and spine can be more intense.",
    icon: "01",
  },
  {
    q: "How long does tattoo healing take?",
    a: "Initial healing takes about 2–3 weeks, during which the tattoo will peel and itch (don't scratch!). Full healing beneath the skin takes 2–3 months. We provide detailed aftercare instructions and premium aftercare products to ensure your tattoo heals perfectly.",
    icon: "02",
  },
  {
    q: "Is getting a tattoo safe?",
    a: "Absolutely. At Black Poison, safety is our #1 priority. We use hospital-grade autoclave sterilization, single-use needles, FDA-approved inks, and follow strict cross-contamination protocols. Our studio exceeds all health and safety standards.",
    icon: "03",
  },
  {
    q: "Can I bring my own custom design?",
    a: "Yes! We love working with custom designs. Bring your reference images, sketches, or ideas and our artists will collaborate with you to create a unique piece. We also offer free design consultations to refine your concept before the tattoo session.",
    icon: "04",
  },
  {
    q: "How does tattoo pricing work?",
    a: "Pricing depends on size, complexity, detail level, placement, and time required. Small tattoos start from ₹2,000, while larger pieces are quoted per session. We provide transparent pricing during your free consultation — no hidden costs, ever.",
    icon: "05",
  },
  {
    q: "Do you provide piercing services?",
    a: "Yes, we offer professional piercing services including ear, nose, eyebrow, lip, and body piercings. All piercings are done with surgical-grade equipment and premium jewelry. Walk-ins are welcome for piercings.",
    icon: "06",
  },
  {
    q: "What is the tattoo aftercare process?",
    a: "After your session, we'll apply a protective wrap. Keep it on for 2–4 hours, then gently wash with lukewarm water and fragrance-free soap. Apply the aftercare cream we provide 2–3 times daily for 2 weeks. Avoid sun exposure, swimming, and excessive sweating during healing.",
    icon: "07",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      {/* Ambient background */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(230,57,70,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="site-container">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="section-header"
        >
          <span className="eyebrow">Got Questions?</span>
          <h2 className="gradient-text">FAQ</h2>
          <p className="lead">
            Everything you need to know before your first — or next — tattoo
            session with us.
          </p>
          <div className="accent-divider">
            <span className="accent-divider-dot" />
          </div>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.8fr",
            gap: "clamp(40px, 5vw, 80px)",
            alignItems: "start",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
          className="faq-layout"
        >
          {/* LEFT — Sticky info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "sticky", top: "120px" }}
          >
            {/* Big decorative number */}
            <div
              aria-hidden
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(6rem, 10vw, 10rem)",
                lineHeight: 1,
                color: "rgba(230,57,70,0.06)",
                letterSpacing: "-0.02em",
                marginBottom: "24px",
                userSelect: "none",
              }}
            >
              FAQ
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                lineHeight: 1.05,
                color: "#fff",
                marginBottom: "16px",
              }}
            >
              ANY QUESTIONS<br />
              <span style={{ color: "#E63946" }}>WE&apos;VE GOT</span><br />
              ANSWERS.
            </h3>

            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.75,
                color: "#666",
                marginBottom: "32px",
              }}
            >
              Can&apos;t find what you&apos;re looking for? Reach out directly and we&apos;ll
              respond within a few hours.
            </p>

            {/* CTA */}
            <a
              href="#booking"
              className="faq-cta-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 24px",
                background: "transparent",
                border: "1px solid rgba(230,57,70,0.4)",
                borderRadius: "4px",
                color: "#E63946",
                fontSize: "11px",
                fontFamily: "var(--font-heading)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.35s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#E63946";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.borderColor = "#E63946";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(230,57,70,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#E63946";
                e.currentTarget.style.borderColor = "rgba(230,57,70,0.4)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Book Consultation
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            {/* Stats */}
            <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { val: "7", label: "Common Questions" },
                { val: "24h", label: "Response Time" },
                { val: "Free", label: "Consultation" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.4rem",
                      color: "#E63946",
                      minWidth: "40px",
                    }}
                  >
                    {s.val}
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#555",
                      fontFamily: "var(--font-heading)",
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — Accordion */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                id={`faq-item-${i + 1}`}
                style={{
                  borderRadius: "6px",
                  overflow: "hidden",
                  border: `1px solid ${openIndex === i ? "rgba(230,57,70,0.25)" : "rgba(255,255,255,0.05)"}`,
                  background: openIndex === i
                    ? "rgba(230,57,70,0.04)"
                    : "rgba(15,15,15,0.8)",
                  transition: "border-color 0.35s ease, background 0.35s ease",
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "22px 24px",
                    textAlign: "left",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {/* Number badge */}
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "13px",
                      color: openIndex === i ? "#E63946" : "#333",
                      minWidth: "28px",
                      transition: "color 0.3s",
                    }}
                  >
                    {faq.icon}
                  </span>

                  <span
                    style={{
                      flex: 1,
                      fontFamily: "var(--font-heading)",
                      fontSize: "clamp(0.8rem, 1.2vw, 0.95rem)",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: openIndex === i ? "#fff" : "#aaa",
                      lineHeight: 1.4,
                      transition: "color 0.3s",
                    }}
                  >
                    {faq.q}
                  </span>

                  {/* Animated icon */}
                  <motion.div
                    animate={{
                      rotate: openIndex === i ? 45 : 0,
                      backgroundColor:
                        openIndex === i
                          ? "rgba(230,57,70,0.15)"
                          : "rgba(255,255,255,0.04)",
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      border: `1px solid ${openIndex === i ? "rgba(230,57,70,0.3)" : "rgba(255,255,255,0.08)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: openIndex === i ? "#E63946" : "#555",
                      flexShrink: 0,
                      transition: "border-color 0.3s, color 0.3s",
                    }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        style={{
                          padding: "0 24px 24px 68px",
                        }}
                      >
                        {/* Red accent line */}
                        <div
                          style={{
                            width: "32px",
                            height: "2px",
                            background: "#E63946",
                            marginBottom: "14px",
                          }}
                        />
                        <p
                          style={{
                            fontSize: "14px",
                            lineHeight: 1.8,
                            color: "#888",
                            fontFamily: "var(--font-body)",
                          }}
                        >
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div
        className="line-separator"
        style={{ maxWidth: "800px", margin: "80px auto 0" }}
      />

      {/* Responsive collapse to single col on mobile */}
      <style>{`
        .faq-layout { grid-template-columns: 1fr 1.8fr; }
        @media (max-width: 900px) {
          .faq-layout { grid-template-columns: 1fr; }
          .faq-layout > *:first-child { position: static; }
        }
      `}</style>
    </section>
  );
}
