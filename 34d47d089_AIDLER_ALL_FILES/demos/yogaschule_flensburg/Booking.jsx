import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Appointment } from "@/api/entities";

const KURSE = ["Hatha Yoga","Yin Yoga","Vinyasa Flow","Yoga für Rücken","Prenatal Yoga","Meditation","Yoga Kids","Privatkurs / Einzelstunde","Schnupperstunde (1x gratis)"];
const TIMES = ["08:00","09:00","10:00","10:30","11:00","17:00","17:30","18:00","18:30","19:00","19:30","20:00"];
const LEVELS = ["Anfänger","Einsteiger mit etwas Erfahrung","Fortgeschritten","Keine Präferenz"];
const accent = "#F59E0B";

export default function Booking() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service:"", preferred_date:"", preferred_time:"", customer_name:"", customer_phone:"", customer_email:"", notes:"" });
  const [level, setLevel] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));

  const submit=async()=>{
    setLoading(true);
    const notes = `Level: ${level}${form.notes?"\nHinweise: "+form.notes:""}`;
    try{await Appointment.create({...form,notes,status:"Neu"});setSubmitted(true);}
    catch{alert("Fehler.");}
    setLoading(false);
  };

  const inp={width:"100%",background:"#141008",border:"1px solid #2a2010",borderRadius:8,padding:"12px 14px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box"};
  const lbl={display:"block",fontSize:11,fontWeight:700,color:"#9ca3af",marginBottom:6,textTransform:"uppercase"};

  if(submitted) return (
    <div style={{background:"#0a0906",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Segoe UI',Arial,sans-serif"}}>
      <div style={{textAlign:"center",maxWidth:420,padding:24}}>
        <div style={{fontSize:60,marginBottom:16}}>🧘</div>
        <h1 style={{color:"#fff",fontSize:26,fontWeight:800,marginBottom:10}}>Kurs gebucht!</h1>
        <p style={{color:"#9ca3af",lineHeight:1.6,marginBottom:8}}><strong style={{color:accent}}>{form.service}</strong></p>
        <p style={{color:"#6b7280",fontSize:13,marginBottom:24}}>{form.preferred_date} um {form.preferred_time} Uhr</p>
        <button onClick={()=>navigate("/")} style={{background:accent,color:"#000",border:"none",borderRadius:8,padding:"12px 28px",fontWeight:700,cursor:"pointer"}}>Zur Startseite</button>
      </div>
    </div>
  );

  return (
    <div style={{background:"#0a0906",minHeight:"100vh",fontFamily:"'Segoe UI',Arial,sans-serif",color:"#fff"}}>
      <div style={{background:"#0a0906",borderBottom:"1px solid #2a2010",padding:"16px 24px",display:"flex",alignItems:"center",gap:12}}>
        <button onClick={()=>navigate("/")} style={{background:"none",border:"none",color:"#9ca3af",fontSize:18,cursor:"pointer"}}>←</button>
        <div><div style={{fontWeight:700}}>🧘 Kurs buchen</div><div style={{fontSize:12,color:accent}}>Die Yogaschule Flensburg</div></div>
        <div style={{marginLeft:"auto",display:"flex",gap:6}}>
          {[1,2,3].map(n=><div key={n} style={{width:26,height:26,borderRadius:"50%",background:step>=n?accent:"#141008",border:`2px solid ${step>=n?accent:"#2a2010"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:step>=n?"#000":"#fff"}}>{n}</div>)}
        </div>
      </div>
      <div style={{maxWidth:520,margin:"0 auto",padding:"32px 24px"}}>
        {step===1&&(
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:20}}>Welcher Kurs?</h2>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:20}}>
              {KURSE.map(k=><button key={k} onClick={()=>set("service",k)} style={{background:form.service===k?"rgba(245,158,11,0.15)":"#141008",border:`2px solid ${form.service===k?accent:"#2a2010"}`,borderRadius:10,padding:"12px 14px",color:form.service===k?"#fcd34d":"#d1d5db",fontSize:14,fontWeight:form.service===k?700:400,cursor:"pointer",textAlign:"left"}}>{k}</button>)}
            </div>
            <div style={{marginBottom:14}}>
              <label style={lbl}>Dein Level</label>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {LEVELS.map(l=><button key={l} onClick={()=>setLevel(l)} style={{background:level===l?"rgba(245,158,11,0.15)":"#141008",border:`2px solid ${level===l?accent:"#2a2010"}`,borderRadius:8,padding:"9px 10px",color:level===l?"#fcd34d":"#d1d5db",fontSize:12,cursor:"pointer"}}>{l}</button>)}
              </div>
            </div>
            <div style={{marginBottom:14}}><label style={lbl}>Wunschdatum</label><input type="date" value={form.preferred_date} onChange={e=>set("preferred_date",e.target.value)} style={inp} min={new Date().toISOString().split("T")[0]} /></div>
            {form.preferred_date&&<div style={{marginBottom:14}}><label style={lbl}>Uhrzeit</label><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{TIMES.map(t=><button key={t} onClick={()=>set("preferred_time",t)} style={{background:form.preferred_time===t?accent:"#141008",border:`1px solid ${form.preferred_time===t?accent:"#2a2010"}`,borderRadius:6,padding:"7px 12px",color:form.preferred_time===t?"#000":"#fff",fontSize:12,cursor:"pointer"}}>{t}</button>)}</div></div>}
            <button onClick={()=>setStep(2)} disabled={!form.service||!form.preferred_date||!form.preferred_time} style={{width:"100%",background:accent,color:"#000",border:"none",borderRadius:10,padding:14,fontWeight:700,fontSize:15,cursor:"pointer",opacity:(!form.service||!form.preferred_date||!form.preferred_time)?0.4:1}}>Weiter →</button>
          </div>
        )}
        {step===2&&(
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Kurze Infos</h2>
            <div style={{background:"#141008",border:"1px solid #2a2010",borderRadius:12,padding:18,marginBottom:16,fontSize:14,color:"#9ca3af",lineHeight:1.6}}>
              🧘 Bitte bringe <strong style={{color:"#fcd34d"}}>bequeme Kleidung und eine Yogamatte</strong> mit. Matte kann auch geliehen werden.
            </div>
            <div><label style={lbl}>Erfahrung / Hinweise (optional)</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="z.B. Rückenschmerzen, Schwangerschaft, Erfahrung mit Yoga..." style={{...inp,minHeight:80,resize:"vertical"}} /></div>
            <div style={{display:"flex",gap:10,marginTop:16}}>
              <button onClick={()=>setStep(1)} style={{flex:1,background:"#141008",border:"1px solid #2a2010",color:"#fff",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer"}}>← Zurück</button>
              <button onClick={()=>setStep(3)} style={{flex:2,background:accent,color:"#000",border:"none",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer"}}>Weiter →</button>
            </div>
          </div>
        )}
        {step===3&&(
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Deine Daten</h2>
            <div style={{display:"grid",gap:14}}>
              {[["customer_name","Dein Name","text"],["customer_phone","Telefonnummer","tel"],["customer_email","E-Mail (optional)","email"]].map(([k,ph,type])=><div key={k}><label style={lbl}>{ph}</label><input type={type} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={inp} /></div>)}
            </div>
            <div style={{background:"#141008",border:"1px solid #2a2010",borderRadius:12,padding:18,margin:"18px 0"}}>
              {[["Kurs",form.service],["Level",level],["Datum",form.preferred_date],["Uhrzeit",form.preferred_time]].filter(([,v])=>v).map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5}}><span style={{color:"#6b7280"}}>{k}</span><span style={{fontWeight:600}}>{v}</span></div>
              ))}
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setStep(2)} style={{flex:1,background:"#141008",border:"1px solid #2a2010",color:"#fff",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer"}}>← Zurück</button>
              <button onClick={submit} disabled={!form.customer_name||!form.customer_phone||loading} style={{flex:2,background:accent,color:"#000",border:"none",borderRadius:10,padding:14,fontWeight:700,cursor:"pointer",opacity:(!form.customer_name||!form.customer_phone||loading)?0.5:1}}>
                {loading?"Wird gebucht...":"🧘 Kurs buchen"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
