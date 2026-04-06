import { useState } from "react";

const MENU = [
  { id:1,  name:"Burger Classic",      cat:"Burger",  price:12.90, sold_today:47, sold_week:318, margin:72, trend:8,   score:94, rec:"⭐ TOP SELLER", badge:"hot" },
  { id:2,  name:"Veggie Wrap",          cat:"Wraps",   price:10.50, sold_today:12, sold_week:71,  margin:68, trend:-22, score:38, rec:"❌ Cut — drops every week", badge:"cut" },
  { id:3,  name:"Truffle Fries",        cat:"Sides",   price:6.90,  sold_today:39, sold_week:256, margin:81, trend:14,  score:91, rec:"⭐ Upsell with Burger", badge:"hot" },
  { id:4,  name:"Pulled Pork Burger",   cat:"Burger",  price:14.50, sold_today:31, sold_week:198, margin:65, trend:5,   score:82, rec:"✅ Healthy seller", badge:"ok" },
  { id:5,  name:"Caesar Salad",         cat:"Salads",  price:9.90,  sold_today:8,  sold_week:44,  margin:74, trend:-35, score:22, rec:"❌ Worst performer — cut or rework", badge:"cut" },
  { id:6,  name:"Cheesecake",           cat:"Desserts",price:5.50,  sold_today:21, sold_week:134, margin:78, trend:3,   score:76, rec:"✅ Consistent dessert", badge:"ok" },
  { id:7,  name:"Fish & Chips",         cat:"Mains",   price:13.90, sold_today:6,  sold_week:29,  margin:58, trend:-41, score:14, rec:"❌ Remove — low margin + low sales", badge:"cut" },
  { id:8,  name:"BBQ Ribs",             cat:"Mains",   price:18.90, sold_today:14, sold_week:89,  margin:62, trend:11,  score:71, rec:"✅ Needs promotion", badge:"ok" },
  { id:9,  name:"Strawberry Shake",     cat:"Drinks",  price:5.90,  sold_today:28, sold_week:187, margin:85, trend:19,  score:93, rec:"⭐ Best margin item!", badge:"hot" },
  { id:10, name:"Sparkling Water",      cat:"Drinks",  price:2.50,  sold_today:55, sold_week:381, margin:91, trend:2,   score:88, rec:"✅ High volume standard", badge:"ok" },
  { id:11, name:"Onion Rings",          cat:"Sides",   price:4.90,  sold_today:18, sold_week:98,  margin:79, trend:-8,  score:55, rec:"⚠️ Declining — watch", badge:"warn" },
  { id:12, name:"Chocolate Lava Cake",  cat:"Desserts",price:6.50,  sold_today:9,  sold_week:48,  margin:71, trend:-18, score:33, rec:"❌ Underperformer — replace", badge:"cut" },
];

const BADGE_C = { hot:"#22C55E", ok:"#60A5FA", warn:"#F59E0B", cut:"#EF4444" };
const BADGE_BG = { hot:"rgba(34,197,94,.1)", ok:"rgba(96,165,250,.1)", warn:"rgba(245,158,11,.1)", cut:"rgba(239,68,68,.1)" };
const BADGE_L = { hot:"TOP", ok:"OK", warn:"WATCH", cut:"CUT" };

const HOURLY = [
  {h:"11:00",orders:12},{h:"12:00",orders:38},{h:"13:00",orders:52},{h:"14:00",orders:41},
  {h:"15:00",orders:18},{h:"16:00",orders:14},{h:"17:00",orders:22},{h:"18:00",orders:45},
  {h:"19:00",orders:61},{h:"20:00",orders:58},{h:"21:00",orders:34},{h:"22:00",orders:19},
];

