import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const SERVICES = [
  "Shellac / Gel-Lack (35 €)",
  "Gel-Nägel Neumodellage (55 €)",
  "Gel-Nägel Auffüllen (45 €)",
  "Acryl Neumodellage (60 €)",
  "French Variationen (ab 40 €)",
  "Maniküre Classic (25 €)",
  "Nageldesign / Nail Art (ab +10 €)",
  "Abnahme (15 €)",
];
const TIMES = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30"];
const accent = "#F472B6";
const accent2 = "#BE185D";

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"" });
  const [extras, setExtras] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const toggleExtra = (e) => setExtras(prev => prev.includes(e) ? prev.filter(x=>x!==e) : [...prev, e]);

  const submit = async () => {
    setLoading(true);
    const notes = [extras.length?`Extras: ${extras.join(", ")}`:"", form.notes].filter(Boolean).join("\n");
    try { await Appointment.create({...form, notes, status:"Neu"}); setSubmitted(true); }
    catch { alert("Fehler beim Buchen."); }
    setLoading(false);
  };

  const inp = { width:"100%", background:"#120510", border:"1px solid #200a1a", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };
  const grad = `linear-gradient(135deg,${accent},${accent2})`;

  if (submitted) return (
    <div style={{ background:"#080509", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>💅</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>Termin gebucht!</h1>
        <div style={{ background:"#120510", border:"1px solid #200a1a", borderRadius:12, padding:20, marginBottom:16 }}>
          {[["Leistung", form.service?.split("(")[0]?.trim()], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time+" Uhr"], ["Name", form.customer_name]].filter(([,v])=>v).map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:14, marginBottom:8 }}>
              <span style={{ color:"#6b7280" }}>{k}</span><span style={{ color:"#fff", fontWeight:600 }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ color:"#9ca3af", fontSize:13, marginBottom:20 }}>Wir freuen uns auf dich! Friesische Str. 60, Flensburg.</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{ background:"#080509", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #200a1a", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:800, letterSpacing:0.5 }}>💅 Termin buchen</div><div style={{ fontSize:12, color:accent }}>renailssance · Friesische Str. 60 · Flensburg</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?grad:"#120510", border:`2px solid ${step>=n?accent:"#200a1a"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700 }}>{n}</div>)}
        </div>
      </div>

      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Was soll es sein?</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
              {SERVICES.map(s=>(
                <button key={s} onClick={()=>set("service",s)} style={{ background:form.service===s?"rgba(244,114,182,0.15)":"#120510", border:`2px solid ${form.service===s?accent:"#200a1a"}`, borderRadius:10, padding:"12px 16px", color:form.service===s?"#fbcfe8":"#d1d5db", fontSize:14, fontWeight:form.service===s?700:400, cursor:"pointer", textAlign:"left", display:"flex", justifyContent:"space-between" }}>
                  <span>{s.split("(")[0].trim()}</span>
                  {s.includes("(") && <span style={{ color:form.service===s?accent:"#6b7280", fontSize:13 }}>({s.split("(")[1]}</span>}
                </button>
              ))}
            </div>
            <div style={{ marginBottom:8 }}><label style={lbl}>Extras gewünscht?</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {["Nail Art / Steine","Chrome Pulver","Folien","3D Design"].map(e=>(
                  <button key={e} onClick={()=>toggleExtra(e)} style={{ background:extras.includes(e)?"rgba(244,114,182,0.15)":"#120510", border:`1px solid ${extras.includes(e)?accent:"#200a1a"}`, borderRadius:20, padding:"6px 14px", color:extras.includes(e)?"#fbcfe8":"#9ca3af", fontSize:12, cursor:"pointer" }}>{e}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:14, marginTop:16 }}><label style={lbl}>Wunschdatum</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            {form.preferred_date && <div style={{ marginBottom:14 }}><label style={lbl}>Uhrzeit</label><div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>{TIMES.map(t=><button key={t} onClick={()=>set("preferred_time",t)} style={{ background:form.preferred_time===t?accent:"#120510", border:`1px solid ${form.preferred_time===t?accent:"#200a1a"}`, borderRadius:6, padding:"7px 12px", color:"#fff", fontSize:12, cursor:"pointer" }}>{t}</button>)}</div></div>}
            <button onClick={()=>setStep(2)} disabled={!form.service||!form.preferred_date||!form.preferred_time} style={{ width:"100%", background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!form.service||!form.preferred_date||!form.preferred_time)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Inspiration / Wunsch</h2>
            <div><label style={lbl}>Beschreibe deinen Wunsch (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Nude Töne, Glitzer, French, Referenzfoto-Beschreibung, Länge..." style={{ ...inp, minHeight:90, resize:"vertical" }} /></div>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#120510", border:"1px solid #200a1a", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>Weiter →</button>
            </div>
          </div>
        )}
        {step===3 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Deine Daten</h2>
            <div style={{ display:"grid", gap:14 }}>
              {[["customer_name","Dein Name","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail (optional)","email"]].map(([k,ph,type])=>(
                <div key={k}><label style={lbl}>{ph}</label><input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inp} /></div>
              ))}
            </div>
            <div style={{ background:"#120510", border:"1px solid #200a1a", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>💅 Terminübersicht:</div>
              {[["Leistung", form.service?.split("(")[0]?.trim()], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time], ["Extras", extras.join(", ")||"keine"]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span></div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#120510", border:"1px solid #200a1a", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading ? "Wird gebucht..." : "💅 Termin buchen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
