import { useState } from "react";

const PRODUCTS = [
  {
    id:1, name:"iPhone 15 128GB Case", category:"Cases", our_price:24.99,
    competitors:[
      { name:"Amazon",     price:21.99, url:"amazon.de", last_check:"10 min ago", trend:"down" },
      { name:"eBay",       price:26.50, url:"ebay.de",   last_check:"15 min ago", trend:"up"   },
      { name:"Otto",       price:23.99, url:"otto.de",   last_check:"1h ago",     trend:"flat" },
      { name:"Idealo",     price:19.99, url:"idealo.de", last_check:"30 min ago", trend:"down" },
    ],
    alerts:["Amazon dropped €2 — you're now 14% above market", "Idealo lowest price: €19.99 — undercuts you by €5"],
    recommendation:"reduce",
  },
  {
    id:2, name:"USB-C Cable 2m Braided", category:"Cables", our_price:9.99,
    competitors:[
      { name:"Amazon",     price:12.99, url:"amazon.de", last_check:"8 min ago",  trend:"up"   },
      { name:"Media Markt",price:11.99, url:"mm.de",     last_check:"20 min ago", trend:"flat" },
      { name:"Idealo",     price:8.99,  url:"idealo.de", last_check:"45 min ago", trend:"flat" },
      { name:"Alibaba",    price:4.50,  url:"alibaba.com",last_check:"1d ago",    trend:"down" },
    ],
    alerts:["Amazon is €3 above you — opportunity to raise price slightly"],
    recommendation:"raise",
  },
  {
    id:3, name:"Wireless Charger 15W Qi2", category:"Chargers", our_price:39.99,
    competitors:[
      { name:"Amazon",     price:37.99, url:"amazon.de", last_check:"5 min ago",  trend:"down" },
      { name:"Saturn",     price:42.99, url:"saturn.de", last_check:"1h ago",     trend:"flat" },
      { name:"eBay",       price:34.99, url:"ebay.de",   last_check:"25 min ago", trend:"down" },
      { name:"Idealo",     price:35.99, url:"idealo.de", last_check:"30 min ago", trend:"down" },
    ],
    alerts:["Market trending DOWN — eBay at €34.99, 13% below you"],
    recommendation:"watch",
  },
  {
    id:4, name:"Laptop Sleeve 15\" Neoprene", category:"Bags", our_price:29.99,
    competitors:[
      { name:"Amazon",     price:27.99, url:"amazon.de", last_check:"12 min ago", trend:"flat" },
      { name:"Zalando",    price:32.99, url:"zalando.de",last_check:"2h ago",     trend:"up"   },
      { name:"eBay",       price:24.99, url:"ebay.de",   last_check:"40 min ago", trend:"down" },
      { name:"Idealo",     price:23.50, url:"idealo.de", last_check:"1h ago",     trend:"down" },
    ],
    alerts:["You are 28% above Idealo minimum — losing price-sensitive buyers"],
    recommendation:"reduce",
  },
  {
    id:5, name:"Webcam 4K USB-C", category:"Peripherals", our_price:119.99,
    competitors:[
      { name:"Amazon",     price:114.99, url:"amazon.de", last_check:"3 min ago",  trend:"down" },
      { name:"Media Markt",price:129.99, url:"mm.de",     last_check:"3h ago",     trend:"flat" },
      { name:"Saturn",     price:124.99, url:"saturn.de", last_check:"1h ago",     trend:"flat" },
      { name:"Idealo",     price:109.99, url:"idealo.de", last_check:"20 min ago", trend:"down" },
    ],
    alerts:["Amazon dropped to €114.99 — you are marginally above", "Idealo best price €109.99 — opportunity to match"],
    recommendation:"watch",
  },
];

const REC = {
  reduce: { color:"#EF4444", bg:"rgba(239,68,68,.1)",  label:"↓ Lower Price", icon:"📉" },
  raise:  { color:"#22C55E", bg:"rgba(34,197,94,.1)",  label:"↑ Raise Price", icon:"📈" },
  watch:  { color:"#F59E0B", bg:"rgba(245,158,11,.1)", label:"👁 Monitor",    icon:"👁" },
};

