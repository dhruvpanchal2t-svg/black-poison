"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";

const tattooStyles = [
  "Realism", "Anime", "Minimal", "Geometric",
  "Portrait", "Sleeve", "Couple", "Traditional", "Blackwork",
];
const bodyPlacements = [
  "Forearm", "Upper Arm", "Shoulder", "Back",
  "Chest", "Ribs", "Leg", "Calf", "Wrist",
  "Neck", "Hand", "Finger", "Ankle", "Full Sleeve",
];
const sizes = [
  { label: "Small", desc: "2–3 inches", icon: "S" },
  { label: "Medium", desc: "4–6 inches", icon: "M" },
  { label: "Large", desc: "7–10 inches", icon: "L" },
  { label: "Extra Large", desc: "10+ inches", icon: "XL" },
  { label: "Full Sleeve", desc: "Full arm coverage", icon: "FS" },
];
const budgets = [
  "₹2,000 – ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹20,000",
  "₹20,000 – ₹50,000",
  "₹50,000+",
];

const STEPS = [
  "Style", "Reference", "Placement", "Size", "Budget", "Date", "Details",
];

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    style: "",
    referenceImage: null as File | null,
    placement: "",
    size: "",
    budget: "",
    date: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const progress = (step / STEPS.length) * 100;
  const router = useRouter();

  const canProceed = () => {
    switch (step) {
      case 1: return !!formData.style;
      case 2: return true;
      case 3: return !!formData.placement;
      case 4: return !!formData.size;
      case 5: return !!formData.budget;
      case 6: return !!formData.date;
      case 7: return !!formData.name && !!formData.phone;
      default: return false;
    }
  };

  const handleSubmit = () => {

    const msg = `Hi! I'd like to book a tattoo consultation.%0A%0A*Style:* ${formData.style}%0A*Placement:* ${formData.placement}%0A*Size:* ${formData.size}%0A*Budget:* ${formData.budget}%0A*Preferred Date:* ${formData.date}%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A${formData.email ? `*Email:* ${formData.email}%0A` : ""}${formData.notes ? `*Notes:* ${formData.notes}` : ""}`;

    try {
      // store submission in sessionStorage for the thank-you page to read
      if (typeof window !== "undefined" && window.sessionStorage) {
        window.sessionStorage.setItem("bookingSubmission", JSON.stringify(formData));
      }
    } catch {
      // ignore storage errors
    }

    // open whatsapp in a new tab (optional) and navigate to thank-you page
    try {
      window.open(`https://wa.me/91XXXXXXXXXX?text=${msg}`, "_blank");
    } catch {
      // ignore
    }

    // navigate to thank-you page
    try {
      router.push("/thank-you");
    } catch {
      // fallback: set location
      window.location.href = "/thank-you";
    }
  };

  const slideVariants: Variants = {
    enter: { opacity: 0, x: 30 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  /* ── chip button helper ── */
  const Chip = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={`px-4 py-3 rounded-sm border text-xs font-heading tracking-[0.1em] uppercase transition-all duration-300 ${
        active
          ? "border-accent bg-accent/15 text-accent shadow-sm shadow-accent/20"
          : "border-white/10 text-muted-light hover:border-white/30 hover:text-white"
      }`}
    >
      {label}
    </button>
  );

  const inputCls = "w-full px-5 py-4 rounded-sm border border-white/10 bg-white/5 text-white placeholder:text-muted text-sm font-body focus:border-accent focus:outline-none focus:bg-white/8 transition-all duration-300";

  return (
    <section id="booking" className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(230,57,70,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div className="site-container">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <span className="eyebrow">Start Your Journey</span>
          <h2 className="gradient-text">BOOK NOW</h2>
          <p className="lead">
            Tell us about your dream tattoo and we&apos;ll craft a personalised consultation within 24 hours.
          </p>
          <div className="accent-divider"><span className="accent-divider-dot" /></div>
        </motion.div>

        {/* ── Split Panel ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            gap: "2px",
            borderRadius: "8px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.06)",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
          className="booking-grid"
        >
          {/* LEFT — Visual Panel */}
          <div
            style={{
              background: "linear-gradient(160deg, #0F0F0F 0%, #1a0b0c 50%, #0F0F0F 100%)",
              padding: "clamp(32px, 4vw, 56px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative red blur */}
            <div aria-hidden style={{ position: "absolute", top: "20%", left: "-20%", width: "200px", height: "200px", background: "rgba(230,57,70,0.12)", borderRadius: "50%", filter: "blur(60px)" }} />
            <div aria-hidden style={{ position: "absolute", bottom: "10%", right: "-10%", width: "150px", height: "150px", background: "rgba(230,57,70,0.08)", borderRadius: "50%", filter: "blur(50px)" }} />

            {/* Logo mark */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
                <div style={{ width: "42px", height: "42px", background: "#E63946", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "18px", color: "#fff" }}>
                  BP
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "16px", letterSpacing: "0.15em", color: "#fff" }}>BLACK POISON</div>
                  <div style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#666", textTransform: "uppercase" }}>Tattoo Studio</div>
                </div>
              </div>

              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1, color: "#fff", marginBottom: "16px" }}>
                PREMIUM<br /><span style={{ color: "#E63946" }}>CONSULTATION</span>
              </h3>
              <p style={{ fontSize: "13px", lineHeight: 1.7, color: "#777", maxWidth: "260px" }}>
                Our expert artists will guide you from vision to the final piece — every step of the way.
              </p>
            </div>

            {/* Step list */}
            <div style={{ marginTop: "40px" }}>
              {STEPS.map((s, i) => (
                <div
                  key={s}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 0",
                    borderBottom: i < STEPS.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    opacity: i + 1 < step ? 0.4 : i + 1 === step ? 1 : 0.25,
                    transition: "opacity 0.3s",
                  }}
                >
                  <div style={{
                    width: "24px", height: "24px", borderRadius: "50%",
                    background: i + 1 < step ? "#E63946" : i + 1 === step ? "rgba(230,57,70,0.2)" : "rgba(255,255,255,0.05)",
                    border: i + 1 === step ? "1px solid #E63946" : "1px solid transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "10px", color: i + 1 < step ? "#fff" : "#E63946",
                    fontFamily: "var(--font-heading)",
                    flexShrink: 0,
                  }}>
                    {i + 1 < step ? "✓" : i + 1}
                  </div>
                  <span style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-heading)", color: i + 1 === step ? "#fff" : "#555" }}>
                    {s}
                  </span>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {["Free consultation", "Response within 24hrs", "100% confidential"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#E63946", flexShrink: 0 }} />
                  <span style={{ fontSize: "11px", color: "#555", letterSpacing: "0.05em" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Form Panel */}
          <div className="glass-strong" style={{ padding: "clamp(32px, 4vw, 56px)", position: "relative" }}>
            {/* Progress bar */}
            <div style={{ marginBottom: "36px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <span style={{ fontSize: "11px", fontFamily: "var(--font-heading)", letterSpacing: "0.1em", textTransform: "uppercase", color: "#666" }}>
                  Step {step} of {STEPS.length}
                </span>
                <span style={{ fontSize: "11px", fontFamily: "var(--font-heading)", letterSpacing: "0.1em", color: "#E63946" }}>
                  {Math.round(progress)}%
                </span>
              </div>
              <div style={{ height: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
                <motion.div
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ height: "100%", background: "linear-gradient(90deg, #b82d38, #E63946)", borderRadius: "2px" }}
                />
              </div>
              {/* Dot indicators */}
              <div style={{ display: "flex", gap: "6px", marginTop: "10px" }}>
                {STEPS.map((_, i) => (
                  <div key={i} style={{
                    flex: 1, height: "2px", borderRadius: "2px",
                    background: i + 1 <= step ? "#E63946" : "rgba(255,255,255,0.06)",
                    transition: "background 0.3s",
                  }} />
                ))}
              </div>
            </div>

            {/* Animated step content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: "easeOut" }}
                style={{ minHeight: "320px" }}
              >
                {step === 1 && (
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", marginBottom: "6px" }}>Select Your Style</p>
                    <p style={{ fontSize: "13px", color: "#666", marginBottom: "24px" }}>What type of tattoo are you looking for?</p>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                      {tattooStyles.map((s) => <Chip key={s} label={s} active={formData.style === s} onClick={() => setFormData({ ...formData, style: s })} />)}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", marginBottom: "6px" }}>Upload Reference</p>
                    <p style={{ fontSize: "13px", color: "#666", marginBottom: "24px" }}>Have a reference? Upload it (optional).</p>
                    <label htmlFor="reference-upload" style={{ display: "block", border: "2px dashed rgba(255,255,255,0.1)", borderRadius: "8px", padding: "48px 24px", textAlign: "center", cursor: "pointer", transition: "border-color 0.3s" }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(230,57,70,0.4)")}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                    >
                      {formData.referenceImage ? (
                        <div style={{ color: "#E63946" }}>
                          <svg style={{ width: 40, height: 40, margin: "0 auto 12px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          <p style={{ fontSize: "13px", fontFamily: "var(--font-heading)", letterSpacing: "0.05em" }}>{formData.referenceImage.name}</p>
                          <p style={{ fontSize: "11px", color: "#555", marginTop: "4px" }}>Click to change</p>
                        </div>
                      ) : (
                        <div style={{ color: "#666" }}>
                          <svg style={{ width: 40, height: 40, margin: "0 auto 12px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4-4 4 4 4-8 4 8M4 20h16" /></svg>
                          <p style={{ fontSize: "13px", fontFamily: "var(--font-heading)", letterSpacing: "0.05em" }}>Drop image or click to browse</p>
                          <p style={{ fontSize: "11px", color: "#555", marginTop: "4px" }}>PNG, JPG up to 10MB</p>
                        </div>
                      )}
                      <input id="reference-upload" type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => setFormData({ ...formData, referenceImage: e.target.files?.[0] || null })} />
                    </label>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", marginBottom: "6px" }}>Body Placement</p>
                    <p style={{ fontSize: "13px", color: "#666", marginBottom: "24px" }}>Where would you like your tattoo?</p>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                      {bodyPlacements.map((p) => <Chip key={p} label={p} active={formData.placement === p} onClick={() => setFormData({ ...formData, placement: p })} />)}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", marginBottom: "6px" }}>Tattoo Size</p>
                    <p style={{ fontSize: "13px", color: "#666", marginBottom: "24px" }}>How large are you thinking?</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {sizes.map((s) => (
                        <button key={s.label} onClick={() => setFormData({ ...formData, size: s.label })}
                          style={{
                            display: "flex", alignItems: "center", gap: "16px", padding: "16px 18px", borderRadius: "4px",
                            border: `1px solid ${formData.size === s.label ? "#E63946" : "rgba(255,255,255,0.1)"}`,
                            background: formData.size === s.label ? "rgba(230,57,70,0.1)" : "transparent",
                            transition: "all 0.25s",
                          }}
                        >
                          <div style={{ width: "44px", height: "44px", borderRadius: "4px", background: formData.size === s.label ? "#E63946" : "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "18px", color: formData.size === s.label ? "#fff" : "#666", flexShrink: 0 }}>
                            {s.icon}
                          </div>
                          <div style={{ textAlign: "left" }}>
                            <div style={{ fontSize: "12px", fontFamily: "var(--font-heading)", letterSpacing: "0.08em", textTransform: "uppercase", color: "#fff" }}>{s.label}</div>
                            <div style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>{s.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", marginBottom: "6px" }}>Budget Range</p>
                    <p style={{ fontSize: "13px", color: "#666", marginBottom: "24px" }}>Select your approximate investment.</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {budgets.map((b) => (
                        <button key={b} onClick={() => setFormData({ ...formData, budget: b })}
                          style={{
                            padding: "16px 20px", borderRadius: "4px", textAlign: "left",
                            border: `1px solid ${formData.budget === b ? "#E63946" : "rgba(255,255,255,0.1)"}`,
                            background: formData.budget === b ? "rgba(230,57,70,0.1)" : "transparent",
                            fontSize: "13px", fontFamily: "var(--font-heading)", letterSpacing: "0.06em",
                            color: formData.budget === b ? "#E63946" : "#999",
                            transition: "all 0.25s",
                          }}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", marginBottom: "6px" }}>Preferred Date</p>
                    <p style={{ fontSize: "13px", color: "#666", marginBottom: "24px" }}>When would you like to visit?</p>
                    <input
                      type="date" id="booking-date" value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      min={new Date().toISOString().split("T")[0]}
                      className={inputCls}
                      style={{ colorScheme: "dark" }}
                    />
                  </div>
                )}

                {step === 7 && (
                  <div>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", marginBottom: "6px" }}>Your Details</p>
                    <p style={{ fontSize: "13px", color: "#666", marginBottom: "24px" }}>Almost done — how can we reach you?</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <input type="text" id="booking-name" placeholder="Full Name *" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputCls} />
                      <input type="tel" id="booking-phone" placeholder="Phone Number *" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputCls} />
                      <input type="email" id="booking-email" placeholder="Email (optional)" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputCls} />
                      <textarea id="booking-notes" placeholder="Additional notes or ideas..." value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows={3} className={inputCls} style={{ resize: "none" }} />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "32px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <button
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
                style={{ padding: "12px 20px", fontSize: "11px", fontFamily: "var(--font-heading)", letterSpacing: "0.1em", textTransform: "uppercase", color: step === 1 ? "#333" : "#777", cursor: step === 1 ? "not-allowed" : "pointer", transition: "color 0.2s", background: "none", border: "none" }}
              >
                ← Back
              </button>

              {step < STEPS.length ? (
                <button
                  onClick={() => setStep(Math.min(STEPS.length, step + 1))}
                  disabled={!canProceed()}
                  id="booking-next"
                  style={{
                    padding: "14px 32px", background: canProceed() ? "#E63946" : "rgba(255,255,255,0.05)",
                    color: canProceed() ? "#fff" : "#444", border: "none", borderRadius: "4px",
                    fontSize: "12px", fontFamily: "var(--font-heading)", letterSpacing: "0.12em", textTransform: "uppercase",
                    cursor: canProceed() ? "pointer" : "not-allowed",
                    boxShadow: canProceed() ? "0 8px 24px rgba(230,57,70,0.25)" : "none",
                    transition: "all 0.3s",
                  }}
                >
                  Continue →
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  id="booking-submit"
                  style={{
                    display: "flex", alignItems: "center", gap: "10px",
                    padding: "14px 28px", background: canProceed() ? "#E63946" : "rgba(255,255,255,0.05)",
                    color: canProceed() ? "#fff" : "#444", border: "none", borderRadius: "4px",
                    fontSize: "12px", fontFamily: "var(--font-heading)", letterSpacing: "0.12em", textTransform: "uppercase",
                    cursor: canProceed() ? "pointer" : "not-allowed",
                    boxShadow: canProceed() ? "0 8px 32px rgba(230,57,70,0.35)" : "none",
                    transition: "all 0.3s",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /></svg>
                  Send via WhatsApp
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="line-separator" style={{ maxWidth: "800px", margin: "80px auto 0" }} />

      {/* Responsive CSS */}
      <style>{`
        .booking-grid { grid-template-columns: 1fr; display: grid; }
        @media (min-width: 901px) { .booking-grid { grid-template-columns: 1fr 1.4fr; } }
      `}</style>
    </section>
  );
}
