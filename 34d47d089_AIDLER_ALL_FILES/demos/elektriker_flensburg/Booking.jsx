
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const LEISTUNGEN = [
  "Elektroinstallation (Steckdosen, Leitungen)",
  "Smarthome Installation",
  "Photovoltaik / Solaranlage",
  "E-Auto Wallbox / Ladestation",
  "Beleuchtung / LED Umbau",
  "Sicherheitstechnik / Alarmanlage",
  "Zählerkasten / Unterverteilung",
  "Notfallservice (Kurzschluss, Ausfall)",
  "Sonstiges / Beratung",
];
const IMMOBILIEN = ["Einfamilienhaus","Mehrfamilienhaus","Wohnung","Gewerbeobjekt","Neubau","Sonstiges"];
const accent = "#FBBF24"; const accent2 = "#F59E0B"; const grad = `linear-gradient(135deg,${accent},${accent2})`;

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"10:00", customer_name:"", customer_phone:"", customer_email:"", notes:"", vehicle_brand:"" });
  const [immobilie, setImmobilie] = useState("");
  const [notfall, setNotfall] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async () => {
    setLoading(true);
    const notes = `Objekt: ${immobilie}${notfall?" | ⚠️ NOTFALL":""}${form.vehicle_brand ? " | Adresse: "+form.vehicle_brand : ""}${form.notes ? " | "+form.notes : ""}`;
    try { await Appointment.create({...form, notes, status:notfall?"Notfall":"Neu"}); setSubmitted(true); }
    catch { alert("Fehler."); }
    setLoading(false);
  };

  const inp = { width:"100%", background:"#160e00", border:"1px solid #201800", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };

  if (submitted) return (
    <div style={{ background:"#080600", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>{notfall?"🚨":"⚡"}</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>{notfall?"Notfall gemeldet!":"Anfrage gesendet!"}</h1>
        <p style={{ color:"#9ca3af", lineHeight:1.6, marginBottom:20 }}>{notfall?"Wir melden uns schnellstmöglich bei Ihnen!":"Wir melden uns innerhalb von 24 Stunden mit einem Kostenvoranschlag."}</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#000", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{ background:"#080600", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #201800", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>⚡ Anfrage senden</div><div style={{ fontSize:12, color:accent }}>Elektriker Flensburg</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?grad:"#160e00", border:`2px solid ${step>=n?accent:"#201800"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:step>=n?"#000":"#fff" }}>{n}</div>)}
        </div>
      </div>
      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <button onClick={()=>setNotfall(n=>!n)} style={{ width:"100%", background:notfall?"rgba(239,68,68,0.2)":"#160e00", border:`2px solid ${notfall?"#ef4444":"#201800"}`, borderRadius:10, padding:"14px", color:notfall?"#fca5a5":"#9ca3af", fontSize:15, fontWeight:700, cursor:"pointer", marginBottom:16 }}>
              🚨 {notfall?"✓ NOTFALL-Anfrage (Soforteinsatz)":"Notfall? Hier klicken (Soforteinsatz)"}
            </button>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Was benötigen Sie?</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
              {LEISTUNGEN.map(l=>(
                <button key={l} onClick={()=>set("service",l)} style={{ background:form.service===l?"rgba(251,191,36,0.15)":"#160e00", border:`2px solid ${form.service===l?accent:"#201800"}`, borderRadius:8, padding:"11px 14px", color:form.service===l?"#fde68a":"#d1d5db", fontSize:14, fontWeight:form.service===l?700:400, cursor:"pointer", textAlign:"left" }}>{l}</button>
              ))}
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Art des Objekts</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {IMMOBILIEN.map(i=><button key={i} onClick={()=>setImmobilie(i)} style={{ background:immobilie===i?"rgba(251,191,36,0.15)":"#160e00", border:`1px solid ${immobilie===i?accent:"#201800"}`, borderRadius:20, padding:"7px 14px", color:immobilie===i?"#fde68a":"#9ca3af", fontSize:12, cursor:"pointer" }}>{i}</button>)}
              </div>
            </div>
            {!notfall && <div style={{ marginBottom:14 }}><label style={lbl}>Wunschtermin (optional)</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>}
            <button onClick={()=>setStep(2)} disabled={!form.service||!immobilie} style={{ width:"100%", background:grad, color:"#000", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!form.service||!immobilie)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Über das Projekt</h2>
            <div style={{ display:"grid", gap:14 }}>
              <div><label style={lbl}>Adresse des Objekts</label><input value={form.vehicle_brand} onChange={e=>set("vehicle_brand",e.target.value)} placeholder="Straße, Hausnummer, Flensburg" style={inp} /></div>
              <div><label style={lbl}>Projektbeschreibung / Details</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Ich brauche 5 neue Steckdosen im Wohnzimmer, alte Leitungen aus den 70ern, bitte Kostenvoranschlag..." style={{ ...inp, minHeight:90, resize:"vertical" }} /></div>
            </div>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#160e00", border:"1px solid #201800", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{ flex:2, background:grad, color:"#000", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>Weiter →</button>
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
            <div style={{ background:"#160e00", border:"1px solid #201800", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>⚡ Ihre Anfrage:</div>
              {[["Leistung", form.service], ["Objekt", immobilie], ["Adresse", form.vehicle_brand], ["Wunschtermin", form.preferred_date||"flexibel"]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span></div>
              ))}
              {notfall && <div style={{ color:"#fca5a5", fontWeight:700, marginTop:8 }}>🚨 NOTFALL — Soforteinsatz erbeten</div>}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#160e00", border:"1px solid #201800", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:notfall?"linear-gradient(135deg,#ef4444,#dc2626)":grad, color:"#000", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading ? "Wird gesendet..." : notfall ? "🚨 Notfall melden" : "⚡ Anfrage senden"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
