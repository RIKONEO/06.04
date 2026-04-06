import { useState, useEffect } from "react";
import { useToast } from "../App";

const STATUS_COLORS = { "Abgeschlossen":"#22c55e", "Unterwegs":"#f59e0b", "Geplant":"#6366f1", "Angebot":"#64748b" };
const PRIO_COLORS   = { "Hoch":"#ef4444", "Normal":"#475569" };

const INIT = [
  { id:"A-2026-042", kunde:"Weber, Hans",    service:"Steckdosen tauschen",     datum:"06.04.2026", zeit:"09:00", status:"Abgeschlossen", betrag:"€320",  prio:"Normal", notiz:"4 Steckdosen im Wohnzimmer" },
  { id:"A-2026-043", kunde:"Müller GmbH",   service:"Sicherungskasten prüfen",  datum:"06.04.2026", zeit:"11:30", status:"Unterwegs",     betrag:"€480",  prio:"Hoch",   notiz:"FI-Schutzschalter defekt" },
  { id:"A-2026-044", kunde:"Schmidt, Anna", service:"Deckenlampe montieren",    datum:"06.04.2026", zeit:"14:00", status:"Geplant",       betrag:"€180",  prio:"Normal", notiz:"" },
  { id:"A-2026-045", kunde:"Bäckerei Kruse",service:"Notbeleuchtung warten",    datum:"07.04.2026", zeit:"08:00", status:"Geplant",       betrag:"€560",  prio:"Hoch",   notiz:"Pflichtprüfung BGV A3" },
  { id:"A-2026-046", kunde:"Petersen, Karl",service:"Zählerwechsel",            datum:"08.04.2026", zeit:"10:00", status:"Angebot",       betrag:"€240",  prio:"Normal", notiz:"" },
];

// ── Inline form validation
function validate(form) {
  const errs = {};
  if (!form.kunde.trim())   errs.kunde   = "Kundenname ist erforderlich";
  if (!form.service.trim()) errs.service = "Leistungsbeschreibung ist erforderlich";
  if (!form.datum)          errs.datum   = "Datum ist erforderlich";
  return errs;
}

