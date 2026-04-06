import { useState } from "react";

const SAAS_PRODUCTS = [
  // B2B Vertical SaaS
  { id:1,  name:"HandwerkPro",      tagline:"Jobber für Deutschland",          icon:"🔨", color:"#F97316", cat:"B2B Vertical", status:"live",    price:"89€/mo", desc:"Auftragsverwaltung, Angebote, Rechnungen für Handwerksbetriebe" },
  { id:2,  name:"TherapieBüro",     tagline:"Praxismanagement für Physios",    icon:"🦴", color:"#2563EB", cat:"B2B Vertical", status:"live",    price:"79€/mo", desc:"Terminbuchung, Patientenverwaltung, GKV/PKV-Abrechnung" },
  { id:3,  name:"BewertungsKI",     tagline:"Google Reviews auf Autopilot",    icon:"⭐", color:"#FBBF24", cat:"B2B Vertical", status:"live",    price:"49€/mo", desc:"Automatische Bewertungsanfragen, AI-Antworten, Dashboard" },
  { id:4,  name:"AngebotGPT",       tagline:"Angebote in 60 Sekunden",         icon:"📄", color:"#22C55E", cat:"B2B Vertical", status:"live",    price:"59€/mo", desc:"KI-gestützter Angebotsgenerator für Dienstleister" },
  { id:5,  name:"SprachAgent",      tagline:"KI-Rezeptionist 24/7",            icon:"📞", color:"#8B5CF6", cat:"B2B Vertical", status:"live",    price:"99€/mo", desc:"Telefonagent der Termine bucht, Fragen beantwortet" },
  { id:6,  name:"FotografenBüro",   tagline:"Studio Management für Fotografen",icon:"📸", color:"#EC4899", cat:"B2B Vertical", status:"live",    price:"69€/mo", desc:"Buchungen, Galerien, Rechnungen — alles in einer App" },
  { id:7,  name:"FreelancerBüro",   tagline:"Büro für Einzelunternehmer",      icon:"💼", color:"#0EA5E9", cat:"B2B Vertical", status:"live",    price:"39€/mo", desc:"Zeiterfassung, Rechnungen, Projektübersicht" },
  { id:8,  name:"InhaltAI",         tagline:"Content-Fabrik für KMU",          icon:"✍️", color:"#F59E0B", cat:"B2B Vertical", status:"live",    price:"49€/mo", desc:"AI generiert Blogposts, Social Posts, Newsletter" },

  // B2B Analytics / Ops
  { id:9,  name:"ChurnRadar",       tagline:"Predict churn before it happens", icon:"📡", color:"#EF4444", cat:"B2B Analytics", status:"ready",  price:"149€/mo", desc:"Customer health scores, usage drop alerts, save sequences" },
  { id:10, name:"ReviewHarvester",  tagline:"Reviews on autopilot",            icon:"⭐", color:"#FBBF24", cat:"B2B Analytics", status:"ready",  price:"79€/mo",  desc:"Multi-step follow-up sequences, AI reply generator" },
  { id:11, name:"MenuPulse",        tagline:"Real-time menu analytics",        icon:"🍔", color:"#F97316", cat:"B2B Analytics", status:"ready",  price:"59€/mo",  desc:"See what sells, what doesn't, AI cut/keep recommendations" },
  { id:12, name:"StaffMood",        tagline:"Anonymous team pulse",            icon:"💜", color:"#8B5CF6", cat:"B2B Analytics", status:"ready",  price:"49€/mo",  desc:"Weekly check-ins, mood trends, AI-suggested actions" },
  { id:13, name:"LeadTemp",         tagline:"Lead temperature for realtors",   icon:"🌡️", color:"#EF4444", cat:"B2B Analytics", status:"ready",  price:"89€/mo",  desc:"Hot/warm/cold scoring based on engagement + activity" },
  { id:14, name:"WarrantyVault",    tagline:"Warranty & service management",   icon:"🛡️", color:"#0EA5E9", cat:"B2B Analytics", status:"ready",  price:"69€/mo",  desc:"Warranty database, service alerts, expiry notifications" },
  { id:15, name:"ShiftSwap",        tagline:"Staff scheduling for gastro",     icon:"🔄", color:"#F97316", cat:"B2B Analytics", status:"ready",  price:"39€/mo",  desc:"Employees swap shifts themselves, manager just approves" },
  { id:16, name:"ClientPulse",      tagline:"Agency client health tracking",   icon:"📡", color:"#6366F1", cat:"B2B Analytics", status:"ready",  price:"99€/mo",  desc:"NPS tracking, silent client alerts, project health scores" },
  { id:17, name:"StockAlert",       tagline:"Smart inventory alerts",          icon:"📦", color:"#F97316", cat:"B2B Analytics", status:"ready",  price:"49€/mo",  desc:"Real-time stock monitoring, reorder suggestions, supplier management" },
  { id:18, name:"PriceWatcher",     tagline:"Competitor price monitoring",     icon:"🔭", color:"#6366F1", cat:"B2B Analytics", status:"ready",  price:"79€/mo",  desc:"Live price comparison vs. 4+ competitors, AI raise/reduce alerts" },

  // AI Tools
  { id:19, name:"AI Twin",          tagline:"Dein digitaler Klon",             icon:"🤖", color:"#818CF8", cat:"AI Tools", status:"live",   price:"99€/mo",  desc:"KI-Assistent der antwortet wie du — für Kundensupport" },
  { id:20, name:"ProposalEngine",   tagline:"Proposals that close deals",      icon:"🎯", color:"#22C55E", cat:"AI Tools", status:"live",   price:"69€/mo",  desc:"AI-powered proposal generator with templates" },
  { id:21, name:"TenderHunter",     tagline:"Never miss a tender",             icon:"🏹", color:"#F59E0B", cat:"AI Tools", status:"live",   price:"129€/mo", desc:"Automated tender monitoring + scoring for your niche" },
  { id:22, name:"MeetingROI",       tagline:"Every meeting has a cost",        icon:"⏱️", color:"#EF4444", cat:"AI Tools", status:"live",   price:"29€/mo",  desc:"Meeting cost calculator + AI summary + action items" },
  { id:23, name:"InvoiceWhisperer", tagline:"Invoices that pay themselves",    icon:"💰", color:"#22C55E", cat:"AI Tools", status:"live",   price:"49€/mo",  desc:"Smart invoice tracking, payment reminders, overdue alerts" },
  { id:24, name:"Creator Studio AI",tagline:"Deine digitale Persönlichkeit",   icon:"🎭", color:"#EC4899", cat:"AI Tools", status:"live",   price:"79€/mo",  desc:"Speech DNA, persona builder, AI ghostwriter in deinem Stil" },
];

