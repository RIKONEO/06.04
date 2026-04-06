import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../App";

const STATS = [
  { label:"Heute Termine",      value:"8",       icon:"📅", color:"#14b8a6", sub:"2 noch offen" },
  { label:"Offene Rechnungen",  value:"€4.280",  icon:"🧾", color:"#22c55e", sub:"6 Rechnungen" },
  { label:"Auslastung",         value:"94%",     icon:"📊", color:"#a78bfa", sub:"+4% vs. Vormonat" },
  { label:"Zeitersparnis",      value:"4,2h",    icon:"⏱️", color:"#f59e0b", sub:"Diese Woche" },
];

const TERMINE = [
  { name:"Müller, Anna",    time:"09:00", type:"Erstgespräch",      status:"Erschienen",   dauer:50 },
  { name:"Weber, Klaus",    time:"10:30", type:"Therapiesitzung",   status:"Läuft gerade", dauer:50 },
  { name:"Schmidt, Beate",  time:"12:00", type:"Krisenintervention",status:"Geplant",      dauer:25 },
  { name:"Kruse, Martin",   time:"14:00", type:"Abschlussgespräch", status:"Bestätigt",    dauer:50 },
  { name:"Petersen, Lena",  time:"15:30", type:"Therapiesitzung",   status:"Bestätigt",    dauer:50 },
];

const STATUS_C = { "Erschienen":"#22c55e","Läuft gerade":"#14b8a6","Geplant":"#6366f1","Bestätigt":"#a78bfa","Ausgefallen":"#ef4444" };

function Sk({ w="100%", h=14, r=6 }) {
  return <div style={{ width:w, height:h, borderRadius:r, background:"linear-gradient(90deg,#1e3a5f 25%,#2a4a7f 50%,#1e3a5f 75%)", backgroundSize:"200% 100%", animation:"shimmer 1.5s infinite" }}/>;
}

