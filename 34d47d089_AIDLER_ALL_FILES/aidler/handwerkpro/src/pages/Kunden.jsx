import { useState, useEffect } from "react";
import { useToast } from "../App";

const INIT = [
  { id:"K-001", name:"Weber, Hans",    tel:"0461 123456", email:"h.weber@example.de",   ort:"Flensburg", auftraege:8,  umsatz:"€2.340",  letzter:"06.04.2026", typ:"Privat",  rating:5 },
  { id:"K-002", name:"Müller GmbH",   tel:"04621 9876",  email:"info@mueller-gmbh.de",  ort:"Schleswig",  auftraege:24, umsatz:"€12.800", letzter:"06.04.2026", typ:"Gewerbe", rating:4 },
  { id:"K-003", name:"Schmidt, Anna", tel:"0461 654321", email:"a.schmidt@web.de",       ort:"Flensburg", auftraege:3,  umsatz:"€540",    letzter:"01.04.2026", typ:"Privat",  rating:5 },
  { id:"K-004", name:"Bäckerei Kruse",tel:"04641 1234",  email:"kruse@baeckerei.de",    ort:"Kappeln",    auftraege:12, umsatz:"€5.600",  letzter:"29.03.2026", typ:"Gewerbe", rating:4 },
  { id:"K-005", name:"Petersen, Karl",tel:"04631 5678",  email:"k.petersen@gmx.de",     ort:"Glücksburg", auftraege:5,  umsatz:"€980",    letzter:"15.03.2026", typ:"Privat",  rating:3 },
];

function validate(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Name ist erforderlich";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Ungültige E-Mail-Adresse";
  if (f.tel && !/^[\d\s\+\-\(\)]{6,}$/.test(f.tel)) e.tel = "Ungültige Telefonnummer";
  return e;
}