const FLENSBURG_DEMOS = [
  { name:"Elite Aesthetik",      cat:"Beauty/Kosmetik",  phone:"–",              hot:true  },
  { name:"renailssance",         cat:"Nagelstudio",      phone:"0151 2242567",   hot:true  },
  { name:"Wimpern Ekstase",      cat:"Beauty",           phone:"–",              hot:true  },
  { name:"Kleintierpraxis Weiche",cat:"Tierarzt",        phone:"0461 502830",    hot:true  },
  { name:"Yogaschule Flensburg", cat:"Yoga/Fitness",     phone:"–",              hot:false },
  { name:"Kurz by Klein",        cat:"Hundesalon",       phone:"–",              hot:false },
  { name:"Ahoi Reinigung",       cat:"Reinigung",        phone:"0152 05138856",  hot:false },
  { name:"Friseur Istanbul",     cat:"Friseur",          phone:"–",              hot:false },
  { name:"Autoelektrik Petersen",cat:"KFZ",              phone:"04615 5900",     hot:false },
  { name:"Physio Gartenstadt",   cat:"Physiotherapie",   phone:"0461 5051511",   hot:false },
  { name:"Physio Klink",         cat:"Physiotherapie",   phone:"–",              hot:false },
  { name:"Physio Langecker",     cat:"Physiotherapie",   phone:"0461 12601",     hot:false },
  { name:"Physio Rudi Meyer",    cat:"Physiotherapie",   phone:"0461 1683900",   hot:false },
  { name:"Restaurant Flensburg", cat:"Restaurant",       phone:"–",              hot:false },
  { name:"Hundesalon",           cat:"Hundesalon",       phone:"–",              hot:false },
  { name:"Zahnarzt Flensburg",   cat:"Zahnarzt",         phone:"–",              hot:false },
];

const CATS = ["All", "B2B Vertical", "B2B Analytics", "AI Tools"];

