import { useNavigate } from "react-router-dom";
import { useState } from "react";

const FEATURES = [
  ["🔧","Auftragsmanagement","Alle Aufträge, Termine und Status auf einen Blick. Statuswechsel per Klick. Erweiterbare Notizen."],
  ["👤","Kundenkartei","Vollständige Kundenhistorie. Alle Aufträge, Umsätze und Dokumente auf einen Blick."],
  ["🧾","Rechnung in 30 Sek.","Aus Auftrag → druckfertige Rechnung. DATEV-Export inklusive. Per E-Mail senden."],
  ["📍","Routenplanung","Tagesroute automatisch optimiert. Weniger Fahrtzeit, mehr Aufträge."],
  ["🤖","AI-Assistent","Fragen beantworten, Aufträge anlegen, Kunden suchen — per Chat."],
  ["🛡️","DSGVO-konform","Server in Deutschland. ISO 27001. Keine US-Cloud. Sicher."],
];
const TESTIMONIALS = [
  { name:"Klaus M., Elektriker",    text:"Früher 2h Papierkram am Abend. Jetzt 15 Minuten.", stars:5 },
  { name:"Sabine K., Reinigung",    text:"Meine Mitarbeiter sehen ihre Touren selbst. Ich sehe alles in Echtzeit.", stars:5 },
  { name:"Thomas P., Klempner",     text:"Rechnung schreibe ich direkt beim Kunden. Die zahlen viel schneller.", stars:5 },
];

