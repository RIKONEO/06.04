import { useState } from "react";
import { useNavigate } from "react-router-dom";

const QUESTIONS = [
  { id: "dsgvo_erklaerung", category: "DSGVO", text: "Haben Sie eine aktuelle Datenschutzerklärung auf Ihrer Website?", risk: "hoch" },
  { id: "dsgvo_einwilligung", category: "DSGVO", text: "Holen Sie aktive Einwilligungen für Newsletter/Marketing ein?", risk: "hoch" },
  { id: "dsgvo_auftragsverarbeitung", category: "DSGVO", text: "Haben Sie Auftragsverarbeitungsverträge mit allen Dienstleistern (z.B. Cloud, IT)?", risk: "mittel" },
  { id: "dsgvo_loeschkonzept", category: "DSGVO", text: "Gibt es ein Löschkonzept für personenbezogene Daten in Ihrem Betrieb?", risk: "mittel" },
  { id: "arbeitsschutz_beurteilung", category: "Arbeitsschutz", text: "Liegt eine aktuelle Gefährdungsbeurteilung für alle Arbeitsplätze vor?", risk: "hoch" },
  { id: "arbeitsschutz_unterweisung", category: "Arbeitsschutz", text: "Werden Mitarbeiter jährlich schriftlich zu Arbeitsschutzthemen unterwiesen?", risk: "hoch" },
  { id: "arbeitsschutz_aushang", category: "Arbeitsschutz", text: "Hängen alle gesetzlich vorgeschriebenen Aushänge (Arbeitszeit, Erste Hilfe etc.) gut sichtbar?", risk: "niedrig" },
  { id: "betriebsanweisung", category: "Arbeitsschutz", text: "Gibt es Betriebsanweisungen für alle relevanten Maschinen/Tätigkeiten?", risk: "mittel" },
  { id: "impressum", category: "Rechtliches", text: "Ist Ihr Impressum vollständig und aktuell (Handelsregister, USt-ID, etc.)?", risk: "mittel" },
  { id: "agb", category: "Rechtliches", text: "Verwenden Sie aktuelle AGB mit korrekten Widerrufsbelehrungen?", risk: "mittel" },
];

const CATEGORY_COLORS = { DSGVO: "#6366f1", Arbeitsschutz: "#f59e0b", Rechtliches: "#10b981" };

export default function Check() {
  const nav = useNavigate();
  const [step, setStep] = useState(0); // 0=intro, 1..N=questions, N+1=done
  const [company, setCompany] = useState({ name: "", type: "", employees: "" });
  const [answers, setAnswers] = useState({});
  const [currentQ, setCurrentQ] = useState(0);

  const handleStart = () => {
    if (!company.name) return alert("Bitte Firmenname eingeben");
    setStep(1);
  };

  const handleAnswer = (val) => {
    const q = QUESTIONS[currentQ];
    const newAnswers = { ...answers, [q.id]: val };
    setAnswers(newAnswers);
    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      // Speichern & weiterleiten
      localStorage.setItem("compliance_answers", JSON.stringify(newAnswers));
      localStorage.setItem("compliance_company", JSON.stringify(company));
      nav("/report");
    }
  };

  const progress = step === 0 ? 0 : Math.round((currentQ / QUESTIONS.length) * 100);

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#0f172a", minHeight: "100vh", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      
      {/* NAV */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, padding: "16px 32px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #1e293b", background: "#0f172a", zIndex: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center" }}>🛡️</div>
        <span style={{ fontWeight: 700 }}>ComplianceBot</span>
        {step === 1 && (
          <div style={{ marginLeft: "auto", fontSize: 13, color: "#64748b" }}>
            Frage {currentQ + 1} von {QUESTIONS.length}
          </div>
        )}
      </div>

      {/* PROGRESS BAR */}
      {step === 1 && (
        <div style={{ position: "fixed", top: 57, left: 0, right: 0, height: 3, background: "#1e293b" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg,#6366f1,#a78bfa)", transition: "width 0.3s" }} />
        </div>
      )}

      <div style={{ width: "100%", maxWidth: 600, marginTop: 80 }}>
        {step === 0 && (
          <div style={{ background: "#1e293b", borderRadius: 20, padding: 40, border: "1px solid #334155" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🛡️</div>
            <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Compliance-Check starten</h2>
            <p style={{ color: "#94a3b8", marginBottom: 32 }}>Beantworten Sie 10 kurze Fragen — wir zeigen Ihnen sofort wo Risiken bestehen.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <input
                placeholder="Firmenname *"
                value={company.name}
                onChange={e => setCompany({ ...company, name: e.target.value })}
                style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 10, padding: "14px 16px", color: "#fff", fontSize: 15 }}
              />
              <select
                value={company.type}
                onChange={e => setCompany({ ...company, type: e.target.value })}
                style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 10, padding: "14px 16px", color: company.type ? "#fff" : "#64748b", fontSize: 15 }}
              >
                <option value="">Branche wählen...</option>
                <option>Handwerk & Bau</option>
                <option>Gastronomie</option>
                <option>Medizin & Pflege</option>
                <option>Beratung & Recht</option>
                <option>Einzelhandel</option>
                <option>Logistik & Transport</option>
                <option>Sonstige</option>
              </select>
              <select
                value={company.employees}
                onChange={e => setCompany({ ...company, employees: e.target.value })}
                style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 10, padding: "14px 16px", color: company.employees ? "#fff" : "#64748b", fontSize: 15 }}
              >
                <option value="">Anzahl Mitarbeiter...</option>
                <option>1–5</option>
                <option>6–20</option>
                <option>21–50</option>
                <option>51+</option>
              </select>
              <button onClick={handleStart} style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, padding: "16px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
                Check starten →
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div style={{ marginBottom: 8 }}>
              <span style={{ background: CATEGORY_COLORS[QUESTIONS[currentQ].category] + "33", color: CATEGORY_COLORS[QUESTIONS[currentQ].category], borderRadius: 100, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>
                {QUESTIONS[currentQ].category}
              </span>
              <span style={{ marginLeft: 8, fontSize: 12, color: "#475569" }}>
                Risiko: {QUESTIONS[currentQ].risk.toUpperCase()}
              </span>
            </div>
            <div style={{ background: "#1e293b", borderRadius: 20, padding: 40, border: "1px solid #334155", marginTop: 12 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.4, marginBottom: 40 }}>
                {QUESTIONS[currentQ].text}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { val: "ja", label: "✅  Ja — bereits umgesetzt" },
                  { val: "teilweise", label: "⚠️  Teilweise — muss überarbeitet werden" },
                  { val: "nein", label: "❌  Nein — fehlt komplett" },
                  { val: "weiss_nicht", label: "❓  Weiß ich nicht" },
                ].map(opt => (
                  <button key={opt.val} onClick={() => handleAnswer(opt.val)} style={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 12, padding: "16px 20px", color: "#e2e8f0", fontSize: 15, cursor: "pointer", textAlign: "left", transition: "border-color 0.2s" }}
                    onMouseEnter={e => e.target.style.borderColor = "#6366f1"}
                    onMouseLeave={e => e.target.style.borderColor = "#334155"}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
