
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";
const LEISTUNGEN = ["Türöffnung (ausgesperrt)","Schloss austauschen","Schloss nachrüsten / Einbruchschutz","Autotür / Fahrzeug öffnen","Tresor öffnen","Briefkasten öffnen","Beratung Einbruchschutz","Sonstiges"];
const accent = "#A78BFA"; const accent2 = "#7C3AED"; const grad = `linear-gradient(135deg,${accent},${accent2})`;
export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"", vehicle_brand:"" });
  const [notfall, setNotfall] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = async () => {
    setLoading(true);
    const notes = `${notfall?"⚠️ NOTFALL | ":""}Adresse: ${form.vehicle_brand}${form.notes?" | "+form.notes:""}`;
    try { await Appointment.create({...form, notes, status:notfall?"Notfall":"Neu"}); setSubmitted(true); }
    catch { alert("Fehler."); }
    setLoading(false);
  };
  const inp = { width:"100%", background:"#0d0420", border:"1px solid #150830", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };
  if (submitted) return (
    <div style={{ background:"#040209", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>{notfall?"🚨":"🔑"}</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>{notfall?"Notfall gemeldet!":"Anfrage gesendet!"}</h1>
        <p style={{ color:"#9ca3af", lineHeight:1.6, marginBottom:20 }}>{notfall?"Wir kommen so schnell wie möglich!":"Wir melden uns innerhalb von 30 Minuten."}</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );
  return (
    <div style={{ background:"#040209", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #150830", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>🔑 Anfrage / Notfall</div><div style={{ fontSize:12, color:accent }}>Schlüsseldienst Flensburg</div></div>
      </div>
      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        <button onClick={()=>setNotfall(n=>!n)} style={{ width:"100%", background:notfall?"rgba(239,68,68,0.2)":"#0d0420", border:`2px solid ${notfall?"#ef4444":"#150830"}`, borderRadius:10, padding:"16px", color:notfall?"#fca5a5":"#9ca3af", fontSize:16, fontWeight:700, cursor:"pointer", marginBottom:20 }}>
          🚨 {notfall?"✓ NOTFALL — Soforteinsatz (ausgesperrt etc.)":"Notfall? Hier klicken — Soforteinsatz"}
        </button>
        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
          {LEISTUNGEN.map(l=>(
            <button key={l} onClick={()=>set("service",l)} style={{ background:form.service===l?"rgba(167,139,250,0.15)":"#0d0420", border:`2px solid ${form.service===l?accent:"#150830"}`, borderRadius:8, padding:"11px 14px", color:form.service===l?"#ddd6fe":"#d1d5db", fontSize:14, fontWeight:form.service===l?700:400, cursor:"pointer", textAlign:"left" }}>{l}</button>
          ))}
        </div>
        <div style={{ marginBottom:14 }}><label style={lbl}>Adresse (wo sind Sie?)</label><input value={form.vehicle_brand} onChange={e=>set("vehicle_brand",e.target.value)} placeholder="Straße, Hausnummer, Flensburg" style={inp} /></div>
        {!notfall && <div style={{ marginBottom:14 }}><label style={lbl}>Wunschtermin (optional)</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>}
        <div style={{ marginBottom:14 }}><label style={lbl}>Hinweise (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Marke des Schlosses, Etage, Zugänglichkeit..." style={{ ...inp, minHeight:60, resize:"vertical" }} /></div>
        <div style={{ marginBottom:14 }}><label style={lbl}>Ihr Name</label><input value={form.customer_name} onChange={e=>set("customer_name",e.target.value)} placeholder="Ihr Name" style={inp} /></div>
        <div style={{ marginBottom:14 }}><label style={lbl}>Telefonnummer</label><input type="tel" value={form.customer_phone} onChange={e=>set("customer_phone",e.target.value)} placeholder="Telefonnummer" style={inp} /></div>
        <button onClick={submit} disabled={!form.service||!form.customer_name||!form.customer_phone||!form.vehicle_brand||loading} style={{ width:"100%", background:notfall?"linear-gradient(135deg,#ef4444,#dc2626)":grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!form.service||!form.customer_name||!form.customer_phone||!form.vehicle_brand||loading)?0.4:1 }}>
          {loading?"Wird gesendet...":notfall?"🚨 Notfall melden — Soforteinsatz":"🔑 Anfrage senden"}
        </button>
      </div>
    </div>
  );
}