export default function Landing() {
  const nav = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ fontFamily:"Inter,sans-serif", background:"#080f1a", color:"#fff", minHeight:"100vh" }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(249,115,22,.4) } 70% { box-shadow: 0 0 0 10px rgba(249,115,22,0) } }
        .cta-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(249,115,22,.4); }
        .cta-btn { transition: transform .15s, box-shadow .15s; }
        .feature-card:hover { border-color: rgba(249,115,22,.25) !important; background: rgba(249,115,22,.04) !important; transform: translateY(-2px); }
        .feature-card { transition: all .15s; }
        @media (max-width: 600px) { .hero-btns { flex-direction: column !important; align-items: stretch !important; } .stats-row { gap: 24px !important; } .desktop-links { display: none !important; } }
      `}</style>

      {/* 6. MOBILE-RESPONSIVE NAV */}
      <nav style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 28px", borderBottom:"1px solid rgba(255,255,255,.06)", position:"sticky", top:0, background:"rgba(8,15,26,.92)", backdropFilter:"blur(16px)", zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:10, background:"linear-gradient(135deg,#f97316,#fb923c)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🔨</div>
          <div>
            <span style={{ fontWeight:900, fontSize:17 }}>HandwerkPro</span>
            <span style={{ fontSize:10, color:"#f97316", fontWeight:700, background:"rgba(249,115,22,.1)", borderRadius:4, padding:"2px 6px", marginLeft:7 }}>by AIDLER</span>
          </div>
        </div>
        {/* Desktop links */}
        <div className="desktop-links" style={{ display:"flex", gap:20, alignItems:"center" }}>
          {["Funktionen","Preise","Demo"].map(l=><span key={l} style={{ color:"#64748b", fontSize:14, cursor:"pointer" }}>{l}</span>)}
          <button onClick={()=>nav("/dashboard")} className="cta-btn" style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:10, padding:"10px 22px", fontWeight:700, cursor:"pointer", fontSize:14, animation:"pulse 2s infinite" }}>
            Kostenlos testen →
          </button>
        </div>
        {/* Mobile hamburger */}
        <button onClick={()=>setMenuOpen(m=>!m)} className="desktop-links" style={{ display:"none", background:"none", border:"none", color:"#fff", fontSize:22, cursor:"pointer" }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>
      {menuOpen && (
        <div style={{ background:"#0f172a", borderBottom:"1px solid #1e293b", padding:"16px 28px", display:"flex", flexDirection:"column", gap:14 }}>
          {["Funktionen","Preise","Demo"].map(l=><span key={l} style={{ color:"#94a3b8", fontSize:15, cursor:"pointer" }}>{l}</span>)}
          <button onClick={()=>nav("/dashboard")} style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:700, cursor:"pointer" }}>Kostenlos testen →</button>
        </div>
      )}

      {/* HERO */}
      <div style={{ maxWidth:920, margin:"0 auto", padding:"80px 24px 60px", textAlign:"center", animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(249,115,22,.1)", border:"1px solid rgba(249,115,22,.2)", borderRadius:100, padding:"7px 18px", fontSize:12, color:"#fb923c", fontWeight:700, marginBottom:28 }}>
          <span style={{ width:6, height:6, borderRadius:"50%", background:"#22c55e", display:"inline-block", animation:"pulse 2s infinite" }}/>
          Für Elektriker · Klempner · HVAC · Reinigung · Bau · Gartenbau
        </div>
        <h1 style={{ fontSize:"clamp(36px,7vw,68px)", fontWeight:900, lineHeight:1.0, letterSpacing:-2.5, margin:"0 0 20px" }}>
          Schluss mit Excel<br/>und WhatsApp-Chaos.
        </h1>
        <p style={{ fontSize:20, color:"#64748b", maxWidth:560, margin:"0 auto 40px", lineHeight:1.7 }}>
          HandwerkPro ersetzt Ihren gesamten Bürokram — Aufträge, Kunden, Rechnungen, Termine. Alles in einer App. Auf Deutsch. DSGVO-konform.
        </p>
        <div className="hero-btns" style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={()=>nav("/dashboard")} className="cta-btn" style={{ background:"linear-gradient(135deg,#f97316,#ea580c)", color:"#fff", border:"none", borderRadius:14, padding:"16px 36px", fontWeight:800, fontSize:17, cursor:"pointer" }}>
            30 Tage kostenlos testen →
          </button>
          <button style={{ background:"transparent", color:"#fb923c", border:"1px solid rgba(249,115,22,.3)", borderRadius:14, padding:"16px 28px", fontWeight:600, fontSize:17, cursor:"pointer" }}>
            Live-Demo ansehen
          </button>
        </div>
        <div style={{ display:"flex", gap:20, justifyContent:"center", marginTop:22, flexWrap:"wrap" }}>
          {["✓ Keine Kreditkarte","✓ Setup in 5 Minuten","✓ Jederzeit kündbar","✓ DSGVO-konform"].map(t=>(
            <span key={t} style={{ fontSize:13, color:"#475569" }}>{t}</span>
          ))}
        </div>
      </div>

      {/* APP SCREENSHOT MOCK */}
      <div style={{ maxWidth:860, margin:"0 auto 60px", padding:"0 24px" }}>
        <div style={{ background:"#0f172a", borderRadius:18, border:"1px solid #1e293b", overflow:"hidden", boxShadow:"0 40px 80px rgba(0,0,0,.5)" }}>
          <div style={{ background:"#1e293b", padding:"10px 14px", display:"flex", alignItems:"center", gap:7 }}>
            {["#ef4444","#f59e0b","#22c55e"].map(c=><div key={c} style={{ width:10,height:10,borderRadius:"50%",background:c }}/>)}
            <div style={{ flex:1, background:"#0f172a", borderRadius:6, padding:"4px 12px", fontSize:12, color:"#475569", textAlign:"center", maxWidth:240, margin:"0 auto" }}>app.handwerkpro.de/dashboard</div>
          </div>
          <div style={{ padding:20 }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:18 }}>
              {[["12","Aufträge","#f97316"],["€8.450","Rechnungen","#22c55e"],["3","Termine","#6366f1"],["€23.200","Umsatz","#a78bfa"]].map(([v,l,c])=>(
                <div key={l} style={{ background:"#1e293b", borderRadius:10, padding:"14px", borderLeft:`3px solid ${c}` }}>
                  <div style={{ fontSize:20, fontWeight:900, color:c }}>{v}</div>
                  <div style={{ fontSize:11, color:"#64748b", marginTop:3 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ background:"#1e293b", borderRadius:12, padding:16 }}>
              <div style={{ fontSize:11, color:"#64748b", fontWeight:700, marginBottom:12 }}>HEUTIGE AUFTRÄGE</div>
              {[
                { name:"Weber, Hans", svc:"Steckdosen tauschen", time:"09:00", status:"Abgeschlossen", c:"#22c55e" },
                { name:"Müller GmbH", svc:"Sicherungskasten prüfen", time:"11:30", status:"Unterwegs", c:"#f59e0b" },
                { name:"Schmidt, Anna", svc:"Deckenlampe", time:"14:00", status:"Geplant", c:"#6366f1" },
              ].map(a=>(
                <div key={a.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #334155" }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                    <div style={{ width:34, height:34, borderRadius:8, background:"#0f172a", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#f97316" }}>{a.time}</div>
                    <div><div style={{ fontWeight:700, fontSize:13 }}>{a.name}</div><div style={{ fontSize:11, color:"#64748b" }}>{a.svc}</div></div>
                  </div>
                  <span style={{ background:a.c+"22", color:a.c, borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={{ background:"rgba(249,115,22,.04)", borderTop:"1px solid rgba(249,115,22,.08)", borderBottom:"1px solid rgba(249,115,22,.08)", padding:"36px 24px" }}>
        <div className="stats-row" style={{ display:"flex", justifyContent:"center", gap:56, flexWrap:"wrap" }}>
          {[["2h","täglich gespart"],["1 Mio.+","Handwerksbetriebe in DE"],["79€","ab Monat"],["4,9★","Kundenbewertung"]].map(([v,l])=>(
            <div key={v} style={{ textAlign:"center" }}>
              <div style={{ fontSize:30, fontWeight:900, color:"#f97316" }}>{v}</div>
              <div style={{ fontSize:12, color:"#64748b", marginTop:2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ maxWidth:1000, margin:"0 auto", padding:"60px 24px" }}>
        <h2 style={{ textAlign:"center", fontSize:30, fontWeight:900, marginBottom:8, letterSpacing:-1 }}>Alles was Sie brauchen.</h2>
        <p style={{ textAlign:"center", color:"#64748b", marginBottom:40 }}>Keine 5 verschiedenen Tools mehr.</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
          {FEATURES.map(([icon,title,desc])=>(
            <div key={title} className="feature-card" style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.05)", borderRadius:16, padding:24 }}>
              <div style={{ fontSize:28, marginBottom:12 }}>{icon}</div>
              <div style={{ fontWeight:800, fontSize:16, marginBottom:8 }}>{title}</div>
              <div style={{ color:"#64748b", fontSize:14, lineHeight:1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={{ background:"rgba(249,115,22,.03)", borderTop:"1px solid rgba(249,115,22,.07)", padding:"50px 24px" }}>
        <div style={{ maxWidth:900, margin:"0 auto" }}>
          <h2 style={{ textAlign:"center", fontSize:26, fontWeight:900, marginBottom:36 }}>Was Handwerker sagen</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:16 }}>
            {TESTIMONIALS.map(t=>(
              <div key={t.name} style={{ background:"#0f172a", border:"1px solid #1e293b", borderRadius:16, padding:24 }}>
                <div style={{ color:"#f59e0b", fontSize:16, marginBottom:12 }}>{"★".repeat(t.stars)}</div>
                <div style={{ fontSize:15, color:"#e2e8f0", fontStyle:"italic", marginBottom:16, lineHeight:1.6 }}>"{t.text}"</div>
                <div style={{ fontSize:13, color:"#64748b", fontWeight:700 }}>{t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div style={{ maxWidth:820, margin:"0 auto", padding:"60px 24px", textAlign:"center" }}>
        <h2 style={{ fontSize:28, fontWeight:900, marginBottom:8 }}>Einfache Preise. Kein Vertrag.</h2>
        <p style={{ color:"#64748b", marginBottom:40 }}>Monatlich kündbar. Keine versteckten Kosten.</p>
        <div style={{ display:"flex", gap:18, justifyContent:"center", flexWrap:"wrap" }}>
          {[
            { name:"Starter", price:"79€", features:["1 Nutzer","Aufträge & Kunden","Rechnungen","E-Mail-Support"] },
            { name:"Team", price:"149€", features:["Bis 5 Nutzer","Alles aus Starter","Routenplanung","DATEV-Export","AI-Assistent","Mitarbeiter-App"], hot:true },
            { name:"Business", price:"299€", features:["Unbegrenzte Nutzer","Alles aus Team","API-Zugang","Dedicated Support"] },
          ].map(p=>(
            <div key={p.name} style={{ background:p.hot?"rgba(249,115,22,.07)":"rgba(255,255,255,.02)", border:`2px solid ${p.hot?"#f97316":"rgba(255,255,255,.06)"}`, borderRadius:20, padding:"26px 22px", minWidth:218, flex:1, maxWidth:250, position:"relative" }}>
              {p.hot && <div style={{ position:"absolute", top:-11, left:"50%", transform:"translateX(-50%)", background:"#f97316", color:"#fff", borderRadius:100, padding:"3px 14px", fontSize:11, fontWeight:800 }}>BELIEBT</div>}
              <div style={{ fontWeight:800, fontSize:17, marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:34, fontWeight:900, color:p.hot?"#f97316":"#fff" }}>{p.price}<span style={{ fontSize:13, fontWeight:400, color:"#64748b" }}>/Mo</span></div>
              <div style={{ margin:"14px 0", borderTop:"1px solid rgba(255,255,255,.06)" }}/>
              {p.features.map(f=><div key={f} style={{ color:"#94a3b8", fontSize:13, marginBottom:7, textAlign:"left" }}>✓ {f}</div>)}
              <button onClick={()=>nav("/dashboard")} style={{ marginTop:14, width:"100%", background:p.hot?"#f97316":"rgba(255,255,255,.05)", color:"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:700, cursor:"pointer", fontSize:14 }}>
                {p.hot?"30 Tage kostenlos":"Jetzt starten"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA BANNER */}
      <div style={{ maxWidth:800, margin:"0 auto 60px", padding:"0 24px" }}>
        <div style={{ background:"linear-gradient(135deg,rgba(249,115,22,.15),rgba(234,88,12,.08))", border:"1px solid rgba(249,115,22,.25)", borderRadius:20, padding:"40px", textAlign:"center" }}>
          <h2 style={{ fontSize:26, fontWeight:900, marginBottom:12 }}>Bereit zu starten?</h2>
          <p style={{ color:"#64748b", marginBottom:28, fontSize:15 }}>30 Tage kostenlos. Keine Kreditkarte. Setup in 5 Minuten.</p>
          <button onClick={()=>nav("/dashboard")} className="cta-btn" style={{ background:"#f97316", color:"#fff", border:"none", borderRadius:14, padding:"16px 40px", fontWeight:800, fontSize:18, cursor:"pointer" }}>
            Jetzt kostenlos starten →
          </button>
        </div>
      </div>

      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)", padding:"20px 32px", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
        <div style={{ fontSize:12, color:"#1e293b" }}>© 2026 HandwerkPro · powered by <span style={{ color:"#f97316", fontWeight:700 }}>AIDLER</span></div>
        <div style={{ fontSize:12, color:"#1e293b" }}>DSGVO-konform · Server Deutschland · Made in Flensburg</div>
      </div>
    </div>
  );
}
