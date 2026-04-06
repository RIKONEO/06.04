import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const LEISTUNGEN = [
  "Büroreinigung (regelmäßig)",
  "Haushaltsreinigung (einmalig)",
  "Haushaltsreinigung (regelmäßig)",
  "Fensterreinigung",
  "Grundreinigung / Tiefenreinigung",
  "Umzugsreinigung (Auszug)",
  "Treppenhausreinigung",
  "Baureinigung",
  "Winterdienst",
  "Mehrere Leistungen / Kombination",
];
const FREQUENZ = ["Einmalig","Wöchentlich","Alle 2 Wochen","Monatlich","Nach Absprache"];
const accent = "#38BDF8";
const accent2 = "#0369A1";
const grad = `linear-gradient(135deg,${accent},${accent2})`;

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"", vehicle_brand:"" });
  const [frequenz, setFrequenz] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async () => {
    setLoading(true);
    const notes = `Häufigkeit: ${frequenz}${form.vehicle_brand ? "\nObjekt: "+form.vehicle_brand : ""}${form.notes ? "\nHinweise: "+form.notes : ""}`;
    try { await Appointment.create({...form, notes, status:"Neu"}); setSubmitted(true); }
    catch { alert("Fehler."); }
    setLoading(false);
  };

  const inp = { width:"100%", background:"#071420", border:"1px solid #0d2030", borderRadius:8, padding:"12px 14px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:700, color:"#9ca3af", marginBottom:6, textTransform:"uppercase" };

  if (submitted) return (
    <div style={{ background:"#030b12", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Segoe UI',Arial,sans-serif" }}>
      <div style={{ textAlign:"center", maxWidth:400, padding:24 }}>
        <div style={{ fontSize:56, marginBottom:14 }}>✨</div>
        <h1 style={{ color:"#fff", fontSize:24, fontWeight:800, marginBottom:10 }}>Anfrage gesendet!</h1>
        <p style={{ color:"#9ca3af", lineHeight:1.6, marginBottom:20 }}>Wir melden uns innerhalb von <strong style={{ color:accent }}>24 Stunden</strong> mit einem Angebot bei Ihnen.</p>
        <button onClick={()=>navigate("/")} style={{ background:grad, color:"#fff", border:"none", borderRadius:8, padding:"12px 28px", fontWeight:700, cursor:"pointer" }}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{ background:"#030b12", minHeight:"100vh", fontFamily:"'Segoe UI',Arial,sans-serif", color:"#fff" }}>
      <div style={{ borderBottom:"1px solid #0d2030", padding:"16px 24px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", color:"#9ca3af", fontSize:18, cursor:"pointer" }}>←</button>
        <div><div style={{ fontWeight:700 }}>✨ Angebot anfragen</div><div style={{ fontSize:12, color:accent }}>Ahoi Reinigung · Flensburg</div></div>
        <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
          {[1,2,3].map(n=><div key={n} style={{ width:26, height:26, borderRadius:"50%", background:step>=n?grad:"#071420", border:`2px solid ${step>=n?accent:"#0d2030"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700 }}>{n}</div>)}
        </div>
      </div>

      <div style={{ maxWidth:500, margin:"0 auto", padding:"32px 24px" }}>
        {step===1 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Was brauchen Sie?</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
              {LEISTUNGEN.map(l=>(
                <button key={l} onClick={()=>set("service",l)} style={{ background:form.service===l?"rgba(56,189,248,0.15)":"#071420", border:`2px solid ${form.service===l?accent:"#0d2030"}`, borderRadius:8, padding:"12px 14px", color:form.service===l?"#bae6fd":"#d1d5db", fontSize:14, fontWeight:form.service===l?700:400, cursor:"pointer", textAlign:"left" }}>{l}</button>
              ))}
            </div>
            <div>
              <label style={lbl}>Wie häufig?</label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {FREQUENZ.map(f=>(
                  <button key={f} onClick={()=>setFrequenz(f)} style={{ background:frequenz===f?"rgba(56,189,248,0.15)":"#071420", border:`1px solid ${frequenz===f?accent:"#0d2030"}`, borderRadius:20, padding:"7px 14px", color:frequenz===f?"#bae6fd":"#9ca3af", fontSize:13, cursor:"pointer" }}>{f}</button>
                ))}
              </div>
            </div>
            <button onClick={()=>setStep(2)} disabled={!form.service||!frequenz} style={{ width:"100%", background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, fontSize:15, cursor:"pointer", marginTop:20, opacity:(!form.service||!frequenz)?0.4:1 }}>Weiter →</button>
          </div>
        )}
        {step===2 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Über das Objekt</h2>
            <div style={{ display:"grid", gap:14 }}>
              <div><label style={lbl}>Art & Größe des Objekts</label><input value={form.vehicle_brand} onChange={e=>set("vehicle_brand",e.target.value)} placeholder="z.B. Büro 200 m², Wohnung 3 Zimmer, Treppenhaus 3 Etagen" style={inp} /></div>
              <div><label style={lbl}>Wunschtermin (optional)</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
              <div><label style={lbl}>Besonderheiten / Hinweise</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Hund im Haushalt, Schlüsselübergabe nötig, spezielle Anforderungen, Parkplatz vorhanden..." style={{ ...inp, minHeight:80, resize:"vertical" }} /></div>
            </div>
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <button onClick={()=>setStep(1)} style={{ flex:1, background:"#071420", border:"1px solid #0d2030", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>Weiter →</button>
            </div>
          </div>
        )}
        {step===3 && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Ihre Kontaktdaten</h2>
            <div style={{ display:"grid", gap:14 }}>
              {[["customer_name","Ihr Name","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail","email"]].map(([k,ph,type])=>(
                <div key={k}><label style={lbl}>{ph}</label><input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inp} /></div>
              ))}
            </div>
            <div style={{ background:"#071420", border:"1px solid #0d2030", borderRadius:12, padding:18, margin:"18px 0" }}>
              <div style={{ color:accent, fontWeight:700, fontSize:13, marginBottom:10 }}>✨ Ihre Anfrage:</div>
              {[["Leistung", form.service], ["Häufigkeit", frequenz], ["Objekt", form.vehicle_brand], ["Wunschtermin", form.preferred_date||"flexibel"]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5 }}><span style={{ color:"#6b7280" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span></div>
              ))}
            </div>
            <div style={{ background:"rgba(56,189,248,0.08)", border:"1px solid rgba(56,189,248,0.2)", borderRadius:10, padding:14, marginBottom:14, fontSize:13, color:"#bae6fd" }}>
              📞 Wir rufen Sie innerhalb von 24 Stunden an und senden Ihnen ein individuelles Angebot.
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ flex:1, background:"#071420", border:"1px solid #0d2030", color:"#fff", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{ flex:2, background:grad, color:"#fff", border:"none", borderRadius:10, padding:14, fontWeight:700, cursor:"pointer", opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1 }}>
                {loading ? "Wird gesendet..." : "✨ Angebot anfragen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
