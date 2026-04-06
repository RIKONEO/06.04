import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const SERVICES = ["Krankengymnastik", "Manuelle Therapie", "Lymphdrainage", "Massage", "Fango / Heißluft", "Kinesio-Tape", "KG nach Bobath", "Kiefergelenkstherapie", "Sonstiges"];
const TIMES = ["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00","18:30"];

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service: "", preferred_date: "", preferred_time: "", customer_name: "", customer_phone: "", customer_email: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async () => {
    setLoading(true);
    try {
      await Appointment.create({ ...form, status: "Neu" });
      setSubmitted(true);
    } catch (e) { alert("Fehler. Bitte erneut versuchen."); }
    setLoading(false);
  };

  const inputStyle = { width: "100%", background: "#111827", border: "1px solid #1e2535", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box" };
  const labelStyle = { display: "block", fontSize: 11, fontWeight: 700, color: "#9ca3af", marginBottom: 6, textTransform: "uppercase" };

  if (submitted) return (
    <div style={{ background: "#0a0f1a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', Arial, sans-serif" }}>
      <div style={{ textAlign: "center", maxWidth: 440, padding: 24 }}>
        <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
        <h1 style={{ color: "#fff", fontSize: 26, fontWeight: 800, marginBottom: 10 }}>Termin angefragt!</h1>
        <p style={{ color: "#9ca3af", lineHeight: 1.6, marginBottom: 24 }}>Wir melden uns unter <strong style={{ color: "#2563EB" }}>{form.customer_phone}</strong> zur Bestätigung.</p>
        <button onClick={() => navigate("/")} style={{ background: "#2563EB", color: "#fff", border: "none", borderRadius: 8, padding: "12px 28px", fontWeight: 700, cursor: "pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{ background: "#0a0f1a", minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif", color: "#fff" }}>
      <div style={{ background: "#0a0f1a", borderBottom: "1px solid #1e2535", padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => navigate("/")} style={{ background: "none", border: "none", color: "#9ca3af", fontSize: 18, cursor: "pointer" }}>←</button>
        <div>
          <div style={{ fontWeight: 700 }}>🌿 Termin buchen</div>
          <div style={{ fontSize: 12, color: "#2563EB" }}>Physiotherapie Gartenstadt</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          {[1,2,3].map(n => <div key={n} style={{ width: 26, height: 26, borderRadius: "50%", background: step >= n ? "#2563EB" : "#1a2035", border: `2px solid ${step >= n ? "#2563EB" : "#1e2535"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>{n}</div>)}
        </div>
      </div>

      <div style={{ maxWidth: 540, margin: "0 auto", padding: "32px 24px" }}>
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Welche Behandlung?</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
              {SERVICES.map(s => (
                <button key={s} onClick={() => set("service", s)} style={{ background: form.service === s ? "rgba(37,99,235,0.15)" : "#111827", border: `2px solid ${form.service === s ? "#2563EB" : "#1e2535"}`, borderRadius: 10, padding: "12px 14px", color: form.service === s ? "#60a5fa" : "#d1d5db", fontSize: 13, fontWeight: form.service === s ? 700 : 400, cursor: "pointer", textAlign: "left" }}>
                  {s}
                </button>
              ))}
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={labelStyle}>Wunschdatum</label>
              <input type="date" value={form.preferred_date} onChange={e => set("preferred_date", e.target.value)} style={inputStyle} min={new Date().toISOString().split("T")[0]} />
            </div>
            {form.preferred_date && (
              <div style={{ marginBottom: 18 }}>
                <label style={labelStyle}>Uhrzeit</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {TIMES.map(t => <button key={t} onClick={() => set("preferred_time", t)} style={{ background: form.preferred_time === t ? "#2563EB" : "#111827", border: `1px solid ${form.preferred_time === t ? "#2563EB" : "#1e2535"}`, borderRadius: 6, padding: "7px 12px", color: "#fff", fontSize: 12, cursor: "pointer" }}>{t}</button>)}
                </div>
              </div>
            )}
            <button onClick={() => setStep(2)} disabled={!form.service || !form.preferred_date || !form.preferred_time} style={{ width: "100%", background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: 14, fontWeight: 700, fontSize: 15, cursor: "pointer", opacity: (!form.service || !form.preferred_date || !form.preferred_time) ? 0.4 : 1 }}>Weiter →</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Haben Sie eine Verordnung?</h2>
            <div style={{ background: "#111827", border: "1px solid #1e2535", borderRadius: 12, padding: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 14, color: "#9ca3af", lineHeight: 1.6 }}>
                ℹ️ Bitte bringen Sie Ihre Heilmittelverordnung mit. Wir behandeln auch <strong style={{ color: "#60a5fa" }}>ohne Verordnung als Selbstzahler</strong> — Frau Harms ist zertifizierte Heilpraktikerin.
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Anmerkungen / Beschwerden (optional)</label>
              <textarea value={form.notes} onChange={e => set("notes", e.target.value)} placeholder="Kurze Beschreibung Ihrer Beschwerden..." style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, background: "#111827", border: "1px solid #1e2535", color: "#fff", borderRadius: 10, padding: 14, fontWeight: 700, cursor: "pointer" }}>← Zurück</button>
              <button onClick={() => setStep(3)} style={{ flex: 2, background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: 14, fontWeight: 700, cursor: "pointer" }}>Weiter →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Ihre Kontaktdaten</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {[["customer_name","Vor- und Nachname","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail (optional)","email"]].map(([k,ph,type]) => (
                <div key={k}><label style={labelStyle}>{ph}</label><input type={type} value={form[k]} onChange={e => set(k, e.target.value)} placeholder={ph} style={inputStyle} /></div>
              ))}
            </div>
            <div style={{ background: "#111827", border: "1px solid #1e2535", borderRadius: 10, padding: 18, margin: "20px 0" }}>
              {[["Behandlung", form.service],["Datum", form.preferred_date],["Uhrzeit", form.preferred_time]].map(([k,v]) => v ? (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: "#6b7280" }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
                </div>
              ) : null)}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setStep(2)} style={{ flex: 1, background: "#111827", border: "1px solid #1e2535", color: "#fff", borderRadius: 10, padding: 14, fontWeight: 700, cursor: "pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name || !form.customer_phone || loading} style={{ flex: 2, background: "#2563EB", color: "#fff", border: "none", borderRadius: 10, padding: 14, fontWeight: 700, cursor: "pointer", opacity: (!form.customer_name || !form.customer_phone || loading) ? 0.5 : 1 }}>
                {loading ? "Wird gesendet..." : "✓ Termin anfragen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