function Input({ label, name, value, onChange, onBlur, errors, touched, placeholder, type="text" }) {
  const err = touched?.[name] && errors?.[name];
  const ok  = touched?.[name] && !errors?.[name] && value;
  return (
    <div>
      <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>{label}</label>
      <div style={{ position:"relative" }}>
        <input type={type} value={value} placeholder={placeholder}
          onChange={e=>onChange(name,e.target.value)} onBlur={()=>onBlur(name)}
          style={{ width:"100%", background:"#1e293b", border:`1px solid ${err?"#ef4444":ok?"#22c55e":"#334155"}`, borderRadius:9, padding:"10px 32px 10px 12px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }}/>
        {ok  && <span style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", color:"#22c55e" }}>✓</span>}
        {err && <span style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", color:"#ef4444" }}>✕</span>}
      </div>
      {err && <div style={{ fontSize:11, color:"#ef4444", marginTop:3 }}>{errors[name]}</div>}
    </div>
  );
}

export default function Kunden() {
  const toast = useToast();
  const [kunden, setKunden] = useState(() => {
    try { const s = localStorage.getItem("aidler_kunden"); return s?JSON.parse(s):INIT; } catch { return INIT; }
  });
  useEffect(()=>{ try { localStorage.setItem("aidler_kunden",JSON.stringify(kunden)); } catch {} },[kunden]);

  const [search, setSearch]   = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm]         = useState({ name:"", tel:"", email:"", ort:"", typ:"Privat" });
  const [errors, setErrors]     = useState({});
  const [touched, setTouched]   = useState({});
  const [sortBy, setSortBy]     = useState("letzter");

  const setField   = (name,val) => { setForm(f=>({...f,[name]:val})); if(touched[name]) setErrors(validate({...form,[name]:val})); };
  const touchField = (name)     => { setTouched(t=>({...t,[name]:true})); setErrors(validate(form)); };

  const submit = () => {
    const allT = { name:true, email:true, tel:true };
    setTouched(allT);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) { toast("Bitte Fehler korrigieren","error"); return; }
    const nk = { ...form, id:`K-00${kunden.length+1}`, auftraege:0, umsatz:"€0", letzter:"—", rating:5 };
    setKunden(k=>[nk,...k]);
    setForm({ name:"", tel:"", email:"", ort:"", typ:"Privat" });
    setTouched({});
    setShowForm(false);
    toast(`Kunde ${form.name} angelegt ✓`,"success");
  };

  const deleteKunde = (id) => {
    setKunden(k=>k.filter(x=>x.id!==id));
    if (selected?.id===id) setSelected(null);
    toast("Kunde gelöscht","warning");
  };

  const sorted = [...kunden].sort((a,b)=>{
    if (sortBy==="umsatz") return parseInt(b.umsatz.replace(/\D/g,""))-parseInt(a.umsatz.replace(/\D/g,""));
    if (sortBy==="name") return a.name.localeCompare(b.name);
    return b.auftraege-a.auftraege;
  });
  const filtered = sorted.filter(k=>k.name.toLowerCase().includes(search.toLowerCase())||k.ort.toLowerCase().includes(search.toLowerCase()));

  const totalUmsatz = kunden.reduce((s,k)=>s+parseInt(k.umsatz.replace(/\D/g,"")),0);

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>👤 Kundenkartei</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>{kunden.length} Kunden · Gesamtumsatz: €{totalUmsatz.toLocaleString("de")}</p>
        </div>
        <button onClick={()=>setShowForm(true)} style={{ background:"#6366f1", color:"#fff", border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, cursor:"pointer" }}>
          + Neuer Kunde
        </button>
      </div>

      {/* SEARCH + SORT */}
      <div style={{ display:"flex", gap:10, marginBottom:14 }}>
        <div style={{ flex:1, position:"relative" }}>
          <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:"#475569" }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Name oder Ort suchen…"
            style={{ width:"100%", background:"#0f172a", border:"1px solid #1e293b", borderRadius:10, padding:"11px 14px 11px 40px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }}/>
        </div>
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:10, padding:"11px 14px", color:"#94a3b8", fontSize:13, outline:"none" }}>
          <option value="letzter">Sortieren: Zuletzt aktiv</option>
          <option value="umsatz">Sortieren: Umsatz</option>
          <option value="name">Sortieren: Name</option>
          <option value="auftraege">Sortieren: Aufträge</option>
        </select>
      </div>

      {/* NEW FORM */}
      {showForm && (
        <div style={{ background:"#0f172a", border:"1px solid #6366f1", borderRadius:16, padding:24, marginBottom:16, animation:"fadeIn .2s ease" }}>
          <div style={{ fontWeight:800, fontSize:15, marginBottom:16, color:"#a5b4fc" }}>Neuer Kunde</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
            <Input label="Name *" name="name" value={form.name} onChange={setField} onBlur={touchField} errors={errors} touched={touched} />
            <Input label="Telefon" name="tel" value={form.tel} onChange={setField} onBlur={touchField} errors={errors} touched={touched} placeholder="0461 123456" />
            <Input label="E-Mail" name="email" value={form.email} onChange={setField} onBlur={touchField} errors={errors} touched={touched} type="email" />
            <Input label="Ort" name="ort" value={form.ort} onChange={setField} onBlur={touchField} errors={errors} touched={touched} />
            <div>
              <label style={{ fontSize:11, color:"#64748b", fontWeight:700, display:"block", marginBottom:4 }}>TYP</label>
              <select value={form.typ} onChange={e=>setField("typ",e.target.value)} style={{ width:"100%", background:"#1e293b", border:"1px solid #334155", borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:14 }}>
                <option>Privat</option><option>Gewerbe</option>
              </select>
            </div>
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={submit} style={{ background:"#6366f1", color:"#fff", border:"none", borderRadius:10, padding:"11px 24px", fontWeight:700, cursor:"pointer" }}>Speichern</button>
            <button onClick={()=>{setShowForm(false);setTouched({});setErrors({});}} style={{ background:"transparent", color:"#64748b", border:"1px solid #334155", borderRadius:10, padding:"11px 24px", cursor:"pointer", fontWeight:600 }}>Abbrechen</button>
          </div>
        </div>
      )}

      {/* TABLE + PANEL */}
      <div style={{ display:"grid", gridTemplateColumns:selected?"1fr 320px":"1fr", gap:14 }}>
        <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:18, overflow:"hidden" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ borderBottom:"1px solid #1e293b", background:"rgba(255,255,255,.02)" }}>
                {["Kunde","Kontakt","Ort","Typ","★","Aufträge","Umsatz",""].map(h=>(
                  <th key={h} style={{ padding:"11px 14px", textAlign:"left", fontSize:11, color:"#475569", fontWeight:700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((k,i)=>(
                <tr key={k.id}
                  onClick={()=>setSelected(selected?.id===k.id?null:k)}
                  style={{ borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", background:selected?.id===k.id?"rgba(99,102,241,.06)":"transparent", animation:`fadeIn ${.1+i*.04}s ease` }}
                  onMouseEnter={e=>{ if(selected?.id!==k.id) e.currentTarget.style.background="rgba(255,255,255,.02)"; }}
                  onMouseLeave={e=>{ if(selected?.id!==k.id) e.currentTarget.style.background="transparent"; }}>
                  <td style={{ padding:"12px 14px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:32, height:32, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#a78bfa)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700 }}>{k.name[0]}</div>
                      <div style={{ fontWeight:700, fontSize:13 }}>{k.name}</div>
                    </div>
                  </td>
                  <td style={{ padding:"12px 14px" }}>
                    <div style={{ fontSize:12, color:"#94a3b8" }}>{k.tel}</div>
                    <div style={{ fontSize:11, color:"#64748b" }}>{k.email}</div>
                  </td>
                  <td style={{ padding:"12px 14px", fontSize:13, color:"#94a3b8" }}>{k.ort}</td>
                  <td style={{ padding:"12px 14px" }}>
                    <span style={{ background:k.typ==="Gewerbe"?"rgba(249,115,22,.15)":"rgba(99,102,241,.15)", color:k.typ==="Gewerbe"?"#f97316":"#a5b4fc", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{k.typ}</span>
                  </td>
                  <td style={{ padding:"12px 14px", color:"#f59e0b", fontSize:13 }}>{"★".repeat(k.rating||4)}</td>
                  <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700, color:"#94a3b8" }}>{k.auftraege}</td>
                  <td style={{ padding:"12px 14px", fontSize:13, fontWeight:700, color:"#22c55e" }}>{k.umsatz}</td>
                  <td style={{ padding:"12px 14px" }}>
                    <button onClick={e=>{e.stopPropagation();deleteKunde(k.id);}} style={{ background:"rgba(239,68,68,.12)", color:"#ef4444", border:"none", borderRadius:6, padding:"4px 8px", cursor:"pointer", fontSize:12 }}>🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length===0&&<div style={{ padding:40,textAlign:"center",color:"#475569" }}>Keine Kunden gefunden.</div>}
        </div>

        {/* DETAIL PANEL */}
        {selected && (
          <div style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:18, padding:22, animation:"fadeIn .2s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <div style={{ fontWeight:800, fontSize:14 }}>Kundenprofil</div>
              <button onClick={()=>setSelected(null)} style={{ background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:20 }}>×</button>
            </div>
            <div style={{ width:54, height:54, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#a78bfa)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:900, marginBottom:12 }}>{selected.name[0]}</div>
            <div style={{ fontWeight:900, fontSize:18, marginBottom:3 }}>{selected.name}</div>
            <div style={{ fontSize:12, color:selected.typ==="Gewerbe"?"#f97316":"#a5b4fc", fontWeight:700, marginBottom:6 }}>{selected.typ}</div>
            <div style={{ color:"#f59e0b", fontSize:14, marginBottom:16 }}>{"★".repeat(selected.rating||4)}</div>
            {[["📞",selected.tel],["✉️",selected.email],["📍",selected.ort],["📅",`Letzter Kontakt: ${selected.letzter}`]].map(([icon,val])=>(
              <div key={val} style={{ display:"flex", gap:10, marginBottom:8, fontSize:13, color:"#94a3b8" }}>
                <span style={{ flexShrink:0 }}>{icon}</span><span>{val}</span>
              </div>
            ))}
            <div style={{ borderTop:"1px solid #1e293b", marginTop:14, paddingTop:14 }}>
              {[["Aufträge gesamt",selected.auftraege],["Gesamtumsatz",selected.umsatz]].map(([l,v])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                  <span style={{ fontSize:13, color:"#64748b" }}>{l}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:"#e2e8f0" }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginTop:14 }}>
              <button onClick={()=>toast(`Neuer Auftrag für ${selected.name} gestartet`,"success")} style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:10, padding:"10px", fontWeight:700, cursor:"pointer", fontSize:13 }}>+ Neuer Auftrag</button>
              <button onClick={()=>toast("E-Mail geöffnet","info")} style={{ background:"rgba(99,102,241,.15)", color:"#a5b4fc", border:"1px solid rgba(99,102,241,.3)", borderRadius:10, padding:"10px", fontWeight:600, cursor:"pointer", fontSize:13 }}>✉️ E-Mail schreiben</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
