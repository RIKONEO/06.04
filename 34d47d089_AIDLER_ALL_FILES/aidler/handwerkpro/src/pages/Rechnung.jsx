import { useState } from "react";

const POSITIONEN_VORLAGEN = [
  { beschr: "Arbeitsstunde Elektriker", einheit: "Std.", preis: 85 },
  { beschr: "Materialkosten pauschal", einheit: "pauschal", preis: 120 },
  { beschr: "Fahrtkosten", einheit: "km", preis: 0.35 },
  { beschr: "Montagepauschale", einheit: "pauschal", preis: 60 },
];

export default function Rechnung() {
  const [kunde, setKunde] = useState("Weber, Hans");
  const [rechnungsnr, setRechnungsnr] = useState("RE-2026-042");
  const [datum, setDatum] = useState("2026-04-06");
  const [faellig, setFaellig] = useState("2026-04-20");
  const [positionen, setPositionen] = useState([
    { id: 1, beschr: "Steckdosen tauschen (4 Stück)", menge: "3", einheit: "Std.", preis: "85.00" },
    { id: 2, beschr: "Material Steckdosen & Kabel", menge: "1", einheit: "pauschal", preis: "48.00" },
    { id: 3, beschr: "Fahrtkosten (20 km)", menge: "20", einheit: "km", preis: "0.35" },
  ]);
  const [mwst, setMwst] = useState(19);
  const [preview, setPreview] = useState(false);

  const netto = positionen.reduce((s, p) => s + (parseFloat(p.menge) || 0) * (parseFloat(p.preis) || 0), 0);
  const mwstBetrag = netto * mwst / 100;
  const brutto = netto + mwstBetrag;

  const addPos = () => setPositionen([...positionen, { id: Date.now(), beschr: "", menge: "1", einheit: "Std.", preis: "0.00" }]);
  const removePos = (id) => setPositionen(positionen.filter(p => p.id !== id));
  const updatePos = (id, key, val) => setPositionen(positionen.map(p => p.id === id ? { ...p, [key]: val } : p));

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#080f1a", minHeight: "100vh", color: "#fff", padding: 24 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>🧾 Rechnung erstellen</h1>
            <p style={{ color: "#64748b", margin: "4px 0 0", fontSize: 13 }}>Professionelle Rechnung in 30 Sekunden</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setPreview(!preview)} style={{ background: preview ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.05)", color: preview ? "#a5b4fc" : "#94a3b8", border: "1px solid " + (preview ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.1)"), borderRadius: 10, padding: "10px 18px", fontWeight: 600, cursor: "pointer" }}>
              {preview ? "← Editor" : "👁 Vorschau"}
            </button>
            <button style={{ background: "#22c55e", color: "#fff", border: "none", borderRadius: 10, padding: "10px 18px", fontWeight: 700, cursor: "pointer" }}>
              📥 PDF Download
            </button>
          </div>
        </div>

        {!preview ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
            <div>
              {/* KOPFDATEN */}
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, color: "#94a3b8" }}>RECHNUNGSDATEN</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[["Rechnungsnummer", rechnungsnr, setRechnungsnr], ["Rechnungsdatum", datum, setDatum, "date"], ["Fälligkeitsdatum", faellig, setFaellig, "date"], ["Kunde", kunde, setKunde]].map(([l, v, fn, type = "text"]) => (
                    <div key={l}>
                      <label style={{ fontSize: 11, color: "#64748b", fontWeight: 700, display: "block", marginBottom: 4 }}>{l.toUpperCase()}</label>
                      <input type={type} value={v} onChange={e => fn(e.target.value)} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 14, boxSizing: "border-box" }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* POSITIONEN */}
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, color: "#94a3b8" }}>LEISTUNGEN & POSITIONEN</div>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr 1fr 1fr 40px", gap: 8, marginBottom: 6 }}>
                    {["Beschreibung", "Menge", "Einheit", "Preis €", ""].map(h => (
                      <div key={h} style={{ fontSize: 11, color: "#64748b", fontWeight: 700, padding: "0 4px" }}>{h}</div>
                    ))}
                  </div>
                  {positionen.map(p => (
                    <div key={p.id} style={{ display: "grid", gridTemplateColumns: "3fr 1fr 1fr 1fr 40px", gap: 8, marginBottom: 8 }}>
                      <input value={p.beschr} onChange={e => updatePos(p.id, "beschr", e.target.value)} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "9px 12px", color: "#fff", fontSize: 13 }} />
                      <input value={p.menge} onChange={e => updatePos(p.id, "menge", e.target.value)} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "9px 12px", color: "#fff", fontSize: 13, textAlign: "center" }} />
                      <input value={p.einheit} onChange={e => updatePos(p.id, "einheit", e.target.value)} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "9px 12px", color: "#fff", fontSize: 13 }} />
                      <input value={p.preis} onChange={e => updatePos(p.id, "preis", e.target.value)} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "9px 12px", color: "#fff", fontSize: 13, textAlign: "right" }} />
                      <button onClick={() => removePos(p.id)} style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 16 }}>×</button>
                    </div>
                  ))}
                </div>
                <button onClick={addPos} style={{ background: "rgba(249,115,22,0.1)", color: "#f97316", border: "1px dashed rgba(249,115,22,0.4)", borderRadius: 8, padding: "10px 18px", cursor: "pointer", fontWeight: 600, fontSize: 13, width: "100%" }}>
                  + Position hinzufügen
                </button>
              </div>
            </div>

            {/* SUMMARY */}
            <div>
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 24, position: "sticky", top: 80 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 20, color: "#94a3b8" }}>ZUSAMMENFASSUNG</div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ color: "#64748b", fontSize: 14 }}>Nettobetrag</span>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>€{netto.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ color: "#64748b", fontSize: 14 }}>MwSt.</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <select value={mwst} onChange={e => setMwst(Number(e.target.value))} style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 6, padding: "4px 8px", color: "#fff", fontSize: 13 }}>
                      <option value={19}>19%</option>
                      <option value={7}>7%</option>
                      <option value={0}>0%</option>
                    </select>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>€{mwstBetrag.toFixed(2)}</span>
                  </div>
                </div>
                <div style={{ borderTop: "2px solid #1e293b", paddingTop: 14, marginTop: 14, display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 800, fontSize: 16 }}>Gesamt</span>
                  <span style={{ fontWeight: 900, fontSize: 20, color: "#22c55e" }}>€{brutto.toFixed(2)}</span>
                </div>
                <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                  <button style={{ background: "#22c55e", color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>📥 PDF erstellen</button>
                  <button style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 10, padding: "12px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>📧 Per E-Mail senden</button>
                  <button style={{ background: "rgba(249,115,22,0.1)", color: "#f97316", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 10, padding: "12px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}>📤 DATEV-Export</button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* PREVIEW */
          <div style={{ background: "#fff", borderRadius: 16, padding: 48, color: "#000", fontFamily: "Georgia, serif", boxShadow: "0 0 60px rgba(0,0,0,0.4)", maxWidth: 700, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 32, borderBottom: "2px solid #000", paddingBottom: 20 }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: 22, fontFamily: "Inter, sans-serif" }}>Mustermann GmbH</div>
                <div style={{ fontSize: 12, color: "#666" }}>Elektrotechnik · Musterstraße 1 · 24943 Flensburg</div>
                <div style={{ fontSize: 12, color: "#666" }}>Tel: 0461 123456 · info@mustermann-gmbh.de</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ background: "#f97316", color: "#fff", borderRadius: 8, padding: "4px 12px", fontWeight: 700, fontSize: 12, fontFamily: "Inter, sans-serif", marginBottom: 4 }}>RECHNUNG</div>
                <div style={{ fontSize: 12, color: "#666" }}>{rechnungsnr}</div>
                <div style={{ fontSize: 12, color: "#666" }}>{datum}</div>
              </div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>RECHNUNGSEMPFÄNGER</div>
              <div style={{ fontWeight: 700 }}>{kunde}</div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 12 }}>Fälligkeitsdatum: <strong>{faellig}</strong></div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 24 }}>
              <thead>
                <tr style={{ background: "#f8f8f8" }}>
                  {["Beschreibung", "Menge", "Einheit", "Einzelpreis", "Gesamt"].map(h => (
                    <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontSize: 11, fontFamily: "Inter, sans-serif", fontWeight: 700, color: "#666" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {positionen.map(p => (
                  <tr key={p.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                    <td style={{ padding: "10px", fontSize: 13 }}>{p.beschr}</td>
                    <td style={{ padding: "10px", fontSize: 13, textAlign: "center" }}>{p.menge}</td>
                    <td style={{ padding: "10px", fontSize: 13 }}>{p.einheit}</td>
                    <td style={{ padding: "10px", fontSize: 13, textAlign: "right" }}>€{parseFloat(p.preis).toFixed(2)}</td>
                    <td style={{ padding: "10px", fontSize: 13, textAlign: "right", fontWeight: 700 }}>€{((parseFloat(p.menge) || 0) * (parseFloat(p.preis) || 0)).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              <div style={{ display: "flex", gap: 32 }}>
                <span style={{ fontSize: 13, color: "#666" }}>Nettobetrag</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>€{netto.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", gap: 32 }}>
                <span style={{ fontSize: 13, color: "#666" }}>MwSt. {mwst}%</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>€{mwstBetrag.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", gap: 32, borderTop: "2px solid #000", paddingTop: 8, marginTop: 4 }}>
                <span style={{ fontSize: 16, fontWeight: 900 }}>Gesamtbetrag</span>
                <span style={{ fontSize: 16, fontWeight: 900, color: "#16a34a" }}>€{brutto.toFixed(2)}</span>
              </div>
            </div>
            <div style={{ marginTop: 32, padding: 16, background: "#f8f8f8", borderRadius: 8, fontSize: 12, color: "#666", fontFamily: "Inter, sans-serif" }}>
              Bitte überweisen Sie den Betrag innerhalb von 14 Tagen auf unser Konto.<br />
              IBAN: DE12 3456 7890 1234 5678 90 · Sparkasse Flensburg
            </div>
            <div style={{ marginTop: 20, textAlign: "center", fontSize: 10, color: "#aaa", fontFamily: "Inter, sans-serif" }}>
              Erstellt mit HandwerkPro · powered by AIDLER · handwerkpro.de
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
