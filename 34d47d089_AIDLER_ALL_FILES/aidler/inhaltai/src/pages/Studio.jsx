import { useState } from "react";
import { useToast } from "../App";

const FORMATS = [
  { id:"linkedin_post", label:"💼 LinkedIn Post", icon:"💼", len:"1.200 Zeichen", desc:"Professioneller Post für DACH-LinkedIn" },
  { id:"twitter_thread", label:"🐦 Twitter/X Thread", icon:"🐦", len:"5 Tweets", desc:"Thread auf Deutsch" },
  { id:"newsletter", label:"📧 Newsletter", icon:"📧", len:"400 Wörter", desc:"E-Mail Newsletter auf Deutsch" },
  { id:"instagram", label:"📸 Instagram Caption", icon:"📸", len:"220 Zeichen", desc:"Mit Hashtags auf Deutsch" },
  { id:"blog_teaser", label:"📰 Blog Teaser", icon:"📰", len:"150 Wörter", desc:"Teaser für Website/Blog" },
  { id:"xing", label:"🔷 XING Post", icon:"🔷", len:"800 Zeichen", desc:"Business-Netzwerk DE/AT/CH" },
];

const TONES = ["Professionell","Locker & authentisch","Inspirierend","Direkt & klar","Humorvoll","Akademisch"];

const AI_OUTPUTS = {
  linkedin_post: (text) => `🚀 ${text.split(" ").slice(0,8).join(" ")}…

Diese Erkenntnis hat mein Business verändert.

Ich habe lange geglaubt, dass mehr Features = mehr Erfolg bedeutet.

Falsch.

Was wirklich zählt:
→ Ein Problem wirklich verstehen
→ Schneller als die Konkurrenz handeln
→ Kunden zuhören — nicht Annahmen treffen

Was sind Ihre Erfahrungen damit? Schreiben Sie es in die Kommentare 👇

#Business #Unternehmertum #KI #DACH #Flensburg`,

  twitter_thread: (text) => `🧵 THREAD: ${text.split(".")[0]}

1/ Viele unterschätzen wie viel Zeit in der Verwaltung verloren geht.

2/ Das Problem ist nicht Faulheit — es ist falsche Priorisierung.

3/ Lösung: Automatisieren was automatisierbar ist. Fokussieren was menschliche Stärken braucht.

4/ Konkret: ${text.split(" ").slice(0,15).join(" ")}…

5/ Fazit: Wer heute nicht digitalisiert, kämpft morgen ums Überleben. Die gute Nachricht: Es ist einfacher als Sie denken.

RT wenn das auch Ihre Erfahrung ist 🔁`,

  newsletter: (text) => `Betreff: ${text.split(" ").slice(0,6).join(" ")} — was das für Sie bedeutet

Sehr geehrte Leserinnen und Leser,

${text}

In den letzten Wochen haben wir intensiv daran gearbeitet, genau diese Herausforderung zu lösen. Das Ergebnis überrascht uns selbst.

Drei Dinge die Sie sofort umsetzen können:
1. Analysieren Sie wo Sie pro Woche die meiste Zeit verschwenden
2. Fragen Sie sich: könnte das ein Tool übernehmen?
3. Starten Sie mit dem größten Zeitfresser

Mehr dazu in unserem nächsten Webinar — kostenlos, 45 Minuten, praxisnah.

Bis nächste Woche,
Ihr AIDLER-Team`,

  instagram: (text) => `${text.split(" ").slice(0,12).join(" ")} ✨

Das Leben ist zu kurz für Bürokratie. Wir automatisieren, damit Sie sich auf das Wesentliche konzentrieren können.

Was ist Ihr größter Zeitfresser? Schreib es in die Kommentare! 👇

#AIDLER #KI #Automatisierung #Business #Flensburg #Deutschland #Digitalisierung #Unternehmen #Freelancer #Handwerk`,

  blog_teaser: (text) => `${text.split(" ").slice(0,8).join(" ")}: Was deutsche Unternehmen jetzt wissen müssen

${text} Doch was bedeutet das konkret für kleine und mittlere Unternehmen in Deutschland?

In diesem Artikel zeigen wir Ihnen anhand konkreter Beispiele aus Flensburg und Schleswig-Holstein, wie Betriebe mit 1-10 Mitarbeitern von KI-Automatisierung profitieren — ohne IT-Kenntnisse und ohne großes Budget.

→ Weiterlesen auf aidler.de/blog`,

  xing: (text) => `📌 ${text.split(".")[0]}

Als Inhaber eines kleinen Unternehmens kenne ich das Problem: Man verbringt mehr Zeit mit Administration als mit dem eigentlichen Geschäft.

Die Lösung liegt nicht im Einstellen einer weiteren Kraft — sondern in smarter Automatisierung.

Was sind Ihre Erfahrungen mit Digitalisierung im Mittelstand? Ich freue mich auf Ihre Perspektive.

#Mittelstand #KMU #Digitalisierung #KI #DACH`,
};

