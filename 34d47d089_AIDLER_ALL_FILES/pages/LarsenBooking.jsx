import { useState } from "react";

const ACC = "#2563EB";
const DARK = "#060810";
const CARD = "#0D1117";
const BORDER = "#1E2535";

const SERVICES = ["Krankengymnastik (KG)","Manuelle Therapie (MT)","Klassische Massage (KMT)","Elektrotherapie / Ultraschall","Manuelle Lymphdrainage (ML)","Faszientherapie","Schröpfmassage","Hausbesuch (Aufpreis)"];
const KASSE = ["GKV (gesetzlich versichert)","PKV (privat versichert)","Selbstzahler"];
const WEEK = [
  { day:"Mo", date:"7. Apr",  slots:["09:00","10:45","14:00"] },
  { day:"Di", date:"8. Apr",  slots:["08:00","09:45","11:30","13:00","15:00"] },
  { day:"Mi", date:"9. Apr",  slots:["08:30","10:00","16:00"] },
  { day:"Do", date:"10. Apr", slots:["09:00","10:45","13:00","15:30"] },
  { day:"Fr", date:"11. Apr", slots:["08:00","09:30","11:00"] },
];

export default function LarsenBooking() {
  const [step,setStep] = useState(1);
  const [form,setForm] = useState({ service:"",kasse:"",day:"",time:"",name:"",phone:"",email:"",notes:"",new_patient:false });
  const [errors,setErrors] = useState({});
  const u = (k,v) => setForm(f=>({...f,[k]:v}));

  const validate = () => {
    const e={};
    if(!form.service) e.service="Bitte wählen";
    if(!form.kasse) e.kasse="Bitte wählen";
    if(!form.day||!form.time) e.time="Termin wählen";
    if(!form.name.trim()) e.name="Pflichtfeld";
    if(!form.phone.trim()) e.phone="Pflichtfeld";
    return e;
  };

  const F = ({k,placeholder,type="text"}) => (
    <input value={form[k]} onChange={e=>u(k,e.target.value)} placeholder={placeholder} type={type}
      style={{ width:"100%", background:"#131B28", border:`1px solid ${errors[k]?"#EF4444":BORDER}`, borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif" }}/>
  );

  return (
    <div style={{ background:DARK, color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box} @keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fadeIn .3s ease} .slot:hover{border-color:${ACC}!important;color:${ACC}!important} .slot.sel{background:rgba(37,99,235,.12)!important;border-color:${ACC}!important;color:${ACC}!important}`}</style>

      <nav style={{ background:"#080C14", borderBottom:`1px solid ${BORDER}`, padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <a href="/LarsenHome" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}>
          <div style={{ width:32, height:32, borderRadius:8, background:`linear-gradient(135deg,${ACC},#1D4ED8)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15 }}>🦴</div>
          <span style={{ fontWeight:900, color:"#fff", fontSize:14 }}>Larsen Physiotherapie · Termin</span>
        </a>
        <div style={{ fontSize:12, color:"#64748B" }}>0461 – 44 100</div>
      </nav>

      <div style={{ maxWidth:640, margin:"0 auto", padding:"36px 24px" }}>
        {step < 5 && (
          <div style={{ display:"flex", gap:6, marginBottom:32 }}>
            {[["1","Leistung"],["2","Kassenart"],["3","Termin"],["4","Daten"]].map(([n,l],i)=>(
              <div key={n} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
                <div style={{ width:30, height:30, borderRadius:"50%", background:step>i+1?"#22C55E":step===i+1?ACC:"#131B28", border:`2px solid ${step>=i+1?(step>i+1?"#22C55E":ACC):BORDER}`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:13, color:step>=i+1?"#fff":"#64748B" }}>{step>i+1?"✓":n}</div>
                <div style={{ fontSize:10, color:step===i+1?ACC:"#64748B", fontWeight:step===i+1?700:400 }}>{l}</div>
              </div>
            ))}
          </div>
        )}

        {step===1&&(
          <div className="fade">
            <h2 style={{ fontSize:22, fontWeight:900, marginBottom:20 }}>Welche Leistung?</h2>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {SERVICES.map(s=>(
                <div key={s} onClick={()=>{u("service",s);setStep(2);}}
                  style={{ background:form.service===s?"rgba(37,99,235,.1)":CARD, border:`1px solid ${form.service===s?ACC:BORDER}`, borderRadius:12, padding:"15px 18px", cursor:"pointer", display:"flex", justifyContent:"space-between", transition:"all .1s" }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=ACC+"88"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=form.service===s?ACC:BORDER}>
                  <span style={{ fontWeight:600, fontSize:14 }}>{s}</span>
                  <span style={{ color:ACC }}>→</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {step===2&&(
          <div className="fade">
            <h2 style={{ fontSize:22, fontWeight:900, marginBottom:8 }}>Kassenart</h2>
            <p style={{ color:"#64748B", fontSize:14, marginBottom:20 }}>Leistung: <span style={{ color:ACC, fontWeight:700 }}>{form.service}</span></p>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {KASSE.map(k=>(
                <div key={k} onClick={()=>{u("kasse",k);setStep(3);}}
                  style={{ background:form.kasse===k?"rgba(37,99,235,.1)":CARD, border:`1px solid ${form.kasse===k?ACC:BORDER}`, borderRadius:12, padding:"18px 20px", cursor:"pointer", transition:"all .1s" }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=ACC+"88"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=form.kasse===k?ACC:BORDER}>
                  <div style={{ fontWeight:700, fontSize:15 }}>{k}</div>
                  <div style={{ fontSize:12, color:"#64748B", marginTop:3 }}>
                    {k.includes("GKV")?"Verordnung erforderlich · Zuzahlung gilt":k.includes("PKV")?"Abrechnung nach GOÄ · volle Kostenübernahme möglich":"Ohne Verordnung · Direktzahlung"}
                  </div>
                </div>
              ))}
            </div>
            <button onClick={()=>setStep(1)} style={{ marginTop:16, background:"transparent", color:"#64748B", border:`1px solid ${BORDER}`, borderRadius:9, padding:"10px 20px", cursor:"pointer", fontFamily:"Inter,sans-serif" }}>← Zurück</button>
          </div>
        )}

        {step===3&&(
          <div className="fade">
            <h2 style={{ fontSize:22, fontWeight:900, marginBottom:20 }}>Termin wählen</h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:8, marginBottom:20 }}>
              {WEEK.map(d=>(
                <div key={d.day} onClick={()=>u("day",d.date)}
                  style={{ background:form.day===d.date?"rgba(37,99,235,.12)":CARD, border:`1px solid ${form.day===d.date?ACC:BORDER}`, borderRadius:11, padding:"12px 6px", textAlign:"center", cursor:"pointer", transition:"all .1s" }}>
                  <div style={{ fontSize:11, color:"#64748B" }}>{d.day}</div>
                  <div style={{ fontWeight:800, fontSize:13, color:form.day===d.date?ACC:"#fff" }}>{d.date}</div>
                </div>
              ))}
            </div>
            {form.day&&(
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:12, color:"#64748B", fontWeight:700, marginBottom:10 }}>FREIE TERMINE · {form.day}</div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {(WEEK.find(d=>d.date===form.day)?.slots||[]).map(t=>(
                    <button key={t} className={`slot ${form.time===t?"sel":""}`} onClick={()=>u("time",t)}
                      style={{ background:"#131B28", border:`1px solid ${BORDER}`, borderRadius:8, padding:"10px 16px", color:"#94A3B8", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>{t}</button>
                  ))}
                </div>
              </div>
            )}
            {errors.time&&<div style={{ color:"#EF4444", fontSize:12, marginBottom:8 }}>{errors.time}</div>}
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(2)} style={{ background:"transparent", color:"#64748B", border:`1px solid ${BORDER}`, borderRadius:9, padding:"12px 20px", cursor:"pointer", fontFamily:"Inter,sans-serif" }}>← Zurück</button>
              <button onClick={()=>{if(!form.day||!form.time){setErrors(e=>({...e,time:"Bitte wählen"}));return;}setErrors({});setStep(4);}}
                style={{ flex:1, background:ACC, color:"#fff", border:"none", borderRadius:9, padding:"12px", fontWeight:800, fontSize:15, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>Weiter →</button>
            </div>
          </div>
        )}

        {step===4&&(
          <div className="fade">
            <h2 style={{ fontSize:22, fontWeight:900, marginBottom:16 }}>Ihre Daten</h2>
            <div style={{ background:"rgba(37,99,235,.06)", border:`1px solid rgba(37,99,235,.2)`, borderRadius:10, padding:"10px 14px", marginBottom:20, fontSize:13, color:ACC, fontWeight:600 }}>
              📅 {form.service} · {form.kasse} · {form.day} um {form.time} Uhr
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
              <div><label style={{ fontSize:11, color:"#64748B", fontWeight:700, display:"block", marginBottom:4 }}>VOR- UND NACHNAME *</label><F k="name" placeholder="Max Mustermann"/>{errors.name&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.name}</div>}</div>
              <div><label style={{ fontSize:11, color:"#64748B", fontWeight:700, display:"block", marginBottom:4 }}>TELEFON *</label><F k="phone" placeholder="0461 xxxxxx" type="tel"/>{errors.phone&&<div style={{ color:"#EF4444", fontSize:11, marginTop:2 }}>{errors.phone}</div>}</div>
            </div>
            <div style={{ marginBottom:12 }}><label style={{ fontSize:11, color:"#64748B", fontWeight:700, display:"block", marginBottom:4 }}>E-MAIL</label><F k="email" placeholder="ihre@email.de" type="email"/></div>
            <div style={{ marginBottom:12 }}>
              <label style={{ fontSize:11, color:"#64748B", fontWeight:700, display:"block", marginBottom:4 }}>NEUER PATIENT?</label>
              <div style={{ display:"flex", gap:8 }}>
                {[["true","Ja, Erstpatient"],["false","Nein, war schon hier"]].map(([v,l])=>(
                  <div key={v} onClick={()=>u("new_patient",v==="true")}
                    style={{ flex:1, background:String(form.new_patient)===v?"rgba(37,99,235,.12)":CARD, border:`1px solid ${String(form.new_patient)===v?ACC:BORDER}`, borderRadius:9, padding:"10px 14px", cursor:"pointer", fontSize:13, fontWeight:600 }}>{l}</div>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:20 }}><label style={{ fontSize:11, color:"#64748B", fontWeight:700, display:"block", marginBottom:4 }}>ANMERKUNGEN</label><textarea value={form.notes} onChange={e=>u("notes",e.target.value)} rows={3} placeholder="Diagnose, Beschwerden, Arztverordnung vorhanden?" style={{ width:"100%", background:"#131B28", border:`1px solid ${BORDER}`, borderRadius:9, padding:"11px 13px", color:"#fff", fontSize:13, resize:"none", outline:"none", boxSizing:"border-box", fontFamily:"Inter,sans-serif" }}/></div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setStep(3)} style={{ background:"transparent", color:"#64748B", border:`1px solid ${BORDER}`, borderRadius:9, padding:"12px 20px", cursor:"pointer", fontFamily:"Inter,sans-serif" }}>← Zurück</button>
              <button onClick={()=>{const e=validate();setErrors(e);if(!Object.keys(e).length)setStep(5);}}
                style={{ flex:1, background:ACC, color:"#fff", border:"none", borderRadius:9, padding:"14px", fontWeight:800, fontSize:15, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>✓ Termin anfragen</button>
            </div>
          </div>
        )}

        {step===5&&(
          <div className="fade" style={{ textAlign:"center", paddingTop:40 }}>
            <div style={{ width:72, height:72, borderRadius:"50%", background:"rgba(34,197,94,.12)", border:"2px solid #22C55E", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, margin:"0 auto 20px" }}>✓</div>
            <h1 style={{ fontSize:24, fontWeight:900, marginBottom:10, color:"#22C55E" }}>Terminanfrage eingegangen!</h1>
            <p style={{ color:"#94A3B8", lineHeight:1.7, marginBottom:28 }}>Wir melden uns innerhalb von 2 Stunden telefonisch zur Bestätigung.<br/><span style={{ color:ACC }}>0461 – 44 100</span></p>
            <a href="/LarsenHome"><button style={{ background:ACC, color:"#fff", border:"none", borderRadius:10, padding:"13px 28px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:14 }}>← Zurück zur Startseite</button></a>
          </div>
        )}
      </div>
    </div>
  );
}
