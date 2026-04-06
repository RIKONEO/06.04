import { useNavigate } from "react-router-dom";
import { useToast } from "../App";

const VORLAGEN = [
  { name:"Elektroinstallation Neubau", gewerk:"⚡ Elektriker", positionen:12, avg:"€3.200", icon:"🏠", tag:"Beliebt" },
  { name:"Steckdosen & Schalter tauschen", gewerk:"⚡ Elektriker", positionen:6, avg:"€480", icon:"🔌" },
  { name:"Sicherungskasten modernisieren", gewerk:"⚡ Elektriker", positionen:8, avg:"€1.850", icon:"⚡", tag:"Top" },
  { name:"Badezimmer komplett sanieren", gewerk:"🔧 Klempner", positionen:14, avg:"€4.600", icon:"🚿", tag:"Beliebt" },
  { name:"Heizung Jahreswartung", gewerk:"❄️ Heizung & Klima", positionen:7, avg:"€385", icon:"🔥" },
  { name:"Klimaanlage Split-Gerät", gewerk:"❄️ Heizung & Klima", positionen:5, avg:"€1.200", icon:"❄️", tag:"Trending" },
  { name:"Garten Saisonpflege", gewerk:"🌿 Gartenbau", positionen:6, avg:"€320", icon:"🌱" },
  { name:"Dachboden ausbauen (Trockenbau)", gewerk:"🏗️ Bau & Trockenbau", positionen:10, avg:"€2.800", icon:"🏗️" },
];

export default function Vorlagen() {
  const nav = useNavigate();
  const toast = useToast();
  return (
    <div style={{ padding:24, maxWidth:1000, margin:"0 auto", fontFamily:"Inter,sans-serif", color:"#f1f5f9" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:22, fontWeight:900, margin:0 }}>📋 Angebotsvorlagen</h1>
          <p style={{ color:"#64748b", margin:"4px 0 0", fontSize:13 }}>Bewährte Vorlagen — einfach laden und anpassen</p>
        </div>
        <button onClick={() => nav("/generator")} style={{ background:"#22c55e", color:"#000", border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, cursor:"pointer" }}>
          + Neues Angebot
        </button>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
        {VORLAGEN.map(v => (
          <div key={v.name}
            style={{ background:"rgba(34,197,94,.05)", border:"1px solid rgba(34,197,94,.12)", borderRadius:16, padding:22, cursor:"pointer", transition:"all .15s", position:"relative" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(34,197,94,.4)"; e.currentTarget.style.background="rgba(34,197,94,.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(34,197,94,.12)"; e.currentTarget.style.background="rgba(34,197,94,.05)"; }}
            onClick={() => { toast(`Vorlage "${v.name}" geladen`,"success"); nav("/generator"); }}>
            {v.tag && <div style={{ position:"absolute", top:12, right:12, background:"#22c55e", color:"#000", borderRadius:100, padding:"2px 8px", fontSize:10, fontWeight:800 }}>{v.tag}</div>}
            <div style={{ fontSize:30, marginBottom:12 }}>{v.icon}</div>
            <div style={{ fontWeight:800, fontSize:15, marginBottom:4 }}>{v.name}</div>
            <div style={{ fontSize:12, color:"#22c55e", fontWeight:600, marginBottom:10 }}>{v.gewerk}</div>
            <div style={{ display:"flex", gap:16 }}>
              <div><div style={{ fontSize:18, fontWeight:900, color:"#86efac" }}>{v.positionen}</div><div style={{ fontSize:11, color:"#64748b" }}>Positionen</div></div>
              <div><div style={{ fontSize:18, fontWeight:900, color:"#86efac" }}>{v.avg}</div><div style={{ fontSize:11, color:"#64748b" }}>Ø Angebotswert</div></div>
            </div>
            <button style={{ marginTop:14, width:"100%", background:"rgba(34,197,94,.15)", color:"#22c55e", border:"1px solid rgba(34,197,94,.3)", borderRadius:9, padding:"9px", fontWeight:700, cursor:"pointer", fontSize:13 }}>
              Vorlage laden →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
