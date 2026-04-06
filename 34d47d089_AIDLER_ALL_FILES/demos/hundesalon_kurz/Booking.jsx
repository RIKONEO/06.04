import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const SIZES = ["Klein (bis 5 kg)","Mittel (5–15 kg)","Groß (15–30 kg)","Sehr groß (30+ kg)"];
const SERVICES = ["Komplettpaket","Waschen & Föhnen","Fell trimmen / Schneiden","Krallen schneiden","Ohren reinigen","Welpen Ersttermin","Sonstiges"];
const TIMES = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30"];
const accent = "#10B981";

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", vehicle_breed:"", vehicle_brand:"", notes:"" });
  const [size, setSize] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));

  const submit=async()=>{
    setLoading(true);
    const notes = `Größe: ${size}${form.notes?"\nHinweise: "+form.notes:""}`;
    try{await Appointment.create({...form,notes,vehicle_model:form.vehicle_breed,status:"Neu"});setSubmitted(true);}
    catch{alert("Fehler.");}
    setLoading(false);
  };

  const inp={width:"100%",background:"#0a1a10",border:"1px solid #1a3025",borderRadius:8,padding:"12px 14px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box"};
  const lbl={display:"block",fontSize:11,fontWeight:700,color:"#9ca3af",marginBottom:6,textTransform:"uppercase"};

  if(submitted) return (
    <div style={{background:"#060e0a",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Segoe UI',Arial,sans-serif"}}>
      <div style={{textAlign:"center",maxWidth:420,padding:24}}>
        <div style={{fontSize:60,marginBottom:16}}>🐾</div>
        <h1 style={{color:"#fff",fontSize:26,fontWeight:800,marginBottom:10}}>Termin gebucht!</h1>
        <p style={{color:"#9ca3af",lineHeight:1.6,marginBottom:8}}>Wir freuen uns auf <strong style={{color:accent}}>{form.vehicle_breed||"deinen Hund"}</strong>!</p>
        <p style={{color:"#6b7280",fontSize:13,marginBottom:24}}>{form.preferred_date} um {form.preferred_time} Uhr · Bei Fragen: Tegelbarg 63</p>
        <button onClick={()=>navigate("/")} style={{background:accent,color:"#fff",border:"none",borderRadius:8,padding:"12px 28px",fontWeight:700,cursor:"pointer"}}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{background:"#060e0a",minHeight:"100vh",fontFamily:"'Segoe UI',Arial,sans-serif",color:"#fff"}}>
      <div style={{background:"#060e0a",borderBottom:"1px solid #0d2018",padding:"16px 24px",display:"flex",alignItems:"center",gap:12}}>
        <button onClick={()=>navigate("/")} style={{background:"none",border:"none",color:"#9ca3af",fontSize:18,cursor:"pointer"}}>←</button>
        <div><div style={{fontWeight:700}}>🐾 Termin buchen</div><div style={{fontSize:12,color:accent}}>Kurz by Klein · Hundesalon Flensburg</div></div>
        <div style={{marginLeft:"auto",display:"flex",gap:6}}>
          {[1,2,3].map(n=><div key={n} style={{width:26,height:26,borderRadius:"50%",background:step>=n?accent:"#0a1a10",border:`2px solid ${step>=n?accent:"#1a3025"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"#fff"}}>{n}</div>)}
        </div>
      </div>
      <div style={{maxWidth:520,margin:"0 auto",padding:"32px 24px"}}>
        {step===1&&(
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Was braucht dein Hund?</h2>
            <p style={{color:"#6b7280",fontSize:14,marginBottom:20}}>Service auswählen und Termin wählen</p>
            <div style={{marginBottom:20}}>
              <label style={lbl}>Größe deines Hundes</label>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {SIZES.map(s=><button key={s} onClick={()=>setSize(s)} style={{background:size===s?"rgba(16,185,129,0.15)":"#0a1a10",border:`2px solid ${size===s?accent:"#1a3025"}`,borderRadius:8,padding:"10px 12px",color:size===s?"#6ee7b7":"#d1d5db",fontSize:13,fontWeight:size===s?700:400,cursor:"pointer"}}>{s}</button>)}
              </div>
            </div>
            <div style={{marginBottom:18}}>
              <label style={lbl}>Service</label>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {SERVICES.map(s=><button key={s} onClick={()=>set("service",s)} style={{background:form.service===s?"rgba(16,185,129,0.15)":"#0a1a10",border:`2px solid ${form.service===s?accent:"#1a3025"}`,borderRadius:8,padding:"11px 14px",color:form.service===s?"#6ee7b7":"#d1d5db",fontSize:14,fontWeight:form.service===s?700:400,cursor:"pointer",textAlign:"left"}}>{s}</button>)}
              </div>
            </div>
            <div style={{marginBottom:14}}><label style={lbl}>Wunschdatum</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            {form.preferred_date&&<div style={{marginBottom:14}}><label style={lbl}>Uhrzeit</label><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{TIMES.map(t=><button key={t} onClick={()=>set("preferred_time",t)} style={{background:form.preferred_time===t?accent:"#0a1a10",border:`1px solid ${form.preferred_time===t?accent:"#1a3025"}`,borderRadius:6,padding:"7px 12px",color:"#fff",fontSize:12,cursor:"pointer"}}>{t}</button>)}</div></div>}
            <button onClick={()=>setStep(2)} disabled={!form.service||!form.preferred_date||!form.preferred_time||!size} style={{width:"100%",background:accent,color:"#fff",border:"none",borderRadius:10,padding:14,fontWeight:700,fontSize:15,cursor:"pointer",opacity:(!form.service||!form.preferred_date||!form.preferred_time||!size)?0.4:1}}>Weiter →</button>
          </div>
        )}
        {step===2&&(
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Über deinen Hund</h2>
            <div style={{display:"grid",gap:14}}>
              <div><label style={lbl}>Name & Rasse deines Hundes</label><input value={form.vehicle_breed} onChange={e=>set("vehicle_breed",e.target.value)} placeholder="z.B. Bello, Labrador" style={inp} /></div>
              <div><label style={lbl}>Besonderheiten / Hinweise</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. ängstlich, Fellverfilzung, Allergien, letzte Pflege vor X Monaten..." style={{...inp,minHeight:80,resize:"vertical"}} /></div>
            </div>
            <div style={{display:"flex",gap:10,marginTop:18}}>
              <button onClick={()=>setStep(1)} style={{flex:1,background:"#0a1a10",border:"1px solid #1a3025",color:"#fff",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer"}}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{flex:2,background:accent,color:"#fff",border:"none",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer"}}>Weiter →</button>
            </div>
          </div>
        )}
        {step===3&&(
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Deine Kontaktdaten</h2>
            <div style={{display:"grid",gap:14}}>
              {[["customer_name","Dein Name","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail (optional)","email"]].map(([k,ph,type])=><div key={k}><label style={lbl}>{ph}</label><input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inp} /></div>)}
            </div>
            <div style={{background:"#0a1a10",border:"1px solid #1a3025",borderRadius:12,padding:18,margin:"18px 0"}}>
              <div style={{color:accent,fontWeight:700,fontSize:13,marginBottom:10}}>🐾 Terminübersicht:</div>
              {[["Service",form.service],["Größe",size],["Hund",form.vehicle_breed],["Datum",form.preferred_date],["Uhrzeit",form.preferred_time]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5}}><span style={{color:"#6b7280"}}>{k}</span><span style={{fontWeight:600}}>{v}</span></div>
              ))}
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setStep(2)} style={{flex:1,background:"#0a1a10",border:"1px solid #1a3025",color:"#fff",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer"}}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{flex:2,background:accent,color:"#fff",border:"none",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer",opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1}}>
                {loading?"Wird gebucht...":"🐾 Termin bestätigen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
