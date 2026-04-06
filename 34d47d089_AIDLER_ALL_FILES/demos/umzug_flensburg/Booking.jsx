
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";
const LEISTUNGEN = ["Privatumzug (komplett)","Firmenumzug","Nur Transport (selbst gepackt)","Einpackservice","Möbelmontage / -abbau","Entrümpelung","Einlagerung","Klaviertransport","Fernumzug"];
const WOHNUNGSGROESSEN = ["1-Zimmer / Studio","2-Zimmer","3-Zimmer","4-Zimmer","5+ Zimmer","Büro / Gewerbe"];
const accent = "#FB923C"; const accent2 = "#EA580C"; const grad = `linear-gradient(135deg,${accent},${accent2})`;
export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"09:00", customer_name:"", customer_phone:"", customer_email:"", notes:"", vehicle_brand:"", vehicle_model:"" });
  const [groesse, setGroesse] = useState("");
  const [extras, setExtras] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const toggleExtra = e => setExtras(p=>p.includes(e)?p.filter(x=>x!==e):[...p,e]);
  const submit = async () => {
    setLoading(true);
    const notes = `Größe: ${groesse}${extras.length?" | Extras: "+extras.join(", "):""}${form.notes?" | "+form.notes:""}`;
    try { await Appointment.create({...form, notes, status:"Neu"}); setSubmitted(true); }
    catch { alert("Fehler."); }
    setLoading(false);
  };
  const inp = { width:"100%", background:"#180800", border:"1px solid #2a1000", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };
  if (submitted) return (
    <div style={{ background:"#080300", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>🚛</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>Anfrage gesendet!</h1>
        <p style={{ color:"#9ca3af", lineHeight:1.6, marginBottom:20 }}>Wir melden uns innerhalb von <strong style={{ color:accent }}>24 Stunden</strong> mit einem konkreten Angebot.</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );
  return (
    <div style={{ background:"#080300", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #2a1000", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>🚛 Umzug anfragen</div><div style={{ fontSize:12, color:accent }}>Umzug Flensburg</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?grad:"#180800", border:`2px solid ${step>=n?accent:"#2a1000"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:step>=n?"#fff":"#fff" }}>{n}</div>)}
        </div>
      </div>
      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Was planen Sie?</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
              {LEISTUNGEN.map(l=>(
                <button key={l} onClick={()=>set("service",l)} style={{ background:form.service===l?"rgba(251,146,60,0.15)":"#180800", border:`2px solid ${form.service===l?accent:"#2a1000"}`, borderRadius:8, padding:"11px 14px", color:form.service===l?"#fed7aa":"#d1d5db", fontSize:14, fontWeight:form.service===l?700:400, cursor:"pointer", textAlign:"left" }}>{l}</button>
              ))}
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Wohnungsgröße</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {WOHNUNGSGROESSEN.map(g=><button key={g} onClick={()=>setGroesse(g)} style={{ background:groesse===g?"rgba(251,146,60,0.15)":"#180800", border:`1px solid ${groesse===g?accent:"#2a1000"}`, borderRadius:20, padding:"7px 14px", color:groesse===g?"#fed7aa":"#9ca3af", fontSize:12, cursor:"pointer" }}>{g}</button>)}
              </div>
            </div>
            <div style={{ marginBottom:14, marginTop:14 }}><label style={lbl}>Umzugsdatum (Wunsch)</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Extras gewünscht?</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {["Einpackservice","Möbelmontage","Kellereinlagerung","Sperrmüllentsorgung"].map(e=>(
                  <button key={e} onClick={()=>toggleExtra(e)} style={{ background:extras.includes(e)?"rgba(251,146,60,0.15)":"#180800", border:`1px solid ${extras.includes(e)?accent:"#2a1000"}`, borderRadius:20, padding:"7px 14px", color:extras.includes(e)?"#fed7aa":"#9ca3af", fontSize:12, cursor:"pointer" }}>{e}</button>
                ))}
              </div>
            </div>
            <button onClick={()=>setStep(2)} disabled={!form.service||!groesse} style={{ width:"100%", background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!form.service||!groesse)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Von wo nach wo?</h2>
            <div style={{ display:"grid", gap:14 }}>
              <div><label style={lbl}>Aktuelle Adresse (Von)</label><input value={form.vehicle_brand} onChange={e=>set("vehicle_brand",e.target.value)} placeholder="Straße, Hausnummer, Ort" style={inp} /></div>
              <div><label style={lbl}>Neue Adresse (Nach)</label><input value={form.vehicle_model} onChange={e=>set("vehicle_model",e.target.value)} placeholder="Straße, Hausnummer, Ort" style={inp} /></div>
              <div><label style={lbl}>Besonderheiten (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. 4. OG ohne Aufzug, schwere Möbel (Klavier, Safe), Parkplatz vorhanden..." style={{ ...inp, minHeight:80, resize:"vertical" }} /></div>
            </div>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#180800", border:"1px solid #2a1000", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>Weiter →</button>
            </div>
          </div>
        )}
        {step===3 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Kontaktdaten</h2>
            <div style={{ display:"grid", gap:14 }}>
              {[["customer_name","Ihr Name","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail","email"]].map(([k,ph,type])=>(
                <div key={k}><label style={lbl}>{ph}</label><input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inp} /></div>
              ))}
            </div>
            <div style={{ background:"#180800", border:"1px solid #2a1000", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>🚛 Ihre Anfrage:</div>
              {[["Leistung",form.service],["Größe",groesse],["Von",form.vehicle_brand],["Nach",form.vehicle_model],["Datum",form.preferred_date||"flexibel"]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span></div>
              ))}
              {extras.length>0 && <div style={{ fontSize:13, marginTop:6, color:"#fed7aa" }}>Extras: {extras.join(", ")}</div>}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#180800", border:"1px solid #2a1000", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading?"Wird gesendet...":"🚛 Angebot anfragen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
