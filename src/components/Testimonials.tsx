"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Desai",
    initial: "R",
    review: "Absolutely blown away by the realism tattoo I got here. The detail is insane — people think it's a photograph. Best studio in Ahmedabad, hands down.",
    rating: 5,
    tattoo: "Lion Realism Forearm",
    since: "Client since 2023",
  },
  {
    name: "Sneha Patel",
    initial: "S",
    review: "Got matching couple tattoos with my partner. The studio vibe is so premium and comfortable. The artists really listen to what you want and make it even better.",
    rating: 5,
    tattoo: "Couple Crown Tattoos",
    since: "Client since 2024",
  },
  {
    name: "Vikash Kumar",
    initial: "V",
    review: "My full sleeve took 4 sessions and every single one was an incredible experience. The hygiene standards are hospital-level. 100% recommend Black Poison.",
    rating: 5,
    tattoo: "Japanese Dragon Sleeve",
    since: "Client since 2022",
  },
  {
    name: "Aisha Irani",
    initial: "A",
    review: "I was nervous about my first tattoo but the team made me feel so comfortable. The minimal botanical design turned out perfect. Clean lines, beautiful work.",
    rating: 5,
    tattoo: "Minimal Botanical Wrist",
    since: "Client since 2024",
  },
  {
    name: "Dev Sharma",
    initial: "D",
    review: "Got an anime-style tattoo that's absolutely fire. The colors are vibrant and the linework is crisp. These artists are true professionals.",
    rating: 5,
    tattoo: "Anime Character Upper Arm",
    since: "Client since 2023",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < count ? "#E63946" : "rgba(255,255,255,0.1)"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  /* compute adjacent indices for 3-card display */
  const prevIdx = (current - 1 + testimonials.length) % testimonials.length;
  const nextIdx = (current + 1) % testimonials.length;

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      {/* ambient */}
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(230,57,70,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div className="site-container">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <span className="eyebrow">Client Stories</span>
          <h2 className="gradient-text">REVIEWS</h2>
          <p className="lead">
            Real experiences from real clients — every piece tells a story worth sharing.
          </p>
          <div className="accent-divider"><span className="accent-divider-dot" /></div>
        </motion.div>

        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: "flex", justifyContent: "center", gap: "clamp(24px, 5vw, 64px)", marginBottom: "64px", flexWrap: "wrap" }}
        >
          {[
            { value: "4.9★", label: "Google Rating" },
            { value: "5000+", label: "Happy Clients" },
            { value: "98%", label: "Recommend Us" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 3.5vw, 3rem)", color: "#E63946", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#555", marginTop: "6px", fontFamily: "var(--font-heading)" }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* ── Main review display ── */}
        <div
          style={{ maxWidth: "900px", margin: "0 auto" }}
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Featured card */}
          <div style={{ position: "relative", marginBottom: "32px" }}>
            {/* Glow */}
            <div aria-hidden style={{ position: "absolute", inset: 0, borderRadius: "12px", background: "rgba(230,57,70,0.06)", filter: "blur(20px)", transform: "scale(1.05)" }} />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="glass-strong"
                style={{ borderRadius: "12px", padding: "clamp(32px, 5vw, 56px)", position: "relative", border: "1px solid rgba(230,57,70,0.15)", overflow: "hidden" }}
              >
                {/* Quote mark */}
                <div aria-hidden style={{ position: "absolute", top: "24px", right: "32px", fontFamily: "Georgia, serif", fontSize: "120px", lineHeight: 1, color: "rgba(230,57,70,0.08)", pointerEvents: "none" }}>&quot;</div>

                {/* Stars */}
                <div style={{ marginBottom: "24px" }}>
                  <StarRating count={testimonials[current].rating} />
                </div>

                {/* Review text */}
                <p style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)", lineHeight: 1.75, color: "rgba(255,255,255,0.88)", fontFamily: "var(--font-body)", fontWeight: 300, marginBottom: "32px", maxWidth: "680px" }}>
                  &ldquo;{testimonials[current].review}&rdquo;
                </p>

                {/* Author row */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "linear-gradient(135deg, #E63946, #b82d38)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "20px", color: "#fff", flexShrink: 0 }}>
                    {testimonials[current].initial}
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#fff" }}>
                      {testimonials[current].name}
                    </div>
                    <div style={{ fontSize: "11px", color: "#E63946", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "3px" }}>
                      {testimonials[current].tattoo}
                    </div>
                    <div style={{ fontSize: "10px", color: "#444", letterSpacing: "0.05em", marginTop: "2px" }}>
                      {testimonials[current].since}
                    </div>
                  </div>

                  {/* Google badge */}
                  <div className="glass" style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "8px", padding: "8px 16px", borderRadius: "100px" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                    <span style={{ fontSize: "12px", fontFamily: "var(--font-heading)", color: "#fff", letterSpacing: "0.05em" }}>4.9</span>
                    <span style={{ fontSize: "10px", color: "#555" }}>Google</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Prev/Next buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => { prev(); setIsAutoPlaying(false); }}
                aria-label="Previous review"
                style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#E63946"; e.currentTarget.style.color = "#E63946"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#fff"; }}
              >
                ←
              </button>
              <button
                onClick={() => { next(); setIsAutoPlaying(false); }}
                aria-label="Next review"
                style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#E63946"; e.currentTarget.style.color = "#E63946"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#fff"; }}
              >
                →
              </button>
            </div>

            {/* Dot indicators */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setIsAutoPlaying(false); }}
                  aria-label={`Review ${i + 1}`}
                  style={{
                    width: i === current ? "28px" : "8px",
                    height: "8px",
                    borderRadius: "100px",
                    background: i === current ? "#E63946" : "rgba(255,255,255,0.15)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.35s ease",
                  }}
                />
              ))}
            </div>

            {/* Counter */}
            <div style={{ fontFamily: "var(--font-heading)", fontSize: "12px", letterSpacing: "0.1em", color: "#444" }}>
              <span style={{ color: "#E63946" }}>{String(current + 1).padStart(2, "0")}</span>
              {" / "}
              {String(testimonials.length).padStart(2, "0")}
            </div>
          </div>

          {/* Mini preview strip */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "32px" }}>
            {[prevIdx, nextIdx].map((idx) => (
              <button
                key={idx}
                onClick={() => { setCurrent(idx); setIsAutoPlaying(false); }}
                className="glass"
                style={{ padding: "16px 20px", borderRadius: "8px", textAlign: "left", cursor: "pointer", border: "1px solid rgba(255,255,255,0.05)", transition: "border-color 0.3s", background: "transparent" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(230,57,70,0.2)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)")}
              >
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(230,57,70,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "14px", color: "#E63946", flexShrink: 0 }}>
                    {testimonials[idx].initial}
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", fontFamily: "var(--font-heading)", letterSpacing: "0.08em", color: "#fff", marginBottom: "4px" }}>{testimonials[idx].name}</div>
                    <div style={{ fontSize: "10px", color: "#444", lineHeight: 1.5 }}>
                      {testimonials[idx].review.slice(0, 60)}…
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="line-separator" style={{ maxWidth: "800px", margin: "80px auto 0" }} />
    </section>
  );
}
