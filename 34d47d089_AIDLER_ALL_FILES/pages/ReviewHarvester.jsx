import { useState } from "react";

const CAMPAIGNS = [
  { id:1, business:"Café Central Flensburg",  platform:"Google",      sent:124, opened:89, clicked:61, reviews:23, rating:4.7, status:"active",   last_sent:"2h ago" },
  { id:2, business:"Physiotherapie Larsen",   platform:"Google",      sent:87,  opened:54, clicked:38, reviews:14, rating:4.9, status:"active",   last_sent:"1d ago" },
  { id:3, business:"Autohaus Thomsen",         platform:"Trustpilot",  sent:203, opened:130,clicked:88, reviews:31, rating:4.4, status:"active",   last_sent:"3h ago" },
  { id:4, business:"Pizza da Marco",           platform:"Google",      sent:45,  opened:28, clicked:18, reviews:7,  rating:4.6, status:"paused",   last_sent:"5d ago" },
  { id:5, business:"Hotel Meierhof",           platform:"Booking.com", sent:312, opened:201,clicked:145,reviews:89, rating:8.6, status:"active",   last_sent:"30m ago" },
];

const RECENT_REVIEWS = [
  { business:"Café Central",  stars:5, text:"Bester Kaffee in Flensburg! Werde definitiv wiederkommen.", platform:"Google", time:"15 min ago", responded:false },
  { business:"Hotel Meierhof",stars:4, text:"Sehr sauberes Zimmer, freundliches Personal. Frühstück top.", platform:"Booking.com", time:"1h ago", responded:true },
  { business:"Physio Larsen", stars:5, text:"Herr Larsen ist ein Profi. Meine Rückenschmerzen sind weg!", platform:"Google", time:"2h ago", responded:false },
  { business:"Autohaus Thomsen",stars:2, text:"Warten Sie 3 Wochen auf einen Termin, das ist zu lang!", platform:"Trustpilot", time:"3h ago", responded:false },
  { business:"Café Central",  stars:5, text:"Gemütliche Atmosphäre, freundliche Bedienung, Top!", platform:"Google", time:"4h ago", responded:true },
];

const SEQUENCES = [
  { trigger:"Purchase / Visit",  delay:"2h",   channel:"SMS",   template:"Hi {name}! Vielen Dank für Ihren Besuch bei uns. Wie war Ihre Erfahrung? 1 Klick → [Review-Link]", open_rate:71 },
  { trigger:"No review after 2h",delay:"24h",  channel:"Email", template:"Wir würden uns über Ihr Feedback freuen! Nur 30 Sekunden: [Review-Link] ⭐⭐⭐⭐⭐", open_rate:43 },
  { trigger:"No review after 24h",delay:"3d",  channel:"WhatsApp",template:"Hallo {name}! Kurze Erinnerung — Ihre Meinung zählt 🙏 [Review-Link]", open_rate:68 },
];

