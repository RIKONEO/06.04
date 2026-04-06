import { useState, useEffect } from "react";
import { useToast } from "../App";

const INIT = [
  { id:"P-001", name:"Müller, Anna",    geb:"15.03.1985", kasse:"TK",  diagnose:"F32.1", seit:"Jan 2026", sitzungen:12, naechste:"Mo 09:00", status:"Aktiv" },
  { id:"P-002", name:"Weber, Klaus",    geb:"22.07.1978", kasse:"AOK", diagnose:"F41.1", seit:"Feb 2026", sitzungen:6,  naechste:"Mo 10:30", status:"Aktiv" },
  { id:"P-003", name:"Schmidt, Beate",  geb:"08.11.1992", kasse:"PKV (Allianz)", diagnose:"F43.1", seit:"Mär 2026", sitzungen:3, naechste:"Di 12:00", status:"Aktiv" },
  { id:"P-004", name:"Kruse, Martin",   geb:"30.04.1969", kasse:"BKK", diagnose:"F33.0", seit:"Okt 2025", sitzungen:28, naechste:"Mi 09:00", status:"Aktiv" },
  { id:"P-005", name:"Petersen, Lena",  geb:"14.09.2001", kasse:"DAK", diagnose:"F40.1", seit:"Nov 2025", sitzungen:20, naechste:"Do 14:00", status:"Abschluss" },
];

