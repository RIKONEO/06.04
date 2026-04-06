
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";
const ANLAESSE = ["Normaler Tisch","Geburtstag 🎂","Jubiläum 💍","Geschäftsessen","Familienfeier","Junggesellenabschied","Date / Romantisch","Sonstiges"];
const TIMES = ["11:00","11:30","12:00","12:30","13:00","13:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"];
const PERSONEN = ["1–2","3–4","5–6","7–10","11–20","20+"];
const accent = "#F87171"; const accent2 = "#DC2626"; const grad = `linear-gradient(135deg,${accent},${accent2})`;
export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"" });
  const [personen, setPersonen] = useState("");
  const [anlass, setAnlass] = useState("Normaler Tisch");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = async () => {
    setLoading(true);
    const service = `Tisch für ${personen} Personen — ${anlass}`;
    const notes = form.notes || "";
    try { await Appointment.create({...form, service, notes, status:"Neu"}); setSubmitted(true); }
    catch { alert("Fehler."); }
    setLoading(false);
  };
  const inp = { width:"100%", background:"#1a0505", border:"1px solid #2a0808", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };
  if (submitted) return (
    <div style={{ background:"#080201", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>🍽️</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>Tisch reserviert!</h1>
        <div style={{ background:"#1a0505", border:"1px solid #2a0808", borderRadius:12, padding:20, marginBottom:16 }}>
          {[["Personen",personen],["Anlass",anlass],["Datum",form.preferred_date],["Uhrzeit",form.preferred_time+" Uhr"],["Name",form.customer_name]].filter(([,v])=>v).map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:14, marginBottom:8 }}>
              <span style={{ color:"#6b7280" }}>{k}</span><span style={{ color:"#fff", fontWeight:600 }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ color:"#9ca3af", fontSize:13, marginBottom:20 }}>Wir freuen uns auf Sie! Bei Änderungen bitte kurz anrufen.</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );
  return (
    <div style={{ background:"#080201", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #2a0808", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>🍽️ Tisch reservieren</div><div style={{ fontSize:12, color:accent }}>Restaurant Flensburg</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?grad:"#1a0505", border:`2px solid ${step>=n?accent:"#2a0808"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700 }}>{n}</div>)}
        </div>
      </div>
      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Wie viele Personen?</h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:20 }}>
              {PERSONEN.map(p=>(
                <button key={p} onClick={()=>setPersonen(p)} style={{ background:personen===p?"rgba(248,113,113,0.15)":"#1a0505", border:`2px solid ${personen===p?accent:"#2a0808"}`, borderRadius:8, padding:"14px 8px", color:personen===p?"#fecaca":"#d1d5db", fontSize:16, fontWeight:700, cursor:"pointer" }}>{p}<div style={{ fontSize:11, fontWeight:400, color:"#9ca3af" }}>Personen</div></button>
              ))}
            </div>
            <div style={{ marginBottom:16 }}><label style={lbl}>Anlass</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {ANLAESSE.map(a=><button key={a} onClick={()=>setAnlass(a)} style={{ background:anlass===a?"rgba(248,113,113,0.15)":"#1a0505", border:`1px solid ${anlass===a?accent:"#2a0808"}`, borderRadius:20, padding:"7px 14px", color:anlass===a?"#fecaca":"#9ca3af", fontSize:12, cursor:"pointer" }}>{a}</button>)}
              </div>
            </div>
            <div style={{ marginBottom:14 }}><label style={lbl}>Datum</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            {form.preferred_date && <div style={{ marginBottom:14 }}><label style={lbl}>Uhrzeit</label><div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>{TIMES.map(t=><button key={t} onClick={()=>set("preferred_time",t)} style={{ background:form.preferred_time===t?accent:"#1a0505", border:`1px solid ${form.preferred_time===t?accent:"#2a0808"}`, borderRadius:6, padding:"7px 12px", color:"#fff", fontSize:12, cursor:"pointer" }}>{t}</button>)}</div></div>}
            <button onClick={()=>setStep(2)} disabled={!personen||!form.preferred_date||!form.preferred_time} style={{ width:"100%", background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:(!personen||!form.preferred_date||!form.preferred_time)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Besondere Wünsche?</h2>
            <div><label style={lbl}>Hinweise (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Allergien (glutenfrei, laktosefrei), Hochstuhl für Kind, fensterliegender Tisch, Geburtstagstorte..." style={{ ...inp, minHeight:100, resize:"vertical" }} /></div>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#1a0505", border:"1px solid #2a0808", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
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
            <div style={{ background:"#1a0505", border:"1px solid #2a0808", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>🍽️ Ihre Reservierung:</div>
              {[["Personen",personen],["Anlass",anlass],["Datum",form.preferred_date],["Uhrzeit",form.preferred_time+" Uhr"]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span></div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#1a0505", border:"1px solid #2a0808", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading?"Wird gebucht...":"🍽️ Tisch reservieren"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
