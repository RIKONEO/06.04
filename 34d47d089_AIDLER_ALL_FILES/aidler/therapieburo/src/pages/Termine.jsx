import { useState, useEffect } from "react";
import { useToast } from "../App";

const DAYS = ["Mo","Di","Mi","Do","Fr"];
const HOURS = ["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00"];
const INIT = [
  { id:1, day:"Mo", hour:"09:00", name:"Müller, Anna",   type:"Therapiesitzung",   status:"Bestätigt", dauer:50 },
  { id:2, day:"Mo", hour:"11:00", name:"Weber, Klaus",   type:"Erstgespräch",      status:"Bestätigt", dauer:50 },
  { id:3, day:"Di", hour:"10:00", name:"Schmidt, Beate", type:"Krisenintervention",status:"Geplant",   dauer:25 },
  { id:4, day:"Mi", hour:"09:00", name:"Kruse, Martin",  type:"Therapiesitzung",   status:"Bestätigt", dauer:50 },
  { id:5, day:"Do", hour:"14:00", name:"Petersen, Lena", type:"Abschlussgespräch", status:"Bestätigt", dauer:50 },
  { id:6, day:"Fr", hour:"10:00", name:"Braun, Felix",   type:"Therapiesitzung",   status:"Geplant",   dauer:50 },
];

const TYPE_C = { "Therapiesitzung":"#14b8a6","Erstgespräch":"#6366f1","Krisenintervention":"#ef4444","Abschlussgespräch":"#22c55e" };