export default function MenuPulse() {
  const [tab,setTab] = useState("live");
  const [cat,setCat] = useState("All");
  const [sel,setSel] = useState(null);
  const cats = ["All",...[...new Set(MENU.map(m=>m.cat))]];
  const filtered = MENU.filter(m=>cat==="All"||m.cat===cat).sort((a,b)=>b.score-a.score);
  const maxH = Math.max(...HOURLY.map(h=>h.orders));
  const revenue_today = MENU.reduce((s,m)=>s+m.sold_today*m.price,0);
  const cuts = MENU.filter(m=>m.badge==="cut").length;

  return (
    <div style={{ background:"#080A0F", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0}to{opacity:1}} .fade{animation:fI .2s ease}`}</style>

      <header style={{ background:"#0A0C12", borderBottom:"1px solid #141828", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#F97316,#EA580C)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🍔</div>
          <span style={{ fontWeight:900, fontSize:16 }}>MenuPulse</span>
          <span style={{ fontSize:11, color:"#F97316", background:"rgba(249,115,22,.1)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>LIVE</span>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>
            🚨 {cuts} items recommended for cut
          </div>
          <div style={{ background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#86EFAC", fontWeight:700 }}>
            💰 €{revenue_today.toFixed(0)} today
          </div>
        </div>
      </header>

      <div style={{ background:"#0A0C12", borderBottom:"1px solid #141828", padding:"0 24px", display:"flex", gap:4 }}>
        {[["live","🔴 Live View"],["performance","📊 Performance"],["ai","🤖 AI Insights"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ background:"none",border:"none",color:tab===k?"#F97316":"#64748B",fontWeight:tab===k?800:500,fontSize:14,cursor:"pointer",padding:"13px 16px",borderBottom:`2px solid ${tab===k?"#F97316":"transparent"}`,fontFamily:"Inter,sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>

        {tab==="live" && (
          <div className="fade">
            {/* HOURLY CHART */}
            <div style={{ background:"#0D1018", border:"1px solid #141828", borderRadius:16, padding:22, marginBottom:18 }}>
              <div style={{ fontWeight:800, fontSize:14, marginBottom:16 }}>Orders per Hour — Today</div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:100 }}>
                {HOURLY.map(h=>(
                  <div key={h.h} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                    <div style={{ fontSize:10, color:"#F97316", fontWeight:700 }}>{h.orders}</div>
                    <div style={{ width:"100%", background:`linear-gradient(180deg,#F97316,#EA580C)`, borderRadius:"4px 4px 0 0", height:`${(h.orders/maxH)*80}px`, minHeight:4 }}/>
                    <div style={{ fontSize:9, color:"#475569", whiteSpace:"nowrap" }}>{h.h}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* FILTER CATS */}
            <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
              {cats.map(c=>(
                <button key={c} onClick={()=>setCat(c)} style={{ background:cat===c?"rgba(249,115,22,.12)":"transparent", color:cat===c?"#F97316":"#64748B", border:`1px solid ${cat===c?"rgba(249,115,22,.3)":"#1E293B"}`, borderRadius:8, padding:"6px 14px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif" }}>{c}</button>
              ))}
            </div>

            {/* MENU TABLE */}
            <div style={{ display:"grid", gridTemplateColumns:sel?"1fr 320px":"1fr", gap:16 }}>
              <div style={{ background:"#0D1018", border:"1px solid #141828", borderRadius:16, overflow:"hidden" }}>
                <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 80px", padding:"9px 18px", borderBottom:"1px solid #141828", fontSize:10, color:"#475569", fontWeight:700 }}>
                  <span>ITEM</span><span>TODAY</span><span>WEEK</span><span>MARGIN</span><span>TREND</span><span>SCORE</span>
                </div>
                {filtered.map(m=>(
                  <div key={m.id} onClick={()=>setSel(sel?.id===m.id?null:m)}
                    style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 80px", padding:"12px 18px", borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", background:sel?.id===m.id?"rgba(249,115,22,.04)":"transparent", alignItems:"center" }}
                    onMouseEnter={e=>e.currentTarget.style.background="rgba(249,115,22,.02)"}
                    onMouseLeave={e=>e.currentTarget.style.background=sel?.id===m.id?"rgba(249,115,22,.04)":"transparent"}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:13 }}>{m.name}</div>
                      <div style={{ fontSize:11, color:"#475569" }}>{m.cat} · €{m.price}</div>
                    </div>
                    <div style={{ fontWeight:700, fontSize:14 }}>{m.sold_today}</div>
                    <div style={{ fontWeight:700, fontSize:14 }}>{m.sold_week}</div>
                    <div style={{ fontWeight:700, fontSize:13, color:"#22C55E" }}>{m.margin}%</div>
                    <div style={{ fontWeight:900, fontSize:14, color:m.trend>0?"#22C55E":m.trend<-15?"#EF4444":"#F59E0B" }}>
                      {m.trend>0?"↑":"↓"}{Math.abs(m.trend)}%
                    </div>
                    <div>
                      <div style={{ width:36, height:36, borderRadius:8, background:BADGE_BG[m.badge], display:"flex", alignItems:"center", justifyContent:"center" }}>
                        <span style={{ fontWeight:900, fontSize:11, color:BADGE_C[m.badge] }}>{BADGE_L[m.badge]}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {sel && (
                <div style={{ background:"#0D1018", border:"1px solid rgba(249,115,22,.2)", borderRadius:16, padding:20 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                    <div style={{ fontWeight:900, fontSize:16 }}>{sel.name}</div>
                    <button onClick={()=>setSel(null)} style={{ background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:22 }}>×</button>
                  </div>
                  <div style={{ background:"#060810", borderRadius:12, padding:16, marginBottom:14, textAlign:"center" }}>
                    <div style={{ fontSize:40, fontWeight:900, color:BADGE_C[sel.badge] }}>{sel.score}</div>
                    <div style={{ fontSize:12, color:"#475569" }}>Performance Score / 100</div>
                    <div style={{ height:6, background:"#1E293B", borderRadius:100, overflow:"hidden", marginTop:10 }}>
                      <div style={{ width:`${sel.score}%`, height:"100%", background:BADGE_C[sel.badge], borderRadius:100 }}/>
                    </div>
                  </div>
                  <div style={{ background:`${BADGE_BG[sel.badge]}`, border:`1px solid ${BADGE_C[sel.badge]}44`, borderRadius:10, padding:"10px 14px", marginBottom:14 }}>
                    <div style={{ fontSize:11, color:BADGE_C[sel.badge], fontWeight:700, marginBottom:4 }}>AI RECOMMENDATION</div>
                    <div style={{ fontSize:13, color:"#CBD5E1" }}>{sel.rec}</div>
                  </div>
                  {[["Today",sel.sold_today+" portions"],["This week",sel.sold_week+" portions"],["Margin",sel.margin+"%"],["Weekly revenue","€"+(sel.sold_week*sel.price).toFixed(0)],["Trend",`${sel.trend>0?"+":""}${sel.trend}% vs last week`]].map(([l,v])=>(
                    <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:"1px solid rgba(255,255,255,.04)", fontSize:13 }}>
                      <span style={{ color:"#64748B" }}>{l}</span><span style={{ fontWeight:700 }}>{v}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab==="performance" && (
          <div className="fade">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <div style={{ background:"#0D1018", border:"1px solid #141828", borderRadius:16, padding:20 }}>
                <div style={{ fontWeight:800, fontSize:14, marginBottom:16, color:"#22C55E" }}>⭐ Top Performers</div>
                {MENU.filter(m=>m.badge==="hot").map(m=>(
                  <div key={m.id} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid rgba(255,255,255,.04)" }}>
                    <div><div style={{ fontWeight:700, fontSize:13 }}>{m.name}</div><div style={{ fontSize:11, color:"#475569" }}>{m.sold_week} sold this week</div></div>
                    <div style={{ textAlign:"right" }}><div style={{ fontWeight:900, color:"#22C55E" }}>€{(m.sold_week*m.price).toFixed(0)}</div><div style={{ fontSize:11, color:"#64748B" }}>{m.margin}% margin</div></div>
                  </div>
                ))}
              </div>
              <div style={{ background:"#0D1018", border:"1px solid #141828", borderRadius:16, padding:20 }}>
                <div style={{ fontWeight:800, fontSize:14, marginBottom:16, color:"#EF4444" }}>❌ Cut Candidates</div>
                {MENU.filter(m=>m.badge==="cut").map(m=>(
                  <div key={m.id} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid rgba(255,255,255,.04)" }}>
                    <div><div style={{ fontWeight:700, fontSize:13 }}>{m.name}</div><div style={{ fontSize:11, color:"#475569" }}>Trend: {m.trend}% · Score: {m.score}</div></div>
                    <button style={{ background:"rgba(239,68,68,.1)", color:"#EF4444", border:"1px solid rgba(239,68,68,.2)", borderRadius:7, padding:"5px 10px", cursor:"pointer", fontSize:11, fontWeight:700, fontFamily:"Inter,sans-serif" }}>Archive</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab==="ai" && (
          <div className="fade">
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {[
                { icon:"💡", title:"Quick Win: Bundle Truffle Fries with Burger Classic", color:"#22C55E", text:"Both items are top sellers. A bundle at €17.90 (saving €1.90) could increase avg. order value by 12-18%. Suggested name: 'The Classic Deal'." },
                { icon:"🚨", title:"Remove Fish & Chips — losing you money", color:"#EF4444", text:"Fish & Chips has a 58% margin (lowest on menu), sold only 29x this week, and is trending -41%. The kitchen time could be reallocated to BBQ Ribs which has higher demand and growth." },
                { icon:"📈", title:"Promote Strawberry Shake — 85% margin!", color:"#FBBF24", text:"Your highest-margin item. Currently ordered unprompted. Adding it as a upsell suggestion at checkout ('Would you like a shake? +€5.90') could add €300-500/week." },
                { icon:"⚠️", title:"Caesar Salad needs a rework", color:"#F97316", text:"8 orders today, -35% trend. Either update the recipe/price or replace with a trending salad option. Consider a Korean-inspired or Poke bowl alternative." },
              ].map((insight,i)=>(
                <div key={i} style={{ background:"#0D1018", border:`1px solid ${insight.color}33`, borderRadius:14, padding:20, borderLeft:`4px solid ${insight.color}` }}>
                  <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                    <span style={{ fontSize:24 }}>{insight.icon}</span>
                    <div>
                      <div style={{ fontWeight:800, fontSize:15, marginBottom:6, color:insight.color }}>{insight.title}</div>
                      <div style={{ fontSize:13, color:"#94A3B8", lineHeight:1.7 }}>{insight.text}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
