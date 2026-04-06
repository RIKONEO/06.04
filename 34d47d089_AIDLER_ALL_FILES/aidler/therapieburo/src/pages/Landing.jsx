import { useNavigate } from "react-router-dom";
import { useState } from "react";

const FEATURES = [
  ["📅","Terminbuchung 24/7","Patienten buchen online. SMS-Bestätigung + Erinnerung automatisch. Ausfälle sofort sichtbar."],
  ["🧾","GKV & PKV Abrechnung","AI erkennt Behandlungscode und schlägt GOP/GOÄ-Ziffern vor. DATEV-Export auf Knopfdruck."],
  ["📝","AI-Sessionnotizen","Sprechen Sie nach der Sitzung 2 Minuten — AI schreibt strukturierte SOAP-Notiz."],
  ["🛡️","DSGVO by Design","AES-256 Verschlüsselung. Deutsche Server. Löschfristen automatisch. TOM-Dokumentation inklusive."],
  ["📊","Praxis-Statistiken","Auslastung, Ausfallquote, Umsatz pro Quartal. Alles auf einen Blick."],
  ["🔗","Patientenportal","Patienten füllen Erstaufnahme online aus. Kein Papierkram im Wartezimmer."],
];

const PAIN_POINTS = [
  ["4h/Woche","Verwaltungsaufwand den TherapieBüro übernimmt"],
  ["23%","der Termine fallen aus — wir reduzieren das auf unter 8%"],
  ["€ 890","Durchschnittliche monatliche Einsparung pro Praxis"],
];

