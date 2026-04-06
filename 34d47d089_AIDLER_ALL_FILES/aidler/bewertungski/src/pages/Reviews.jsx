import { useState } from "react";
import { useToast } from "../App";

const MONTHS = ["Nov","Dez","Jan","Feb","Mär","Apr"];
const CHART_DATA = [3.8,4.0,4.2,4.3,4.5,4.6];
const KEYWORDS_POS = [["freundlich",47],["schnell",38],["sauber",29],["empfehlenswert",24],["top",21]];
const KEYWORDS_NEG = [["Wartezeit",12],["teuer",8],["laut",5],["parkplatz",4]];
const COMPETITOR = [
  { name:"Konkurrenz A",stars:4.3,reviews:198,trend:"→" },
  { name:"Konkurrenz B",stars:4.1,reviews:134,trend:"↓" },
  { name:"Konkurrenz C",stars:4.7,reviews:312,trend:"↑" },
];

export default function Reviews() {
  const toast = useToast();
  const [activeTab,setActiveTab] = useState("analyse");

  return (
    <div style={{ padding:24,maxWidth:1100,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <h1 style={{ fontSize:22,fontWeight:900,margin:"0 0 6px" }}>⭐ Analyse & Insights</h1>
      <p style={{ color:"#64748b",margin:"0 0 24px",fontSize:13 }}>Trends, Keyword-Analyse, Competitor-Monitoring</p>

      <div style={{ display:"flex",gap:8,marginBottom:24 }}>
        {["analyse","keywords","competitor"].map(t=>(
          <button key={t} onClick={()=>setActiveTab(t)} style={{ background:activeTab===t?"rgba(99,102,241,.15)":"rgba(255,255,255,.03)",color:activeTab===t?"#818cf8":"#64748b",border:activeTab===t?"1px solid rgba(99,102,241,.3)":"1px solid rgba(255,255,255,.06)",borderRadius:10,padding:"9px 18px",cursor:"pointer",fontWeight:600,fontSize:13 }}>
            {t==="analyse"?"📈 Trendanalyse":t==="keywords"?"🔤 Keywords":"🏆 Konkurrenz"}
          </button>
        ))}
      </div>

      {activeTab==="analyse" && (
        <div style={{ display:"grid",gridTemplateColumns:"1fr 300px",gap:18 }}>
          <div style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:18,padding:24 }}>
            <div style={{ fontWeight:800,fontSize:15,marginBottom:20 }}>Note-Verlauf (6 Monate)</div>
            <div style={{ display:"flex",alignItems:"flex-end",gap:16,height:160,marginBottom:14 }}>
              {CHART_DATA.map((v,i)=>(
                <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6 }}>
                  <div style={{ fontSize:11,fontWeight:700,color:"#818cf8" }}>{v}★</div>
                  <div style={{ width:"100%",background:`linear-gradient(180deg,#6366f1,#4f46e5)`,borderRadius:"6px 6px 0 0",height:`${(v-3)/2*140}px`,minHeight:20,transition:"height .6s ease" }}/>
                  <div style={{ fontSize:11,color:"#475569" }}>{MONTHS[i]}</div>
                </div>
              ))}
            </div>
            <div style={{ background:"rgba(34,197,94,.06)",border:"1px solid rgba(34,197,94,.15)",borderRadius:10,padding:"12px 16px",display:"flex",alignItems:"center",gap:12 }}>
              <span style={{ fontSize:22 }}>📈</span>
              <div>
                <div style={{ fontWeight:700,fontSize:14,color:"#22c55e" }}>+0,8 Sterne in 6 Monaten</div>
                <div style={{ fontSize:12,color:"#64748b" }}>Von 3,8★ auf 4,6★ — Top 15% in Ihrer Kategorie</div>
              </div>
            </div>
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
            <div style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:16,padding:20 }}>
              <div style={{ fontWeight:800,fontSize:13,marginBottom:14 }}>Bewertungsverteilung</div>
              {[[5,"#22c55e",62],[4,"#86efac",21],[3,"#f59e0b",8],[2,"#fb923c",5],[1,"#ef4444",4]].map(([s,c,pct])=>(
                <div key={s} style={{ display:"flex",alignItems:"center",gap:10,marginBottom:9 }}>
                  <span style={{ fontSize:12,color:c,width:20,textAlign:"right" }}>{s}★</span>
                  <div style={{ flex:1,background:"#1a1f2e",borderRadius:4,height:10 }}>
                    <div style={{ height:"100%",background:c,borderRadius:4,width:`${pct}%`,transition:"width .6s" }}/>
                  </div>
                  <span style={{ fontSize:11,color:"#64748b",width:30 }}>{pct}%</span>
                </div>
              ))}
            </div>
            <div style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:16,padding:20 }}>
              <div style={{ fontWeight:800,fontSize:13,marginBottom:14 }}>Spitzenzeiten</div>
              {[["Mo–Fr","12:00–13:00","Mittagspeak"],["Sa","10:00–12:00","Wochenendrush"],["So","14:00–17:00","Nachmittag"]].map(([d,t,l])=>(
                <div key={d} style={{ display:"flex",justifyContent:"space-between",marginBottom:9 }}>
                  <div><span style={{ fontWeight:700,fontSize:13 }}>{d}</span><span style={{ fontSize:11,color:"#475569",marginLeft:8 }}>{l}</span></div>
                  <span style={{ fontSize:12,color:"#818cf8",fontWeight:600 }}>{t}</span>
                </div>
              ))}
              <button onClick={()=>toast("SMS-Timing optimiert auf Ihre Spitzenzeiten","success")} style={{ width:"100%",marginTop:10,background:"rgba(99,102,241,.12)",color:"#818cf8",border:"1px solid rgba(99,102,241,.2)",borderRadius:9,padding:"9px",cursor:"pointer",fontWeight:600,fontSize:13 }}>
                ⚡ SMS-Timing optimieren
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab==="keywords" && (
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:18 }}>
          {[["✅ Positiv — Was Kunden loben",KEYWORDS_POS,"#22c55e"],["⚠️ Negativ — Was Sie verbessern können",KEYWORDS_NEG,"#ef4444"]].map(([title,data,color])=>(
            <div key={title} style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:18,padding:24 }}>
              <div style={{ fontWeight:800,fontSize:14,marginBottom:20,color }}>{title}</div>
              {data.map(([word,count])=>(
                <div key={word} style={{ display:"flex",alignItems:"center",gap:12,marginBottom:14 }}>
                  <div style={{ background:color+"22",color,borderRadius:8,padding:"5px 14px",fontWeight:700,fontSize:14,minWidth:140 }}>{word}</div>
                  <div style={{ flex:1,background:"#1a1f2e",borderRadius:4,height:12 }}>
                    <div style={{ height:"100%",background:color,borderRadius:4,width:`${count/50*100}%`,transition:"width .6s" }}/>
                  </div>
                  <span style={{ fontSize:12,color:"#64748b",width:30 }}>{count}x</span>
                </div>
              ))}
              <button onClick={()=>toast("AI-Empfehlungen basierend auf Keywords generiert","success")} style={{ width:"100%",marginTop:10,background:`${color}15`,color,border:`1px solid ${color}25`,borderRadius:9,padding:"10px",cursor:"pointer",fontWeight:600,fontSize:13 }}>
                🤖 AI-Empfehlungen anzeigen
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab==="competitor" && (
        <div>
          <div style={{ background:"#0f111a",border:"1px solid #1a1f2e",borderRadius:18,overflow:"hidden" }}>
            <div style={{ padding:"16px 20px",borderBottom:"1px solid #1a1f2e",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
              <div style={{ fontWeight:800,fontSize:15 }}>Konkurrenz-Monitoring</div>
              <button onClick={()=>toast("Daten aktualisiert","success")} style={{ background:"rgba(99,102,241,.12)",color:"#818cf8",border:"1px solid rgba(99,102,241,.2)",borderRadius:9,padding:"7px 14px",cursor:"pointer",fontSize:13,fontWeight:600 }}>↺ Aktualisieren</button>
            </div>
            <div style={{ padding:20 }}>
              {/* YOUR POSITION */}
              <div style={{ background:"rgba(99,102,241,.08)",border:"1px solid rgba(99,102,241,.2)",borderRadius:14,padding:18,marginBottom:16 }}>
                <div style={{ fontSize:11,color:"#6366f1",fontWeight:700,marginBottom:8 }}>🏆 IHRE POSITION</div>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:900,fontSize:22,color:"#818cf8" }}>4,6★</div>
                    <div style={{ fontSize:13,color:"#64748b" }}>287 Bewertungen</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:28,fontWeight:900,color:"#22c55e" }}>#2</div>
                    <div style={{ fontSize:12,color:"#64748b" }}>in Ihrer Kategorie</div>
                  </div>
                  <div style={{ background:"rgba(34,197,94,.1)",border:"1px solid rgba(34,197,94,.2)",borderRadius:10,padding:"8px 16px",fontSize:13,color:"#22c55e",fontWeight:700 }}>↑ Trending</div>
                </div>
              </div>
              {COMPETITOR.map((c,i)=>(
                <div key={c.name} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:"1px solid rgba(255,255,255,.04)" }}>
                  <div style={{ display:"flex",gap:12,alignItems:"center" }}>
                    <div style={{ width:38,height:38,borderRadius:"50%",background:"rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:14 }}>{i+1}</div>
                    <div>
                      <div style={{ fontWeight:700,fontSize:14 }}>{c.name}</div>
                      <div style={{ fontSize:12,color:"#64748b" }}>{c.reviews} Bewertungen</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontWeight:900,fontSize:18,color:c.stars>4.5?"#ef4444":c.stars>4?"#f59e0b":"#22c55e" }}>{c.stars}★</div>
                    <div style={{ fontSize:14,color:c.trend==="↑"?"#ef4444":c.trend==="↓"?"#22c55e":"#64748b",fontWeight:700 }}>{c.trend}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
