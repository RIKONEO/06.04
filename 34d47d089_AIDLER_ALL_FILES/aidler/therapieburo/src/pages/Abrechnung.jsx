import { useState } from "react";
import { useToast } from "../App";

const GOP_CODES = [
  { code:"870", desc:"Therapeutische Sitzung (50 Min.)", punkte:2286, betrag:"€69,80", kasse:"GKV" },
  { code:"871", desc:"Therapeutische Sitzung (25 Min.)", punkte:1143, betrag:"€34,90", kasse:"GKV" },
  { code:"872", desc:"Gruppentherapie (100 Min.)", punkte:570, betrag:"€17,40", kasse:"GKV" },
  { code:"GOÄ 860", desc:"Psychiatrische Behandlung (30 Min.)", punkte:null, betrag:"€87,90", kasse:"PKV" },
  { code:"GOÄ 861", desc:"Psychotherapeutische Behandlung (50 Min.)", punkte:null, betrag:"€134,30", kasse:"PKV" },
];

const PENDING = [
  { patient:"Müller, Anna",  sitzungen:4, kasse:"TK",              betrag:"€279,20", status:"Offen",      monat:"März 2026" },
  { patient:"Weber, Klaus",  sitzungen:2, kasse:"AOK",             betrag:"€139,60", status:"Eingereicht",monat:"März 2026" },
  { patient:"Schmidt, Beate",sitzungen:3, kasse:"PKV (Allianz)",   betrag:"€402,90", status:"Bezahlt",    monat:"Feb 2026"  },
  { patient:"Kruse, Martin", sitzungen:8, kasse:"BKK",             betrag:"€558,40", status:"Offen",      monat:"Apr 2026"  },
];

const STATUS_C = { "Offen":"#f59e0b","Eingereicht":"#6366f1","Bezahlt":"#22c55e" };

