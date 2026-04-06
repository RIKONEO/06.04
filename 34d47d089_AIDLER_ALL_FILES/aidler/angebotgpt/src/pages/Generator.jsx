import { useState } from "react";
import { useToast } from "../App";

const GEWERKE = {
  "⚡ Elektriker": [
    { pos:"Arbeitsstunde Elektriker",        einheit:"Std.", preis:85 },
    { pos:"An- & Abfahrt",                  einheit:"pauschal", preis:45 },
    { pos:"Steckdose montieren",             einheit:"Stk.", preis:38 },
    { pos:"Sicherungsautomat tauschen",      einheit:"Stk.", preis:55 },
    { pos:"Leerrohre verlegen",              einheit:"m",    preis:8.50 },
    { pos:"Unterputzdose setzen",            einheit:"Stk.", preis:22 },
    { pos:"Kabel NYM-J 3x1,5",              einheit:"m",    preis:2.20 },
    { pos:"Kabel NYM-J 5x2,5",              einheit:"m",    preis:4.80 },
    { pos:"Leuchte montieren",              einheit:"Stk.", preis:65 },
    { pos:"Zählermontage",                  einheit:"pauschal", preis:180 },
  ],
  "🔧 Klempner": [
    { pos:"Arbeitsstunde Klempner",          einheit:"Std.", preis:80 },
    { pos:"An- & Abfahrt",                  einheit:"pauschal", preis:45 },
    { pos:"Wasserhahn tauschen",             einheit:"Stk.", preis:95 },
    { pos:"WC-Sitz montieren",              einheit:"Stk.", preis:65 },
    { pos:"Rohr dichten",                   einheit:"Stk.", preis:45 },
    { pos:"Kupferrohr 15mm",                einheit:"m",    preis:12 },
    { pos:"Thermostat tauschen",             einheit:"Stk.", preis:85 },
  ],
  "🏗️ Bau & Trockenbau": [
    { pos:"Arbeitsstunde Handwerker",        einheit:"Std.", preis:65 },
    { pos:"An- & Abfahrt",                  einheit:"pauschal", preis:45 },
    { pos:"GK-Wand (einfach beplankt)",     einheit:"m²",   preis:48 },
    { pos:"GK-Wand (doppelt beplankt)",     einheit:"m²",   preis:62 },
    { pos:"Türöffnung erstellen",            einheit:"Stk.", preis:285 },
    { pos:"Schlitz stemmen",                einheit:"m",    preis:22 },
    { pos:"Spachteln & Schleifen",          einheit:"m²",   preis:18 },
  ],
  "❄️ Heizung & Klima": [
    { pos:"Arbeitsstunde HLK-Techniker",    einheit:"Std.", preis:90 },
    { pos:"An- & Abfahrt",                  einheit:"pauschal", preis:55 },
    { pos:"Heizkörper tauschen",            einheit:"Stk.", preis:220 },
    { pos:"Thermostatventil montieren",      einheit:"Stk.", preis:48 },
    { pos:"Heizung warten (komplett)",       einheit:"pauschal", preis:185 },
    { pos:"Klimaanlage installieren",        einheit:"pauschal", preis:650 },
  ],
  "🌿 Gartenbau": [
    { pos:"Arbeitsstunde Gärtner",          einheit:"Std.", preis:55 },
    { pos:"An- & Abfahrt",                  einheit:"pauschal", preis:35 },
    { pos:"Rasenmähen (pro 100m²)",         einheit:"100m²",preis:28 },
    { pos:"Heckenschnitt",                  einheit:"m",    preis:8 },
    { pos:"Baum fällen (bis 5m)",           einheit:"Stk.", preis:180 },
    { pos:"Pflanzerde (Sack 50L)",          einheit:"Sack", preis:14 },
  ],
};

