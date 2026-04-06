import { useState } from "react";

const TEMPLATES = [
  { id: "wasserschaden", label: "💧 Wasserschaden", items: ["Umfang der betroffenen Fläche (m²)","Betroffene Räume","Ursache (Rohrbruch, Überschwemmung, etc.)","Dauer der Einwirkung","Sichtbare Folgeschäden"] },
  { id: "kfz", label: "🚗 KFZ-Schaden", items: ["Unfallhergang","Betroffene Fahrzeugteile","Kilometerstand","Baujahr & Modell","Vorschäden vorhanden?"] },
  { id: "schimmel", label: "🟢 Schimmel/Feuchtigkeit", items: ["Betroffene Fläche (m²)","Befallene Materialien","Ursachenanalyse","Raumnutzung","Belüftungssituation"] },
  { id: "brand", label: "🔥 Brandschaden", items: ["Brandausdehnung","Betroffene Bauteile","Rauchschäden","Löschmittelschäden","Statische Beeinträchtigung"] },
  { id: "einbruch", label: "🔐 Einbruchschaden", items: ["Aufbruchstellen","Beschädigte Schlösser/Fenster","Gestohlene Gegenstände (Liste)","Sachschäden","Sicherheitslücken"] },
  { id: "bau", label: "🏗️ Baumangel", items: ["Art des Mangels","Betroffenes Gewerk","Abweichung von Norm/Plan","Ausmaß","Ursache (Planung/Ausführung)"] },
];

const SAMPLE_OUTPUTS = {
  wasserschaden: `SCHADENGUTACHTEN Nr. SG-${new Date().getFullYear()}-${Math.floor(Math.random()*9000+1000)}
Gutachtentyp: Wasserschaden
Erstellungsdatum: ${new Date().toLocaleDateString("de-DE")}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. AUFTRAGSGRUNDLAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Das vorliegende Gutachten wurde im Auftrag des Eigentümers erstellt. Die Besichtigung des Schadensobjekts erfolgte am heutigen Datum.

2. SCHADENSBESCHREIBUNG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Im Kellergeschoss des Objekts wurde ein Wasserschaden festgestellt. Die betroffene Fläche beträgt ca. 18 m². Ursache ist ein Rohrbruch in der Zuleitung. Folgende Schäden wurden dokumentiert:

• Durchfeuchtung des Mauerwerks (Tiefe ca. 8–12 cm)
• Aufquellung des Laminatbodens (14 m²)  
• Schimmelbildung an der Nordwand (ca. 2,5 m²)
• Beschädigung der Wandvertäfelung

3. SCHADENSUMFANG UND KOSTEN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Position                              Menge    EP        GP
──────────────────────────────────────────────────────────
Bautrocknung (Kondensationsverfahren)  18 m²   45,00€   810,00€
Laminat erneuern inkl. Material       14 m²   65,00€   910,00€
Schimmelbehandlung                     2,5 m²  120,00€  300,00€
Wandvertäfelung erneuern               8 lfm   85,00€   680,00€
Rohrbruch beheben (Klempner)           pauschal         450,00€
──────────────────────────────────────────────────────────
Summe netto                                            3.150,00€
MwSt. 19%                                              598,50€
──────────────────────────────────────────────────────────
GESAMTKOSTEN BRUTTO                                  3.748,50€

4. EMPFEHLUNGEN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Sofortige Trocknung empfohlen (max. 72h nach Schadenseintritt)
• Rohrleitungsüberprüfung des gesamten Kellergeschosses
• Feuchtigkeitssperrung der Außenwände prüfen

5. FAZIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Der Schaden ist eindeutig auf den dokumentierten Rohrbruch zurückzuführen. Das Gutachten ist nach den Grundsätzen ordnungsgemäßer Gutachtenerstellung verfasst und gerichtsverwertbar gemäß § 402 ZPO.

─────────────────────────────────────────
Erstellt mit GutachtenGPT · Rikardo Adler AI Solutions · Flensburg`,
};

