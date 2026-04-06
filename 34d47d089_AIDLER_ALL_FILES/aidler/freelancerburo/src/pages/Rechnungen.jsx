import { useState } from "react";
import { useToast } from "../App";

const INIT = [
  { id:"RE-2026-012",client:"Müller Digital GmbH",email:"info@mueller-digital.de",amount:3200,tax:19,status:"Bezahlt",date:"01.04.2026",due:"15.04.2026",desc:"Frontend-Entwicklung React, 40h à €80" },
  { id:"RE-2026-013",client:"Weber & Partner",email:"kontakt@weber-partner.de",amount:1800,tax:19,status:"Offen",date:"03.04.2026",due:"17.04.2026",desc:"UX-Design Konzept, 20h à €90" },
  { id:"RE-2026-014",client:"Schmidt IT Solutions",email:"office@schmidt-it.de",amount:4500,tax:19,status:"Überfällig",date:"15.03.2026",due:"29.03.2026",desc:"Backend API Entwicklung, 50h à €90" },
  { id:"RE-2026-015",client:"Nordlicht Agency",email:"hallo@nordlicht.de",amount:950,tax:0,status:"Entwurf",date:"05.04.2026",due:"19.04.2026",desc:"Logo Design Kleinunternehmer" },
];
const STATUS_C = { "Bezahlt":"#22c55e","Offen":"#f59e0b","Überfällig":"#ef4444","Entwurf":"#64748b" };
let nextNr = 16;

