import { useState } from "react";

const PRODUCTS = [
  { id:1,  sku:"PRD-001", name:"iPhone 15 Case Black",     category:"Cases",      stock:3,   min:10, price:24.99, cost:8.50,  supplier:"TechParts GmbH",  lead_days:3,  sold_7d:18, sold_30d:72,  status:"critical" },
  { id:2,  sku:"PRD-002", name:"USB-C Cable 2m",           category:"Cables",     stock:8,   min:15, price:9.99,  cost:2.20,  supplier:"CableWorld",       lead_days:5,  sold_7d:22, sold_30d:89,  status:"low" },
  { id:3,  sku:"PRD-003", name:"Screen Protector iPhone",  category:"Protection", stock:2,   min:20, price:14.99, cost:3.10,  supplier:"TechParts GmbH",   lead_days:3,  sold_7d:31, sold_30d:124, status:"critical" },
  { id:4,  sku:"PRD-004", name:"Wireless Charger 15W",     category:"Chargers",   stock:45,  min:10, price:39.99, cost:12.00, supplier:"PowerHub",         lead_days:7,  sold_7d:8,  sold_30d:33,  status:"ok" },
  { id:5,  sku:"PRD-005", name:"Laptop Sleeve 15\"",       category:"Bags",       stock:12,  min:12, price:29.99, cost:9.50,  supplier:"BagSupply",        lead_days:10, sold_7d:6,  sold_30d:24,  status:"low" },
  { id:6,  sku:"PRD-006", name:"Bluetooth Mouse",          category:"Peripherals",stock:0,   min:8,  price:49.99, cost:18.00, supplier:"TechParts GmbH",   lead_days:5,  sold_7d:11, sold_30d:44,  status:"out" },
  { id:7,  sku:"PRD-007", name:"Mechanical Keyboard TKL",  category:"Peripherals",stock:7,   min:5,  price:89.99, cost:34.00, supplier:"KeyMaster",        lead_days:14, sold_7d:3,  sold_30d:12,  status:"ok" },
  { id:8,  sku:"PRD-008", name:"USB Hub 7-Port",           category:"Cables",     stock:1,   min:10, price:34.99, cost:11.50, supplier:"CableWorld",        lead_days:5,  sold_7d:14, sold_30d:58,  status:"critical" },
  { id:9,  sku:"PRD-009", name:"Monitor Stand Aluminium",  category:"Accessories",stock:19,  min:6,  price:59.99, cost:22.00, supplier:"DeskPro",          lead_days:7,  sold_7d:4,  sold_30d:16,  status:"ok" },
  { id:10, sku:"PRD-010", name:"Webcam 4K",                category:"Peripherals",stock:4,   min:8,  price:119.99,cost:48.00, supplier:"CamSupply",        lead_days:10, sold_7d:7,  sold_30d:28,  status:"low" },
];

const SC = {
  out:      { color:"#EF4444", bg:"rgba(239,68,68,.12)",   label:"OUT OF STOCK",  emoji:"💀" },
  critical: { color:"#F97316", bg:"rgba(249,115,22,.12)",  label:"CRITICAL",      emoji:"🚨" },
  low:      { color:"#F59E0B", bg:"rgba(245,158,11,.12)",  label:"LOW STOCK",     emoji:"⚠️" },
  ok:       { color:"#22C55E", bg:"rgba(34,197,94,.1)",    label:"OK",            emoji:"✅" },
};

function DaysLeft({ sold_7d, stock }) {
  if (stock === 0) return <span style={{ color:"#EF4444", fontWeight:800 }}>OUT</span>;
  const daily = sold_7d / 7;
  if (daily === 0) return <span style={{ color:"#64748B" }}>∞</span>;
  const days = Math.floor(stock / daily);
  const color = days < 3 ? "#EF4444" : days < 7 ? "#F97316" : days < 14 ? "#F59E0B" : "#22C55E";
  return <span style={{ color, fontWeight:800 }}>{days}d</span>;
}