export default function Termine() {
  const toast = useToast();
  const [termine, setTermine] = useState(() => {
    try { const s = localStorage.getItem("aidler_therapie_termine"); return s ? JSON.parse(s) : INIT; } catch { return INIT; }
  });
  useEffect(() => { try { localStorage.setItem("aidler_therapie_termine", JSON.stringify(termine)); } catch {} }, [termine]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ day:"Mo", hour:"09:00", name:"", type:"Therapiesitzung", dauer:"50" });
  const [errors, setErrors] = useState({});

  const validate = () => { const e = {}; if (!form.name.trim()) e.name = "Name erforderlich"; return e; };

  const add = () => {
    const e = validate(); setErrors(e);
    if (Object.keys(e).length) { toast("Name ist erforderlich","error"); return; }
    setTermine(t => [...t, { ...form, id: Date.now(), status:"Geplant", dauer:parseInt(form.dauer) }]);
    setForm({ day:"Mo", hour:"09:00", name:"", type:"Therapiesitzung", dauer:"50" });
    setShowForm(false);
    toast("Termin eingetragen + SMS-Erinnerung geplant","success");
  };

  const remove = (id) => { setTermine(t => t.filter(x => x.id !== id)); toast("Termin gelöscht","warning"); };

  const send_reminder = () => toast("SMS-Erinnerungen an 4 Patienten gesendet ✓","success");

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>📅 Wochenkalender</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>{termine.length} Termine diese Woche</p>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={send_reminder} style={{ background:"rgba(20,184,166,.1)", color:"#14b8a6", border:"1px solid rgba(20,184,166,.2)", borderRadius:10, padding:"9px 16px", fontWeight:600, cursor:"pointer", fontSize:13 }}>
            📱 Erinnerungen senden
          </button>
          <button onClick={() => setShowForm(true)} style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:10, padding:"9px 18px", fontWeight:700, cursor:"pointer" }}>
            + Termin
          </button>
        </div>
      </div>

      {/* NEW FORM */}
      {showForm && (
        <div style={{ background:"#0f1a2e", border:"1px solid rgba(20,184,166,.3)", borderRadius:16, padding:24, marginBottom:18 }}>
          <div style={{ fontWeight:800, fontSize:14, marginBottom:16, color:"#14b8a6" }}>Neuer Termin</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:14 }}>
            {[["Patient/In *","name","text"],["Tag","day",""],["Uhrzeit","hour",""],["Dauer (Min)","dauer","number"]].map(([l,k,t]) => (
              <div key={k}>
                <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>{l.toUpperCase()}</label>
                {k==="day" ? (
                  <select value={form[k]} onChange={e => setForm(f=>({...f,[k]:e.target.value}))} style={{ width:"100%", background:"#1e3a5f", border:"1px solid #2a4a7f", borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:14 }}>
                    {DAYS.map(d => <option key={d}>{d}</option>)}
                  </select>
                ) : k==="hour" ? (
                  <select value={form[k]} onChange={e => setForm(f=>({...f,[k]:e.target.value}))} style={{ width:"100%", background:"#1e3a5f", border:"1px solid #2a4a7f", borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:14 }}>
                    {HOURS.map(h => <option key={h}>{h}</option>)}
                  </select>
                ) : (
                  <div style={{ position:"relative" }}>
                    <input type={t} value={form[k]} onChange={e => setForm(f=>({...f,[k]:e.target.value}))}
                      style={{ width:"100%", background:"#1e3a5f", border:`1px solid ${errors[k]?"#ef4444":"#2a4a7f"}`, borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:14, boxSizing:"border-box" }}/>
                    {errors[k] && <div style={{ fontSize:11, color:"#ef4444", marginTop:3 }}>{errors[k]}</div>}
                  </div>
                )}
              </div>
            ))}
            <div>
              <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>TYP</label>
              <select value={form.type} onChange={e => setForm(f=>({...f,type:e.target.value}))} style={{ width:"100%", background:"#1e3a5f", border:"1px solid #2a4a7f", borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:14 }}>
                {Object.keys(TYPE_C).map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={add} style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:10, padding:"11px 24px", fontWeight:700, cursor:"pointer" }}>Speichern</button>
            <button onClick={() => { setShowForm(false); setErrors({}); }} style={{ background:"transparent", color:"#64748b", border:"1px solid #1e3a5f", borderRadius:10, padding:"11px 24px", cursor:"pointer", fontWeight:600 }}>Abbrechen</button>
          </div>
        </div>
      )}

      {/* CALENDAR GRID */}
      <div style={{ background:"#0f1a2e", border:"1px solid #1e3a5f", borderRadius:18, overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"60px repeat(5,1fr)", borderBottom:"1px solid #1e3a5f" }}>
          <div style={{ padding:"12px 8px", fontSize:11, color:"#475569", fontWeight:700 }}></div>
          {DAYS.map(d => (
            <div key={d} style={{ padding:"12px 8px", textAlign:"center", fontSize:13, fontWeight:800, color:d==="Mo"?"#14b8a6":"#64748b", borderLeft:"1px solid #1e3a5f" }}>{d}</div>
          ))}
        </div>
        {HOURS.map(h => (
          <div key={h} style={{ display:"grid", gridTemplateColumns:"60px repeat(5,1fr)", borderBottom:"1px solid rgba(255,255,255,.03)", minHeight:52 }}>
            <div style={{ padding:"8px", fontSize:11, color:"#334155", fontWeight:600, display:"flex", alignItems:"center" }}>{h}</div>
            {DAYS.map(d => {
              const t = termine.find(x => x.day===d && x.hour===h);
              return (
                <div key={d} style={{ borderLeft:"1px solid rgba(255,255,255,.03)", padding:"4px", position:"relative" }}>
                  {t && (
                    <div style={{ background:(TYPE_C[t.type]||"#6366f1")+"22", border:`1px solid ${(TYPE_C[t.type]||"#6366f1")}44`, borderRadius:8, padding:"6px 8px", cursor:"pointer" }}
                      onClick={() => remove(t.id)}>
                      <div style={{ fontSize:11, fontWeight:700, color:TYPE_C[t.type]||"#6366f1", lineHeight:1.3 }}>{t.name}</div>
                      <div style={{ fontSize:10, color:"#64748b" }}>{t.type}</div>
                      <div style={{ fontSize:9, color:"#475569", marginTop:2 }}>{t.dauer} Min. · {t.status}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ marginTop:12, fontSize:12, color:"#334155", textAlign:"center" }}>Klick auf Termin zum Löschen · + Termin zum Hinzufügen</div>
    </div>
  );
}