export default function Patienten() {
  const toast = useToast();
  const [patienten, setPatienten] = useState(() => {
    try { const s = localStorage.getItem("aidler_therapie_pat"); return s ? JSON.parse(s) : INIT; } catch { return INIT; }
  });
  useEffect(() => { try { localStorage.setItem("aidler_therapie_pat", JSON.stringify(patienten)); } catch {} }, [patienten]);

  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name:"", geb:"", kasse:"TK", diagnose:"" });

  const filtered = patienten.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.diagnose.toLowerCase().includes(search.toLowerCase()));

  const add = () => {
    if (!form.name) { toast("Name erforderlich","error"); return; }
    setPatienten(p => [...p, { ...form, id:`P-00${patienten.length+1}`, seit:"Apr 2026", sitzungen:0, naechste:"—", status:"Aktiv" }]);
    setForm({ name:"", geb:"", kasse:"TK", diagnose:"" });
    setShowForm(false);
    toast(`Patient ${form.name} angelegt ✓`,"success");
  };

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>👤 Patientenkartei</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>{patienten.length} Patienten · <span style={{ color:"#14b8a6" }}>DSGVO-konform</span></p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, cursor:"pointer" }}>
          + Neuer Patient
        </button>
      </div>

      <div style={{ position:"relative", marginBottom:14 }}>
        <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:"#475569" }}>🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Name oder ICD-Diagnose suchen…"
          style={{ width:"100%", background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:10, padding:"11px 14px 11px 40px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }}/>
      </div>

      {showForm && (
        <div style={{ background:"#0f1a2e", border:"1px solid rgba(20,184,166,.3)", borderRadius:14, padding:22, marginBottom:16 }}>
          <div style={{ fontWeight:800, fontSize:14, color:"#14b8a6", marginBottom:14 }}>Neuer Patient</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
            {[["Name *","name"],["Geburtsdatum","geb"],["ICD-Diagnose","diagnose"]].map(([l,k]) => (
              <div key={k}>
                <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>{l}</label>
                <input value={form[k]} onChange={e => setForm(f=>({...f,[k]:e.target.value}))} style={{ width:"100%", background:"#1e3a5f", border:"1px solid #2a4a7f", borderRadius:8, padding:"10px 12px", color:"#fff", fontSize:14, boxSizing:"border-box" }}/>
              </div>
            ))}
            <div>
              <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>KRANKENKASSE</label>
              <select value={form.kasse} onChange={e => setForm(f=>({...f,kasse:e.target.value}))} style={{ width:"100%", background:"#1e3a5f", border:"1px solid #2a4a7f", borderRadius:8, padding:"10px 12px", color:"#fff", fontSize:14 }}>
                {["TK","AOK","BKK","DAK","Barmer","IKK","PKV (Allianz)","PKV (DKV)","PKV (Huk)","Selbstzahler"].map(k => <option key={k}>{k}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={add} style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:9, padding:"10px 22px", fontWeight:700, cursor:"pointer" }}>Speichern</button>
            <button onClick={() => setShowForm(false)} style={{ background:"transparent", color:"#64748b", border:"1px solid #1e3a5f", borderRadius:9, padding:"10px 22px", cursor:"pointer" }}>Abbrechen</button>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:selected?"1fr 320px":"1fr", gap:14 }}>
        <div style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:18, overflow:"hidden" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ borderBottom:"1px solid #1e3a5f", background:"rgba(255,255,255,.02)" }}>
                {["Patient","Geburtsdatum","Kasse","ICD","Sitzungen","Nächster Termin","Status"].map(h => (
                  <th key={h} style={{ padding:"11px 14px", textAlign:"left", fontSize:11, color:"#475569", fontWeight:700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((p,i) => (
                <tr key={p.id} onClick={() => setSelected(selected?.id===p.id?null:p)}
                  style={{ borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", background:selected?.id===p.id?"rgba(20,184,166,.04)":"transparent" }}
                  onMouseEnter={e => e.currentTarget.style.background="rgba(20,184,166,.03)"}
                  onMouseLeave={e => e.currentTarget.style.background=selected?.id===p.id?"rgba(20,184,166,.04)":"transparent"}>
                  <td style={{ padding:"12px 14px" }}>
                    <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                      <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#14b8a6,#0d9488)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700 }}>{p.name[0]}</div>
                      <span style={{ fontWeight:700, fontSize:13 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ padding:"12px 14px", fontSize:13, color:"#94a3b8" }}>{p.geb}</td>
                  <td style={{ padding:"12px 14px" }}>
                    <span style={{ background:p.kasse.startsWith("PKV")?"rgba(167,139,250,.15)":"rgba(20,184,166,.12)", color:p.kasse.startsWith("PKV")?"#a78bfa":"#14b8a6", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{p.kasse}</span>
                  </td>
                  <td style={{ padding:"12px 14px", fontSize:12, color:"#64748b", fontFamily:"monospace" }}>{p.diagnose}</td>
                  <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700, color:"#94a3b8" }}>{p.sitzungen}</td>
                  <td style={{ padding:"12px 14px", fontSize:12, color:"#14b8a6" }}>{p.naechste}</td>
                  <td style={{ padding:"12px 14px" }}>
                    <span style={{ background:p.status==="Aktiv"?"rgba(34,197,94,.15)":"rgba(100,116,139,.15)", color:p.status==="Aktiv"?"#22c55e":"#64748b", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selected && (
          <div style={{ background:"#0f1a2e", border:"1px solid rgba(20,184,166,.2)", borderRadius:18, padding:22 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:18 }}>
              <div style={{ fontWeight:800, fontSize:14 }}>Patientenprofil</div>
              <button onClick={() => setSelected(null)} style={{ background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:20 }}>×</button>
            </div>
            <div style={{ width:52, height:52, borderRadius:"50%", background:"linear-gradient(135deg,#14b8a6,#0d9488)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:900, marginBottom:12 }}>{selected.name[0]}</div>
            <div style={{ fontWeight:900, fontSize:17, marginBottom:3 }}>{selected.name}</div>
            <div style={{ fontSize:12, color:selected.kasse.startsWith("PKV")?"#a78bfa":"#14b8a6", fontWeight:700, marginBottom:14 }}>{selected.kasse}</div>
            {[["📅","Geb.:",selected.geb],["🏥","ICD:",selected.diagnose],["📅","In Behandlung seit:",selected.seit],["🔁","Sitzungen gesamt:",selected.sitzungen],["📆","Nächster Termin:",selected.naechste]].map(([i,l,v]) => (
              <div key={l} style={{ display:"flex", gap:8, marginBottom:8, fontSize:13 }}>
                <span>{i}</span><span style={{ color:"#64748b" }}>{l}</span><span style={{ color:"#e2e8f0", fontWeight:600, marginLeft:"auto" }}>{v}</span>
              </div>
            ))}
            <div style={{ borderTop:"1px solid #1e3a5f", marginTop:14, paddingTop:14, display:"flex", flexDirection:"column", gap:8 }}>
              <button onClick={() => toast("AI-Verlaufsbericht generiert","success")} style={{ background:"linear-gradient(135deg,#14b8a6,#0d9488)", color:"#fff", border:"none", borderRadius:9, padding:"10px", fontWeight:700, cursor:"pointer", fontSize:13 }}>
                🤖 Verlaufsbericht generieren
              </button>
              <button onClick={() => toast("Rechnung erstellt","success")} style={{ background:"rgba(34,197,94,.15)", color:"#22c55e", border:"1px solid rgba(34,197,94,.2)", borderRadius:9, padding:"10px", cursor:"pointer", fontSize:13, fontWeight:600 }}>
                🧾 Rechnung erstellen
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
