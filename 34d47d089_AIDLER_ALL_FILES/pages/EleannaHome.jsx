import { useState } from "react";
const ACC="#DB2777"; const D="#0A0608"; const CARD="#110A0E"; const B="#2A1020";
const SVCS=[
  {ic:"💅",n:"Gel-Nägel",p:"ab €45",d:"Langanhaltende Gel-Modellage in allen Farben — inkl. Design nach Wahl."},
  {ic:"✨",n:"Acryl-Modellage",p:"ab €50",d:"Strapazierfähige Acryl-Verlängerung für perfekte Form und Länge."},
  {ic:"💎",n:"Shellac / Gel-Lack",p:"ab €30",d:"Bis zu 3 Wochen glänzend — kein Chip, kein Abblättern. Schnell trocken."},
  {ic:"🌸",n:"Maniküre",p:"ab €25",d:"Klassische oder Spa-Maniküre mit Pflege, Feilen, Lack und Massage."},
  {ic:"🦶",n:"Pediküre",p:"ab €35",d:"Professionelle Fußpflege inkl. Hornhautentfernung und Nagelkorrektur."},
  {ic:"🎨",n:"Nageldesign",p:"auf Anfrage",d:"Individuelles Nageldesign, Nailart, French, Ombre, Glitter — Ihre Kreativität kennt keine Grenzen."},
];
const ARTISTS=[
  { name:"Elena", spec:"Acryl & Gel · Nageldesign", emoji:"💅", avail:"Mo–Fr" },
  { name:"Anna",  spec:"Shellac · Maniküre · Pediküre", emoji:"🌸", avail:"Di, Do, Sa" },
];
export default function EleannaHome() {
  return (
    <div style={{ background:D, color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fU{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}} .fU{animation:fU .5s ease} .btn{background:${ACC};color:#fff;border:none;border-radius:10px;padding:13px 26px;font-weight:800;font-size:15px;cursor:pointer;transition:all .15s;font-family:Inter,sans-serif} .btn:hover{filter:brightness(1.1);transform:translateY(-1px)} .sc:hover{border-color:${ACC}44!important;transform:translateY(-2px)} .sc{transition:all .15s} a{text-decoration:none;color:inherit}`}</style>
      <nav style={{ background:"#0D080B", borderBottom:`1px solid ${B}`, padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:`linear-gradient(135deg,${ACC},#BE185D)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>💅</div>
          <div><div style={{ fontWeight:900, fontSize:15 }}>eLEaNNa Nailartists</div><div style={{ fontSize:10, color:"#9F1239" }}>Flensburg-Weiche · Ochsenweg 77</div></div>
        </div>
        <a href="/EleannaBooking"><button className="btn" style={{ padding:"9px 18px", fontSize:13 }}>Termin buchen →</button></a>
      </nav>

      <div style={{ maxWidth:1040, margin:"0 auto", padding:"56px 24px 44px" }}>
        <div className="fU" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"center" }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:`rgba(219,39,119,.1)`, border:`1px solid rgba(219,39,119,.25)`, borderRadius:100, padding:"6px 16px", fontSize:12, color:ACC, fontWeight:700, marginBottom:18 }}>
              💅 Nailartists mit Leidenschaft · Flensburg
            </div>
            <h1 style={{ fontSize:"clamp(28px,4.5vw,50px)", fontWeight:900, lineHeight:1.08, letterSpacing:-1.5, marginBottom:16 }}>
              Perfekte Nägel.<br/><span style={{ color:ACC }}>Jedes Mal.</span>
            </h1>
            <p style={{ fontSize:16, color:"#FBCFE8", lineHeight:1.7, marginBottom:26, maxWidth:400, opacity:.8 }}>
              eLEaNNa Nailartists — Ihr professionelles Nagelstudio in Flensburg-Weiche. Gel, Acryl, Shellac, Maniküre, Pediküre und individuelles Nageldesign.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <a href="/EleannaBooking"><button className="btn">📅 Termin buchen</button></a>
              <a href="tel:046114682222"><button style={{ background:"transparent", color:ACC, border:`2px solid ${ACC}`, borderRadius:10, padding:"11px 20px", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>📞 0461 1468222</button></a>
            </div>
            <div style={{ display:"flex", gap:14, marginTop:18, flexWrap:"wrap" }}>
              {["✓ Kein Wartelisten-Stress","✓ Termingarantie","✓ Hyaluron Permanent MU","✓ Flensburg-Weiche"].map(t=><span key={t} style={{ fontSize:12, color:"#9F1239" }}>{t}</span>)}
            </div>
          </div>
          <div>
            <div style={{ background:CARD, border:`1px solid ${B}`, borderRadius:18, padding:24 }}>
              <div style={{ fontSize:13, color:ACC, fontWeight:800, marginBottom:14 }}>✨ UNSERE TECHNIKERINNEN</div>
              {ARTISTS.map(a=>(
                <div key={a.name} style={{ display:"flex", gap:14, padding:"14px", background:"#1A0C14", borderRadius:12, marginBottom:10 }}>
                  <div style={{ width:48, height:48, borderRadius:"50%", background:`rgba(219,39,119,.15)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{a.emoji}</div>
                  <div>
                    <div style={{ fontWeight:800, fontSize:15 }}>{a.name}</div>
                    <div style={{ fontSize:12, color:"#9F1239" }}>{a.spec}</div>
                    <div style={{ fontSize:11, color:"#64748B", marginTop:2 }}>Verfügbar: {a.avail}</div>
                  </div>
                  <a href="/EleannaBooking" style={{ marginLeft:"auto", alignSelf:"center" }}>
                    <button style={{ background:`rgba(219,39,119,.12)`, color:ACC, border:`1px solid rgba(219,39,119,.3)`, borderRadius:8, padding:"6px 14px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"Inter,sans-serif" }}>Buchen</button>
                  </a>
                </div>
              ))}
              <a href="/EleannaBooking"><button className="btn" style={{ width:"100%", marginTop:10 }}>Termin online buchen →</button></a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background:"#0D080B", borderTop:`1px solid ${B}`, borderBottom:`1px solid ${B}`, padding:"26px 24px" }}>
        <div style={{ maxWidth:800, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, textAlign:"center" }}>
          {[["4,9★","Instagram Rating"],["118","Posts & Designs"],["2 Tech.","Spezialistinnen"],["Weiche","Ochsenweg 77"]].map(([v,l])=>(
            <div key={l}><div style={{ fontSize:22, fontWeight:900, color:ACC }}>{v}</div><div style={{ fontSize:12, color:"#9F1239", marginTop:3 }}>{l}</div></div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1040, margin:"0 auto", padding:"56px 24px" }}>
        <h2 style={{ textAlign:"center", fontSize:26, fontWeight:900, marginBottom:8 }}>Unsere Leistungen</h2>
        <p style={{ textAlign:"center", color:"#9F1239", marginBottom:32 }}>Professionell · Kreativ · Mit Leidenschaft</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
          {SVCS.map(s=>(
            <div key={s.n} className="sc" style={{ background:CARD, border:`1px solid ${B}`, borderRadius:14, padding:20 }}>
              <div style={{ fontSize:28, marginBottom:10 }}>{s.ic}</div>
              <div style={{ fontWeight:800, fontSize:14, marginBottom:6 }}>{s.n}</div>
              <div style={{ color:"#9F1239", fontSize:13, lineHeight:1.5, marginBottom:8 }}>{s.d}</div>
              <div style={{ color:ACC, fontWeight:900, fontSize:15 }}>{s.p}</div>
            </div>
          ))}
        </div>
      </div>

      {/* GALLERY MOCKUP */}
      <div style={{ background:"#0D080B", borderTop:`1px solid ${B}`, padding:"44px 24px" }}>
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontSize:22, fontWeight:900, marginBottom:8 }}>Galerie</h2>
          <p style={{ color:"#9F1239", marginBottom:24, fontSize:13 }}>Unsere Arbeiten auf Instagram @eleanna_nailartists</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:4 }}>
            {[...Array(12)].map((_,i)=>(
              <div key={i} style={{ aspectRatio:"1", borderRadius:8, background:`hsl(${330+i*10},${40+i*3}%,${15+i*2}%)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, overflow:"hidden" }}>
                {["💅","✨","🌸","💎","🎨","💅"][i%6]}
              </div>
            ))}
          </div>
          <a href="https://instagram.com/eleanna_nailartists" target="_blank" rel="noopener noreferrer">
            <button style={{ marginTop:16, background:"transparent", color:ACC, border:`1px solid ${ACC}`, borderRadius:10, padding:"10px 22px", fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:14 }}>📸 Alle Bilder auf Instagram</button>
          </a>
        </div>
      </div>

      <div style={{ background:`linear-gradient(135deg,rgba(219,39,119,.08),rgba(219,39,119,.03))`, borderTop:`1px solid rgba(219,39,119,.15)`, padding:"40px 24px", textAlign:"center" }}>
        <h2 style={{ fontSize:22, fontWeight:900, marginBottom:10 }}>Bereit für neue Nägel?</h2>
        <p style={{ color:"#9F1239", marginBottom:20 }}>Ochsenweg 77 · 24941 Flensburg-Weiche · 0461 1468222</p>
        <a href="/EleannaBooking"><button className="btn" style={{ fontSize:15, padding:"14px 32px" }}>💅 Termin online buchen →</button></a>
      </div>
      <div style={{ borderTop:`1px solid ${B}`, padding:"14px 24px", display:"flex", justifyContent:"space-between" }}>
        <div style={{ fontSize:11, color:"#2A1020" }}>© 2026 eLEaNNa Nailartists · Flensburg</div>
        <div style={{ fontSize:11, color:"#2A1020" }}>Demo powered by <span style={{ color:ACC, fontWeight:700 }}>AiDLER</span></div>
      </div>
    </div>
  );
}
