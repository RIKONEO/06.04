import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const SERVICES = [
  "Wimpernverlängerung Klassisch (60 €)",
  "Wimpernverlängerung Volume (80 €)",
  "Mega Volume / Russian Volume (100 €)",
  "Refill Klassisch (35 €)",
  "Refill Volume (50 €)",
  "Lash Lifting & Tinting (65 €)",
  "Browlamination (50 €)",
  "Brow Henna (35 €)",
];
const TIMES = ["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","13:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00"];
const accent = "#C084FC";
const accent2 = "#7C3AED";

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async () => {
    setLoading(true);
    try { await Appointment.create({...form, status:"Neu"}); setSubmitted(true); }
    catch { alert("Fehler beim Buchen."); }
    setLoading(false);
  };

  const inp = { width:"100%", background:"#0f0520", border:"1px solid #1a0f2e", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };

  if (submitted) return (
    <div style={{ background:"#06030d", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:60, marginBottom:16 }}>✨</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>Termin bestätigt!</h1>
        <div style={{ background:"#0f0520", border:"1px solid #1a0f2e", borderRadius:12, padding:20, marginBottom:16, textAlign:"left" }}>
          {[["Behandlung", form.service?.split("(")[0]?.trim()], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time+" Uhr"], ["Name", form.customer_name]].filter(([,v])=>v).map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:14, marginBottom:8 }}>
              <span style={{ color:"#6b7280" }}>{k}</span><span style={{ color:"#fff", fontWeight:600 }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ color:"#9ca3af", fontSize:13, marginBottom:20 }}>Ich freue mich auf dich! Bei Fragen melde ich mich. — Natalja</p>
        <button onClick={()=>navigate("/")} style={{ background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{ background:"#06030d", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #1a0f2e", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>👁️ Termin buchen</div><div style={{ fontSize:12, color:accent }}>Wimpern Ekstase by Natalja Fomin</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?`linear-gradient(135deg,${accent},${accent2})`:"#0f0520", border:`2px solid ${step>=n?accent:"#1a0f2e"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#fff" }}>{n}</div>)}
        </div>
      </div>

      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Welche Behandlung?</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
              {SERVICES.map(s=>(
                <button key={s} onClick={()=>set("service",s)} style={{ background:form.service===s?"rgba(192,132,252,0.15)":"#0f0520", border:`2px solid ${form.service===s?accent:"#1a0f2e"}`, borderRadius:10, padding:"12px 16px", color:form.service===s?"#e9d5ff":"#d1d5db", fontSize:14, fontWeight:form.service===s?700:400, cursor:"pointer", textAlign:"left", display:"flex", justifyContent:"space-between" }}>
                  <span>{s.split("(")[0].trim()}</span>
                  {s.includes("(") && <span style={{ color:form.service===s?accent:"#6b7280", fontSize:13 }}>({s.split("(")[1]}</span>}
                </button>
              ))}
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Wunschdatum</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            {form.preferred_date && <div style={{ marginBottom:14 }}><label style={lbl}>Uhrzeit</label><div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>{TIMES.map(t=><button key={t} onClick={()=>set("preferred_time",t)} style={{ background:form.preferred_time===t?accent:"#0f0520", border:`1px solid ${form.preferred_time===t?accent:"#1a0f2e"}`, borderRadius:6, padding:"7px 12px", color:"#fff", fontSize:12, cursor:"pointer" }}>{t}</button>)}</div></div>}
            <button onClick={()=>setStep(2)} disabled={!form.service||!form.preferred_date||!form.preferred_time} style={{ width:"100%", background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!form.service||!form.preferred_date||!form.preferred_time)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Hinweise</h2>
            <div style={{ background:"#0f0520", border:"1px solid #1a0f2e", borderRadius:12, padding:18, marginBottom:16, fontSize:14, color:"#9ca3af", lineHeight:1.6 }}>
              💜 Bitte <strong style={{ color:"#e9d5ff" }}>kein Mascara</strong> am Termintag. Bei Kontaktlinsen bitte vorher abnehmen. Refill nur wenn Eigenwimpern noch gut erhalten.
            </div>
            <div><label style={lbl}>Besonderer Wunsch (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Allergien, gewünschte Länge/Krümmung, letzter Termin war vor X Wochen..." style={{ ...inp, minHeight:80, resize:"vertical" }} /></div>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#0f0520", border:"1px solid #1a0f2e", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{ flex:2, background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>Weiter →</button>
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
            <div style={{ background:"#0f0520", border:"1px solid #1a0f2e", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>👁️ Dein Termin:</div>
              {[["Behandlung", form.service?.split("(")[0]?.trim()], ["Datum", form.preferred_date], ["Uhrzeit", form.preferred_time+" Uhr"]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:700 }}>{v}</span></div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#0f0520", border:"1px solid #1a0f2e", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:`linear-gradient(135deg,${accent},${accent2})`, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading ? "Wird gebucht..." : "👁️ Termin buchen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