export default function Abrechnung() {
  const toast = useToast();
  const [sel, setSel] = useState(null);
  const [aiCode, setAiCode] = useState("");
  const [loadingCode, setLoadingCode] = useState(false);

  const suggestCode = () => {
    setLoadingCode(true);
    setTimeout(() => {
      setAiCode("Basierend auf Ihrer Eingabe (Einzelsitzung, 50 Min., GKV) empfehle ich:\n\n✅ GOP 870 — Verhaltenstherapeutische Sitzung (50 Min.)\nPunktwert: 2.286 · Betrag: €69,80\n\n⚠️ Alternativ GOP 851 (psychiatrische Behandlung) wenn Krisenintervention dokumentiert.\n\nDATEV-Export: Kostenstelle 4730 — Praxiseinnahmen GKV");
      setLoadingCode(false);
    }, 1800);
  };

  const total = PENDING.filter(p => p.status==="Offen").reduce((s,p) => s + parseFloat(p.betrag.replace("€","").replace(",",".")), 0);

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>🧾 Abrechnung</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>GKV & PKV Abrechnung · DATEV-Export · AI-Codierung</p>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={() => toast("DATEV-Datei exportiert (EXTF-Format)","success")} style={{ background:"rgba(20,184,166,.1)", color:"#14b8a6", border:"1px solid rgba(20,184,166,.2)", borderRadius:10, padding:"9px 16px", fontWeight:600, cursor:"pointer", fontSize:13 }}>
            📤 DATEV-Export
          </button>
          <button onClick={() => toast("Abrechnungspaket an KV Nord übermittelt","success")} style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:10, padding:"9px 18px", fontWeight:700, cursor:"pointer" }}>
            📬 An KV übermitteln
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:24 }}>
        {[
          ["€837,60","Offene Posten","#f59e0b"],
          ["€402,90","Bereits bezahlt","#22c55e"],
          ["€139,60","Eingereicht","#6366f1"],
          ["12","Sitzungen April","#14b8a6"],
        ].map(([v,l,c]) => (
          <div key={l} style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:14, padding:18, borderLeft:`3px solid ${c}` }}>
            <div style={{ fontSize:24, fontWeight:900, color:c }}>{v}</div>
            <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:18 }}>

        {/* ABRECHNUNGEN */}
        <div>
          <div style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:18, overflow:"hidden", marginBottom:16 }}>
            <div style={{ padding:"16px 20px", borderBottom:"1px solid #1e3a5f", fontWeight:800, fontSize:14 }}>Offene Abrechnungen</div>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr style={{ borderBottom:"1px solid #1e3a5f", background:"rgba(255,255,255,.02)" }}>
                  {["Patient","Kasse","Sitzungen","Betrag","Monat","Status",""].map(h => (
                    <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:11, color:"#475569", fontWeight:700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PENDING.map((p,i) => (
                  <tr key={p.patient} style={{ borderBottom:"1px solid rgba(255,255,255,.03)" }}>
                    <td style={{ padding:"12px 14px", fontWeight:700, fontSize:13 }}>{p.patient}</td>
                    <td style={{ padding:"12px 14px" }}>
                      <span style={{ background:p.kasse.startsWith("PKV")?"rgba(167,139,250,.15)":"rgba(20,184,166,.12)", color:p.kasse.startsWith("PKV")?"#a78bfa":"#14b8a6", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{p.kasse}</span>
                    </td>
                    <td style={{ padding:"12px 14px", fontSize:13, color:"#94a3b8" }}>{p.sitzungen}</td>
                    <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700, color:"#22c55e" }}>{p.betrag}</td>
                    <td style={{ padding:"12px 14px", fontSize:12, color:"#64748b" }}>{p.monat}</td>
                    <td style={{ padding:"12px 14px" }}>
                      <span style={{ background:(STATUS_C[p.status]||"#64748b")+"22", color:STATUS_C[p.status]||"#64748b", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{p.status}</span>
                    </td>
                    <td style={{ padding:"12px 14px" }}>
                      <button onClick={() => toast(`Rechnung für ${p.patient} als PDF exportiert`,"success")} style={{ background:"rgba(20,184,166,.12)", color:"#14b8a6", border:"none", borderRadius:6, padding:"4px 10px", cursor:"pointer", fontSize:12 }}>PDF</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* GOP TABLE */}
          <div style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:18, overflow:"hidden" }}>
            <div style={{ padding:"16px 20px", borderBottom:"1px solid #1e3a5f", fontWeight:800, fontSize:14 }}>GKV/PKV Abrechnungsziffern</div>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr style={{ borderBottom:"1px solid #1e3a5f", background:"rgba(255,255,255,.02)" }}>
                  {["Code","Beschreibung","Betrag","Kasse"].map(h => <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:11, color:"#475569", fontWeight:700 }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {GOP_CODES.map(g => (
                  <tr key={g.code} style={{ borderBottom:"1px solid rgba(255,255,255,.03)" }}>
                    <td style={{ padding:"11px 14px", fontSize:12, color:"#14b8a6", fontWeight:700, fontFamily:"monospace" }}>{g.code}</td>
                    <td style={{ padding:"11px 14px", fontSize:13, color:"#94a3b8" }}>{g.desc}</td>
                    <td style={{ padding:"11px 14px", fontSize:13, fontWeight:700, color:"#22c55e" }}>{g.betrag}</td>
                    <td style={{ padding:"11px 14px" }}>
                      <span style={{ background:g.kasse==="PKV"?"rgba(167,139,250,.15)":"rgba(20,184,166,.12)", color:g.kasse==="PKV"?"#a78bfa":"#14b8a6", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{g.kasse}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI CODE HELPER */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ background:"#0f1a2e", border:"1px solid rgba(20,184,166,.2)", borderRadius:18, padding:22 }}>
            <div style={{ fontWeight:800, fontSize:14, color:"#14b8a6", marginBottom:14 }}>🤖 AI-Abrechnungshelfer</div>
            <p style={{ fontSize:13, color:"#64748b", lineHeight:1.6, marginBottom:16 }}>Beschreiben Sie die Sitzung — AI schlägt die richtige GOP/GOÄ-Ziffer vor:</p>
            <textarea rows={4} placeholder="z.B.: Einzelsitzung 50 Min., GKV-Patient, Verhaltenstherapie, Angststörung F41.1…" style={{ width:"100%", background:"#1e3a5f", border:"1px solid #2a4a7f", borderRadius:10, padding:"12px", color:"#fff", fontSize:13, resize:"none", outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif", marginBottom:12 }}/>
            <button onClick={suggestCode} disabled={loadingCode} style={{ width:"100%", background:"linear-gradient(135deg,#14b8a6,#0d9488)", color:"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:700, cursor:"pointer", fontSize:14 }}>
              {loadingCode ? "⏳ AI analysiert…" : "🤖 Code vorschlagen"}
            </button>
            {aiCode && (
              <div style={{ marginTop:14, background:"rgba(20,184,166,.06)", border:"1px solid rgba(20,184,166,.2)", borderRadius:12, padding:14, fontSize:12, color:"#94a3b8", lineHeight:1.8, whiteSpace:"pre-line" }}>
                {aiCode}
                <button onClick={() => toast("Code übernommen und Rechnung erstellt","success")} style={{ marginTop:12, width:"100%", background:"#22c55e", color:"#fff", border:"none", borderRadius:8, padding:"9px", fontWeight:700, cursor:"pointer", fontSize:13 }}>
                  ✓ Code übernehmen
                </button>
              </div>
            )}
          </div>

          {/* DATEV INFO */}
          <div style={{ background:"rgba(20,184,166,.05)", border:"1px solid rgba(20,184,166,.15)", borderRadius:16, padding:18 }}>
            <div style={{ fontWeight:800, fontSize:13, marginBottom:12 }}>📤 DATEV-Export</div>
            {[["Format","EXTF CSV (kompatibel)"],["Kontenrahmen","SKR 03 / SKR 04"],["Kostenstelle","4730 — Praxiseinnahmen"],["Steuercode","Umsatzsteuerbefreit §4 UStG"],["Berater-Nr.","Automatisch gesetzt"]].map(([l,v]) => (
              <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontSize:12, color:"#64748b" }}>{l}</span>
                <span style={{ fontSize:12, color:"#14b8a6", fontWeight:600 }}>{v}</span>
              </div>
            ))}
            <button onClick={() => toast("DATEV-Datei exportiert und bereit für Steuerberater","success")} style={{ width:"100%", marginTop:12, background:"#14b8a6", color:"#fff", border:"none", borderRadius:9, padding:"11px", fontWeight:700, cursor:"pointer", fontSize:13 }}>
              📥 Jetzt exportieren
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
