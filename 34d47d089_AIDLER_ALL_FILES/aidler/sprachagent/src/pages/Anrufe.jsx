import { useState } from "react";
import { useToast } from "../App";

const HOURS = ["08","09","10","11","12","13","14","15","16","17"];
const HEATMAP = { "08":3,"09":8,"10":12,"11":9,"12":4,"13":6,"14":11,"15":8,"16":5,"17":2 };
const TOPICS = [["Terminbuchung",38],["Rezept/Überweisung",22],["Öffnungszeiten",15],["Terminabsage",12],["Notfall",7],["Sonstiges",6]];

export default function Anrufe() {
  const toast = useToast();
  const [period,setPeriod] = useState("heute");
  const maxVal = Math.max(...Object.values(HEATMAP));

  return (
    <div style={{ padding:24,maxWidth:1000,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22,fontWeight:900,margin:0 }}>📊 Anruf-Analyse</h1>
          <p style={{ color:"#64748b",margin:"4px 0 0",fontSize:13 }}>Statistiken, Heatmap, Themenverteilung</p>
        </div>
        <div style={{ display:"flex",gap:8 }}>
          {["heute","woche","monat"].map(p=>(
            <button key={p} onClick={()=>setPeriod(p)} style={{ background:period===p?"rgba(245,158,11,.15)":"rgba(255,255,255,.03)",color:period===p?"#fbbf24":"#64748b",border:period===p?"1px solid rgba(245,158,11,.3)":"1px solid rgba(255,255,255,.06)",borderRadius:9,padding:"7px 16px",cursor:"pointer",fontWeight:600,fontSize:13,textTransform:"capitalize" }}>{p}</button>
          ))}
        </div>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18 }}>
        {/* HEATMAP */}
        <div style={{ background:"#0f1420",border:"1px solid #1a2030",borderRadius:18,padding:24 }}>
          <div style={{ fontWeight:800,fontSize:14,marginBottom:6 }}>📈 Anruf-Heatmap</div>
          <div style={{ fontSize:12,color:"#64748b",marginBottom:20 }}>Wann läuft Ihr Telefon am heißesten?</div>
          <div style={{ display:"flex",alignItems:"flex-end",gap:10,height:140 }}>
            {HOURS.map(h=>(
              <div key={h} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6 }}>
                <div style={{ fontSize:10,color:"#fbbf24",fontWeight:700 }}>{HEATMAP[h]}</div>
                <div style={{ width:"100%",background:`linear-gradient(180deg,#f59e0b,#d97706)`,opacity:.3+((HEATMAP[h]/maxVal)*.7),borderRadius:"4px 4px 0 0",height:`${HEATMAP[h]/maxVal*120}px`,minHeight:8 }}/>
                <div style={{ fontSize:10,color:"#475569" }}>{h}h</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:14,background:"rgba(245,158,11,.06)",border:"1px solid rgba(245,158,11,.15)",borderRadius:9,padding:"10px 14px" }}>
            <span style={{ fontSize:12,color:"#fbbf24",fontWeight:700 }}>💡 Peak: </span>
            <span style={{ fontSize:12,color:"#94a3b8" }}>10:00–11:00 Uhr (12 Anrufe). SMS-Kampagnen besser auf 15-16h legen.</span>
          </div>
        </div>

        {/* THEMEN */}
        <div style={{ background:"#0f1420",border:"1px solid #1a2030",borderRadius:18,padding:24 }}>
          <div style={{ fontWeight:800,fontSize:14,marginBottom:6 }}>🎯 Gesprächsthemen</div>
          <div style={{ fontSize:12,color:"#64748b",marginBottom:20 }}>Was fragen Ihre Patienten/Kunden?</div>
          {TOPICS.map(([topic,pct])=>(
            <div key={topic} style={{ display:"flex",alignItems:"center",gap:10,marginBottom:12 }}>
              <div style={{ width:140,fontSize:13,color:"#94a3b8" }}>{topic}</div>
              <div style={{ flex:1,background:"#1a2030",borderRadius:4,height:10 }}>
                <div style={{ height:"100%",background:"linear-gradient(90deg,#f59e0b,#fbbf24)",borderRadius:4,width:`${pct}%`,transition:"width .6s" }}/>
              </div>
              <div style={{ fontSize:12,fontWeight:700,color:"#fbbf24",width:32 }}>{pct}%</div>
            </div>
          ))}
          <button onClick={()=>toast("FAQ für SprachAgent werden aktualisiert","success")} style={{ width:"100%",marginTop:10,background:"rgba(245,158,11,.12)",color:"#fbbf24",border:"1px solid rgba(245,158,11,.2)",borderRadius:9,padding:"9px",cursor:"pointer",fontWeight:600,fontSize:13 }}>
            🤖 AI-FAQ aus diesen Themen generieren
          </button>
        </div>
      </div>

      {/* ROI CALCULATOR */}
      <div style={{ background:"linear-gradient(135deg,rgba(245,158,11,.08),rgba(217,119,6,.04))",border:"1px solid rgba(245,158,11,.2)",borderRadius:18,padding:28 }}>
        <div style={{ fontWeight:800,fontSize:16,marginBottom:4 }}>💰 ROI-Kalkulation</div>
        <p style={{ color:"#64748b",marginBottom:20,fontSize:14 }}>Was kostet ein verpasster Anruf wirklich?</p>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16 }}>
          {[
            ["Anrufe/Tag","40","Durchschnittliche Arztpraxis"],
            ["Verpasste (vor AI)","12","30% wurden nicht beantwortet"],
            ["Wert/Patient","€180","Ø Umsatz pro Patient/Jahr"],
            ["Monatsverlust","€6.480","12 × €180 × 3 Termine/Mo"],
          ].map(([label,val,sub])=>(
            <div key={label} style={{ background:"rgba(0,0,0,.3)",borderRadius:12,padding:"16px" }}>
              <div style={{ fontSize:22,fontWeight:900,color:"#fbbf24" }}>{val}</div>
              <div style={{ fontSize:13,color:"#e2e8f0",fontWeight:700,marginTop:4 }}>{label}</div>
              <div style={{ fontSize:11,color:"#64748b",marginTop:3 }}>{sub}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop:20,display:"flex",alignItems:"center",gap:16,flexWrap:"wrap" }}>
          <div style={{ background:"rgba(239,68,68,.1)",border:"1px solid rgba(239,68,68,.2)",borderRadius:10,padding:"12px 20px" }}>
            <span style={{ fontSize:13,color:"#fca5a5" }}>Monatsverlust ohne AI: </span>
            <span style={{ fontSize:18,fontWeight:900,color:"#ef4444" }}>€6.480</span>
          </div>
          <div style={{ fontSize:20 }}>→</div>
          <div style={{ background:"rgba(34,197,94,.1)",border:"1px solid rgba(34,197,94,.2)",borderRadius:10,padding:"12px 20px" }}>
            <span style={{ fontSize:13,color:"#86efac" }}>SprachAgent kostet: </span>
            <span style={{ fontSize:18,fontWeight:900,color:"#22c55e" }}>€149/Mo</span>
          </div>
          <div style={{ fontSize:20 }}>→</div>
          <div style={{ background:"rgba(245,158,11,.1)",border:"1px solid rgba(245,158,11,.2)",borderRadius:10,padding:"12px 20px" }}>
            <span style={{ fontSize:13,color:"#fde68a" }}>ROI: </span>
            <span style={{ fontSize:18,fontWeight:900,color:"#fbbf24" }}>43x</span>
          </div>
        </div>
      </div>
    </div>
  );
}
