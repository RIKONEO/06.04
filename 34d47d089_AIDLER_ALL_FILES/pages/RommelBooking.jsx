import { useState } from "react";
const ACC="#CA8A04"; const D="#09080A"; const CARD="#110F0A"; const B="#2A2010";
const TYPES=["Elektroinstallation (Neubau/Umbau)","Reparatur / Störung","Smart Home (Loxone)","Photovoltaik / Speicher","Wallbox / E-Mobilität","Netzwerk / IT-Technik","Notfall (sofort)","Sonstiges"];
const URGENCY=[["standard","Standard","Innerhalb von 1-2 Wochen","#64748B"],["dringend","Dringend","Innerhalb von 2-3 Tagen","#F59E0B"],["notfall","🚨 Notfall","Sofort — auch nachts","#EF4444"]];
export default function RommelBooking() {
  const [form,setForm] = useState({type:"",urgency:"",address:"",name:"",phone:"",email:"",desc:"",power_off:false});
  const [done,setDone] = useState(false);
  const [errors,setErrors] = useState({});
  const u=(k,v)=>setForm(f=>({...f,[k]:v}));
  const F=({k,placeholder,type="text"})=><input value={form[k]} onChange={e=>u(k,e.target.value)} placeholder={placeholder} type={type} style={{ width:"100%", background:"#1A1406", border:`1px solid ${errors[k]?"#EF4444":B}`, borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif" }}/>;
  const L=({c})=><label style={{ fontSize:11, color:"#78716C", fontWeight:700, display:"block", marginBottom:4 }}>{c}</label>;
  const submit=()=>{
    const e={};
    if(!form.type)e.type="Bitte wählen";
    if(!form.urgency)e.urgency="Bitte wählen";
    if(!form.name.trim())e.name="Pflichtfeld";
    if(!form.phone.trim())e.phone="Pflichtfeld";
    if(!form.address.trim())e.address="Adresse angeben";
    setErrors(e);
    if(!Object.keys(e).length)setDone(true);
  };

  if(done) return (
    <div style={{ background:D, minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif", color:"#F1F5F9" }}>
      <div style={{ textAlign:"center", maxWidth:440, padding:24 }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"rgba(34,197,94,.12)", border:"2px solid #22C55E", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, margin:"0 auto 20px" }}>✓</div>
        <h1 style={{ fontSize:24, fontWeight:900, color:"#22C55E", marginBottom:10 }}>{form.urgency==="notfall"?"🚨 Notfall gemeldet!":"Auftrag eingegangen!"}</h1>
        <p style={{ color:"#A8A29E", lineHeight:1.7, marginBottom:24 }}>
          {form.urgency==="notfall"?"Wir melden uns in den nächsten 15 Minuten. Bei extremem Notfall direkt anrufen:":"Wir melden uns innerhalb von 24 Stunden mit einem Angebot."}<br/><span style={{ color:ACC }}>0461 505 6581</span>
        </p>
        <a href="/RommelHome"><button style={{ background:ACC, color:"#fff", border:"none", borderRadius:10, padding:"12px 26px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:14 }}>← Zurück</button></a>
      </div>
    </div>
  );

  return (
    <div style={{ background:D, color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box}`}</style>
      <nav style={{ background:"#0C0A06", borderBottom:`1px solid ${B}`, padding:"0 24px", height:56, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <a href="/RommelHome" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}>
          <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg,${ACC},#A16207)`, display:"flex", alignItems:"center", justifyContent:"center" }}>⚡</div>
          <span style={{ fontWeight:900, color:"#fff", fontSize:14 }}>Elektrotechnik Rommel · Auftrag</span>
        </a>
        <div style={{ fontSize:12, color:"#78716C" }}>Notfall: 0152 2450 9701</div>
      </nav>
      <div style={{ maxWidth:580, margin:"0 auto", padding:"32px 24px" }}>
        <h2 style={{ fontSize:22, fontWeight:900, marginBottom:6 }}>Auftrag oder Anfrage</h2>
        <p style={{ color:"#78716C", marginBottom:24, fontSize:14 }}>Kurz beschreiben — wir melden uns mit einem Angebot.</p>

        <div style={{ marginBottom:16 }}>
          <L c="ART DES AUFTRAGS *"/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {TYPES.map(t=>(
              <div key={t} onClick={()=>u("type",t)}
                style={{ background:form.type===t?`rgba(202,138,4,.12)`:CARD, border:`1px solid ${form.type===t?ACC:B}`, borderRadius:9, padding:"10px 14px", cursor:"pointer", fontSize:13, fontWeight:form.type===t?700:400, color:form.type===t?ACC:"#A8A29E", transition:"all .1s" }}>{t}</div>
            ))}
          </div>
          {errors.type&&<div style={{ color:"#EF4444", fontSize:11, marginTop:3 }}>{errors.type}</div>}
        </div>

        <div style={{ marginBottom:16 }}>
          <L c="DRINGLICHKEIT *"/>
          <div style={{ display:"flex", gap:8 }}>
            {URGENCY.map(([v,l,d,c])=>(
              <div key={v} onClick={()=>u("urgency",v)} style={{ flex:1, background:form.urgency===v?c+"22":CARD, border:`2px solid ${form.urgency===v?c:B}`, borderRadius:10, padding:"12px 10px", textAlign:"center", cursor:"pointer", transition:"all .1s" }}>
                <div style={{ fontWeight:800, fontSize:14, color:form.urgency===v?c:"#94A3B8" }}>{l}</div>
                <div style={{ fontSize:11, color:"#64748B", marginTop:2 }}>{d}</div>
              </div>
            ))}
          </div>
          {errors.urgency&&<div style={{ color:"#EF4444", fontSize:11, marginTop:3 }}>{errors.urgency}</div>}
        </div>

        {form.urgency==="notfall"&&(
          <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.25)", borderRadius:10, padding:"12px 16px", marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:13, color:"#FCA5A5" }}>🚨 Bei Lebensgefahr sofort: 112 anrufen!</div>
            <div style={{ fontSize:12, color:"#A8A29E", marginTop:4 }}>Strom ausgeschaltet? <span onClick={()=>u("power_off",!form.power_off)} style={{ color:form.power_off?"#22C55E":"#64748B", cursor:"pointer", fontWeight:700 }}>Ja {form.power_off?"✓":""} / Nein</span></div>
          </div>
        )}

        <div style={{ marginBottom:12 }}><L c="ADRESSE DES OBJEKTS *"/><F k="address" placeholder="Straße, Hausnummer, PLZ, Flensburg"/>{errors.address&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.address}</div>}</div>
        <div style={{ marginBottom:12 }}><L c="KURZBESCHREIBUNG"/><textarea value={form.desc} onChange={e=>u("desc",e.target.value)} rows={3} placeholder="Was ist das Problem? Was soll installiert werden?" style={{ width:"100%", background:"#1A1406", border:`1px solid ${B}`, borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:13, resize:"none", outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif" }}/></div>

        <div style={{ height:1, background:B, margin:"18px 0" }}/>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
          <div><L c="NAME *"/><F k="name" placeholder="Max Mustermann"/>{errors.name&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.name}</div>}</div>
          <div><L c="TELEFON *"/><F k="phone" placeholder="0461 xxxxxx" type="tel"/>{errors.phone&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.phone}</div>}</div>
        </div>
        <div style={{ marginBottom:24 }}><L c="E-MAIL"/><F k="email" placeholder="ihre@email.de" type="email"/></div>

        <button onClick={submit} style={{ width:"100%", background:form.urgency==="notfall"?"#EF4444":ACC, color:"#fff", border:"none", borderRadius:10, padding:"15px", fontWeight:800, fontSize:16, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
          {form.urgency==="notfall"?"🚨 Notfall melden — jetzt!":"✓ Auftrag / Anfrage absenden"}
        </button>
      </div>
    </div>
  );
}