export default function Rechnungen() {
  const toast = useToast();
  const [invoices,setInvoices] = useState(INIT);
  const [showForm,setShowForm] = useState(false);
  const [preview,setPreview] = useState(null);
  const [form,setForm] = useState({ client:"",email:"",desc:"",hours:"",rate:"90",tax:"19" });
  const [errors,setErrors] = useState({});

  const validate = () => {
    const e={};
    if(!form.client.trim()) e.client="Pflichtfeld";
    if(!form.desc.trim()) e.desc="Pflichtfeld";
    if(!form.hours||isNaN(form.hours)) e.hours="Stunden eingeben";
    return e;
  };

  const add = () => {
    const e=validate(); setErrors(e);
    if(Object.keys(e).length) return;
    const amount = parseFloat(form.hours)*parseFloat(form.rate);
    const inv = {
      id:`RE-2026-0${nextNr++}`,
      client:form.client,
      email:form.email,
      amount,
      tax:parseFloat(form.tax),
      status:"Entwurf",
      date:new Date().toLocaleDateString("de-DE"),
      due:new Date(Date.now()+14*864e5).toLocaleDateString("de-DE"),
      desc:`${form.desc}, ${form.hours}h à €${form.rate}`,
    };
    setInvoices(i=>[inv,...i]);
    setForm({ client:"",email:"",desc:"",hours:"",rate:"90",tax:"19" });
    setShowForm(false);
    setPreview(inv);
    toast(`Rechnung ${inv.id} erstellt ✓`,"success");
  };

  const changeStatus = (id,status) => {
    setInvoices(i=>i.map(x=>x.id===id?{...x,status}:x));
    if(preview?.id===id) setPreview(p=>({...p,status}));
    toast(`Status auf ${status} geändert`,"success");
  };

  return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>🧾 Rechnungen</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>{invoices.length} Rechnungen · §14 UStG-konform</p>
        </div>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={()=>toast("DATEV EXTF-Export wird erstellt","info")} style={{ background:"rgba(167,139,250,.12)",color:"#a78bfa",border:"1px solid rgba(167,139,250,.2)",borderRadius:10,padding:"9px 16px",fontWeight:600,cursor:"pointer",fontSize:13 }}>
            📤 DATEV-Export
          </button>
          <button onClick={()=>setShowForm(true)} style={{ background:"#a78bfa",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontWeight:700,cursor:"pointer" }}>
            + Rechnung erstellen
          </button>
        </div>
      </div>

      {showForm && (
        <div style={{ background:"#0d0f1a",border:"1px solid rgba(167,139,250,.3)",borderRadius:16,padding:24,marginBottom:18 }}>
          <div style={{ fontWeight:800,fontSize:14,color:"#a78bfa",marginBottom:16 }}>Neue Rechnung</div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14 }}>
            {[["Kunde *","client"],["E-Mail","email"],["Leistungsbeschreibung *","desc"],["Stunden *","hours"],["Stundensatz €","rate"],["MwSt. %","tax"]].map(([l,k])=>(
              <div key={k}>
                <label style={{ fontSize:11,color:"#64748b",fontWeight:700,display:"block",marginBottom:4 }}>{l.toUpperCase()}</label>
                <input value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} type={["hours","rate","tax"].includes(k)?"number":"text"}
                  style={{ width:"100%",background:"#1e2035",border:`1px solid ${errors[k]?"#ef4444":"#2a2f4a"}`,borderRadius:9,padding:"10px 12px",color:"#fff",fontSize:14,outline:"none",boxSizing:"border-box" }}/>
                {errors[k]&&<div style={{ fontSize:11,color:"#ef4444",marginTop:2 }}>{errors[k]}</div>}
              </div>
            ))}
          </div>
          {form.hours&&form.rate&&(
            <div style={{ background:"rgba(167,139,250,.06)",border:"1px solid rgba(167,139,250,.15)",borderRadius:10,padding:"10px 14px",marginBottom:14 }}>
              <span style={{ color:"#a78bfa",fontWeight:700 }}>Kalkulation: </span>
              <span>{form.hours}h × €{form.rate} = </span>
              <span style={{ fontWeight:900,color:"#22c55e" }}>€{(parseFloat(form.hours||0)*parseFloat(form.rate||0)).toLocaleString("de")}</span>
              <span style={{ color:"#64748b" }}> + {form.tax}% MwSt. = <span style={{ fontWeight:700,color:"#f1f5f9" }}>€{(parseFloat(form.hours||0)*parseFloat(form.rate||0)*(1+parseFloat(form.tax||0)/100)).toFixed(2)}</span> brutto</span>
            </div>
          )}
          <div style={{ display:"flex",gap:10 }}>
            <button onClick={add} style={{ background:"#a78bfa",color:"#fff",border:"none",borderRadius:9,padding:"11px 24px",fontWeight:700,cursor:"pointer" }}>✓ Erstellen & Vorschau</button>
            <button onClick={()=>{setShowForm(false);setErrors({});}} style={{ background:"transparent",color:"#64748b",border:"1px solid #2a2f4a",borderRadius:9,padding:"11px 24px",cursor:"pointer" }}>Abbrechen</button>
          </div>
        </div>
      )}

      <div style={{ display:"grid",gridTemplateColumns:preview?"1fr 380px":"1fr",gap:18 }}>
        <div style={{ background:"#0d0f1a",border:"1px solid #1e2035",borderRadius:18,overflow:"hidden" }}>
          <table style={{ width:"100%",borderCollapse:"collapse" }}>
            <thead>
              <tr style={{ borderBottom:"1px solid #1e2035",background:"rgba(255,255,255,.02)" }}>
                {["Nr.","Kunde","Betrag","Netto","Datum","Fälligkeit","Status",""].map(h=><th key={h} style={{ padding:"10px 14px",textAlign:"left",fontSize:11,color:"#475569",fontWeight:700 }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv,i)=>(
                <tr key={inv.id} onClick={()=>setPreview(preview?.id===inv.id?null:inv)}
                  style={{ borderBottom:"1px solid rgba(255,255,255,.03)",cursor:"pointer",background:preview?.id===inv.id?"rgba(167,139,250,.04)":"transparent" }}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(167,139,250,.03)"}
                  onMouseLeave={e=>e.currentTarget.style.background=preview?.id===inv.id?"rgba(167,139,250,.04)":"transparent"}>
                  <td style={{ padding:"11px 14px",fontSize:12,color:"#a78bfa",fontWeight:700 }}>{inv.id}</td>
                  <td style={{ padding:"11px 14px",fontWeight:700,fontSize:13 }}>{inv.client}</td>
                  <td style={{ padding:"11px 14px",fontSize:13,fontWeight:900,color:inv.status==="Bezahlt"?"#22c55e":inv.status==="Überfällig"?"#ef4444":"#f1f5f9" }}>€{(inv.amount*(1+inv.tax/100)).toFixed(0)}</td>
                  <td style={{ padding:"11px 14px",fontSize:12,color:"#64748b" }}>€{inv.amount.toLocaleString("de")}</td>
                  <td style={{ padding:"11px 14px",fontSize:12,color:"#64748b" }}>{inv.date}</td>
                  <td style={{ padding:"11px 14px",fontSize:12,color:inv.status==="Überfällig"?"#ef4444":"#64748b",fontWeight:inv.status==="Überfällig"?700:400 }}>{inv.due}</td>
                  <td style={{ padding:"11px 14px" }}>
                    <span style={{ background:(STATUS_C[inv.status])+"22",color:STATUS_C[inv.status],borderRadius:6,padding:"3px 10px",fontSize:11,fontWeight:700 }}>{inv.status}</span>
                  </td>
                  <td style={{ padding:"11px 14px" }}>
                    <button onClick={e=>{e.stopPropagation();toast(`PDF für ${inv.id} exportiert`,"info");}} style={{ background:"rgba(167,139,250,.12)",color:"#a78bfa",border:"none",borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:11 }}>PDF</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {preview && (
          <div style={{ background:"#0d0f1a",border:"1px solid rgba(167,139,250,.2)",borderRadius:18,padding:22 }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:16 }}>
              <div style={{ fontWeight:800,fontSize:14,color:"#a78bfa" }}>Vorschau</div>
              <button onClick={()=>setPreview(null)} style={{ background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:20 }}>×</button>
            </div>
            {/* MINI PREVIEW */}
            <div style={{ background:"#fff",borderRadius:12,padding:"20px",color:"#000",fontSize:12,fontFamily:"Georgia,serif",marginBottom:14 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:16,borderBottom:"2px solid #000",paddingBottom:12 }}>
                <div><div style={{ fontWeight:900,fontSize:14,fontFamily:"Inter,sans-serif" }}>Max Mustermann</div><div style={{ color:"#666" }}>Freelancer · Flensburg</div><div style={{ color:"#666" }}>max@freelancer.de</div></div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ background:"#7c3aed",color:"#fff",borderRadius:5,padding:"3px 10px",fontWeight:700,fontSize:10,fontFamily:"Inter,sans-serif" }}>RECHNUNG</div>
                  <div style={{ color:"#666",marginTop:4 }}>{preview.id}</div>
                </div>
              </div>
              <div style={{ marginBottom:12 }}><strong>{preview.client}</strong></div>
              <table style={{ width:"100%",borderCollapse:"collapse",marginBottom:12 }}>
                <thead><tr style={{ background:"#f8f8f8" }}><th style={{ padding:"6px 8px",textAlign:"left",fontSize:10 }}>Leistung</th><th style={{ padding:"6px 8px",textAlign:"right",fontSize:10 }}>Betrag</th></tr></thead>
                <tbody><tr><td style={{ padding:"8px" }}>{preview.desc}</td><td style={{ padding:"8px",textAlign:"right",fontWeight:700 }}>€{preview.amount.toFixed(2)}</td></tr></tbody>
              </table>
              <div style={{ textAlign:"right",borderTop:"1px solid #eee",paddingTop:8 }}>
                <div>Netto: €{preview.amount.toFixed(2)}</div>
                <div>MwSt. {preview.tax}%: €{(preview.amount*preview.tax/100).toFixed(2)}</div>
                <div style={{ fontWeight:900,fontSize:14 }}>Gesamt: €{(preview.amount*(1+preview.tax/100)).toFixed(2)}</div>
              </div>
            </div>
            <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
              <button onClick={()=>toast("PDF wird generiert","info")} style={{ flex:1,background:"#a78bfa",color:"#fff",border:"none",borderRadius:9,padding:"9px",fontWeight:700,cursor:"pointer",fontSize:13 }}>📥 PDF</button>
              <button onClick={()=>toast(`E-Mail an ${preview.email} gesendet`,"success")} style={{ flex:1,background:"rgba(34,197,94,.12)",color:"#22c55e",border:"1px solid rgba(34,197,94,.2)",borderRadius:9,padding:"9px",cursor:"pointer",fontSize:13,fontWeight:600 }}>📧 Senden</button>
            </div>
            {preview.status!=="Bezahlt"&&(
              <button onClick={()=>changeStatus(preview.id,"Bezahlt")} style={{ width:"100%",marginTop:8,background:"rgba(34,197,94,.08)",color:"#22c55e",border:"1px solid rgba(34,197,94,.2)",borderRadius:9,padding:"9px",cursor:"pointer",fontSize:13,fontWeight:600 }}>
                ✅ Als bezahlt markieren
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