export default function Studio() {
  const toast = useToast();
  const [input,setInput] = useState("");
  const [tone,setTone] = useState("Professionell");
  const [selectedFormats,setSelectedFormats] = useState(["linkedin_post"]);
  const [results,setResults] = useState({});
  const [generating,setGenerating] = useState(false);
  const [activeResult,setActiveResult] = useState("linkedin_post");

  const toggleFormat = (id) => setSelectedFormats(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);

  const generate = () => {
    if(!input.trim()){ toast("Bitte Text eingeben","error"); return; }
    if(selectedFormats.length===0){ toast("Mindestens ein Format wählen","error"); return; }
    setGenerating(true);
    setTimeout(()=>{
      const res={};
      selectedFormats.forEach(f=>{ res[f]=(AI_OUTPUTS[f]||((t)=>t))(input); });
      setResults(res);
      setActiveResult(selectedFormats[0]);
      setGenerating(false);
      toast(`${selectedFormats.length} Formate generiert ✓`,"success");
    },2000);
  };

  const copy = (text) => { navigator.clipboard?.writeText(text).catch(()=>{}); toast("In Zwischenablage kopiert","success"); };

  return (
    <div style={{ padding:24,maxWidth:1200,margin:"0 auto",fontFamily:"Inter,sans-serif",color:"#f1f5f9" }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:22,fontWeight:900,margin:"0 0 6px" }}>✍️ Content Studio</h1>
        <p style={{ color:"#64748b",margin:0,fontSize:13 }}>Text eingeben → AI repurposed ihn für alle Kanäle auf Deutsch</p>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:24 }}>
        {/* LEFT — INPUT */}
        <div>
          <div style={{ background:"#061210",border:"1px solid #0e2820",borderRadius:18,padding:22,marginBottom:16 }}>
            <label style={{ fontSize:11,color:"#14b8a6",fontWeight:700,display:"block",marginBottom:8 }}>📝 AUSGANGSTEXT (DE oder EN)</label>
            <textarea value={input} onChange={e=>setInput(e.target.value)} rows={8}
              placeholder="Fügen Sie hier Ihren Text ein — Blog-Artikel, Interview, Idee, Notiz. AI macht daraus LinkedIn-Posts, Newsletter, Threads und mehr — auf Deutsch, für den DACH-Markt."
              style={{ width:"100%",background:"#0e2820",border:"1px solid #1e3830",borderRadius:12,padding:"14px",color:"#e2e8f0",fontSize:14,lineHeight:1.7,resize:"vertical",outline:"none",boxSizing:"border-box",fontFamily:"Inter,sans-serif" }}/>
            <div style={{ display:"flex",justifyContent:"space-between",marginTop:8 }}>
              <span style={{ fontSize:11,color:"#475569" }}>{input.length} Zeichen · {input.split(/\s+/).filter(Boolean).length} Wörter</span>
              <button onClick={()=>setInput("")} style={{ background:"none",border:"none",color:"#475569",cursor:"pointer",fontSize:12 }}>Leeren</button>
            </div>
          </div>

          {/* TONE */}
          <div style={{ background:"#061210",border:"1px solid #0e2820",borderRadius:14,padding:18,marginBottom:16 }}>
            <label style={{ fontSize:11,color:"#14b8a6",fontWeight:700,display:"block",marginBottom:10 }}>🎭 TON</label>
            <div style={{ display:"flex",gap:7,flexWrap:"wrap" }}>
              {TONES.map(t=>(
                <button key={t} onClick={()=>setTone(t)} style={{ background:tone===t?"rgba(20,184,166,.15)":"rgba(255,255,255,.03)",color:tone===t?"#2dd4bf":"#64748b",border:tone===t?"1px solid rgba(20,184,166,.35)":"1px solid rgba(255,255,255,.06)",borderRadius:100,padding:"5px 14px",cursor:"pointer",fontWeight:600,fontSize:12 }}>{t}</button>
              ))}
            </div>
          </div>

          {/* FORMATS */}
          <div style={{ background:"#061210",border:"1px solid #0e2820",borderRadius:14,padding:18,marginBottom:16 }}>
            <label style={{ fontSize:11,color:"#14b8a6",fontWeight:700,display:"block",marginBottom:10 }}>📱 AUSGABEFORMATE (mehrere möglich)</label>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
              {FORMATS.map(f=>(
                <div key={f.id} onClick={()=>toggleFormat(f.id)}
                  style={{ background:selectedFormats.includes(f.id)?"rgba(20,184,166,.08)":"rgba(255,255,255,.02)",border:`1px solid ${selectedFormats.includes(f.id)?"rgba(20,184,166,.3)":"rgba(255,255,255,.05)"}`,borderRadius:10,padding:"10px 12px",cursor:"pointer",transition:"all .1s" }}>
                  <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                    <div style={{ width:18,height:18,borderRadius:4,background:selectedFormats.includes(f.id)?"#14b8a6":"#1e3830",border:`2px solid ${selectedFormats.includes(f.id)?"#14b8a6":"#334155"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                      {selectedFormats.includes(f.id)&&<span style={{ color:"#000",fontWeight:900,fontSize:10 }}>✓</span>}
                    </div>
                    <div>
                      <div style={{ fontSize:12,fontWeight:700 }}>{f.label}</div>
                      <div style={{ fontSize:10,color:"#475569" }}>{f.len}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={generate} disabled={generating}
            style={{ width:"100%",background:generating?"rgba(20,184,166,.3)":"linear-gradient(135deg,#14b8a6,#0d9488)",color:generating?"#64748b":"#fff",border:"none",borderRadius:14,padding:"15px",fontWeight:800,cursor:generating?"not-allowed":"pointer",fontSize:16,transition:"all .15s" }}>
            {generating ? "⏳ AI schreibt…" : `🤖 ${selectedFormats.length} Format${selectedFormats.length>1?"e":""} generieren`}
          </button>
        </div>

        {/* RIGHT — RESULTS */}
        <div>
          {Object.keys(results).length===0 ? (
            <div style={{ background:"#061210",border:"1px solid #0e2820",borderRadius:18,padding:40,textAlign:"center",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
              <div style={{ fontSize:48,marginBottom:16 }}>✍️</div>
              <div style={{ fontWeight:700,fontSize:16,color:"#64748b",marginBottom:8 }}>Noch keine Ergebnisse</div>
              <div style={{ fontSize:13,color:"#334155",maxWidth:260,lineHeight:1.6 }}>Geben Sie Ihren Text ein, wählen Sie Formate und klicken Sie auf "Generieren"</div>
            </div>
          ) : (
            <div style={{ background:"#061210",border:"1px solid #0e2820",borderRadius:18,overflow:"hidden" }}>
              <div style={{ display:"flex",gap:2,padding:"10px 12px",borderBottom:"1px solid #0e2820",flexWrap:"wrap" }}>
                {Object.keys(results).map(k=>{
                  const fmt=FORMATS.find(f=>f.id===k);
                  return (
                    <button key={k} onClick={()=>setActiveResult(k)} style={{ background:activeResult===k?"rgba(20,184,166,.15)":"transparent",color:activeResult===k?"#2dd4bf":"#64748b",border:activeResult===k?"1px solid rgba(20,184,166,.3)":"1px solid transparent",borderRadius:8,padding:"5px 12px",cursor:"pointer",fontWeight:600,fontSize:12 }}>{fmt?.icon} {fmt?.label.split(" ").slice(1).join(" ")}</button>
                  );
                })}
              </div>
              <div style={{ padding:20 }}>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12 }}>
                  <div style={{ fontSize:11,color:"#14b8a6",fontWeight:700 }}>{FORMATS.find(f=>f.id===activeResult)?.label}</div>
                  <div style={{ display:"flex",gap:8 }}>
                    <button onClick={()=>copy(results[activeResult])} style={{ background:"rgba(20,184,166,.12)",color:"#2dd4bf",border:"none",borderRadius:7,padding:"5px 12px",cursor:"pointer",fontSize:12,fontWeight:600 }}>📋 Kopieren</button>
                    <button onClick={()=>{ const r={...results}; r[activeResult]=(AI_OUTPUTS[activeResult]||((t)=>t))(input); setResults(r); toast("Neu generiert","success"); }} style={{ background:"rgba(255,255,255,.04)",color:"#64748b",border:"1px solid rgba(255,255,255,.06)",borderRadius:7,padding:"5px 12px",cursor:"pointer",fontSize:12 }}>↺ Neu</button>
                  </div>
                </div>
                <textarea value={results[activeResult]||""} onChange={e=>setResults(r=>({...r,[activeResult]:e.target.value}))} rows={14}
                  style={{ width:"100%",background:"#0e2820",border:"1px solid #1e3830",borderRadius:12,padding:"14px",color:"#e2e8f0",fontSize:13,lineHeight:1.8,resize:"vertical",outline:"none",boxSizing:"border-box",fontFamily:"Inter,sans-serif" }}/>
                <div style={{ marginTop:10,display:"flex",justifyContent:"space-between" }}>
                  <span style={{ fontSize:11,color:"#475569" }}>{results[activeResult]?.length||0} Zeichen</span>
                  <button onClick={()=>toast("Direkt auf LinkedIn gepostet","success")} style={{ background:"rgba(20,184,166,.12)",color:"#2dd4bf",border:"1px solid rgba(20,184,166,.2)",borderRadius:8,padding:"6px 14px",cursor:"pointer",fontSize:12,fontWeight:600 }}>🚀 Direkt posten</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