export default function AiDLERHub() {
  const [tab, setTab] = useState("products");
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [sel, setSel] = useState(null);

  const filtered = SAAS_PRODUCTS
    .filter(p => cat === "All" || p.cat === cat)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.tagline.toLowerCase().includes(search.toLowerCase()));

  const totalMRR_potential = SAAS_PRODUCTS.reduce((s,p) => s + parseInt(p.price), 0);

  return (
    <div style={{ background:"#05070C", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        @keyframes fU{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .fU{animation:fU .4s ease}
        .pcard:hover{border-color:var(--acc)!important;transform:translateY(-3px)}
        .pcard{transition:all .18s;cursor:pointer}
        a{text-decoration:none;color:inherit}
      `}</style>

      {/* HEADER */}
      <header style={{ background:"#080B12", borderBottom:"1px solid #0F1525", padding:"0 32px", height:64, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:40, height:40, borderRadius:11, background:"linear-gradient(135deg,#6366F1,#8B5CF6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, boxShadow:"0 0 24px rgba(99,102,241,.4)" }}>🤖</div>
          <div>
            <div style={{ fontWeight:900, fontSize:20, letterSpacing:-0.5 }}>AiDLER</div>
            <div style={{ fontSize:11, color:"#475569" }}>AI Products · Flensburg · Rikardo Adler</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <div style={{ background:"rgba(99,102,241,.08)", border:"1px solid rgba(99,102,241,.2)", borderRadius:9, padding:"8px 16px", fontSize:13, color:"#818CF8", fontWeight:700 }}>
            {SAAS_PRODUCTS.length} Products
          </div>
          <div style={{ background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)", borderRadius:9, padding:"8px 16px", fontSize:13, color:"#86EFAC", fontWeight:700 }}>
            {FLENSBURG_DEMOS.length} Local Demos
          </div>
        </div>
      </header>

      {/* HERO */}
      <div style={{ background:"linear-gradient(180deg,#080B12 0%,#05070C 100%)", padding:"48px 32px 36px", textAlign:"center", borderBottom:"1px solid #0F1525" }}>
        <div className="fU" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(99,102,241,.1)", border:"1px solid rgba(99,102,241,.25)", borderRadius:100, padding:"6px 18px", fontSize:12, color:"#818CF8", fontWeight:700, marginBottom:20 }}>
          🚀 AiDLER Business — Built by Rikardo Adler · April 2026
        </div>
        <h1 className="fU" style={{ fontSize:"clamp(32px,5vw,56px)", fontWeight:900, lineHeight:1.08, letterSpacing:-2, marginBottom:14, animationDelay:".1s" }}>
          AI-powered tools<br/><span style={{ background:"linear-gradient(135deg,#6366F1,#8B5CF6,#EC4899)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>for real businesses.</span>
        </h1>
        <p className="fU" style={{ fontSize:16, color:"#94A3B8", maxWidth:540, margin:"0 auto 28px", lineHeight:1.7, animationDelay:".2s" }}>
          {SAAS_PRODUCTS.filter(p=>p.status==="live").length} live products · {SAAS_PRODUCTS.filter(p=>p.status==="ready").length} launching soon · Flensburg & beyond
        </p>

        {/* STATS ROW */}
        <div className="fU" style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap", animationDelay:".3s" }}>
          {[
            ["24","Products built"],
            ["23","Local demos"],
            ["€1.5k","MRR target M1"],
            ["13","Active leads"],
          ].map(([v,l]) => (
            <div key={l} style={{ background:"rgba(255,255,255,.03)", border:"1px solid #1E293B", borderRadius:12, padding:"14px 22px", textAlign:"center" }}>
              <div style={{ fontSize:24, fontWeight:900, color:"#818CF8" }}>{v}</div>
              <div style={{ fontSize:11, color:"#475569", marginTop:3 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TABS */}
      <div style={{ background:"#080B12", borderBottom:"1px solid #0F1525", padding:"0 32px", display:"flex", gap:4 }}>
        {[["products","🛠️ All Products"],["demos","📍 Flensburg Demos"],["revenue","💰 Revenue Model"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ background:"none",border:"none",color:tab===k?"#818CF8":"#64748B",fontWeight:tab===k?800:500,fontSize:14,cursor:"pointer",padding:"14px 18px",borderBottom:`2px solid ${tab===k?"#818CF8":"transparent"}`,fontFamily:"Inter,sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"28px 32px" }}>

        {tab === "products" && (
          <div className="fU">
            {/* SEARCH + FILTER */}
            <div style={{ display:"flex", gap:10, marginBottom:22, flexWrap:"wrap", alignItems:"center" }}>
              <div style={{ position:"relative", flex:1, minWidth:200 }}>
                <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:"#475569" }}>🔍</span>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
                  style={{ width:"100%", background:"#0D1018", border:"1px solid #1E293B", borderRadius:9, padding:"9px 12px 9px 34px", color:"#fff", fontSize:13, outline:"none" }} />
              </div>
              {CATS.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  style={{ background:cat===c?"rgba(99,102,241,.12)":"transparent", color:cat===c?"#818CF8":"#64748B", border:`1px solid ${cat===c?"rgba(99,102,241,.3)":"#1E293B"}`, borderRadius:8, padding:"8px 16px", cursor:"pointer", fontSize:13, fontWeight:cat===c?700:500, fontFamily:"Inter,sans-serif" }}>{c}</button>
              ))}
            </div>

            {/* GRID */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:14 }}>
              {filtered.map(p => (
                <div key={p.id} className="pcard" onClick={() => setSel(sel?.id===p.id?null:p)}
                  style={{ background:"#0D1018", border:`2px solid ${sel?.id===p.id?p.color+"66":"#111927"}`, borderRadius:16, padding:20, "--acc":p.color+"66" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:42, height:42, borderRadius:11, background:`${p.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{p.icon}</div>
                      <div>
                        <div style={{ fontWeight:900, fontSize:15 }}>{p.name}</div>
                        <div style={{ fontSize:11, color:"#475569" }}>{p.cat}</div>
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontWeight:800, fontSize:14, color:p.color }}>{p.price}</div>
                      <span style={{ background:p.status==="live"?"rgba(34,197,94,.1)":"rgba(99,102,241,.1)", color:p.status==="live"?"#22C55E":"#818CF8", borderRadius:5, padding:"2px 7px", fontSize:10, fontWeight:700 }}>{p.status==="live"?"✅ LIVE":"🚀 READY"}</span>
                    </div>
                  </div>
                  <div style={{ fontSize:13, color:"#818CF8", fontWeight:700, marginBottom:6 }}>{p.tagline}</div>
                  <div style={{ fontSize:12, color:"#64748B", lineHeight:1.6 }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "demos" && (
          <div className="fU">
            <div style={{ marginBottom:18 }}>
              <h2 style={{ fontSize:20, fontWeight:900, marginBottom:6 }}>📍 Flensburg Demo Factory</h2>
              <p style={{ fontSize:13, color:"#64748B" }}>Personalisierte Demos für echte lokale Betriebe — bereit zur Präsentation.</p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:12 }}>
              {FLENSBURG_DEMOS.map((d,i) => (
                <div key={i} style={{ background:"#0D1018", border:`1px solid ${d.hot?"rgba(239,68,68,.3)":"#111927"}`, borderRadius:14, padding:"16px 18px", borderLeft:d.hot?"4px solid #EF4444":"4px solid #1E293B" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                    <div style={{ fontWeight:800, fontSize:14 }}>{d.name}</div>
                    {d.hot && <span style={{ background:"rgba(239,68,68,.1)", color:"#FCA5A5", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700 }}>🔥 HOT</span>}
                  </div>
                  <div style={{ fontSize:12, color:"#475569", marginBottom:8 }}>{d.cat}</div>
                  <div style={{ fontSize:13, color:"#22C55E", fontWeight:600 }}>{d.phone || "– Telefon ergänzen"}</div>
                  <div style={{ marginTop:10, display:"flex", gap:6 }}>
                    <div style={{ background:"rgba(34,197,94,.08)", color:"#22C55E", borderRadius:6, padding:"3px 8px", fontSize:11, fontWeight:700 }}>✅ Demo fertig</div>
                    {d.phone === "–" && <div style={{ background:"rgba(239,68,68,.08)", color:"#FCA5A5", borderRadius:6, padding:"3px 8px", fontSize:11 }}>📞 Nummer fehlt</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "revenue" && (
          <div className="fU">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:18 }}>
              {[
                { title:"Month 1 Target",  items:[["3 local clients × €600 setup","€1.800"],["3 clients × €79/mo","€237 MRR"],["Total M1","€2.037"]], color:"#22C55E" },
                { title:"Month 3 Target",  items:[["10 clients × €89/mo","€890 MRR"],["SaaS early adopters × 5","€350 MRR"],["Total M3","€1.240 MRR"]], color:"#818CF8" },
              ].map(block => (
                <div key={block.title} style={{ background:"#0D1018", border:"1px solid #111927", borderRadius:16, padding:22 }}>
                  <div style={{ fontWeight:800, fontSize:15, marginBottom:16, color:block.color }}>{block.title}</div>
                  {block.items.map(([l,v]) => (
                    <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,.04)", fontSize:13 }}>
                      <span style={{ color:"#94A3B8" }}>{l}</span>
                      <span style={{ fontWeight:800, color:block.color }}>{v}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div style={{ background:"#0D1018", border:"1px solid #111927", borderRadius:16, padding:22 }}>
              <div style={{ fontWeight:800, fontSize:15, marginBottom:16 }}>💼 Pricing Packages</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
                {[
                  { name:"STARTER", setup:"400–600€", mo:"49–69€", for:"Solo (Nails, Wimpern, Massage)" },
                  { name:"BUSINESS", setup:"700–1.000€", mo:"89–129€", for:"Physio, Friseur, KFZ, Kosmetik" },
                  { name:"PREMIUM", setup:"1.200–2.000€", mo:"149–199€", for:"Zahnarzt, Fahrschule, Fitness" },
                ].map(pkg => (
                  <div key={pkg.name} style={{ background:"#060810", border:"1px solid #1E293B", borderRadius:12, padding:18, textAlign:"center" }}>
                    <div style={{ fontWeight:900, fontSize:16, color:"#818CF8", marginBottom:8 }}>{pkg.name}</div>
                    <div style={{ fontSize:22, fontWeight:900, color:"#F1F5F9" }}>{pkg.mo}</div>
                    <div style={{ fontSize:12, color:"#64748B", marginBottom:8 }}>+ {pkg.setup} Setup</div>
                    <div style={{ fontSize:12, color:"#94A3B8", lineHeight:1.5 }}>{pkg.for}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PRODUCT MODAL */}
      {sel && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.7)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }} onClick={() => setSel(null)}>
          <div onClick={e => e.stopPropagation()} style={{ background:"#0D1018", border:`1px solid ${sel.color}44`, borderRadius:20, padding:32, maxWidth:480, width:"100%" }}>
            <div style={{ display:"flex", gap:14, marginBottom:20 }}>
              <div style={{ width:54, height:54, borderRadius:14, background:`${sel.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{sel.icon}</div>
              <div>
                <div style={{ fontWeight:900, fontSize:22 }}>{sel.name}</div>
                <div style={{ fontSize:13, color:"#64748B" }}>{sel.cat}</div>
              </div>
            </div>
            <div style={{ fontSize:16, fontWeight:700, color:sel.color, marginBottom:8 }}>{sel.tagline}</div>
            <div style={{ fontSize:14, color:"#94A3B8", lineHeight:1.7, marginBottom:20 }}>{sel.desc}</div>
            {[["Price",sel.price],["Status",sel.status==="live"?"✅ Live product":"🚀 Ready to launch"],["Category",sel.cat]].map(([l,v]) => (
              <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:"1px solid rgba(255,255,255,.05)", fontSize:14 }}>
                <span style={{ color:"#64748B" }}>{l}</span><span style={{ fontWeight:700 }}>{v}</span>
              </div>
            ))}
            <button onClick={() => setSel(null)} style={{ width:"100%", marginTop:20, background:`linear-gradient(135deg,${sel.color},${sel.color}cc)`, color:"#fff", border:"none", borderRadius:10, padding:"13px", fontWeight:800, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:15 }}>
              Close
            </button>
          </div>
        </div>
      )}

      <div style={{ borderTop:"1px solid #0F1525", padding:"16px 32px", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
        <div style={{ fontSize:12, color:"#1E293B" }}>© 2026 AiDLER · Rikardo Adler · Flensburg</div>
        <div style={{ fontSize:12, color:"#1E293B" }}>Powered by <span style={{ color:"#818CF8", fontWeight:700 }}>Base44</span></div>
      </div>
    </div>
  );
}
