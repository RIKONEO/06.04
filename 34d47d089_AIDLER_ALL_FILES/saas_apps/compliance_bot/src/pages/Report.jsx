import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const QUESTIONS = [
  { id: "dsgvo_erklaerung", category: "DSGVO", text: "Datenschutzerklärung auf Website", risk: "hoch", doc: "Datenschutzerklärung (DSGVO-konform)" },
  { id: "dsgvo_einwilligung", category: "DSGVO", text: "Einwilligungen Marketing/Newsletter", risk: "hoch", doc: "Einwilligungsformular (Double-Opt-In)" },
  { id: "dsgvo_auftragsverarbeitung", category: "DSGVO", text: "Auftragsverarbeitungsverträge", risk: "mittel", doc: "AVV-Vorlage für Dienstleister" },
  { id: "dsgvo_loeschkonzept", category: "DSGVO", text: "Löschkonzept für Daten", risk: "mittel", doc: "Löschkonzept (Vorlage)" },
  { id: "arbeitsschutz_beurteilung", category: "Arbeitsschutz", text: "Gefährdungsbeurteilung", risk: "hoch", doc: "Gefährdungsbeurteilung (Vorlage)" },
  { id: "arbeitsschutz_unterweisung", category: "Arbeitsschutz", text: "Jährliche Unterweisungen", risk: "hoch", doc: "Unterweisungsprotokoll (Vorlage)" },
  { id: "arbeitsschutz_aushang", category: "Arbeitsschutz", text: "Gesetzliche Aushänge", risk: "niedrig", doc: "Aushang-Paket (7 Dokumente)" },
  { id: "betriebsanweisung", category: "Arbeitsschutz", text: "Betriebsanweisungen", risk: "mittel", doc: "Betriebsanweisung Vorlage" },
  { id: "impressum", category: "Rechtliches", text: "Impressum vollständig", risk: "mittel", doc: "Impressum-Generator" },
  { id: "agb", category: "Rechtliches", text: "AGB mit Widerrufsbelehrung", risk: "mittel", doc: "AGB-Vorlage (aktuell 2026)" },
];

const RISK_COLOR = { hoch: "#ef4444", mittel: "#f59e0b", niedrig: "#10b981" };
const CAT_COLOR = { DSGVO: "#6366f1", Arbeitsschutz: "#f59e0b", Rechtliches: "#10b981" };

export default function Report() {
  const nav = useNavigate();
  const [answers, setAnswers] = useState({});
  const [company, setCompany] = useState({});

  useEffect(() => {
    const a = localStorage.getItem("compliance_answers");
    const c = localStorage.getItem("compliance_company");
    if (a) setAnswers(JSON.parse(a));
    if (c) setCompany(JSON.parse(c));
  }, []);

  const issues = QUESTIONS.filter(q => answers[q.id] === "nein" || answers[q.id] === "weiss_nicht");
  const partial = QUESTIONS.filter(q => answers[q.id] === "teilweise");
  const ok = QUESTIONS.filter(q => answers[q.id] === "ja");

  const score = Math.round((ok.length / QUESTIONS.length) * 100);
  const scoreColor = score >= 80 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";
  const scoreLabel = score >= 80 ? "Gut aufgestellt" : score >= 50 ? "Verbesserungsbedarf" : "Dringender Handlungsbedarf";

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#0f172a", minHeight: "100vh", color: "#fff" }}>
      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center" }}>🛡️</div>
          <span style={{ fontWeight: 700 }}>ComplianceBot</span>
        </div>
        <button onClick={() => nav("/check")} style={{ background: "#1e293b", color: "#a5b4fc", border: "1px solid #334155", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13 }}>
          Neuer Check
        </button>
      </nav>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px" }}>
        {/* SCORE */}
        <div style={{ background: "#1e293b", borderRadius: 20, padding: 36, marginBottom: 24, border: `2px solid ${scoreColor}33`, textAlign: "center" }}>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 8, textTransform: "uppercase", letterSpacing: 2 }}>Compliance Score · {company.name}</div>
          <div style={{ fontSize: 72, fontWeight: 900, color: scoreColor, lineHeight: 1 }}>{score}%</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: scoreColor, marginTop: 8 }}>{scoreLabel}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 24 }}>
            <div style={{ textAlign: "center" }}><div style={{ fontSize: 28, fontWeight: 800, color: "#10b981" }}>{ok.length}</div><div style={{ fontSize: 13, color: "#64748b" }}>Erfüllt</div></div>
            <div style={{ textAlign: "center" }}><div style={{ fontSize: 28, fontWeight: 800, color: "#f59e0b" }}>{partial.length}</div><div style={{ fontSize: 13, color: "#64748b" }}>Teilweise</div></div>
            <div style={{ textAlign: "center" }}><div style={{ fontSize: 28, fontWeight: 800, color: "#ef4444" }}>{issues.length}</div><div style={{ fontSize: 13, color: "#64748b" }}>Kritisch</div></div>
          </div>
        </div>

        {/* KRITISCHE LÜCKEN */}
        {issues.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#ef4444", marginBottom: 16 }}>⚠️ Kritische Lücken ({issues.length})</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {issues.map(q => (
                <div key={q.id} style={{ background: "#1e293b", borderRadius: 14, padding: "20px 24px", border: "1px solid #ef444433", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <span style={{ background: CAT_COLOR[q.category] + "22", color: CAT_COLOR[q.category], borderRadius: 100, padding: "2px 10px", fontSize: 11, fontWeight: 700, marginRight: 8 }}>{q.category}</span>
                    <span style={{ background: RISK_COLOR[q.risk] + "22", color: RISK_COLOR[q.risk], borderRadius: 100, padding: "2px 10px", fontSize: 11, fontWeight: 700 }}>{q.risk.toUpperCase()}</span>
                    <div style={{ fontWeight: 600, marginTop: 8, fontSize: 15 }}>{q.text}</div>
                  </div>
                  <button style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
                    📄 {q.doc} generieren
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TEILWEISE */}
        {partial.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#f59e0b", marginBottom: 16 }}>🔧 Überarbeitung nötig ({partial.length})</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {partial.map(q => (
                <div key={q.id} style={{ background: "#1e293b", borderRadius: 14, padding: "16px 20px", border: "1px solid #f59e0b33", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{q.text}</div>
                  <button style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    Vorlage herunterladen
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={{ background: "linear-gradient(135deg,#1e1b4b,#312e81)", borderRadius: 20, padding: 36, textAlign: "center", border: "1px solid #6366f1" }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Alle Dokumente automatisch generieren?</h3>
          <p style={{ color: "#94a3b8", marginBottom: 24 }}>ComplianceBot Business erstellt alle fehlenden Dokumente in wenigen Sekunden — druckfertig und rechtskonform.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 12, padding: "14px 28px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
              149€/Monat — Jetzt upgraden
            </button>
            <button style={{ background: "transparent", color: "#a5b4fc", border: "1px solid #6366f1", borderRadius: 12, padding: "14px 28px", fontWeight: 600, cursor: "pointer", fontSize: 15 }}>
              Beratung anfragen
            </button>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 24, fontSize: 12, color: "#475569" }}>
          Rikardo Adler · AI Solutions · Flensburg · +49 461 ...
        </div>
      </div>
    </div>
  );
}