export default function StockAlert() {
  const [sel, setSel] = useState(null);
  const [filter, setFilter] = useState("all");
  const [reorderList, setReorderList] = useState([]);
  const [search, setSearch] = useState("");

  const filtered = PRODUCTS
    .filter(p => filter === "all" || p.status === filter)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const o = { out:0, critical:1, low:2, ok:3 };
      return o[a.status] - o[b.status];
    });

  const urgent = PRODUCTS.filter(p => p.status === "out" || p.status === "critical").length;
  const outOfStock = PRODUCTS.filter(p => p.status === "out").length;
  const totalValue = PRODUCTS.reduce((s, p) => s + p.stock * p.cost, 0);
  const reorderValue = PRODUCTS.filter(p => p.status !== "ok").reduce((s, p) => s + (p.min * 2 - p.stock) * p.cost, 0);

  const addToReorder = (p) => {
    if (!reorderList.find(r => r.id === p.id)) setReorderList(l => [...l, p]);
  };

  return (
    <div style={{ background:"#06080A", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fI .25s ease} .row:hover{background:rgba(249,115,22,.025)!important}`}</style>

      <header style={{ background:"#080B0E", borderBottom:"1px solid #111820", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#F97316,#EA580C)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>📦</div>
          <span style={{ fontWeight:900, fontSize:16 }}>StockAlert</span>
          <span style={{ fontSize:11, color:"#F97316", background:"rgba(249,115,22,.1)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>E-COMMERCE</span>
        </div>
        <div style={{ display:"flex", gap:10, alignItems:"center" }}>
          {urgent > 0 && <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#FCA5A5", fontWeight:700 }}>🚨 {urgent} products need reorder</div>}
          {reorderList.length > 0 && (
            <button style={{ background:"#F97316", color:"#fff", border:"none", borderRadius:9, padding:"8px 18px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:13 }}>
              🛒 Reorder ({reorderList.length}) →
            </button>
          )}
        </div>
      </header>

      {/* KPI */}
      <div style={{ background:"#080B0E", borderBottom:"1px solid #111820", padding:"14px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:12, maxWidth:1000 }}>
          {[
            { label:"Out of Stock",    value:outOfStock,             color:"#EF4444", icon:"💀" },
            { label:"Critical (<min)", value:PRODUCTS.filter(p=>p.status==="critical").length, color:"#F97316", icon:"🚨" },
            { label:"Low Stock",       value:PRODUCTS.filter(p=>p.status==="low").length, color:"#F59E0B", icon:"⚠️" },
            { label:"Stock Value",     value:`€${totalValue.toFixed(0)}`, color:"#22C55E", icon:"💰" },
            { label:"Reorder Budget",  value:`€${reorderValue.toFixed(0)}`, color:"#818CF8", icon:"🛒" },
          ].map(k => (
            <div key={k.label} style={{ background:"#0D1018", border:"1px solid #111820", borderRadius:11, padding:"13px 15px", borderLeft:`3px solid ${k.color}` }}>
              <div style={{ fontSize:18, marginBottom:6 }}>{k.icon}</div>
              <div style={{ fontSize:20, fontWeight:900, color:k.color }}>{k.value}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:2 }}>{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"22px 24px" }}>
        {/* FILTERS */}
        <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ position:"relative", flex:1, minWidth:200 }}>
            <span style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", color:"#475569" }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search SKU or product name..."
              style={{ width:"100%", background:"#0D1018", border:"1px solid #1E293B", borderRadius:9, padding:"8px 12px 8px 32px", color:"#fff", fontSize:13, outline:"none" }} />
          </div>
          {[["all","All"],["out","💀 Out"],["critical","🚨 Critical"],["low","⚠️ Low"],["ok","✅ OK"]].map(([v,l]) => (
            <button key={v} onClick={() => setFilter(v)}
              style={{ background:filter===v?"rgba(249,115,22,.1)":"transparent", color:filter===v?"#F97316":"#64748B", border:`1px solid ${filter===v?"rgba(249,115,22,.3)":"#1E293B"}`, borderRadius:8, padding:"7px 13px", cursor:"pointer", fontSize:12, fontWeight:600, fontFamily:"Inter,sans-serif" }}>{l}</button>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:sel?"1fr 320px":"1fr", gap:16 }}>
          {/* TABLE */}
          <div style={{ background:"#0D1018", border:"1px solid #111820", borderRadius:16, overflow:"hidden" }}>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr 80px", padding:"9px 18px", borderBottom:"1px solid #111820", fontSize:10, color:"#475569", fontWeight:700 }}>
              <span>PRODUCT</span><span>STOCK</span><span>MIN</span><span>DAILY SALES</span><span>DAYS LEFT</span><span>STATUS</span><span>ACTION</span>
            </div>
            {filtered.map(p => {
              const sc = SC[p.status];
              return (
                <div key={p.id} className="row" onClick={() => setSel(sel?.id === p.id ? null : p)}
                  style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr 80px", padding:"12px 18px", borderBottom:"1px solid rgba(255,255,255,.03)", cursor:"pointer", background:sel?.id===p.id?"rgba(249,115,22,.04)":"transparent", alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13 }}>{p.name}</div>
                    <div style={{ fontSize:11, color:"#475569" }}>{p.sku} · {p.category}</div>
                  </div>
                  <div style={{ fontWeight:900, fontSize:16, color:p.stock===0?"#EF4444":p.stock<=p.min?"#F97316":"#22C55E" }}>{p.stock}</div>
                  <div style={{ fontSize:13, color:"#64748B" }}>{p.min}</div>
                  <div style={{ fontSize:13, color:"#94A3B8" }}>{(p.sold_7d/7).toFixed(1)}/day</div>
                  <DaysLeft sold_7d={p.sold_7d} stock={p.stock} />
                  <span style={{ background:sc.bg, color:sc.color, borderRadius:6, padding:"3px 8px", fontSize:10, fontWeight:700, width:"fit-content" }}>{sc.emoji} {sc.label}</span>
                  <button onClick={e => { e.stopPropagation(); addToReorder(p); }}
                    style={{ background:reorderList.find(r=>r.id===p.id)?"rgba(34,197,94,.1)":"rgba(249,115,22,.1)", color:reorderList.find(r=>r.id===p.id)?"#22C55E":"#F97316", border:"none", borderRadius:7, padding:"5px 10px", cursor:"pointer", fontSize:11, fontWeight:700, fontFamily:"Inter,sans-serif" }}>
                    {reorderList.find(r=>r.id===p.id) ? "✓ Added" : "+ Order"}
                  </button>
                </div>
              );
            })}
          </div>

          {/* DETAIL */}
          {sel && (
            <div className="fade" style={{ background:"#0D1018", border:`1px solid ${SC[sel.status].color}44`, borderRadius:16, padding:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                <div><div style={{ fontWeight:900, fontSize:16 }}>{sel.name}</div><div style={{ fontSize:11, color:"#475569" }}>{sel.sku}</div></div>
                <button onClick={() => setSel(null)} style={{ background:"none", border:"none", color:"#475569", cursor:"pointer", fontSize:22 }}>×</button>
              </div>

              {/* STOCK VISUAL */}
              <div style={{ background:"#060A0E", borderRadius:12, padding:16, marginBottom:14, textAlign:"center" }}>
                <div style={{ fontSize:11, color:"#475569", fontWeight:700, marginBottom:6 }}>CURRENT STOCK</div>
                <div style={{ fontSize:52, fontWeight:900, color:SC[sel.status].color }}>{sel.stock}</div>
                <div style={{ fontSize:12, color:"#475569" }}>units · min {sel.min}</div>
                <div style={{ height:6, background:"#1E293B", borderRadius:100, overflow:"hidden", marginTop:10 }}>
                  <div style={{ width:`${Math.min(100, (sel.stock/sel.min)*100)}%`, height:"100%", background:SC[sel.status].color, borderRadius:100 }} />
                </div>
              </div>

              {/* REORDER SUGGESTION */}
              <div style={{ background:"rgba(249,115,22,.05)", border:"1px solid rgba(249,115,22,.2)", borderRadius:11, padding:"12px 14px", marginBottom:14 }}>
                <div style={{ fontSize:10, color:"#F97316", fontWeight:700, marginBottom:6 }}>🤖 AI REORDER SUGGESTION</div>
                <div style={{ fontSize:13, color:"#CBD5E1", lineHeight:1.6 }}>
                  Order <strong style={{ color:"#F97316" }}>{sel.min * 2 - sel.stock} units</strong> from {sel.supplier}.<br />
                  Lead time: {sel.lead_days} days · Est. cost: <strong style={{ color:"#22C55E" }}>€{((sel.min * 2 - sel.stock) * sel.cost).toFixed(2)}</strong>
                </div>
              </div>

              {[["📦","Supplier",sel.supplier],["🚚","Lead Time",`${sel.lead_days} days`],["💰","Sale Price",`€${sel.price}`],["📊","Cost Price",`€${sel.cost}`],["📈","Margin",`${Math.round((sel.price-sel.cost)/sel.price*100)}%`],["🛒","Sold 7d",sel.sold_7d+" units"],["📅","Sold 30d",sel.sold_30d+" units"]].map(([ic,l,v]) => (
                <div key={l} style={{ display:"flex", gap:10, padding:"7px 0", borderBottom:"1px solid rgba(255,255,255,.04)", fontSize:13 }}>
                  <span>{ic}</span><span style={{ color:"#64748B", flex:1 }}>{l}</span><span style={{ fontWeight:700 }}>{v}</span>
                </div>
              ))}

              <button onClick={() => addToReorder(sel)} style={{ width:"100%", marginTop:14, background:reorderList.find(r=>r.id===sel.id)?"rgba(34,197,94,.1)":"linear-gradient(135deg,#F97316,#EA580C)", color:reorderList.find(r=>r.id===sel.id)?"#22C55E":"#fff", border:reorderList.find(r=>r.id===sel.id)?"1px solid rgba(34,197,94,.2)":"none", borderRadius:9, padding:"12px", fontWeight:800, cursor:"pointer", fontSize:14, fontFamily:"Inter,sans-serif" }}>
                {reorderList.find(r=>r.id===sel.id) ? "✓ Added to Reorder List" : "🛒 Add to Reorder List"}
              </button>
            </div>
          )}
        </div>

        {/* REORDER PANEL */}
        {reorderList.length > 0 && (
          <div className="fade" style={{ background:"#0D1018", border:"1px solid rgba(34,197,94,.2)", borderRadius:16, padding:22, marginTop:18 }}>
            <div style={{ fontWeight:800, fontSize:14, marginBottom:14, color:"#22C55E" }}>🛒 Reorder List ({reorderList.length} items)</div>
            {reorderList.map(p => (
              <div key={p.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,.04)" }}>
                <div><div style={{ fontWeight:600, fontSize:13 }}>{p.name}</div><div style={{ fontSize:11, color:"#475569" }}>Supplier: {p.supplier} · {p.lead_days}d lead</div></div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontWeight:800, color:"#F97316" }}>{p.min * 2 - p.stock} units</div>
                  <div style={{ fontSize:11, color:"#22C55E" }}>€{((p.min*2-p.stock)*p.cost).toFixed(2)}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop:12, display:"flex", gap:10 }}>
              <button style={{ flex:1, background:"#22C55E", color:"#fff", border:"none", borderRadius:9, padding:"11px", fontWeight:800, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:14 }}>📧 Send to Suppliers</button>
              <button onClick={() => setReorderList([])} style={{ background:"transparent", color:"#64748B", border:"1px solid #1E293B", borderRadius:9, padding:"11px 16px", cursor:"pointer", fontFamily:"Inter,sans-serif" }}>Clear</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
