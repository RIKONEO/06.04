import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const TIERARTEN = ["Hund 🐕","Katze 🐈","Kleintier / Nager 🐹","Vogel 🐦","Kaninchen 🐇","Sonstiges"];
const ANLIEGEN = [
  "Vorsorgeuntersuchung / Check-up",
  "Impfung",
  "Kastration / Sterilisation",
  "Zahnbehandlung",
  "Blutuntersuchung",
  "Chip & Registrierung",
  "Parasitenschutz (Floh, Zecke, Wurm)",
  "Krankheit / Beschwerden",
  "Wunde / Verletzung",
  "Nachsorgetermin",
  "Beratung",
];
const TIMES = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30"];
const accent = "#34D399";
const accent2 = "#059669";
const grad = `linear-gradient(135deg,${accent},${accent2})`;

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"", vehicle_brand:"", vehicle_model:"" });
  const [tierart, setTierart] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async () => {
    setLoading(true);
    const notes = `Tier: ${tierart}${form.vehicle_brand ? " | Name: "+form.vehicle_brand : ""}${form.vehicle_model ? " | Alter/Rasse: "+form.vehicle_model : ""}${form.notes ? "\nHinweise: "+form.notes : ""}`;
    try { await Appointment.create({...form, notes, status:"Neu"}); setSubmitted(true); }
    catch { alert("Fehler beim Buchen."); }
    setLoading(false);
  };

  const inp = { width:"100%", background:"#071a0f", border:"1px solid #0d2a18", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };

  if (submitted) return (
    <div style={{ background:"#030d07", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>🐾</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>Termin gebucht!</h1>
        <div style={{ background:"#071a0f", border:"1px solid #0d2a18", borderRadius:12, padding:20, marginBottom:16 }}>
          {[["Anliegen", form.service], ["Tier", tierart], ["Name", form.vehicle_brand], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time+" Uhr"]].filter(([,v])=>v).map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:14, marginBottom:8 }}>
              <span style={{ color:"#6b7280" }}>{k}</span><span style={{ color:"#fff", fontWeight:600 }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ color:"#9ca3af", fontSize:13, marginBottom:20 }}>Wir freuen uns auf Sie und Ihr Tier! Kirchenallee 1, Flensburg-Weiche.</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#000", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{ background:"#030d07", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #0d2a18", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>🐾 Termin buchen</div><div style={{ fontSize:12, color:accent }}>Kleintierpraxis Weiche · Kirchenallee 1</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?grad:"#071a0f", border:`2px solid ${step>=n?accent:"#0d2a18"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:step>=n?"#000":"#fff" }}>{n}</div>)}
        </div>
      </div>

      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Warum kommen Sie?</h2>
            <div style={{ marginBottom:20 }}>
              <label style={lbl}>Tierart</label>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                {TIERARTEN.map(t=>(
                  <button key={t} onClick={()=>setTierart(t)} style={{ background:tierart===t?"rgba(52,211,153,0.15)":"#071a0f", border:`2px solid ${tierart===t?accent:"#0d2a18"}`, borderRadius:8, padding:"10px 12px", color:tierart===t?"#a7f3d0":"#d1d5db", fontSize:13, cursor:"pointer" }}>{t}</button>
                ))}
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:18 }}>
              <label style={lbl}>Anliegen</label>
              {ANLIEGEN.map(a=>(
                <button key={a} onClick={()=>set("service",a)} style={{ background:form.service===a?"rgba(52,211,153,0.15)":"#071a0f", border:`2px solid ${form.service===a?accent:"#0d2a18"}`, borderRadius:8, padding:"11px 14px", color:form.service===a?"#a7f3d0":"#d1d5db", fontSize:14, fontWeight:form.service===a?700:400, cursor:"pointer", textAlign:"left" }}>{a}</button>
              ))}
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Wunschdatum</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            {form.preferred_date && <div style={{ marginBottom:14 }}><label style={lbl}>Uhrzeit</label><div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>{TIMES.map(t=><button key={t} onClick={()=>set("preferred_time",t)} style={{ background:form.preferred_time===t?accent:"#071a0f", border:`1px solid ${form.preferred_time===t?accent:"#0d2a18"}`, borderRadius:6, padding:"7px 12px", color:form.preferred_time===t?"#000":"#fff", fontSize:12, cursor:"pointer" }}>{t}</button>)}</div></div>}
            <button onClick={()=>setStep(2)} disabled={!form.service||!form.preferred_date||!form.preferred_time||!tierart} style={{ width:"100%", background:grad, color:"#000", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!form.service||!form.preferred_date||!form.preferred_time||!tierart)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Über Ihr Tier</h2>
            <div style={{ display:"grid", gap:14 }}>
              <div><label style={lbl}>Name des Tieres</label><input value={form.vehicle_brand} onChange={e=>set("vehicle_brand",e.target.value)} placeholder="z.B. Max, Luna, Balu..." style={inp} /></div>
              <div><label style={lbl}>Rasse & ungefähres Alter</label><input value={form.vehicle_model} onChange={e=>set("vehicle_model",e.target.value)} placeholder="z.B. Labrador, 3 Jahre" style={inp} /></div>
              <div><label style={lbl}>Symptome / Hinweise (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. frisst weniger seit 2 Tagen, humpelt, letzte Impfung 2023..." style={{ ...inp, minHeight:80, resize:"vertical" }} /></div>
            </div>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#071a0f", border:"1px solid #0d2a18", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{ flex:2, background:grad, color:"#000", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>Weiter →</button>
            </div>
          </div>
        )}
        {step===3 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Ihre Kontaktdaten</h2>
            <div style={{ display:"grid", gap:14 }}>
              {[["customer_name","Ihr Name","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail (optional)","email"]].map(([k,ph,type])=>(
                <div key={k}><label style={lbl}>{ph}</label><input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inp} /></div>
              ))}
            </div>
            <div style={{ background:"#071a0f", border:"1px solid #0d2a18", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>🐾 Terminübersicht:</div>
              {[["Tierart", tierart], ["Tier", form.vehicle_brand], ["Anliegen", form.service], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span></div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#071a0f", border:"1px solid #0d2a18", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:grad, color:"#000", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading ? "Wird gebucht..." : "🐾 Termin buchen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