export default function Generate() {
  const [step, setStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [formData, setFormData] = useState({ auftraggeber: "", objekt: "", datum: new Date().toISOString().split("T")[0], details: "" });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);

  const handleGenerate = () => {
    if (!formData.auftraggeber || !formData.objekt || !formData.details) {
      alert("Bitte alle Felder ausfüllen");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOutput(SAMPLE_OUTPUTS[selectedTemplate?.id] || SAMPLE_OUTPUTS.wasserschaden);
      setStep(2);
    }, 2200);
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#0a0a0a", minHeight: "100vh", color: "#fff" }}>
      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#d97706,#f59e0b)", display: "flex", alignItems: "center", justifyContent: "center" }}>📋</div>
          <span style={{ fontWeight: 800 }}>GutachtenGPT</span>
        </div>
        {/* STEPS */}
        <div style={{ display: "flex", gap: 8, fontSize: 13 }}>
          {["Vorlage","Details","Gutachten"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: step >= i ? "#f59e0b" : "#222", color: step >= i ? "#000" : "#555", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{i + 1}</div>
              <span style={{ color: step >= i ? "#e5e5e5" : "#555" }}>{s}</span>
              {i < 2 && <span style={{ color: "#333" }}>›</span>}
            </div>
          ))}
        </div>
      </nav>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px" }}>
        {/* STEP 0: Vorlage wählen */}
        {step === 0 && (
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Schadensart wählen</h2>
            <p style={{ color: "#737373", marginBottom: 28 }}>Wählen Sie den passenden Gutachtentyp</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
              {TEMPLATES.map(t => (
                <button key={t.id} onClick={() => { setSelectedTemplate(t); setStep(1); }}
                  style={{ background: "#111", border: "1px solid #222", borderRadius: 14, padding: "20px 18px", textAlign: "left", cursor: "pointer", transition: "border-color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#f59e0b"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#222"}
                >
                  <div style={{ fontSize: 26, marginBottom: 8 }}>{t.label.split(" ")[0]}</div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>{t.label.slice(t.label.indexOf(" ") + 1)}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 1: Details */}
        {step === 1 && selectedTemplate && (
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>{selectedTemplate.label}</h2>
            <p style={{ color: "#737373", marginBottom: 28 }}>Füllen Sie die Schadensdaten aus</p>
            <div style={{ background: "#111", borderRadius: 16, padding: 28, border: "1px solid #1a1a1a", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, color: "#737373", fontWeight: 600, display: "block", marginBottom: 6 }}>AUFTRAGGEBER *</label>
                  <input value={formData.auftraggeber} onChange={e => setFormData({ ...formData, auftraggeber: e.target.value })}
                    placeholder="Firma oder Name"
                    style={{ width: "100%", background: "#0a0a0a", border: "1px solid #333", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#737373", fontWeight: 600, display: "block", marginBottom: 6 }}>DATUM</label>
                  <input type="date" value={formData.datum} onChange={e => setFormData({ ...formData, datum: e.target.value })}
                    style={{ width: "100%", background: "#0a0a0a", border: "1px solid #333", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, boxSizing: "border-box" }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "#737373", fontWeight: 600, display: "block", marginBottom: 6 }}>SCHADENSORT / OBJEKT *</label>
                <input value={formData.objekt} onChange={e => setFormData({ ...formData, objekt: e.target.value })}
                  placeholder="Adresse des Schadensobjekts"
                  style={{ width: "100%", background: "#0a0a0a", border: "1px solid #333", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, boxSizing: "border-box" }} />
              </div>
              <div>
                <label style={{ fontSize: 12, color: "#737373", fontWeight: 600, display: "block", marginBottom: 6 }}>SCHADENSBESCHREIBUNG *</label>
                <div style={{ background: "#0a0a0a", border: "1px solid #222", borderRadius: 8, padding: 14, marginBottom: 8 }}>
                  {selectedTemplate.items.map(item => (
                    <div key={item} style={{ fontSize: 13, color: "#525252", marginBottom: 4 }}>→ {item}</div>
                  ))}
                </div>
                <textarea value={formData.details} onChange={e => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Beschreiben Sie den Schaden detailliert..."
                  rows={6}
                  style={{ width: "100%", background: "#0a0a0a", border: "1px solid #333", borderRadius: 8, padding: "12px 14px", color: "#fff", fontSize: 14, resize: "vertical", boxSizing: "border-box", fontFamily: "Inter, sans-serif" }} />
              </div>
              <button onClick={handleGenerate} disabled={loading}
                style={{ background: loading ? "#444" : "#f59e0b", color: "#000", border: "none", borderRadius: 12, padding: "16px", fontWeight: 800, fontSize: 16, cursor: loading ? "not-allowed" : "pointer" }}>
                {loading ? "⏳ Gutachten wird erstellt..." : "📋 Gutachten generieren →"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Output */}
        {step === 2 && output && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>✅ Gutachten erstellt</h2>
                <p style={{ color: "#737373", margin: "4px 0 0" }}>Bereit zum Download und Versand</p>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: 8, padding: "10px 18px", fontWeight: 700, cursor: "pointer" }}>
                  📥 PDF Download
                </button>
                <button style={{ background: "#111", color: "#f59e0b", border: "1px solid #333", borderRadius: 8, padding: "10px 18px", fontWeight: 600, cursor: "pointer" }}>
                  📤 E-Mail senden
                </button>
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: 36, color: "#000", fontFamily: "monospace", fontSize: 13, lineHeight: 1.8, whiteSpace: "pre-wrap", boxShadow: "0 0 40px rgba(245,158,11,0.1)" }}>
              {output}
            </div>
            <div style={{ background: "#1a0f00", border: "1px solid #92400e", borderRadius: 12, padding: 20, marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#f59e0b" }}>🚀 Mehr als 3 Gutachten pro Monat?</div>
                <div style={{ color: "#a3a3a3", fontSize: 13 }}>Business Flat: unbegrenzte Gutachten für 99€/Monat</div>
              </div>
              <button style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>
                Jetzt upgraden
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