function Input({ label, name, value, onChange, onBlur, error, touched, type="text", required }) {
  const err = touched?.[name] && error?.[name];
  const ok  = touched?.[name] && !error?.[name] && value;
  return (
    <div>
      <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>{label}{required&&" *"}</label>
      <div style={{ position:"relative" }}>
        <input type={type} value={value} onChange={e=>onChange(name,e.target.value)} onBlur={()=>onBlur(name)}
          style={{ width:"100%", background:"#1e293b", border:`1px solid ${err?"#ef4444":ok?"#22c55e":"#334155"}`, borderRadius:9, padding:"10px 32px 10px 12px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif", transition:"border-color .15s" }}/>
        {ok  && <span style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", color:"#22c55e", fontSize:13 }}>✓</span>}
        {err && <span style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", color:"#ef4444", fontSize:13 }}>✕</span>}
      </div>
      {err && <div style={{ fontSize:11, color:"#ef4444", marginTop:3, paddingLeft:2 }}>{error[name]}</div>}
    </div>
  );
}

export default function Auftraege() {
  const toast = useToast();

  // 5. localStorage persistence
  const [auftraege, setAuftraege] = useState(() => {
    try { const s = localStorage.getItem("aidler_auftraege"); return s ? JSON.parse(s) : INIT; } catch { return INIT; }
  });
  useEffect(() => { try { localStorage.setItem("aidler_auftraege", JSON.stringify(auftraege)); } catch {} }, [auftraege]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ kunde:"", service:"", datum:"", zeit:"", prio:"Normal", betrag:"" });
  const [errors, setErrors]     = useState({});
  const [touched, setTouched]   = useState({});
  const [search, setSearch]     = useState("");
  const [selStatus, setSelStatus] = useState("Alle");
  const [expandId, setExpandId] = useState(null);

  const setField  = (name,val)  => { setForm(f=>({...f,[name]:val})); if(touched[name]){ setErrors(validate({...form,[name]:val})); } };
  const touchField = (name)     => { setTouched(t=>({...t,[name]:true})); setErrors(validate(form)); };

  const submit = () => {
    const allTouched = { kunde:true, service:true, datum:true };
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) { toast("Bitte alle Pflichtfelder ausfüllen","error"); return; }
    const id = `A-2026-0${auftraege.length + 47}`;
    setAuftraege(a=>[{ ...form, id, status:"Geplant" }, ...a]);
    setForm({ kunde:"", service:"", datum:"", zeit:"", prio:"Normal", betrag:"" });
    setTouched({});
    setShowForm(false);
    toast(`Auftrag ${id} erstellt ✓`,"success");
  };

  const deleteAuftrag = (id) => {
    setAuftraege(a=>a.filter(x=>x.id!==id));
    toast("Auftrag gelöscht","warning");
  };

  const changeStatus = (id, status) => {
    setAuftraege(a=>a.map(x=>x.id===id?{...x,status}:x));
    toast(`Status auf "${status}" geändert`,"success");
  };

  const filtered = auftraege
    .filter(a=>selStatus==="Alle"||a.status===selStatus)
    .filter(a=>a.kunde.toLowerCase().includes(search.toLowerCase())||a.service.toLowerCase().includes(search.toLowerCase()));

  const counts = auftraege.reduce((acc,a)=>({ ...acc, [a.status]:(acc[a.status]||0)+1 }), {});

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>

      {/* HEADER */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>🔧 Aufträge</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>{auftraege.length} Aufträge gesamt</p>
        </div>
        <button onClick={()=>setShowForm(true)} style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, cursor:"pointer" }}>
          + Neuer Auftrag
        </button>
      </div>

      {/* STATUS FILTER TABS */}
      <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
        {["Alle","Geplant","Unterwegs","Abgeschlossen","Angebot"].map(s=>(
          <button key={s} onClick={()=>setSelStatus(s)} style={{ background:selStatus===s?"rgba(249,115,22,.15)":"rgba(255,255,255,.03)", color:selStatus===s?"#fb923c":"#64748b", border:selStatus===s?"1px solid rgba(249,115,22,.3)":"1px solid rgba(255,255,255,.06)", borderRadius:100, padding:"6px 14px", cursor:"pointer", fontWeight:600, fontSize:13 }}>
            {s} {s!=="Alle" && counts[s] ? <span style={{ background:selStatus===s?"rgba(249,115,22,.2)":"rgba(255,255,255,.08)", borderRadius:100, padding:"1px 6px", fontSize:11, marginLeft:4 }}>{counts[s]}</span> : null}
          </button>
        ))}
      </div>

      {/* SEARCH */}
      <div style={{ position:"relative", marginBottom:14 }}>
        <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:"#475569", fontSize:16 }}>🔍</span>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Kunde oder Leistung suchen…"
          style={{ width:"100%", background:"#0f172a", border:"1px solid #1e293b", borderRadius:10, padding:"11px 14px 11px 40px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }}/>
      </div>

      {/* NEW FORM */}
      {showForm && (
        <div style={{ background:"#0f172a", border:"1px solid #f97316", borderRadius:16, padding:24, marginBottom:18, animation:"fadeIn .2s ease" }}>
          <div style={{ fontWeight:800, fontSize:15, marginBottom:16, color:"#f97316" }}>Neuer Auftrag</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
            <Input label="Kunde" name="kunde" value={form.kunde} onChange={setField} onBlur={touchField} error={errors} touched={touched} required />
            <Input label="Leistung" name="service" value={form.service} onChange={setField} onBlur={touchField} error={errors} touched={touched} required />
            <Input label="Datum" name="datum" value={form.datum} onChange={setField} onBlur={touchField} error={errors} touched={touched} type="date" required />
            <Input label="Uhrzeit" name="zeit" value={form.zeit} onChange={setField} onBlur={touchField} error={errors} touched={touched} type="time" />
            <Input label="Betrag (€)" name="betrag" value={form.betrag} onChange={setField} onBlur={touchField} error={errors} touched={touched} />
            <div>
              <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>PRIORITÄT</label>
              <select value={form.prio} onChange={e=>setField("prio",e.target.value)} style={{ width:"100%", background:"#1e293b", border:"1px solid #334155", borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:14 }}>
                <option>Normal</option><option>Hoch</option>
              </select>
            </div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={submit} style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:10, padding:"11px 24px", fontWeight:700, cursor:"pointer" }}>Speichern</button>
            <button onClick={()=>{setShowForm(false);setTouched({});setErrors({});}} style={{ background:"transparent", color:"#64748b", border:"1px solid #334155", borderRadius:10, padding:"11px 24px", cursor:"pointer", fontWeight:600 }}>Abbrechen</button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:18, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid #1e293b", background:"rgba(255,255,255,.02)" }}>
              {["Nr.","Kunde","Leistung","Termin","Betrag","Prio","Status",""].map(h=>(
                <th key={h} style={{ padding:"11px 14px", textAlign:"left", fontSize:11, color:"#475569", fontWeight:700 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a,i)=>(
              <>
                <tr key={a.id}
                  style={{ borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", animation:`fadeIn ${.1+i*.04}s ease` }}
                  onClick={()=>setExpandId(expandId===a.id?null:a.id)}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(249,115,22,.03)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{ padding:"12px 14px", fontSize:12, color:"#f97316", fontWeight:700 }}>{a.id}</td>
                  <td style={{ padding:"12px 14px", fontWeight:700, fontSize:13 }}>{a.kunde}</td>
                  <td style={{ padding:"12px 14px", fontSize:13, color:"#94a3b8" }}>{a.service}</td>
                  <td style={{ padding:"12px 14px", fontSize:12, color:"#64748b" }}>{a.datum} {a.zeit}</td>
                  <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700, color:"#22c55e" }}>{a.betrag}</td>
                  <td style={{ padding:"12px 14px" }}>
                    <span style={{ background:(PRIO_COLORS[a.prio]||"#475569")+"22", color:PRIO_COLORS[a.prio]||"#475569", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{a.prio}</span>
                  </td>
                  <td style={{ padding:"12px 14px" }}>
                    <select value={a.status} onChange={e=>{e.stopPropagation();changeStatus(a.id,e.target.value);}}
                      onClick={e=>e.stopPropagation()}
                      style={{ background:(STATUS_COLORS[a.status]||"#64748b")+"22", color:STATUS_COLORS[a.status]||"#64748b", border:"none", borderRadius:6, padding:"3px 8px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
                      {Object.keys(STATUS_COLORS).map(s=><option key={s} style={{ background:"#0f172a" }}>{s}</option>)}
                    </select>
                  </td>
                  <td style={{ padding:"12px 14px" }}>
                    <button onClick={e=>{e.stopPropagation();deleteAuftrag(a.id);}} style={{ background:"rgba(239,68,68,.12)", color:"#ef4444", border:"none", borderRadius:6, padding:"4px 8px", cursor:"pointer", fontSize:12 }}>🗑</button>
                  </td>
                </tr>
                {expandId===a.id && (
                  <tr key={a.id+"exp"}>
                    <td colSpan={8} style={{ padding:"0 14px 14px", background:"rgba(249,115,22,.03)" }}>
                      <div style={{ background:"#1e293b", borderRadius:10, padding:"12px 16px", fontSize:13, color:"#94a3b8", display:"flex", gap:24, flexWrap:"wrap" }}>
                        <div><span style={{ color:"#475569", fontWeight:700 }}>Notiz: </span>{a.notiz||"—"}</div>
                        <div><span style={{ color:"#475569", fontWeight:700 }}>ID: </span>{a.id}</div>
                        <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
                          <button onClick={()=>toast("Rechnung erstellt ✓","success")} style={{ background:"rgba(34,197,94,.15)", color:"#22c55e", border:"none", borderRadius:7, padding:"6px 12px", cursor:"pointer", fontSize:12, fontWeight:700 }}>🧾 Rechnung</button>
                          <button onClick={()=>toast("Route geöffnet","info")} style={{ background:"rgba(99,102,241,.15)", color:"#a5b4fc", border:"none", borderRadius:7, padding:"6px 12px", cursor:"pointer", fontSize:12, fontWeight:700 }}>📍 Route</button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
        {filtered.length===0 && <div style={{ padding:40, textAlign:"center", color:"#475569" }}>Keine Aufträge gefunden.</div>}
      </div>
    </div>
  );
}
