"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ThankYouError() {
  const router = useRouter();

  return (
    <main className="site-container" style={{ padding: "48px 20px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="glass-strong" style={{ padding: 32, borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", gap: 18, alignItems: "center", flexDirection: "column", textAlign: "center" }}>
            <div style={{ width: 96, height: 96, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,0,0,0.06)", border: "1px solid rgba(255,0,0,0.12)" }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ff4d4f" strokeWidth={2}><path d="M12 9v4" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 17h.01" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>

            <h2 style={{ margin: 0 }}>Something went wrong</h2>
            <p style={{ color: "#bbb" }}>We couldn&apos;t process your booking. Please try again or contact support.</p>

            <div style={{ display: "flex", gap: 12, width: "100%", justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => router.back()} style={{ padding: "12px 20px", borderRadius: 8, background: "#E63946", color: "#fff", border: "none" }}>Retry</button>
              <Link href="/" style={{ padding: "12px 20px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Back Home</Link>
              <a href="mailto:hello@blackpoison.example" style={{ padding: "12px 20px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>Contact Support</a>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
