import { useState } from "react";
import { useToast } from "../App";

export default function Einstellungen() {
  const toast = useToast();
  const [form,setForm] = useState({
    name:"Zahnarztpraxis Dr. Weber",
    phone:"+49 461 XXXXXX",
    greeting:"Willkommen bei der Zahnarztpraxis Dr. Weber in Flensburg. Ich bin Ihr digitaler Assistent. Wie kann ich Ihnen helfen?",
    language:"de-DE",
    forward_emergency:"+49 461 NOTFALL",
    faq1:"Unsere Öffnungszeiten sind Mo–Fr 8–18 Uhr.",
    faq2:"Termine können Sie über mich oder per E-Mail vereinbaren.",
    active:true,
    notif_email:true,
    notif_push:true,
  });

  const save = (field,val) => {
    setForm(f=>({...f,[field]:val}));
    setTimeout(()=>toast("Einstellung gespeichert ✓","success"),300);
  };

  return (
    <div style={{ padding:24,maxWidth:800,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <h1 style={{ fontSize:22,fontWeight:900,margin:"0 0 6px" }}>⚙️ Assistent konfigurieren</h1>
      <p style={{ color:"#64748b",margin:"0 0 28px",fontSize:13 }}>So lernt Ihr AI-Assistent Ihre Praxis kennen</p>

      {/* MASTER TOGGLE */}
      <div style={{ background:"#0f1420",border:`2px solid ${form.active?"rgba(34,197,94,.3)":"rgba(239,68,68,.3)"}`,borderRadius:16,padding:20,marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
        <div>
          <div style={{ fontWeight:800,fontSize:15,color:form.active?"#22c55e":"#ef4444" }}>{form.active?"✅ Assistent ist AKTIV":"❌ Assistent ist INAKTIV"}</div>
          <div style={{ fontSize:13,color:"#64748b",marginTop:3 }}>
            {form.active?"Jeder Anruf wird automatisch angenommen":"Anrufe gehen direkt an Sie — kein AI"}
          </div>
        </div>
        <button onClick={()=>save("active",!form.active)} style={{ background:form.active?"rgba(239,68,68,.12)":"rgba(34,197,94,.12)",color:form.active?"#ef4444":"#22c55e",border:`1px solid ${form.active?"rgba(239,68,68,.3)":"rgba(34,197,94,.3)"}`,borderRadius:10,padding:"10px 20px",fontWeight:700,cursor:"pointer",fontSize:14 }}>
          {form.active?"Deaktivieren":"Aktivieren"}
        </button>
      </div>

      {[
        { title:"🏥 Praxis-Informationen", fields:[
          { label:"Praxisname",key:"name",type:"text" },
          { label:"Telefonnummer",key:"phone",type:"text" },
          { label:"Notfall-Weiterleitung",key:"forward_emergency",type:"text" },
          { label:"Sprache",key:"language",type:"select",options:["de-DE","de-AT","de-CH"] },
        ]},
        { title:"💬 Begrüßungstext", fields:[
          { label:"So meldet sich Ihr Assistent",key:"greeting",type:"textarea" },
        ]},
        { title:"❓ Häufige Fragen (FAQ)", fields:[
          { label:"FAQ 1 — Öffnungszeiten",key:"faq1",type:"text" },
          { label:"FAQ 2 — Terminbuchung",key:"faq2",type:"text" },
        ]},
        { title:"🔔 Benachrichtigungen", fields:[
          { label:"E-Mail bei Rückruf nötig",key:"notif_email",type:"toggle" },
          { label:"Push bei Eskalation",key:"notif_push",type:"toggle" },
        ]},
      ].map(section=>(
        <div key={section.title} style={{ background:"#0f1420",border:"1px solid #1a2030",borderRadius:16,padding:22,marginBottom:16 }}>
          <div style={{ fontWeight:800,fontSize:14,marginBottom:18 }}>{section.title}</div>
          <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
            {section.fields.map(field=>(
              <div key={field.key}>
                <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:5 }}>{field.label.toUpperCase()}</label>
                {field.type==="toggle" ? (
                  <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                    <div onClick={()=>save(field.key,!form[field.key])} style={{ width:44,height:24,borderRadius:100,background:form[field.key]?"#f59e0b":"#2a2f3e",cursor:"pointer",position:"relative",transition:"background .2s" }}>
                      <div style={{ position:"absolute",top:3,left:form[field.key]?22:3,width:18,height:18,borderRadius:"50%",background:"#fff",transition:"left .2s" }}/>
                    </div>
                    <span style={{ fontSize:13,color:form[field.key]?"#fbbf24":"#64748b" }}>{form[field.key]?"Aktiv":"Inaktiv"}</span>
                  </div>
                ) : field.type==="textarea" ? (
                  <textarea value={form[field.key]} onChange={e=>setForm(f=>({...f,[field.key]:e.target.value}))} onBlur={()=>toast("Gespeichert ✓","success")} rows={3}
                    style={{ width:"100%",background:"#1a2030",border:"1px solid #2a3040",borderRadius:9,padding:"11px 12px",color:"#fff",fontSize:13,outline:"none",resize:"none",boxSizing:"border-box",fontFamily:"Inter,sans-serif",lineHeight:1.6 }}/>
                ) : field.type==="select" ? (
                  <select value={form[field.key]} onChange={e=>save(field.key,e.target.value)} style={{ width:"100%",background:"#1a2030",border:"1px solid #2a3040",borderRadius:9,padding:"11px 12px",color:"#fff",fontSize:14,outline:"none" }}>
                    {field.options.map(o=><option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input value={form[field.key]} onChange={e=>setForm(f=>({...f,[field.key]:e.target.value}))} onBlur={()=>toast("Gespeichert ✓","success")}
                    style={{ width:"100%",background:"#1a2030",border:"1px solid #2a3040",borderRadius:9,padding:"11px 12px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box" }}/>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <button onClick={()=>toast("Alle Einstellungen gespeichert ✓","success")} style={{ width:"100%",background:"#f59e0b",color:"#000",border:"none",borderRadius:12,padding:"14px",fontWeight:800,cursor:"pointer",fontSize:16 }}>
        💾 Alle Einstellungen speichern
      </button>
    </div>
  );
}
