
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const ANLIEGEN = [
  "Prophylaxe / Professionelle Zahnreinigung",
  "Schmerzen / Akutbehandlung",
  "Füllung / Karies",
  "Zahnbleaching / Aufhellung",
  "Implantat-Beratung",
  "Wurzelbehandlung",
  "Zahnersatz / Krone / Brücke",
  "Kinder-Untersuchung",
  "Invisalign / Schienenbehandlung",
  "Kontrolltermin / Checkup",
  "Sonstiges",
];
const VERSICHERUNG = ["Gesetzlich versichert (GKV)","Privat versichert (PKV)","Selbstzahler","Nicht sicher"];
const TIMES = ["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30"];
const accent = "#0EA5E9";
const accent2 = "#0284C7";
const grad = `linear-gradient(135deg,${accent},${accent2})`;

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"" });
  const [versicherung, setVersicherung] = useState("");
  const [neupatient, setNeupatient] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async () => {
    setLoading(true);
    const notes = `Versicherung: ${versicherung} | Neupatient: ${neupatient?"Ja":"Nein"}${form.notes ? " | Hinweise: "+form.notes : ""}`;
    try { await Appointment.create({...form, notes, status:"Neu"}); setSubmitted(true); }
    catch { alert("Fehler."); }
    setLoading(false);
  };

  const inp = { width:"100%", background:"#041d2c", border:"1px solid #0d2a38", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };

  if (submitted) return (
    <div style={{ background:"#020d14", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>🦷</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>Termin bestätigt!</h1>
        <div style={{ background:"#041d2c", border:"1px solid #0d2a38", borderRadius:12, padding:20, marginBottom:16 }}>
          {[["Anliegen", form.service], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time+" Uhr"], ["Name", form.customer_name]].filter(([,v])=>v).map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:14, marginBottom:8 }}>
              <span style={{ color:"#6b7280" }}>{k}</span><span style={{ color:"#fff", fontWeight:600 }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ color:"#9ca3af", fontSize:13, marginBottom:20 }}>Wir freuen uns auf Ihren Besuch! Bitte bringen Sie Ihre Versichertenkarte mit.</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{ background:"#020d14", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #0d2a38", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>🦷 Termin buchen</div><div style={{ fontSize:12, color:accent }}>Zahnarztpraxis Flensburg</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?grad:"#041d2c", border:`2px solid ${step>=n?accent:"#0d2a38"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700 }}>{n}</div>)}
        </div>
      </div>
      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Was ist Ihr Anliegen?</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
              {ANLIEGEN.map(a=>(
                <button key={a} onClick={()=>set("service",a)} style={{ background:form.service===a?"rgba(14,165,233,0.15)":"#041d2c", border:`2px solid ${form.service===a?accent:"#0d2a38"}`, borderRadius:8, padding:"11px 14px", color:form.service===a?"#bae6fd":"#d1d5db", fontSize:14, fontWeight:form.service===a?700:400, cursor:"pointer", textAlign:"left" }}>{a}</button>
              ))}
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Versicherung</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {VERSICHERUNG.map(v=><button key={v} onClick={()=>setVersicherung(v)} style={{ background:versicherung===v?"rgba(14,165,233,0.15)":"#041d2c", border:`1px solid ${versicherung===v?accent:"#0d2a38"}`, borderRadius:20, padding:"7px 14px", color:versicherung===v?"#bae6fd":"#9ca3af", fontSize:12, cursor:"pointer" }}>{v}</button>)}
              </div>
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Neupatient?</label>
              <div style={{ display:"flex", gap:8 }}>
                {[["Ja, Neupatient",true],["Nein, Bestandspatient",false]].map(([l,v])=>(
                  <button key={l} onClick={()=>setNeupatient(v)} style={{ flex:1, background:neupatient===v?"rgba(14,165,233,0.15)":"#041d2c", border:`2px solid ${neupatient===v?accent:"#0d2a38"}`, borderRadius:8, padding:"10px", color:neupatient===v?"#bae6fd":"#9ca3af", fontSize:13, cursor:"pointer" }}>{l}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Wunschdatum</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            {form.preferred_date && <div style={{ marginBottom:14 }}><label style={lbl}>Uhrzeit</label><div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>{TIMES.map(t=><button key={t} onClick={()=>set("preferred_time",t)} style={{ background:form.preferred_time===t?accent:"#041d2c", border:`1px solid ${form.preferred_time===t?accent:"#0d2a38"}`, borderRadius:6, padding:"7px 12px", color:form.preferred_time===t?"#020d14":"#fff", fontSize:12, cursor:"pointer" }}>{t}</button>)}</div></div>}
            <button onClick={()=>setStep(2)} disabled={!form.service||!versicherung||neupatient===null||!form.preferred_date||!form.preferred_time} style={{ width:"100%", background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!form.service||!versicherung||neupatient===null||!form.preferred_date||!form.preferred_time)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Hinweise</h2>
            <div><label style={lbl}>Weitere Hinweise (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Zahnarztphobie, spezifische Beschwerden, letzte Behandlung war..." style={{ ...inp, minHeight:90, resize:"vertical" }} /></div>
            {neupatient && <div style={{ background:"rgba(14,165,233,0.08)", border:"1px solid rgba(14,165,233,0.2)", borderRadius:10, padding:14, marginTop:14, fontSize:13, color:"#bae6fd" }}>
              Als Neupatient bitten wir Sie, 10 Minuten früher zu erscheinen, um Ihre Unterlagen auszufüllen.
            </div>}
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#041d2c", border:"1px solid #0d2a38", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>Weiter →</button>
            </div>
          </div>
        )}
        {step===3 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Ihre Daten</h2>
            <div style={{ display:"grid", gap:14 }}>
              {[["customer_name","Vor- und Nachname","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail","email"]].map(([k,ph,type])=>(
                <div key={k}><label style={lbl}>{ph}</label><input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inp} /></div>
              ))}
            </div>
            <div style={{ background:"#041d2c", border:"1px solid #0d2a38", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>🦷 Terminübersicht:</div>
              {[["Anliegen", form.service], ["Versicherung", versicherung], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span></div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#041d2c", border:"1px solid #0d2a38", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading ? "Wird gebucht..." : "🦷 Termin buchen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
