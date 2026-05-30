"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Submission = {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  time?: string;
};

export default function ThankYouPage() {
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = window.sessionStorage.getItem("bookingSubmission");
        if (raw) {
          const parsed = JSON.parse(raw);
          // avoid synchronous setState inside effect body
          setTimeout(() => setSubmission(parsed), 0);
        }
      } catch {
        // ignore
      }

      // small delay then show confetti
      setTimeout(() => setShowConfetti(true), 400);
    }
  }, []);

  useEffect(() => {
    if (!showConfetti) return;
    if (typeof document === "undefined") return;

    const root = document.getElementById("confetti-root");
    if (!root) return;

    const count = 40;
    const colors = ["#E63946", "#b82d38", "#F77", "#FFD166", "#F72585"];

    const elms: HTMLDivElement[] = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.background = colors[i % colors.length];
      el.style.left = Math.random() * 100 + "%";
      el.style.opacity = "0.95";
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      root.appendChild(el);
      elms.push(el);
    }

    const cleanup = () => {
      elms.forEach((e) => e.remove());
    };

    const t = setTimeout(cleanup, 4500);
    return () => {
      clearTimeout(t);
      cleanup();
    };
  }, [showConfetti]);

  return (
    <main className="site-container" style={{ padding: "48px 20px" }}>
      <div id="confetti-root" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 60 }} />

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="glass-strong"
          style={{ padding: "32px", borderRadius: "12px", position: "relative", overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexDirection: "column", textAlign: "center" }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 160, damping: 14 }}
              style={{ width: 120, height: 120, borderRadius: 80, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, rgba(230,57,70,0.12), rgba(184,45,56,0.08))", boxShadow: "0 8px 32px rgba(230,57,70,0.08)" }}
            >
              <motion.svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#E63946" strokeWidth={2.5} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }}>
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </motion.div>

            <h1 style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.6rem)", margin: 0, lineHeight: 1.1 }}>Appointment Request Submitted Successfully</h1>

            <p style={{ color: "#bbb", maxWidth: 720 }}>
              Thank you for choosing us. Your appointment request has been received successfully. Our team will review your request and contact you shortly to confirm your appointment.
            </p>

            <div style={{ width: "100%", display: "flex", gap: 12, flexDirection: "column", alignItems: "stretch" }}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                <Link href="/" className="btn" style={{ padding: "12px 20px", background: "transparent", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8 }}>Back to Home</Link>
                <button onClick={() => router.push("/")} className="btn" style={{ padding: "12px 20px", background: "#E63946", color: "#fff", borderRadius: 8 }}>Book Another Appointment</button>
                <button
                  onClick={() => {
                    const phone = submission?.phone || "91XXXXXXXXXX";
                    const msg = encodeURIComponent("Hi, I have a question about my appointment.");
                    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
                  }}
                  className="btn"
                  style={{ padding: "12px 20px", background: "transparent", border: "1px solid rgba(230,57,70,0.12)", color: "#E63946", borderRadius: 8 }}
                >
                  WhatsApp Us
                </button>
              </div>

              <div style={{ marginTop: 18 }}>
                <h4 style={{ margin: "8px 0" }}>Submitted Information</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ color: "#ddd" }}><strong>Name:</strong> {submission?.name || "—"}</div>
                  <div style={{ color: "#ddd" }}><strong>Phone:</strong> {submission?.phone || "—"}</div>
                  <div style={{ color: "#ddd" }}><strong>Email:</strong> {submission?.email || "—"}</div>
                  <div style={{ color: "#ddd" }}><strong>Preferred Date:</strong> {submission?.date || "—"}</div>
                  <div style={{ color: "#ddd" }}><strong>Preferred Time:</strong> {submission?.time || "—"}</div>
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <h4 style={{ margin: "8px 0" }}>Progress</h4>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span style={{ color: "#E63946" }}>✓</span> Request Submitted</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span>⏳</span> Under Review</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span>📞</span> Confirmation Call</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span>✅</span> Appointment Confirmed</div>
                </div>
              </div>

              <p style={{ color: "#999", marginTop: 16 }}>Please keep your phone available. Our team may contact you shortly regarding your appointment.</p>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .btn { font-family: var(--font-heading); font-size: 13px; }
        .confetti-piece { position: absolute; width: 10px; height: 18px; opacity: 0.9; top: -10%; animation: confetti-fall 3.8s linear forwards; }
        @keyframes confetti-fall { to { transform: translateY(120vh) rotate(720deg); opacity: 0; } }
        @media (max-width: 640px) { .confetti-piece { width: 8px; height: 12px; } }
      `}</style>
    </main>
  );
}