export default function ReviewHarvester() {
  const [tab, setTab] = useState("dashboard");
  const [sel, setSel] = useState(null);
  const [showAI, setShowAI] = useState(null);
  const [aiReply, setAIReply] = useState("");

  const totalReviews = CAMPAIGNS.reduce((s,c)=>s+c.reviews, 0);
  const avgConversion = Math.round(CAMPAIGNS.reduce((s,c)=>s+(c.reviews/c.sent*100),0)/CAMPAIGNS.length);

  const generateReply = (review) => {
    setAIReply("Generiere...");
    setTimeout(() => {
      const replies = {
        5: `Vielen herzlichen Dank für Ihre wunderbare Bewertung! 🌟 Es freut uns sehr zu hören, dass Sie ${review.text.split(" ").slice(0,4).join(" ")}... Wir freuen uns auf Ihren nächsten Besuch! Herzliche Grüße`,
        4: `Herzlichen Dank für Ihr positives Feedback! Wir freuen uns, dass Sie bei uns zufrieden waren. Wenn Sie beim nächsten Besuch etwas verbessern können, sprechen Sie uns gerne an. Bis bald! 😊`,
        2: `Vielen Dank für Ihr ehrliches Feedback. Es tut uns leid zu hören, dass Ihre Erfahrung nicht unseren Standards entsprach. Wir nehmen Ihre Rückmeldung sehr ernst und arbeiten aktiv an einer Verbesserung. Bitte kontaktieren Sie uns direkt, wir möchten das gerne für Sie klären.`,
      };
      setAIReply(replies[review.stars] || replies[4]);
    }, 1200);
  };

  return (
    <div style={{ background:"#060810", color:"#F1F5F9", fontFamily:"Inter,-apple-system,sans-serif", minHeight:"100vh" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0} @keyframes fI{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fI .25s ease}`}</style>

      <header style={{ background:"#08090F", borderBottom:"1px solid #111827", padding:"0 24px", height:58, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:"linear-gradient(135deg,#FBBF24,#F59E0B)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:17 }}>⭐</div>
          <span style={{ fontWeight:900, fontSize:16 }}>ReviewHarvester</span>
          <span style={{ fontSize:11, color:"#FBBF24", background:"rgba(251,191,36,.1)", borderRadius:4, padding:"2px 7px", fontWeight:700 }}>PRO</span>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <div style={{ background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"#86EFAC", fontWeight:700 }}>
            ✅ {totalReviews} reviews collected this month
          </div>
        </div>
      </header>

      <div style={{ background:"#08090F", borderBottom:"1px solid #111827", padding:"0 24px", display:"flex", gap:4 }}>
        {[["dashboard","📊 Dashboard"],["reviews","⭐ Inbox"],["sequences","⚡ Sequences"],["campaigns","📋 Campaigns"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ background:"none", border:"none", color:tab===k?"#FBBF24":"#64748B", fontWeight:tab===k?800:500, fontSize:14, cursor:"pointer", padding:"13px 16px", borderBottom:`2px solid ${tab===k?"#FBBF24":"transparent"}`, fontFamily:"Inter,sans-serif" }}>{l}</button>
        ))}
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>

        {tab==="dashboard" && (
          <div className="fade">
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginBottom:24 }}>
              {[
                { label:"Reviews this month", value:totalReviews.toString(), icon:"⭐", color:"#FBBF24" },
                { label:"Avg conversion rate", value:`${avgConversion}%`, icon:"📈", color:"#22C55E" },
                { label:"Active campaigns", value:CAMPAIGNS.filter(c=>c.status==="active").length.toString(), icon:"🚀", color:"#818CF8" },
                { label:"Unanswered reviews", value:RECENT_REVIEWS.filter(r=>!r.responded).length.toString(), icon:"💬", color:"#F97316" },
                { label:"Avg rating", value:"4.6★", icon:"🏆", color:"#FBBF24" },
              ].map(k=>(
                <div key={k.label} style={{ background:"#0D0F1C", border:"1px solid #111827", borderRadius:12, padding:"16px", borderLeft:`3px solid ${k.color}` }}>
                  <div style={{ fontSize:20, marginBottom:8 }}>{k.icon}</div>
                  <div style={{ fontSize:22, fontWeight:900, color:k.color }}>{k.value}</div>
                  <div style={{ fontSize:11, color:"#475569", marginTop:3 }}>{k.label}</div>
                </div>
              ))}
            </div>

            {/* CAMPAIGNS SUMMARY */}
            <div style={{ background:"#0D0F1C", border:"1px solid #111827", borderRadius:14, overflow:"hidden" }}>
              <div style={{ padding:"14px 20px", borderBottom:"1px solid #111827", fontWeight:800, fontSize:14 }}>Active Campaigns</div>
              {CAMPAIGNS.map(c=>(
                <div key={c.id} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr", padding:"12px 20px", borderBottom:"1px solid rgba(255,255,255,.03)", alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13 }}>{c.business}</div>
                    <div style={{ fontSize:11, color:"#475569" }}>{c.platform}</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:14, fontWeight:700 }}>{c.sent}</div><div style={{ fontSize:10, color:"#475569" }}>Sent</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:14, fontWeight:700, color:"#818CF8" }}>{Math.round(c.opened/c.sent*100)}%</div><div style={{ fontSize:10, color:"#475569" }}>Open</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:14, fontWeight:700, color:"#FBBF24" }}>{c.reviews}</div><div style={{ fontSize:10, color:"#475569" }}>Reviews</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:14, fontWeight:700, color:"#22C55E" }}>{c.rating}★</div><div style={{ fontSize:10, color:"#475569" }}>Rating</div>
                  </div>
                  <div>
                    <span style={{ background:c.status==="active"?"rgba(34,197,94,.1)":"rgba(100,116,139,.1)", color:c.status==="active"?"#22C55E":"#64748B", borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:700 }}>{c.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab==="reviews" && (
          <div className="fade">
            <div style={{ marginBottom:16, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <h2 style={{ fontSize:18, fontWeight:900 }}>Recent Reviews</h2>
              <div style={{ fontSize:13, color:"#F97316", fontWeight:700 }}>{RECENT_REVIEWS.filter(r=>!r.responded).length} unanswered</div>
            </div>
            {RECENT_REVIEWS.map((r,i)=>(
              <div key={i} style={{ background:"#0D0F1C", border:`1px solid ${!r.responded&&r.stars<=3?"rgba(239,68,68,.2)":"#111827"}`, borderRadius:14, padding:20, marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                    <span style={{ fontSize:14 }}>{"⭐".repeat(r.stars)}{"☆".repeat(5-r.stars)}</span>
                    <span style={{ fontSize:13, fontWeight:700 }}>{r.business}</span>
                    <span style={{ fontSize:11, color:"#475569" }}>via {r.platform} · {r.time}</span>
                  </div>
                  <span style={{ background:r.responded?"rgba(34,197,94,.1)":"rgba(245,158,11,.1)", color:r.responded?"#22C55E":"#F59E0B", borderRadius:6, padding:"3px 9px", fontSize:11, fontWeight:700 }}>
                    {r.responded?"✓ Answered":"Pending"}
                  </span>
                </div>
                <p style={{ fontSize:14, color:"#CBD5E1", lineHeight:1.6, marginBottom:12 }}>"{r.text}"</p>
                {!r.responded && (
                  <div>
                    {showAI===i ? (
                      <div>
                        <textarea value={aiReply} onChange={e=>setAIReply(e.target.value)} rows={3}
                          style={{ width:"100%", background:"#131525", border:"1px solid #1E293B", borderRadius:9, padding:"10px 12px", color:"#fff", fontSize:13, resize:"none", outline:"none", marginBottom:8, fontFamily:"Inter,sans-serif" }}/>
                        <div style={{ display:"flex", gap:8 }}>
                          <button style={{ background:"#22C55E", color:"#fff", border:"none", borderRadius:8, padding:"8px 18px", fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>✓ Publish Reply</button>
                          <button onClick={()=>setShowAI(null)} style={{ background:"transparent", color:"#64748B", border:"1px solid #1E293B", borderRadius:8, padding:"8px 14px", cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:13 }}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <button onClick={()=>{setShowAI(i);generateReply(r);}}
                        style={{ background:"linear-gradient(135deg,#FBBF24,#F59E0B)", color:"#000", border:"none", borderRadius:8, padding:"8px 18px", fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"Inter,sans-serif" }}>
                        🤖 AI Reply generieren
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {tab==="sequences" && (
          <div className="fade">
            <div style={{ marginBottom:16 }}>
              <h2 style={{ fontSize:18, fontWeight:900, marginBottom:4 }}>Follow-up Sequences</h2>
              <p style={{ fontSize:13, color:"#475569" }}>Automated multi-step review request sequences after customer interaction.</p>
            </div>
            {SEQUENCES.map((s,i)=>(
              <div key={i} style={{ background:"#0D0F1C", border:"1px solid #111827", borderRadius:14, padding:22, marginBottom:12 }}>
                <div style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:12 }}>
                  <div style={{ width:32, height:32, borderRadius:8, background:"rgba(251,191,36,.12)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, color:"#FBBF24", fontSize:14, flexShrink:0 }}>{i+1}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:6, flexWrap:"wrap" }}>
                      <span style={{ fontWeight:800, fontSize:14 }}>Step {i+1}: {s.trigger}</span>
                      <span style={{ background:"rgba(129,140,248,.1)", color:"#818CF8", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>Delay: {s.delay}</span>
                      <span style={{ background:"rgba(34,197,94,.1)", color:"#22C55E", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>via {s.channel}</span>
                      <span style={{ background:"rgba(251,191,36,.1)", color:"#FBBF24", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 }}>Open: {s.open_rate}%</span>
                    </div>
                    <div style={{ background:"#131525", borderRadius:9, padding:"10px 14px", fontSize:13, color:"#94A3B8", fontStyle:"italic" }}>"{s.template}"</div>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ background:"rgba(251,191,36,.05)", border:"1px dashed rgba(251,191,36,.2)", borderRadius:14, padding:18, textAlign:"center", cursor:"pointer" }}>
              <div style={{ fontSize:24, marginBottom:6 }}>+</div>
              <div style={{ fontSize:14, color:"#FBBF24", fontWeight:700 }}>Add sequence step</div>
            </div>
          </div>
        )}

        {tab==="campaigns" && (
          <div className="fade">
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
              <h2 style={{ fontSize:18, fontWeight:900 }}>All Campaigns</h2>
              <button style={{ background:"#FBBF24", color:"#000", border:"none", borderRadius:9, padding:"9px 18px", fontWeight:800, cursor:"pointer", fontFamily:"Inter,sans-serif", fontSize:13 }}>+ New Campaign</button>
            </div>
            {CAMPAIGNS.map(c=>(
              <div key={c.id} style={{ background:"#0D0F1C", border:"1px solid #111827", borderRadius:14, padding:20, marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14 }}>
                  <div>
                    <div style={{ fontWeight:800, fontSize:15 }}>{c.business}</div>
                    <div style={{ fontSize:12, color:"#475569" }}>Platform: {c.platform} · Last sent: {c.last_sent}</div>
                  </div>
                  <span style={{ background:c.status==="active"?"rgba(34,197,94,.1)":"rgba(100,116,139,.1)", color:c.status==="active"?"#22C55E":"#64748B", borderRadius:7, padding:"4px 12px", fontSize:12, fontWeight:700, alignSelf:"center" }}>{c.status}</span>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                  {[["📤 Sent",c.sent],["📖 Opened",`${Math.round(c.opened/c.sent*100)}%`],["⭐ Reviews",c.reviews],["🏆 Rating",`${c.rating}★`]].map(([l,v])=>(
                    <div key={l} style={{ background:"#131525", borderRadius:9, padding:"10px 12px", textAlign:"center" }}>
                      <div style={{ fontSize:10, color:"#475569", marginBottom:3 }}>{l}</div>
                      <div style={{ fontSize:18, fontWeight:900 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
