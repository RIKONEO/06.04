import { useState } from "react";
const services = ["Einkommensteuererklärung","Umsatzsteuervoranmeldung","Jahresabschluss","Buchhaltung","Unternehmensgründung","Erstberatung (kostenlos)"];
const slots = { "Mo 07. Apr": ["09:00","10:30","12:00","14:00"], "Di 08. Apr": ["10:00","11:30","14:30"], "Mi 09. Apr": ["09:30","11:00","15:00"], "Do 10. Apr": ["09:00","13:00","16:00"] };
export default function Booking({ onBack }) {
  const [service, setService] = useState("");
  const [day, setDay] = useState(""); const [time, setTime] = useState("");
  const [form, setForm] = useState({ name:"", phone:"", email:"" });
  const [done, setDone] = useState(false);
  return (
    <div style={{ minHeight:"100vh", background:"#f8fafc", fontFamily:"'Inter',sans-serif", color:"#0f172a" }}>
      <nav style={{ background:"#1d4ed8", padding:"14px 32px", display:"flex", alignItems:"center", gap:16 }}>
        <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", color:"#fff", fontSize:22 }}>←</button>
        <span style={{ fontWeight:800, fontSize:18, color:"#fff" }}>📊 Termin buchen</span>
      </nav>
      <div style={{ maxWidth:540, margin:"40px auto", padding:"0 24px" }}>
        {done ? (
          <div style={{ textAlign:"center", padding:48, background:"#fff", borderRadius:16, border:"2px solid #1d4ed8" }}>
            <div style={{ fontSize:52 }}>✅</div>
            <h2 style={{ color:"#1d4ed8", fontWeight:800 }}>Termin bestätigt! Wir melden uns innerhalb von 24h.</h2>
            <p style={{ color:"#64748b" }}>{service} · {day} um {time}</p>
            <button onClick={onBack} style={{ marginTop:20, background:"#1d4ed8", color:"#fff", border:"none", padding:"12px 24px", borderRadius:10, fontWeight:700, cursor:"pointer" }}>← Zurück</button>
          </div>
        ) : (
          <div style={{ background:"#fff", borderRadius:16, padding:32, border:"1px solid #e2e8f0" }}>
            <h3 style={{ fontWeight:700, marginBottom:14, color:"#1d4ed8" }}>Leistung wählen</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
              {services.map(s => <div key={s} onClick={() => setService(s)} style={{ padding:"10px 12px", borderRadius:8, border:"2px solid "+(service===s?"#1d4ed8":"#e2e8f0"), cursor:"pointer", fontWeight:service===s?700:400, color:service===s?"#1d4ed8":"#0f172a", fontSize:13, background:service===s?"#f8fafc":"#fff" }}>{s}</div>)}
            </div>
            <h3 style={{ fontWeight:700, marginBottom:12, color:"#1d4ed8" }}>Datum & Zeit</h3>
            {Object.entries(slots).map(([d,times]) => (
              <div key={d} style={{ marginBottom:12 }}>
                <div style={{ fontSize:13, color:"#64748b", marginBottom:6 }}>{d}</div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {times.map(t => <button key={t} onClick={() => {setDay(d);setTime(t);}} style={{ padding:"7px 13px", borderRadius:8, border:"2px solid "+(day===d&&time===t?"#1d4ed8":"#e2e8f0"), background:day===d&&time===t?"#1d4ed8":"#fff", color:day===d&&time===t?"#fff":"#0f172a", fontWeight:600, cursor:"pointer", fontSize:13 }}>{t}</button>)}
                </div>
              </div>
            ))}
            <h3 style={{ fontWeight:700, marginBottom:12, marginTop:16, color:"#1d4ed8" }}>Ihre Daten</h3>
            {[["Name","name","Max Mustermann"],["Telefon","phone","0461..."],["E-Mail","email","ihre@email.de"]].map(([l,k,ph]) => (
              <div key={k} style={{ marginBottom:12 }}><label style={{ fontSize:13, color:"#64748b", display:"block", marginBottom:4 }}>{l}</label><input value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} placeholder={ph} style={{ width:"100%", background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:8, padding:"10px 14px", fontSize:14, boxSizing:"border-box" }} /></div>
            ))}
            <button onClick={() => service&&day&&form.name&&form.phone&&setDone(true)} style={{ width:"100%", background:service&&day&&form.name&&form.phone?"#1d4ed8":"#e2e8f0", color:service&&day&&form.name&&form.phone?"#fff":"#94a3b8", border:"none", padding:12, borderRadius:10, fontWeight:700, cursor:"pointer", marginTop:8 }}>✅ Termin bestätigen</button>
          </div>
        )}
      </div>
    </div>
  );
}