const AI_TEXTS = {
  "⚡ Elektriker": "Sehr geehrte Damen und Herren,\n\nvielen Dank für Ihr Interesse an unseren Leistungen. Wir unterbreiten Ihnen hiermit unser Angebot für die gewünschten Elektroinstallationsarbeiten.\n\nAlle Arbeiten werden von unseren qualifizierten und zertifizierten Fachkräften ausgeführt. Wir arbeiten ausschließlich mit geprüften Markenprodukten und gewähren auf unsere Arbeiten 5 Jahre Gewährleistung.\n\nFür Rückfragen stehen wir Ihnen jederzeit gerne zur Verfügung.",
  "🔧 Klempner": "Sehr geehrte Damen und Herren,\n\nbei Ihrer Anfrage handelt es sich um Sanitär- und Installationsarbeiten, für die wir Ihnen nachstehendes Angebot unterbreiten. Unsere Fachkräfte sind nach DVGW zertifiziert. Alle verwendeten Materialien entsprechen den aktuellen DIN-Normen.",
  "🏗️ Bau & Trockenbau": "Sehr geehrte Damen und Herren,\n\nwir freuen uns, Ihnen unser Angebot für die geplanten Trockenbauarbeiten zu unterbreiten. Alle Arbeiten erfolgen fachgerecht nach den einschlägigen DIN-Normen und werden durch unser erfahrenes Team ausgeführt.",
  "❄️ Heizung & Klima": "Sehr geehrte Damen und Herren,\n\ngemäß Ihrer Anfrage übermitteln wir Ihnen unser Angebot für Heizungs- und Klimatechnikarbeiten. Alle Wartungsarbeiten werden von VDKF-zertifizierten Kälteanlagenbauermeistern durchgeführt.",
  "🌿 Gartenbau": "Sehr geehrte Damen und Herren,\n\nfür die gewünschten Garten- und Landschaftsbauarbeiten unterbreiten wir Ihnen unser nachstehendes Angebot. Unser Team bringt jahrelange Erfahrung in der professionellen Gartenpflege mit.",
};