export default function Dashboard() {
  const nav = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [selTermin, setSelTermin] = useState(null);
  const [aiNote, setAiNote] = useState("");
  const [genNote, setGenNote] = useState(false);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 850); return () => clearTimeout(t); }, []);

  const generateNote = (t) => {
    setSelTermin(t);
    setGenNote(true);
    setAiNote("");
    setTimeout(() => {
      setAiNote(`**SOAP-Notiz — ${t.name} | ${t.time} | ${t.type}**\n\nS (Subjektiv): Patient berichtet über anhaltende Schlafstörungen und erhöhten Stresslevel im beruflichen Umfeld. Leichte Verbesserung der depressiven Symptomatik seit letzter Sitzung.\n\nO (Objektiv): Patient wirkt wacher, Augenkontakt stabil. Körperhaltung entspannter als bei Vortermin. Kein Hinweis auf akute Suizidalität.\n\nA (Assessment): Fortschritte in der kognitiven Umstrukturierung erkennbar. Schlafproblematik als aktueller Fokus identifiziert.\n\nP (Plan): Schlafhygieneprotokoll einführen. Nächste Sitzung: Exposition gegenüber beruflichen Stressauslösern. Termin in 2 Wochen.`);
      setGenNote(false);
    }, 2200);
  };

  if (loading) return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto" }}>
      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}`}</style>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:24 }}>
        {[1,2,3,4].map(i => <div key={i} style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:16, padding:20 }}><Sk h={22} w={40} r={6}/><Sk h={28} w="65%" r={6}/><Sk h={12} w="50%"/></div>)}
      </div>
      <div style={{ background:"#0f1a2e", borderRadius:18, padding:24, border:"1px solid #1e3a5f" }}>
        {[1,2,3,4,5].map(i => <div key={i} style={{ display:"flex", gap:14, padding:"14px 0", borderBottom:"1px solid rgba(255,255,255,.03)" }}><Sk h={34} w={34} r={8}/><div style={{ flex:1, display:"flex", flexDirection:"column", gap:6 }}><Sk h={14} w="30%"/><Sk h={11} w="50%"/></div><Sk h={22} w={80} r={6}/></div>)}
      </div>
    </div>
  );

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}} @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* HEADER */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>Guten Morgen, Dr. Meier! 🧠</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>Montag, 6. April 2026 · Privatpraxis für Psychotherapie</p>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={() => { toast("SMS-Erinnerungen gesendet an 3 Patienten","success"); }} style={{ background:"rgba(20,184,166,.1)", color:"#14b8a6", border:"1px solid rgba(20,184,166,.2)", borderRadius:10, padding:"9px 16px", fontWeight:600, cursor:"pointer", fontSize:13 }}>
            📱 Erinnerungen senden
          </button>
          <button onClick={() => nav("/termine")} style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:10, padding:"9px 18px", fontWeight:700, cursor:"pointer", fontSize:13 }}>
            + Neuer Termin
          </button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14, marginBottom:24 }}>
        {STATS.map((s,i) => (
          <div key={s.label}
            style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:16, padding:20, borderTop:`2px solid ${s.color}`, cursor:"pointer", animation:`fadeIn ${.3+i*.07}s ease`, transition:"transform .15s" }}
            onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}
            onClick={() => toast(`${s.label}: ${s.value}`,"info")}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
              <span style={{ fontSize:22 }}>{s.icon}</span>
              <span style={{ fontSize:10, color:s.color, background:s.color+"22", borderRadius:100, padding:"2px 8px", fontWeight:700 }}>{s.sub}</span>
            </div>
            <div style={{ fontSize:26, fontWeight:900, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:selTermin?"1fr 360px":"1fr", gap:18, animation:"fadeIn .35s ease" }}>

        {/* TERMINE */}
        <div style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:18, overflow:"hidden" }}>
          <div style={{ padding:"16px 20px", borderBottom:"1px solid #1e3a5f", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontWeight:800, fontSize:15 }}>Heutige Termine</div>
            <span style={{ background:"rgba(20,184,166,.15)", color:"#14b8a6", borderRadius:100, padding:"3px 12px", fontSize:12, fontWeight:700 }}>{TERMINE.length} gesamt</span>
          </div>
          {TERMINE.map((t,i) => (
            <div key={t.name}
              style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 20px", borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", background:selTermin?.name===t.name?"rgba(20,184,166,.05)":"transparent", transition:"background .1s" }}
              onMouseEnter={e => e.currentTarget.style.background="rgba(20,184,166,.04)"}
              onMouseLeave={e => e.currentTarget.style.background=selTermin?.name===t.name?"rgba(20,184,166,.05)":"transparent"}
              onClick={() => setSelTermin(selTermin?.name===t.name?null:t)}>
              <div style={{ width:44, height:44, borderRadius:10, background:"rgba(20,184,166,.1)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <div style={{ fontSize:11, fontWeight:800, color:"#14b8a6" }}>{t.time}</div>
                <div style={{ fontSize:9, color:"#64748b" }}>{t.dauer}min</div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:14 }}>{t.name}</div>
                <div style={{ fontSize:12, color:"#64748b" }}>{t.type}</div>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <span style={{ background:(STATUS_C[t.status]||"#64748b")+"22", color:STATUS_C[t.status]||"#64748b", borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{t.status}</span>
                <button onClick={e => { e.stopPropagation(); generateNote(t); }} style={{ background:"rgba(20,184,166,.12)", color:"#14b8a6", border:"none", borderRadius:7, padding:"5px 10px", cursor:"pointer", fontSize:11, fontWeight:700 }}>
                  📝 Notiz
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* AI NOTIZ PANEL */}
        {selTermin && (
          <div style={{ background:"#0f1a2e", border:"1px solid rgba(20,184,166,.2)", borderRadius:18, padding:22, animation:"fadeIn .2s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <div style={{ fontWeight:800, fontSize:14, color:"#14b8a6" }}>🤖 AI-Sessionnotiz</div>
              <button onClick={() => setSelTermin(null)} style={{ background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:20 }}>×</button>
            </div>
            <div style={{ marginBottom:14 }}>
              <div style={{ fontWeight:700, fontSize:15 }}>{selTermin.name}</div>
              <div style={{ fontSize:12, color:"#64748b" }}>{selTermin.time} · {selTermin.type} · {selTermin.dauer} Min.</div>
            </div>
            {!aiNote && !genNote && (
              <button onClick={() => generateNote(selTermin)} style={{ width:"100%", background:"linear-gradient(135deg,#14b8a6,#0d9488)", color:"#fff", border:"none", borderRadius:12, padding:"13px", fontWeight:700, cursor:"pointer", fontSize:14, marginBottom:14 }}>
                🤖 SOAP-Notiz generieren
              </button>
            )}
            {genNote && (
              <div style={{ background:"#1e3a5f", borderRadius:12, padding:20, textAlign:"center", color:"#64748b" }}>
                <div style={{ fontSize:24, marginBottom:10 }}>⏳</div>
                <div style={{ fontSize:13 }}>AI schreibt Ihre Notiz…</div>
                <div style={{ fontSize:11, marginTop:6, color:"#475569" }}>Wird in der Patientenakte gespeichert</div>
              </div>
            )}
            {aiNote && (
              <>
                <textarea value={aiNote} onChange={e => setAiNote(e.target.value)} rows={10}
                  style={{ width:"100%", background:"#1e3a5f", border:"1px solid rgba(20,184,166,.2)", borderRadius:12, padding:"14px", color:"#e2e8f0", fontSize:12, lineHeight:1.7, resize:"vertical", outline:"none", boxSizing:"border-box", fontFamily:"'Courier New',monospace" }}/>
                <div style={{ display:"flex", gap:8, marginTop:10 }}>
                  <button onClick={() => toast("Notiz in Patientenakte gespeichert ✓","success")} style={{ flex:1, background:"#22c55e", color:"#fff", border:"none", borderRadius:9, padding:"10px", fontWeight:700, cursor:"pointer", fontSize:13 }}>
                    💾 Speichern
                  </button>
                  <button onClick={() => generateNote(selTermin)} style={{ background:"rgba(20,184,166,.15)", color:"#14b8a6", border:"none", borderRadius:9, padding:"10px 14px", cursor:"pointer", fontSize:13 }}>↺</button>
                  <button onClick={() => toast("Als PDF exportiert","info")} style={{ background:"rgba(99,102,241,.15)", color:"#a5b4fc", border:"none", borderRadius:9, padding:"10px 14px", cursor:"pointer", fontSize:13 }}>📥</button>
                </div>
              </>
            )}
            {/* ROI WIDGET */}
            <div style={{ marginTop:16, background:"rgba(20,184,166,.06)", border:"1px solid rgba(20,184,166,.15)", borderRadius:12, padding:14 }}>
              <div style={{ fontSize:11, color:"#64748b", fontWeight:700, marginBottom:8 }}>📊 IHR ROI DIESE WOCHE</div>
              {[["Zeitersparnis Notizen","3,5h"],["Zeitersparnis Abrechnung","0,7h"],["Weniger Ausfälle (Erinnerungen)","1 Termin"],["Gesamtersparnis","≈ €352"]].map(([l,v]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:7 }}>
                  <span style={{ fontSize:12, color:"#64748b" }}>{l}</span>
                  <span style={{ fontSize:12, fontWeight:700, color:"#14b8a6" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
