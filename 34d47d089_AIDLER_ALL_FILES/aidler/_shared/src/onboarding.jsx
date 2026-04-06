// ============================================================
// AIDLER SHARED — Onboarding Flow (pierwsze uruchomienie)
// ============================================================
import { useState, useEffect } from "react";

export function useOnboarding(key) {
  const [done, setDone] = useState(() => {
    try { return localStorage.getItem(`aidler_onboarding_${key}`) === "done"; } catch { return false; }
  });
  const complete = () => {
    try { localStorage.setItem(`aidler_onboarding_${key}`, "done"); } catch {}
    setDone(true);
  };
  return { done, complete };
}

export function OnboardingModal({ steps = [], onComplete, accentColor = "#6366f1", productName = "AIDLER" }) {
  const [step, setStep] = useState(0);
  const current = steps[step];

  const next = () => {
    if (step < steps.length - 1) setStep(s => s + 1);
    else onComplete?.();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
      <div style={{ background: "#0a0f1a", border: `1px solid ${accentColor}44`, borderRadius: 24, padding: 40, maxWidth: 480, width: "90%", textAlign: "center", boxShadow: "0 32px 80px rgba(0,0,0,0.7)" }}>
        {/* PROGRESS */}
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 32 }}>
          {steps.map((_, i) => (
            <div key={i} style={{ height: 4, flex: 1, borderRadius: 100, background: i <= step ? accentColor : "#1e293b", transition: "background 0.3s", maxWidth: 40 }} />
          ))}
        </div>

        <div style={{ fontSize: 56, marginBottom: 20 }}>{current?.icon}</div>
        <h2 style={{ fontSize: 22, fontWeight: 900, margin: "0 0 12px", color: "#f1f5f9", letterSpacing: -0.5 }}>{current?.title}</h2>
        <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.7, margin: "0 0 32px" }}>{current?.desc}</p>

        {current?.highlight && (
          <div style={{ background: `${accentColor}11`, border: `1px solid ${accentColor}33`, borderRadius: 12, padding: "12px 16px", marginBottom: 24, fontSize: 13, color: "#94a3b8" }}>
            💡 {current.highlight}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)} style={{ background: "transparent", color: "#64748b", border: "1px solid #334155", borderRadius: 12, padding: "12px 24px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>
              ← Zurück
            </button>
          )}
          <button onClick={next}
            style={{ background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`, color: "#fff", border: "none", borderRadius: 12, padding: "12px 32px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
            {step === steps.length - 1 ? "🚀 Loslegen!" : "Weiter →"}
          </button>
        </div>

        <button onClick={onComplete} style={{ marginTop: 16, background: "none", border: "none", color: "#334155", cursor: "pointer", fontSize: 12 }}>
          Überspringen
        </button>
      </div>
    </div>
  );
}