export default function Generator() {
  const toast = useToast();
  const [step, setStep] = useState(1); // 1=Gewerk, 2=Positionen, 3=Info, 4=Preview
  const [gewerk, setGewerk] = useState(null);
  const [selected, setSelected] = useState({}); // pos -> menge
  const [info, setInfo] = useState({ kunde:"", adresse:"", angebotNr:"AG-2026-001", datum:new Date().toLocaleDateString("de-DE"), gueltig:"30 Tage", mwst:19, text:"" });
  const [aiText, setAiText] = useState("");
  const [genText, setGenText] = useState(false);

  const togglePos = (pos) => {
    setSelected(s => {
      if (s[pos]) { const n = {...s}; delete n[pos]; return n; }
      return { ...s, [pos]: 1 };
    });
  };

  const setMenge = (pos, val) => setSelected(s => ({ ...s, [pos]: parseFloat(val) || 1 }));

  const positionen = gewerk ? GEWERKE[gewerk].filter(p => selected[p.pos]) : [];
  const netto = positionen.reduce((s, p) => s + (selected[p.pos] || 1) * p.preis, 0);
  const mwstBetrag = netto * info.mwst / 100;
  const brutto = netto + mwstBetrag;

  const generateAIText = () => {
    setGenText(true);
    setTimeout(() => {
      setAiText(AI_TEXTS[gewerk] || "");
      setGenText(false);
      toast("AI-Text generiert ✓","success");
    }, 1600);
  };

  const steps = ["Gewerk","Positionen","Details","Vorschau"];

  return (
    <div style={{ padding:24, maxWidth:1000, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>

      {/* STEPPER */}
      <div style={{ display:"flex", gap:0, marginBottom:32, background:"#0a1a0f", borderRadius:14, padding:6, maxWidth:520, border:"1px solid #1a3a20" }}>
        {steps.map((s,i) => (
          <div key={s} onClick={() => { if(i+1 < step) setStep(i+1); }}
            style={{ flex:1, textAlign:"center", padding:"9px 6px", borderRadius:10, background:step===i+1?"#22c55e":"transparent", color:step===i+1?"#000":step>i+1?"#22c55e":"#475569", fontWeight:step===i+1?800:600, fontSize:13, cursor:i+1<step?"pointer":"default", transition:"all .15s" }}>
            {step > i+1 ? "✓ " : `${i+1}. `}{s}
          </div>
        ))}
      </div>

      {/* STEP 1 — GEWERK */}
      {step === 1 && (
        <div>
          <h2 style={{ fontSize:20, fontWeight:900, marginBottom:20 }}>Welches Gewerk?</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:12 }}>
            {Object.keys(GEWERKE).map(g => (
              <div key={g} onClick={() => { setGewerk(g); setSelected({}); setStep(2); toast(`${g} gewählt`,"success"); }}
                style={{ background:"rgba(34,197,94,.06)", border:"1px solid rgba(34,197,94,.15)", borderRadius:16, padding:"22px 20px", cursor:"pointer", textAlign:"center", transition:"all .15s" }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(34,197,94,.12)"; e.currentTarget.style.borderColor="rgba(34,197,94,.4)"; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgba(34,197,94,.06)"; e.currentTarget.style.borderColor="rgba(34,197,94,.15)"; }}>
                <div style={{ fontSize:32, marginBottom:10 }}>{g.split(" ")[0]}</div>
                <div style={{ fontWeight:700, fontSize:14 }}>{g.slice(3)}</div>
                <div style={{ fontSize:11, color:"#64748b", marginTop:4 }}>{GEWERKE[g].length} Positionen</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2 — POSITIONEN */}
      {step === 2 && gewerk && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <h2 style={{ fontSize:20, fontWeight:900, margin:0 }}>Positionen wählen — {gewerk}</h2>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={() => setStep(1)} style={{ background:"transparent", color:"#64748b", border:"1px solid #1a3a20", borderRadius:9, padding:"8px 16px", cursor:"pointer" }}>← Zurück</button>
              <button onClick={() => { if(Object.keys(selected).length===0){toast("Mindestens eine Position wählen","error");return;} setStep(3); }} style={{ background:"#22c55e", color:"#000", border:"none", borderRadius:9, padding:"8px 18px", fontWeight:700, cursor:"pointer" }}>
                Weiter → ({Object.keys(selected).length} gewählt)
              </button>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:16 }}>
            <div>
              {GEWERKE[gewerk].map(p => (
                <div key={p.pos} onClick={() => togglePos(p.pos)}
                  style={{ display:"flex", alignItems:"center", gap:14, padding:"13px 16px", background:selected[p.pos]?"rgba(34,197,94,.08)":"rgba(255,255,255,.02)", border:`1px solid ${selected[p.pos]?"rgba(34,197,94,.35)":"rgba(255,255,255,.05)"}`, borderRadius:12, marginBottom:8, cursor:"pointer", transition:"all .15s" }}>
                  <div style={{ width:22, height:22, borderRadius:6, background:selected[p.pos]?"#22c55e":"#1a3a20", border:`2px solid ${selected[p.pos]?"#22c55e":"#334155"}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {selected[p.pos] && <span style={{ color:"#000", fontWeight:900, fontSize:12 }}>✓</span>}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, fontSize:14 }}>{p.pos}</div>
                    <div style={{ fontSize:12, color:"#64748b" }}>€{p.preis.toFixed(2)} / {p.einheit}</div>
                  </div>
                  {selected[p.pos] && (
                    <div onClick={e => e.stopPropagation()} style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <input type="number" value={selected[p.pos]} onChange={e => setMenge(p.pos, e.target.value)} min={0.1} step={0.5}
                        style={{ width:60, background:"#1a3a20", border:"1px solid #22c55e", borderRadius:7, padding:"5px 8px", color:"#fff", fontSize:13, textAlign:"center", outline:"none" }}/>
                      <span style={{ fontSize:12, color:"#64748b" }}>{p.einheit}</span>
                    </div>
                  )}
                  {selected[p.pos] && (
                    <div style={{ fontSize:13, fontWeight:700, color:"#22c55e", minWidth:70, textAlign:"right" }}>
                      €{((selected[p.pos]||1)*p.preis).toFixed(2)}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* LIVE TOTAL */}
            <div style={{ position:"sticky", top:80, height:"fit-content" }}>
              <div style={{ background:"#0a1a0f", border:"1px solid #1a3a20", borderRadius:16, padding:20 }}>
                <div style={{ fontWeight:800, fontSize:14, marginBottom:16 }}>Kalkulation</div>
                {positionen.length === 0 ? <div style={{ color:"#475569", fontSize:13, textAlign:"center", padding:"20px 0" }}>Positionen auswählen…</div> : (
                  <>
                    {positionen.map(p => (
                      <div key={p.pos} style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:12 }}>
                        <span style={{ color:"#94a3b8", maxWidth:"65%", lineHeight:1.4 }}>{p.pos} ×{selected[p.pos]}</span>
                        <span style={{ color:"#e2e8f0", fontWeight:600 }}>€{((selected[p.pos]||1)*p.preis).toFixed(2)}</span>
                      </div>
                    ))}
                    <div style={{ borderTop:"1px solid #1a3a20", marginTop:12, paddingTop:12 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6, fontSize:13 }}>
                        <span style={{ color:"#64748b" }}>Netto</span><span style={{ fontWeight:600 }}>€{netto.toFixed(2)}</span>
                      </div>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:13 }}>
                        <span style={{ color:"#64748b" }}>MwSt. {info.mwst}%</span><span style={{ fontWeight:600 }}>€{mwstBetrag.toFixed(2)}</span>
                      </div>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:16, fontWeight:900 }}>
                        <span>Gesamt</span><span style={{ color:"#22c55e" }}>€{brutto.toFixed(2)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3 — INFO */}
      {step === 3 && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <h2 style={{ fontSize:20, fontWeight:900, margin:0 }}>Angebotsdetails</h2>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={() => setStep(2)} style={{ background:"transparent", color:"#64748b", border:"1px solid #1a3a20", borderRadius:9, padding:"8px 16px", cursor:"pointer" }}>← Zurück</button>
              <button onClick={() => { generateAIText(); setStep(4); }} style={{ background:"#22c55e", color:"#000", border:"none", borderRadius:9, padding:"8px 18px", fontWeight:700, cursor:"pointer" }}>
                Vorschau → (PDF)
              </button>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            {[["Kundenname","kunde"],["Adresse","adresse"],["Angebots-Nr.","angebotNr"],["Gültig bis","gueltig"]].map(([l,k]) => (
              <div key={k}>
                <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>{l.toUpperCase()}</label>
                <input value={info[k]} onChange={e => setInfo(i=>({...i,[k]:e.target.value}))} style={{ width:"100%", background:"#0a1a0f", border:"1px solid #1a3a20", borderRadius:9, padding:"11px 12px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }}/>
              </div>
            ))}
            <div>
              <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>MWST</label>
              <select value={info.mwst} onChange={e => setInfo(i=>({...i,mwst:Number(e.target.value)}))} style={{ width:"100%", background:"#0a1a0f", border:"1px solid #1a3a20", borderRadius:9, padding:"11px 12px", color:"#fff", fontSize:14 }}>
                <option value={19}>19%</option><option value={7}>7%</option><option value={0}>0% (Kleinunternehmer)</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop:14 }}>
            <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:6 }}>ANGEBOTSTEXT</label>
            <div style={{ display:"flex", gap:10, marginBottom:10 }}>
              <button onClick={generateAIText} disabled={genText} style={{ background:"rgba(34,197,94,.15)", color:"#22c55e", border:"1px solid rgba(34,197,94,.3)", borderRadius:9, padding:"8px 16px", cursor:"pointer", fontWeight:600, fontSize:13 }}>
                {genText ? "⏳ AI schreibt…" : "🤖 AI-Text generieren"}
              </button>
            </div>
            <textarea value={aiText || info.text} onChange={e => setAiText(e.target.value)} rows={5}
              placeholder="AI-Text wird generiert oder manuell eingeben…"
              style={{ width:"100%", background:"#0a1a0f", border:"1px solid #1a3a20", borderRadius:10, padding:"12px", color:"#fff", fontSize:13, lineHeight:1.6, resize:"vertical", outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif" }}/>
          </div>
        </div>
      )}

      {/* STEP 4 — PREVIEW */}
      {step === 4 && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <h2 style={{ fontSize:20, fontWeight:900, margin:0 }}>Vorschau & Export</h2>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={() => setStep(3)} style={{ background:"transparent", color:"#64748b", border:"1px solid #1a3a20", borderRadius:9, padding:"8px 16px", cursor:"pointer" }}>← Bearbeiten</button>
              <button onClick={() => toast("📥 PDF wird erstellt…","info")} style={{ background:"#22c55e", color:"#000", border:"none", borderRadius:9, padding:"8px 18px", fontWeight:700, cursor:"pointer" }}>📥 PDF exportieren</button>
              <button onClick={() => toast("📧 Per E-Mail versendet!","success")} style={{ background:"rgba(99,102,241,.2)", color:"#a5b4fc", border:"1px solid rgba(99,102,241,.3)", borderRadius:9, padding:"8px 16px", fontWeight:600, cursor:"pointer" }}>📧 E-Mail</button>
            </div>
          </div>
          {/* PDF PREVIEW */}
          <div style={{ background:"#fff", borderRadius:16, padding:"44px 48px", color:"#000", fontFamily:"Georgia,serif", boxShadow:"0 0 60px rgba(0,0,0,.5)", maxWidth:680, margin:"0 auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:32, borderBottom:"2px solid #000", paddingBottom:20 }}>
              <div>
                <div style={{ fontWeight:900, fontSize:22, fontFamily:"Inter,sans-serif" }}>Mustermann GmbH</div>
                <div style={{ fontSize:12, color:"#666" }}>Musterstraße 1 · 24943 Flensburg</div>
                <div style={{ fontSize:12, color:"#666" }}>Tel: 0461 123456 · info@mustermann.de</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ background:"#22c55e", color:"#fff", borderRadius:6, padding:"4px 12px", fontWeight:700, fontSize:12, fontFamily:"Inter,sans-serif", marginBottom:4 }}>ANGEBOT</div>
                <div style={{ fontSize:12, color:"#666" }}>{info.angebotNr}</div>
                <div style={{ fontSize:12, color:"#666" }}>{info.datum}</div>
              </div>
            </div>
            {info.kunde && <div style={{ marginBottom:20 }}><div style={{ fontSize:11, color:"#888", marginBottom:3 }}>ANGEBOTEN FÜR</div><div style={{ fontWeight:700 }}>{info.kunde}</div>{info.adresse && <div style={{ fontSize:13, color:"#666" }}>{info.adresse}</div>}</div>}
            <div style={{ fontSize:12, color:"#666", marginBottom:16 }}>Gültig: {info.gueltig} ab Angebotsdatum</div>
            {aiText && <div style={{ fontSize:13, color:"#444", lineHeight:1.7, marginBottom:24, whiteSpace:"pre-line" }}>{aiText}</div>}
            <table style={{ width:"100%", borderCollapse:"collapse", marginBottom:24 }}>
              <thead>
                <tr style={{ background:"#f8f8f8" }}>
                  {["Position","Menge","Einheit","Einzelpreis","Gesamt"].map(h => <th key={h} style={{ padding:"8px 10px", textAlign:"left", fontSize:11, fontFamily:"Inter,sans-serif", fontWeight:700, color:"#666" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {positionen.map(p => (
                  <tr key={p.pos} style={{ borderBottom:"1px solid #f0f0f0" }}>
                    <td style={{ padding:"10px", fontSize:13 }}>{p.pos}</td>
                    <td style={{ padding:"10px", fontSize:13, textAlign:"center" }}>{selected[p.pos]}</td>
                    <td style={{ padding:"10px", fontSize:13 }}>{p.einheit}</td>
                    <td style={{ padding:"10px", fontSize:13, textAlign:"right" }}>€{p.preis.toFixed(2)}</td>
                    <td style={{ padding:"10px", fontSize:13, textAlign:"right", fontWeight:700 }}>€{((selected[p.pos]||1)*p.preis).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:5 }}>
              <div style={{ display:"flex", gap:28 }}><span style={{ fontSize:13, color:"#666" }}>Nettobetrag</span><span style={{ fontSize:13, fontWeight:700 }}>€{netto.toFixed(2)}</span></div>
              <div style={{ display:"flex", gap:28 }}><span style={{ fontSize:13, color:"#666" }}>MwSt. {info.mwst}%</span><span style={{ fontSize:13, fontWeight:700 }}>€{mwstBetrag.toFixed(2)}</span></div>
              <div style={{ display:"flex", gap:28, borderTop:"2px solid #000", paddingTop:8, marginTop:4 }}>
                <span style={{ fontSize:16, fontWeight:900 }}>Gesamtbetrag</span>
                <span style={{ fontSize:16, fontWeight:900, color:"#16a34a" }}>€{brutto.toFixed(2)}</span>
              </div>
            </div>
            <div style={{ marginTop:32, display:"flex", gap:32 }}>
              {[["Auftraggeber","Datum / Unterschrift"],["Auftragnehmer","Datum / Unterschrift"]].map(([l,s]) => (
                <div key={l} style={{ flex:1 }}>
                  <div style={{ borderTop:"1px solid #000", paddingTop:8, fontSize:11, color:"#666", fontFamily:"Inter,sans-serif" }}>{l} — {s}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop:24, textAlign:"center", fontSize:10, color:"#aaa", fontFamily:"Inter,sans-serif" }}>Erstellt mit AngebotGPT · by AIDLER · angebotgpt.de</div>
          </div>
        </div>
      )}
    </div>
  );
}