const TREND_ICON = { up:"↑", down:"↓", flat:"→" };
const TREND_COLOR = { up:"#22C55E", down:"#EF4444", flat:"#64748B" };

const HISTORY_DATA = [
  { date:"Apr 1", our:24.99, market:22.50 },
  { date:"Apr 2", our:24.99, market:21.99 },
  { date:"Apr 3", our:22.99, market:21.50 },
  { date:"Apr 4", our:22.99, market:20.99 },
  { date:"Apr 5", our:24.99, market:19.99 },
  { date:"Apr 6", our:24.99, market:19.99 },
];

export default function PriceWatcher() {
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState("dashboard");
  const [filter, setFilter] = useState("all");

  const alerts_count = PRODUCTS.reduce((s,p) => s + p.alerts.length, 0);
  const reduce_count = PRODUCTS.filter(p => p.recommendation === "reduce").length;
  const raise_count  = PRODUCTS.filter(p => p.recommendation === "raise").length;

  const filtered = PRODUCTS.filter(p => filter === "all" || p.recommendation === filter);

  const marketMin = (p) => Math.min(...p.competitors.map(c => c.price));
  const marketAvg = (p) => (p.competitors.reduce((s,c)=>s+c.price,0)/p.competitors.length).toFixed(2);
  const positionVsMarket = (p) => (((p.our_price - marketMin(p)) / marketMin(p)) * 100).toFixed(1);

  return (
    <div style={{ background:"#070A10", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fI .25s ease}`}</style>

      <header style={{ background:"#090C14", borderBottom:"1px solid #111927", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#6366F1,#4F46E5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>🔭</div>
          <span style={{ fontWeight:900, fontSize:16 }}>PriceWatcher</span>
          <span style={{ fontSize:11, color:"#818CF8", background:"rgba(99,102,241,.12)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>LIVE</span>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>
            🔔 {alerts_count} price alerts
          </div>
          <div style={{ background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#86EFAC", fontWeight:700 }}>
            📈 {raise_count} raise opportunities
          </div>
        </div>
      </header>

      <div style={{ background:"#090C14", borderBottom:"1px solid #111927", padding:"0 24px", display:"flex", gap:4 }}>
        {[["dashboard","📊 Dashboard"],["alerts","🔔 Alerts"],["history","📈 History"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ background:"none",border:"none",color:tab===k?"#818CF8":"#64748B",fontWeight:tab===k?800:500,fontSize:14,cursor:"pointer",padding:"13px 16px",borderBottom:`2px solid ${tab===k?"#818CF8":"transparent"}`,fontFamily:"Inter,sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>

        {/* KPI */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:12, marginBottom:22 }}>
          {[
            { label:"Products Tracked",  value:PRODUCTS.length, icon:"🔭", color:"#818CF8" },
            { label:"Price Alerts",       value:alerts_count,    icon:"🔔", color:"#EF4444" },
            { label:"Reduce Price",       value:reduce_count,    icon:"📉", color:"#F97316" },
            { label:"Raise Price",        value:raise_count,     icon:"📈", color:"#22C55E" },
            { label:"Competitors",        value:"4 shops",       icon:"🏪", color:"#F59E0B" },
          ].map(k => (
            <div key={k.label} style={{ background:"#0D1018", border:"1px solid #111927", borderRadius:12, padding:16, borderLeft:`3px solid ${k.color}` }}>
              <div style={{ fontSize:18, marginBottom:7 }}>{k.icon}</div>
              <div style={{ fontSize:22, fontWeight:900, color:k.color }}>{k.value}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:3 }}>{k.label}</div>
            </div>
          ))}
        </div>

        {tab === "dashboard" && (
          <div className="fade">
            {/* FILTER */}
            <div style={{ display:"flex", gap:8, marginBottom:16 }}>
              {[["all","All"],["reduce","📉 Reduce"],["raise","📈 Raise"],["watch","👁 Watch"]].map(([v,l]) => (
                <button key={v} onClick={() => setFilter(v)}
                  style={{ background:filter===v?"rgba(99,102,241,.12)":"transparent", color:filter===v?"#818CF8":"#64748B", border:`1px solid ${filter===v?"rgba(99,102,241,.3)":"#1E293B"}`, borderRadius:8, padding:"6px 13px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif" }}>{l}</button>
              ))}
            </div>

            <div style={{ display:"grid", gridTemplateColumns:sel?"1fr 340px":"1fr", gap:16 }}>
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {filtered.map(p => {
                  const mn = marketMin(p), avg = marketAvg(p);
                  const pos = positionVsMarket(p);
                  const rc = REC[p.recommendation];
                  return (
                    <div key={p.id} onClick={() => setSel(sel?.id===p.id?null:p)}
                      style={{ background:"#0D1018", border:`1px solid ${sel?.id===p.id?"rgba(99,102,241,.3)":"#111927"}`, borderRadius:14, padding:"18px 20px", cursor:"pointer" }}
                      onMouseEnter={e => e.currentTarget.style.borderColor="rgba(99,102,241,.2)"}
                      onMouseLeave={e => e.currentTarget.style.borderColor=sel?.id===p.id?"rgba(99,102,241,.3)":"#111927"}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                        <div>
                          <div style={{ fontWeight:800, fontSize:15 }}>{p.name}</div>
                          <div style={{ fontSize:12, color:"#475569" }}>{p.category}</div>
                        </div>
                        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                          <span style={{ background:rc.bg, color:rc.color, borderRadius:7, padding:"4px 12px", fontSize:12, fontWeight:700 }}>{rc.icon} {rc.label}</span>
                          <div style={{ textAlign:"right" }}>
                            <div style={{ fontWeight:900, fontSize:18 }}>€{p.our_price}</div>
                            <div style={{ fontSize:11, color:parseFloat(pos)>5?"#EF4444":parseFloat(pos)<-5?"#22C55E":"#F59E0B" }}>
                              {parseFloat(pos)>0?"+":""}{pos}% vs lowest
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* COMPETITOR BARS */}
                      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 }}>
                        {p.competitors.map(c => (
                          <div key={c.name} style={{ background:"#131820", borderRadius:9, padding:"10px 12px" }}>
                            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                              <span style={{ fontSize:11, fontWeight:700, color:"#94A3B8" }}>{c.name}</span>
                              <span style={{ fontSize:12, color:TREND_COLOR[c.trend], fontWeight:800 }}>{TREND_ICON[c.trend]}</span>
                            </div>
                            <div style={{ fontWeight:900, fontSize:15, color:c.price<p.our_price?"#EF4444":c.price>p.our_price?"#22C55E":"#F59E0B" }}>€{c.price}</div>
                            <div style={{ fontSize:9, color:"#475569", marginTop:2 }}>{c.last_check}</div>
                          </div>
                        ))}
                      </div>

                      {p.alerts.length > 0 && (
                        <div style={{ marginTop:12, display:"flex", flexDirection:"column", gap:4 }}>
                          {p.alerts.map((a,i) => (
                            <div key={i} style={{ fontSize:12, color:"#FCA5A5", background:"rgba(239,68,68,.05)", borderRadius:7, padding:"5px 10px", border:"1px solid rgba(239,68,68,.15)" }}>
                              🔔 {a}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {sel && (
                <div className="fade" style={{ background:"#0D1018", border:"1px solid rgba(99,102,241,.25)", borderRadius:16, padding:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                    <div><div style={{ fontWeight:900, fontSize:15 }}>{sel.name}</div></div>
                    <button onClick={() => setSel(null)} style={{ background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:22 }}>×</button>
                  </div>
                  <div style={{ background:"#060810", borderRadius:12, padding:16, marginBottom:14, display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                    {[["Our Price",`€${sel.our_price}`],["Market Min",`€${marketMin(sel)}`],["Market Avg",`€${marketAvg(sel)}`],["Position",`${positionVsMarket(sel)}% vs min`]].map(([l,v]) => (
                      <div key={l} style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10, color:"#475569", fontWeight:700 }}>{l}</div>
                        <div style={{ fontSize:18, fontWeight:900, marginTop:4 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background:REC[sel.recommendation].bg, border:`1px solid ${REC[sel.recommendation].color}44`, borderRadius:11, padding:"12px 14px", marginBottom:14 }}>
                    <div style={{ fontSize:10, color:REC[sel.recommendation].color, fontWeight:700, marginBottom:4 }}>AI RECOMMENDATION</div>
                    <div style={{ fontSize:13, color:"#CBD5E1" }}>
                      {sel.recommendation === "reduce" && `Lower to €${(marketMin(sel)*1.05).toFixed(2)} — 5% above market floor. Increases conversion.`}
                      {sel.recommendation === "raise" && `Raise to €${(Math.min(...sel.competitors.map(c=>c.price))*0.98).toFixed(2)} — still below market, higher margin.`}
                      {sel.recommendation === "watch" && `Market is shifting. Monitor daily. Don't act yet — wait for trend confirmation.`}
                    </div>
                  </div>
                  {sel.alerts.map((a,i) => (
                    <div key={i} style={{ fontSize:12, color:"#FCA5A5", background:"rgba(239,68,68,.05)", borderRadius:8, padding:"8px 12px", marginBottom:8, border:"1px solid rgba(239,68,68,.15)" }}>🔔 {a}</div>
                  ))}
                  <button style={{ width:"100%", marginTop:6, background:"linear-gradient(135deg,#6366F1,#4F46E5)", color:"#fff", border:"none", borderRadius:9, padding:"12px", fontWeight:800, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:14 }}>
                    ✏️ Update Price Now
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "alerts" && (
          <div className="fade">
            <div style={{ marginBottom:14, fontWeight:800, fontSize:15 }}>🔔 All Active Alerts</div>
            {PRODUCTS.filter(p=>p.alerts.length>0).map(p => (
              <div key={p.id} style={{ background:"#0D1018", border:"1px solid rgba(239,68,68,.2)", borderRadius:14, padding:"16px 20px", marginBottom:12, borderLeft:"4px solid #EF4444" }}>
                <div style={{ fontWeight:800, fontSize:14, marginBottom:8 }}>{p.name} <span style={{ fontWeight:400, color:"#64748B", fontSize:12 }}>· Our price: €{p.our_price}</span></div>
                {p.alerts.map((a,i) => (
                  <div key={i} style={{ fontSize:13, color:"#FCA5A5", marginBottom:4 }}>⚠️ {a}</div>
                ))}
                <div style={{ marginTop:10, display:"flex", gap:8 }}>
                  <button style={{ background:"rgba(239,68,68,.1)", color:"#FCA5A5", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"Inter,sans-serif" }}>Update Price</button>
                  <button style={{ background:"transparent", color:"#64748B", border:"1px solid #1E293B", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:12, fontFamily:"Inter,sans-serif" }}>Dismiss</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "history" && (
          <div className="fade">
            <div style={{ background:"#0D1018", border:"1px solid #111927", borderRadius:16, padding:22 }}>
              <div style={{ fontWeight:800, fontSize:14, marginBottom:4 }}>Price History — iPhone 15 Case</div>
              <div style={{ fontSize:12, color:"#64748B", marginBottom:20 }}>Our price vs. market average · Last 6 days</div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:14, height:120, marginBottom:10 }}>
                {HISTORY_DATA.map((d,i) => {
                  const maxV = 30;
                  return (
                    <div key={d.date} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                      <div style={{ width:"100%", display:"flex", gap:3, alignItems:"flex-end", height:100 }}>
                        <div style={{ flex:1, background:"#6366F1", borderRadius:"4px 4px 0 0", height:`${(d.our/maxV)*100}px` }} />
                        <div style={{ flex:1, background:"rgba(239,68,68,.5)", borderRadius:"4px 4px 0 0", height:`${(d.market/maxV)*100}px` }} />
                      </div>
                      <div style={{ fontSize:10, color:"#475569" }}>{d.date}</div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display:"flex", gap:16 }}>
                <div style={{ display:"flex", gap:6, alignItems:"center" }}><div style={{ width:12, height:12, borderRadius:3, background:"#6366F1" }}/><span style={{ fontSize:12, color:"#64748B" }}>Our Price</span></div>
                <div style={{ display:"flex", gap:6, alignItems:"center" }}><div style={{ width:12, height:12, borderRadius:3, background:"rgba(239,68,68,.5)" }}/><span style={{ fontSize:12, color:"#64748B" }}>Market Min</span></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
