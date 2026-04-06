import { useState } from "react";
const ACC="#16A34A"; const D="#06080A"; const CARD="#0D120F"; const B="#1A2E1F";
const TYPES=["Haushaltsreinigung (privat)","Büroreinigung (gewerblich)","Praxis / Kanzlei","Fensterreinigung","Baureinigung / Grundreinigung","Ferienwohnungsreinigung","Sonstiges"];
const FREQ=["Einmalig","Wöchentlich","2x pro Woche","Alle 2 Wochen","Monatlich"];
export default function KathBooking() {
  const [step,setStep] = useState(1);
  const [form,setForm] = useState({type:"",area:"",freq:"",address:"",name:"",phone:"",email:"",notes:"",date_wish:""});
  const [done,setDone] = useState(false);
  const [errors,setErrors] = useState({});
  const u=(k,v)=>setForm(f=>({...f,[k]:v}));
  const F=({k,placeholder,type="text"})=><input value={form[k]} onChange={e=>u(k,e.target.value)} placeholder={placeholder} type={type} style={{ width:"100%", background:"#131F15", border:`1px solid ${errors[k]?"#EF4444":B}`, borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif" }}/>;
  const L=({c})=><label style={{ fontSize:11, color:"#64748B", fontWeight:700, display:"block", marginBottom:4 }}>{c}</label>;
  const submit=()=>{
    const e={};
    if(!form.type)e.type="Bitte wählen";
    if(!form.name.trim())e.name="Pflichtfeld";
    if(!form.phone.trim())e.phone="Pflichtfeld";
    if(!form.address.trim())e.address="Adresse angeben";
    setErrors(e);
    if(!Object.keys(e).length)setDone(true);
  };

  if(done) return (
    <div style={{ background:D, minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif", color:"#F1F5F9" }}>
      <div style={{ textAlign:"center", maxWidth:480, padding:24 }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"rgba(34,197,94,.12)", border:"2px solid #22C55E", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, margin:"0 auto 20px" }}>✓</div>
        <h1 style={{ fontSize:24, fontWeight:900, color:"#22C55E", marginBottom:10 }}>Anfrage eingegangen!</h1>
        <p style={{ color:"#94A3B8", lineHeight:1.7, marginBottom:24 }}>Marion Kath meldet sich innerhalb von 24 Stunden für ein kostenloses Erstgespräch.<br/><span style={{ color:ACC }}>0461 40716407</span></p>
        <a href="/KathHome"><button style={{ background:ACC, color:"#fff", border:"none", borderRadius:10, padding:"13px 28px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:14 }}>← Zurück zur Startseite</button></a>
      </div>
    </div>
  );

  return (
    <div style={{ background:D, color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box}`}</style>
      <nav style={{ background:"#080D09", borderBottom:`1px solid ${B}`, padding:"0 24px", height:56, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <a href="/KathHome" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}>
          <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg,${ACC},#15803D)`, display:"flex", alignItems:"center", justifyContent:"center" }}>🧹</div>
          <span style={{ fontWeight:900, color:"#fff", fontSize:14 }}>Reinigungsservice Kath · Anfrage</span>
        </a>
      </nav>
      <div style={{ maxWidth:580, margin:"0 auto", padding:"36px 24px" }}>
        <h2 style={{ fontSize:22, fontWeight:900, marginBottom:6 }}>Kostenloses Angebot anfragen</h2>
        <p style={{ color:"#64748B", marginBottom:24, fontSize:14 }}>Ich melde mich innerhalb von 24 Stunden für ein Erstgespräch.</p>

        <div style={{ marginBottom:16 }}>
          <L c="ART DER REINIGUNG *"/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {TYPES.map(t=>(
              <div key={t} onClick={()=>u("type",t)}
                style={{ background:form.type===t?`rgba(22,163,74,.12)`:CARD, border:`1px solid ${form.type===t?ACC:B}`, borderRadius:9, padding:"11px 14px", cursor:"pointer", fontSize:13, fontWeight:form.type===t?700:400, color:form.type===t?ACC:"#94A3B8" }}>{t}</div>
            ))}
          </div>
          {errors.type&&<div style={{ color:"#EF4444", fontSize:11, marginTop:3 }}>{errors.type}</div>}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
          <div><L c="FLÄCHE CA. (m²)"/><F k="area" placeholder="z.B. 80"/></div>
          <div>
            <L c="HÄUFIGKEIT"/>
            <select value={form.freq} onChange={e=>u("freq",e.target.value)} style={{ width:"100%", background:"#131F15", border:`1px solid ${B}`, borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:14, outline:"none" }}>
              <option value="">-- wählen --</option>
              {FREQ.map(f=><option key={f}>{f}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginBottom:12 }}><L c="ADRESSE DES OBJEKTS *"/><F k="address" placeholder="Straße, Hausnummer, Flensburg"/>{errors.address&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.address}</div>}</div>
        <div style={{ marginBottom:12 }}><L c="WUNSCHTERMIN (optional)"/><F k="date_wish" placeholder="z.B. ab Mai, werktags ab 09:00"/></div>

        <div style={{ height:1, background:B, margin:"20px 0" }}/>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
          <div><L c="IHR NAME *"/><F k="name" placeholder="Max Mustermann"/>{errors.name&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.name}</div>}</div>
          <div><L c="TELEFON *"/><F k="phone" placeholder="0461 xxxxxx" type="tel"/>{errors.phone&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.phone}</div>}</div>
        </div>
        <div style={{ marginBottom:12 }}><L c="E-MAIL"/><F k="email" placeholder="ihre@email.de" type="email"/></div>
        <div style={{ marginBottom:24 }}><L c="ANMERKUNGEN"/><textarea value={form.notes} onChange={e=>u("notes",e.target.value)} rows={3} placeholder="Besonderheiten, Schlüsselübergabe, Haustiere, etc." style={{ width:"100%", background:"#131F15", border:`1px solid ${B}`, borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:13, resize:"none", outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif" }}/></div>

        <button onClick={submit} style={{ width:"100%", background:ACC, color:"#fff", border:"none", borderRadius:10, padding:"15px", fontWeight:800, fontSize:16, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
          ✓ Kostenloses Angebot anfragen
        </button>
        <p style={{ textAlign:"center", fontSize:12, color:"#475569", marginTop:10 }}>Kostenlos & unverbindlich · Keine Verpflichtung</p>
      </div>
    </div>
  );
}