export default function Landing() {
  const nav = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ fontFamily:"Inter,sans-serif", background:"#060e1a", color:"#fff", minHeight:"100vh" }}>
      <style>{`
        .cta:hover { transform:translateY(-1px); box-shadow:0 8px 24px rgba(20,184,166,.4); }
        .cta { transition:all .15s; }
        .fcard:hover { border-color:rgba(20,184,166,.25)!important; transform:translateY(-2px); }
        .fcard { transition:all .15s; }
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      `}</style>

      {/* NAV */}
      <nav style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 32px", borderBottom:"1px solid rgba(255,255,255,.05)", position:"sticky", top:0, background:"rgba(6,14,26,.92)", backdropFilter:"blur(16px)", zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:10, background:"linear-gradient(135deg,#14b8a6,#0d9488)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🧠</div>
          <span style={{ fontWeight:900, fontSize:17 }}>TherapieBüro</span>
          <span style={{ fontSize:10, color:"#14b8a6", fontWeight:700, background:"rgba(20,184,166,.1)", borderRadius:4, padding:"2px 6px", marginLeft:6 }}>by AIDLER</span>
        </div>
        <div style={{ display:"flex", gap:20, alignItems:"center" }}>
          {["Funktionen","Preise","DSGVO"].map(l => <span key={l} style={{ color:"#64748b", fontSize:14, cursor:"pointer" }}>{l}</span>)}
          <button onClick={() => nav("/dashboard")} className="cta" style={{ background:"#14b8a6", color:"#fff", border:"none", borderRadius:10, padding:"10px 22px", fontWeight:700, cursor:"pointer", fontSize:14 }}>
            Kostenlos testen →
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ maxWidth:880, margin:"0 auto", padding:"80px 24px 56px", textAlign:"center", animation:"fadeUp .5s ease" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(20,184,166,.1)", border:"1px solid rgba(20,184,166,.2)", borderRadius:100, padding:"7px 18px", fontSize:12, color:"#2dd4bf", fontWeight:700, marginBottom:26 }}>
          <span style={{ width:6, height:6, borderRadius:"50%", background:"#22c55e", display:"inline-block" }}/>
          Speziell für Psychologen · Psychotherapeuten · Heilpraktiker · Coaches
        </div>
        <h1 style={{ fontSize:"clamp(34px,6vw,64px)", fontWeight:900, lineHeight:1.05, letterSpacing:-2.5, margin:"0 0 18px" }}>
          Ihre Praxis läuft.<br/>
          <span style={{ background:"linear-gradient(90deg,#14b8a6,#2dd4bf)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Der Rest ist unser Job.</span>
        </h1>
        <p style={{ fontSize:19, color:"#64748b", maxWidth:540, margin:"0 auto 36px", lineHeight:1.7 }}>
          TherapieBüro übernimmt Terminbuchung, GKV/PKV-Abrechnung und Sessionnotizen. DSGVO-konform. Deutsche Server. Ab €49/Monat.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={() => nav("/dashboard")} className="cta" style={{ background:"linear-gradient(135deg,#14b8a6,#0d9488)", color:"#fff", border:"none", borderRadius:14, padding:"16px 36px", fontWeight:800, fontSize:17, cursor:"pointer" }}>
            30 Tage kostenlos starten →
          </button>
          <button style={{ background:"transparent", color:"#2dd4bf", border:"1px solid rgba(20,184,166,.3)", borderRadius:14, padding:"16px 28px", fontWeight:600, fontSize:17, cursor:"pointer" }}>
            Demo ansehen
          </button>
        </div>
        <div style={{ display:"flex", gap:20, justifyContent:"center", marginTop:22, flexWrap:"wrap" }}>
          {["✓ Keine Kreditkarte","✓ DSGVO-konform","✓ GKV & PKV","✓ Deutsche Server"].map(t => <span key={t} style={{ fontSize:13, color:"#475569" }}>{t}</span>)}
        </div>
      </div>

      {/* PAIN STATS */}
      <div style={{ background:"rgba(20,184,166,.05)", borderTop:"1px solid rgba(20,184,166,.08)", borderBottom:"1px solid rgba(20,184,166,.08)", padding:"36px 24px" }}>
        <div style={{ display:"flex", justifyContent:"center", gap:56, flexWrap:"wrap" }}>
          {PAIN_POINTS.map(([v,l]) => (
            <div key={v} style={{ textAlign:"center" }}>
              <div style={{ fontSize:30, fontWeight:900, color:"#14b8a6" }}>{v}</div>
              <div style={{ fontSize:13, color:"#64748b", maxWidth:200, marginTop:4, lineHeight:1.4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* APP MOCKUP */}
      <div style={{ maxWidth:820, margin:"50px auto", padding:"0 24px" }}>
        <div style={{ background:"#0f1a2e", borderRadius:18, border:"1px solid #1e3a5f", overflow:"hidden", boxShadow:"0 40px 80px rgba(0,0,0,.5)" }}>
          <div style={{ background:"#1e3a5f", padding:"10px 14px", display:"flex", alignItems:"center", gap:7 }}>
            {["#ef4444","#f59e0b","#22c55e"].map(c => <div key={c} style={{ width:10, height:10, borderRadius:"50%", background:c }}/>)}
            <div style={{ flex:1, background:"#0f1a2e", borderRadius:6, padding:"4px 12px", fontSize:12, color:"#475569", textAlign:"center", maxWidth:260, margin:"0 auto" }}>app.therapieburo.de/dashboard</div>
          </div>
          <div style={{ padding:20 }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }}>
              {[["12","Heute Termine","#14b8a6"],["€4.280","Offen. Rechnungen","#22c55e"],["94%","Auslastung","#a78bfa"],["2","Ausfälle heute","#f59e0b"]].map(([v,l,c]) => (
                <div key={l} style={{ background:"#1e3a5f", borderRadius:10, padding:"14px", borderTop:`2px solid ${c}` }}>
                  <div style={{ fontSize:20, fontWeight:900, color:c }}>{v}</div>
                  <div style={{ fontSize:11, color:"#64748b", marginTop:3 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ background:"#1e3a5f", borderRadius:12, padding:16 }}>
              <div style={{ fontSize:11, color:"#64748b", fontWeight:700, marginBottom:12 }}>HEUTIGE TERMINE</div>
              {[
                { name:"Müller, A.", time:"09:00", type:"Erstgespräch", status:"Erschienen", c:"#22c55e" },
                { name:"Weber, K.", time:"10:30", type:"Therapiesitzung", status:"Läuft gerade", c:"#14b8a6" },
                { name:"Schmidt, B.", time:"12:00", type:"Krisenintervention", status:"Geplant", c:"#a78bfa" },
                { name:"Kruse, M.", time:"14:00", type:"Abschlussgespräch", status:"Bestätigt", c:"#6366f1" },
              ].map(a => (
                <div key={a.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 0", borderBottom:"1px solid rgba(255,255,255,.05)" }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                    <div style={{ width:34, height:34, borderRadius:8, background:"#0f1a2e", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#14b8a6" }}>{a.time}</div>
                    <div><div style={{ fontWeight:700, fontSize:13 }}>{a.name}</div><div style={{ fontSize:11, color:"#64748b" }}>{a.type}</div></div>
                  </div>
                  <span style={{ background:a.c+"22", color:a.c, borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ maxWidth:1000, margin:"0 auto", padding:"20px 24px 60px" }}>
        <h2 style={{ textAlign:"center", fontSize:28, fontWeight:900, marginBottom:8 }}>Alles für Ihre Praxis.</h2>
        <p style={{ textAlign:"center", color:"#64748b", marginBottom:36 }}>Keine fünf verschiedenen Tools. Kein Papierkram. Kein IT-Aufwand.</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:14 }}>
          {FEATURES.map(([icon,title,desc]) => (
            <div key={title} className="fcard" style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.05)", borderRadius:16, padding:22 }}>
              <div style={{ fontSize:28, marginBottom:12 }}>{icon}</div>
              <div style={{ fontWeight:800, fontSize:15, marginBottom:7 }}>{title}</div>
              <div style={{ color:"#64748b", fontSize:14, lineHeight:1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* DSGVO TRUST BLOCK */}
      <div style={{ maxWidth:800, margin:"0 auto", padding:"0 24px 60px" }}>
        <div style={{ background:"rgba(20,184,166,.06)", border:"1px solid rgba(20,184,166,.2)", borderRadius:20, padding:32 }}>
          <div style={{ textAlign:"center", marginBottom:24 }}>
            <div style={{ fontSize:36, marginBottom:8 }}>🇩🇪 🛡️</div>
            <h3 style={{ fontSize:20, fontWeight:900, margin:0 }}>Datenschutz auf höchstem Niveau</h3>
            <p style={{ color:"#64748b", marginTop:8 }}>Patientendaten sind Ihre Verantwortung. Wir nehmen sie ernst.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:12 }}>
            {[
              ["🔒","AES-256 Verschlüsselung","Alle Daten sind verschlüsselt — auch in der Datenbank"],
              ["🏠","Server in Deutschland","Rechenzentrum Frankfurt. Kein Transfer in Drittländer"],
              ["📋","TOM-Dokumentation","Technische und Organisatorische Maßnahmen automatisch dokumentiert"],
              ["🗑️","Löschfristen automatisch","§10 HGB-konforme Löschung nach 10 Jahren — automatisch"],
            ].map(([icon,title,desc]) => (
              <div key={title} style={{ background:"rgba(20,184,166,.06)", borderRadius:12, padding:"14px 16px" }}>
                <div style={{ fontSize:22, marginBottom:8 }}>{icon}</div>
                <div style={{ fontWeight:700, fontSize:13, color:"#2dd4bf", marginBottom:4 }}>{title}</div>
                <div style={{ fontSize:12, color:"#64748b", lineHeight:1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div style={{ maxWidth:780, margin:"0 auto", padding:"0 24px 60px", textAlign:"center" }}>
        <h2 style={{ fontSize:26, fontWeight:900, marginBottom:8 }}>Preise</h2>
        <p style={{ color:"#64748b", marginBottom:36 }}>Kein Vertrag. Monatlich kündbar.</p>
        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
          {[
            { name:"Solo", price:"49€", features:["1 Therapeut","Terminbuchung","AI-Notizen (10/Mo)","GKV-Abrechnung","DSGVO-Dashboard"] },
            { name:"Praxis", price:"99€", features:["Bis 3 Therapeuten","Alles aus Solo","Unlimitierte AI-Notizen","PKV-Abrechnung","DATEV-Export","Patientenportal","Telefonischer Support"], hot:true },
            { name:"Klinik", price:"199€", features:["Unlimitierte Therapeuten","Alles aus Praxis","API-Zugang","White-Label","SSO / LDAP","Dedicated Support"] },
          ].map(p => (
            <div key={p.name} style={{ background:p.hot?"rgba(20,184,166,.08)":"rgba(255,255,255,.02)", border:`2px solid ${p.hot?"#14b8a6":"rgba(255,255,255,.06)"}`, borderRadius:20, padding:"26px 22px", minWidth:218, flex:1, maxWidth:240, position:"relative" }}>
              {p.hot && <div style={{ position:"absolute", top:-11, left:"50%", transform:"translateX(-50%)", background:"#14b8a6", color:"#fff", borderRadius:100, padding:"3px 14px", fontSize:11, fontWeight:800 }}>BELIEBT</div>}
              <div style={{ fontWeight:800, fontSize:17, marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:34, fontWeight:900, color:p.hot?"#14b8a6":"#fff" }}>{p.price}<span style={{ fontSize:13, fontWeight:400, color:"#64748b" }}>/Mo</span></div>
              <div style={{ margin:"14px 0", borderTop:"1px solid rgba(255,255,255,.06)" }}/>
              {p.features.map(f => <div key={f} style={{ color:"#94a3b8", fontSize:13, marginBottom:7, textAlign:"left" }}>✓ {f}</div>)}
              <button onClick={() => nav("/dashboard")} style={{ marginTop:14, width:"100%", background:p.hot?"#14b8a6":"rgba(255,255,255,.05)", color:p.hot?"#fff":"#fff", border:"none", borderRadius:10, padding:"12px", fontWeight:700, cursor:"pointer" }}>
                {p.hot ? "30 Tage kostenlos" : "Jetzt starten"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop:"1px solid rgba(255,255,255,.04)", padding:"20px 32px", display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
        <div style={{ fontSize:12, color:"#1e3a5f" }}>© 2026 TherapieBüro · by <span style={{ color:"#14b8a6", fontWeight:700 }}>AIDLER</span> · Flensburg</div>
        <div style={{ fontSize:12, color:"#1e3a5f" }}>DSGVO · Server DE · GKV/PKV · DATEV</div>
      </div>
    </div>
  );
}
