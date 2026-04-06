import { useState, useEffect, useRef, useCallback } from "react";

const API_URL = "https://neo-06bb1b3f.base44.app/functions/creatorAI";

async function callAPI(action, payload = {}) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...payload }),
  });
  return res.json();
}

// ─── DESIGN TOKENS ───────────────────────────────────────────
const C = {
  bg: "#0d0d0d", surface: "#141414", surface2: "#1a1a1a", surface3: "#222",
  border: "#2a2a2a", border2: "#333",
  text: "#f0f0f0", text2: "#888", text3: "#555",
  accent: "#e8ff47", accentDim: "#b8cc2a", accentBg: "rgba(232,255,71,.07)",
  red: "#ff4f4f", green: "#47ff8c", blue: "#47b4ff",
};

const s = {
  input: { width: "100%", background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", fontSize: 13, fontFamily: "'DM Sans',sans-serif", color: C.text, resize: "none", outline: "none" },
  btnAccent: { background: C.accent, color: "#000", border: "none", borderRadius: 10, padding: "9px 18px", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", letterSpacing: ".02em" },
  btn: { background: "transparent", color: C.text2, border: `1px solid ${C.border2}`, borderRadius: 10, padding: "9px 16px", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" },
  card: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, marginBottom: 12 },
  label: { fontSize: 10, fontWeight: 600, color: C.text3, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 14, display: "block" },
  tag: { display: "inline-flex", alignItems: "center", padding: "4px 12px", borderRadius: 99, fontSize: 11, border: `1px solid ${C.border}`, background: C.surface2, color: C.text2, margin: 3 },
  tagAccent: { display: "inline-flex", alignItems: "center", padding: "4px 12px", borderRadius: 99, fontSize: 11, border: `1px solid ${C.accent}`, background: C.accentBg, color: C.accent, margin: 3 },
};

// ─── PROGRESS BAR ──────────────────────────────────────────
function ProgressBar({ active, messages }) {
  const [pct, setPct] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  useEffect(() => {
    if (!active) { setPct(0); setMsgIdx(0); return; }
    const iv = setInterval(() => { setPct(p => Math.min(p + 2, 90)); }, 80);
    const mv = setInterval(() => { setMsgIdx(i => (i + 1) % messages.length); }, 1800);
    return () => { clearInterval(iv); clearInterval(mv); };
  }, [active]);
  if (!active) return null;
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 11, color: C.text3, fontFamily: "'DM Mono',monospace", marginBottom: 6 }}>{messages[msgIdx]}</div>
      <div style={{ height: 2, background: C.surface3, borderRadius: 99 }}>
        <div style={{ height: "100%", width: `${pct}%`, background: C.accent, borderRadius: 99, transition: "width .4s ease" }} />
      </div>
    </div>
  );
}

// ─── NAV ───────────────────────────────────────────────────
const PAGES = [
  { id: "analyze", icon: "◎", label: "ANALYZE" },
  { id: "persona", icon: "◉", label: "PERSONA" },
  { id: "library", icon: "◫", label: "LIBRARY", external: "/Library" },
  { id: "script", icon: "▤", label: "SCRIPT" },
  { id: "live", icon: "⊙", label: "LIVE" },
  { id: "summary", icon: "◈", label: "SUMMARY" },
];

// ─── PAGE: ANALYZE ─────────────────────────────────────────
function PageAnalyze({ analyses, setAnalyses, persona, buildPersona, personaLoading }) {
  const [inputTab, setInputTab] = useState("url");
  const [urlInput, setUrlInput] = useState("");
  const [transcriptInput, setTranscriptInput] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getInput = () => inputTab === "url" ? urlInput : transcriptInput;

  const run = async () => {
    const input = getInput();
    if (!input.trim()) { setError("Wklej link lub transkrypt."); return; }
    setLoading(true); setError("");
    const r = await callAPI("analyze", { input, platform });
    setLoading(false);
    if (!r.ok) { setError(r.error); return; }
    setAnalyses(prev => [...prev, r.data]);
    setUrlInput(""); setTranscriptInput("");
  };

  const removeAnalysis = (i) => setAnalyses(prev => prev.filter((_, idx) => idx !== i));

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
          Content <span style={{ color: C.accent }}>Analyzer</span>
        </div>
        <div style={{ fontSize: 13, color: C.text2 }}>Wklej link lub transkrypt — AI wyciągnie kluczowe informacje o Twoim stylu</div>
      </div>

      <div style={s.card}>
        <span style={s.label}>Platforma</span>
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          {["YouTube", "TikTok", "Instagram", "Podcast"].map(p => (
            <button key={p} onClick={() => setPlatform(p)} style={{ ...s.btn, background: platform === p ? C.accentBg : "transparent", color: platform === p ? C.accent : C.text2, borderColor: platform === p ? C.accent : C.border2, borderRadius: 99, fontSize: 11 }}>{p}</button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 4, marginBottom: 14, background: C.surface2, borderRadius: 10, padding: 3 }}>
          {[["url", "URL / Link"], ["transcript", "Transkrypt / Tekst"]].map(([v, l]) => (
            <button key={v} onClick={() => setInputTab(v)} style={{ flex: 1, padding: "7px 12px", borderRadius: 8, fontSize: 11, fontWeight: 500, border: "none", background: inputTab === v ? C.surface : "transparent", color: inputTab === v ? C.text : C.text3, cursor: "pointer", transition: "all .15s" }}>{l}</button>
          ))}
        </div>

        {inputTab === "url" ? (
          <input value={urlInput} onChange={e => setUrlInput(e.target.value)} placeholder="https://youtube.com/watch?v=... lub opis contentu" style={{ ...s.input, marginBottom: 10 }} />
        ) : (
          <textarea value={transcriptInput} onChange={e => setTranscriptInput(e.target.value)} placeholder="Wklej transkrypt, opis, lub tekst nagrania..." style={{ ...s.input, minHeight: 120, marginBottom: 10 }} />
        )}

        {error && <div style={{ color: C.red, fontSize: 12, marginBottom: 8 }}>{error}</div>}
        <ProgressBar active={loading} messages={["Analizuję content...", "Wyciągam kluczowe momenty...", "Generuję hashtagi...", "Buduję profil creatora..."]} />
        <div style={{ display: "flex", gap: 8, marginTop: loading ? 10 : 0 }}>
          <button onClick={run} disabled={loading} style={{ ...s.btnAccent, opacity: loading ? .5 : 1 }}>
            {loading ? "Analizuję..." : "▶ Analizuj"}
          </button>
          {analyses.length > 0 && (
            <button onClick={() => buildPersona(analyses)} disabled={personaLoading} style={{ ...s.btn, color: C.accent, borderColor: C.accentDim, opacity: personaLoading ? .5 : 1 }}>
              {personaLoading ? "Buduję personę..." : `⊕ Buduj personę (${analyses.length})`}
            </button>
          )}
        </div>
      </div>

      {analyses.length > 0 && (
        <div style={s.card}>
          <span style={s.label}>Analizy <span style={{ color: C.accent }}>{analyses.length}</span></span>
          <div style={{ display: "flex", flex: "wrap", gap: 6, marginBottom: 16 }}>
            {analyses.map((a, i) => (
              <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "5px 10px", fontSize: 11, color: C.text2 }}>
                <span style={{ color: C.accent }}>◎</span>
                {a.title}
                <span style={{ color: C.text3, cursor: "pointer", fontSize: 14 }} onClick={() => removeAnalysis(i)}>×</span>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            {analyses.map((a, i) => (
              <div key={i} style={{ background: C.surface2, borderRadius: 10, padding: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{a.title}</div>
                <div style={{ fontSize: 12, color: C.text2, lineHeight: 1.6, marginBottom: 10 }}>{a.summary}</div>
                <div style={{ marginBottom: 8 }}>
                  {(a.hashtags || []).map(h => <span key={h} style={s.tagAccent}>#{h}</span>)}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {a.tone && <div><div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", marginBottom: 3 }}>Ton</div><div style={{ fontSize: 12, color: C.text2 }}>{a.tone}</div></div>}
                  {a.audience && <div><div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", marginBottom: 3 }}>Odbiorcy</div><div style={{ fontSize: 12, color: C.text2 }}>{a.audience}</div></div>}
                </div>
                {a.strengths && (
                  <div style={{ marginTop: 8 }}>
                    {a.strengths.map(s2 => <span key={s2} style={s.tag}>✓ {s2}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PAGE: PERSONA ─────────────────────────────────────────
function PagePersona({ persona, setPersona, analyses, buildPersona, loading }) {
  const [editMode, setEditMode] = useState(false);
  const [draft, setDraft] = useState(null);
  const [tab, setTab] = useState("core"); // core | speech | camera | prompt

  const enterEdit = () => { setDraft(JSON.parse(JSON.stringify(persona))); setEditMode(true); };
  const cancelEdit = () => { setDraft(null); setEditMode(false); };
  const saveEdit = () => { setPersona(draft); setDraft(null); setEditMode(false); };

  const p = editMode ? draft : persona;

  const setF = (field, val) => setDraft(d => ({ ...d, [field]: val }));
  const setNested = (section, field, val) => setDraft(d => ({ ...d, [section]: { ...(d[section]||{}), [field]: val } }));
  const setListItem = (field, idx, val) => setDraft(d => { const a=[...(d[field]||[])]; a[idx]=val; return {...d,[field]:a}; });
  const setNestedListItem = (sec, field, idx, val) => setDraft(d => { const a=[...((d[sec]||{})[field]||[])]; a[idx]=val; return {...d,[sec]:{...(d[sec]||{}),[field]:a}}; });
  const addListItem = (field) => setDraft(d => ({...d,[field]:[...(d[field]||[]),""]}));
  const addNestedListItem = (sec, field) => setDraft(d => ({...d,[sec]:{...(d[sec]||{}),[field]:[...((d[sec]||{})[field]||[]),""]}  }));
  const removeListItem = (field, idx) => setDraft(d => ({...d,[field]:(d[field]||[]).filter((_,i)=>i!==idx)}));
  const removeNestedListItem = (sec, field, idx) => setDraft(d => ({...d,[sec]:{...(d[sec]||{}),[field]:((d[sec]||{})[field]||[]).filter((_,i)=>i!==idx)}}));

  const inp = (val, onChange, multiline=false, accent=false) => multiline
    ? <textarea value={val||""} onChange={e=>onChange(e.target.value)} style={{...s.input, minHeight:70, marginTop:4, ...(accent ? {color:C.accent,border:`1px solid ${C.accentDim}`,background:C.accentBg} : {})}} />
    : <input value={val||""} onChange={e=>onChange(e.target.value)} style={{...s.input, marginTop:4, ...(accent ? {color:C.accent,border:`1px solid ${C.accentDim}`,background:C.accentBg} : {})}} />;

  const EditableList = ({ items, onChange, onAdd, onRemove, accent=false, placeholder="" }) => (
    <div>
      {(items||[]).map((item, i) => (
        <div key={i} style={{display:"flex",gap:6,marginBottom:6}}>
          <input value={item} onChange={e=>onChange(i, e.target.value)} placeholder={placeholder||`Pozycja ${i+1}...`}
            style={{...s.input,flex:1,padding:"6px 10px",fontSize:12,...(accent?{color:C.accent,border:`1px solid ${C.accentDim}`,background:C.accentBg}:{})}} />
          <button onClick={()=>onRemove(i)} style={{background:"none",border:"none",color:C.text3,cursor:"pointer",fontSize:16,padding:"0 4px"}}>x</button>
        </div>
      ))}
      <button onClick={onAdd} style={{...s.btn,fontSize:10,marginTop:2}}>+ Dodaj</button>
    </div>
  );

  const ReadList = ({ items, accent=false, prefix="" }) => (
    <div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:4}}>
      {(items||[]).map((it,i) => (
        <span key={i} style={accent ? s.tagAccent : s.tag}>{prefix}{it}</span>
      ))}
    </div>
  );

  const SectionField = ({ label, value, onChange, multiline=false, accent=false }) => (
    <div style={{marginBottom:14}}>
      {label && <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:2}}>{label}</div>}
      {editMode
        ? inp(value, onChange, multiline, accent)
        : <div style={{fontSize:13,color:accent?C.accent:C.text,lineHeight:1.7,padding:"6px 0"}}>{value||"—"}</div>
      }
    </div>
  );

  // ── EMPTY STATE ──
  if (!persona) return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:700,letterSpacing:"-.03em",marginBottom:4}}>
        AI <span style={{color:C.accent}}>Persona</span>
      </div>
      <div style={{fontSize:13,color:C.text2,marginBottom:28}}>Styl mowienia, zachowania, DNA creatora z Twoich transkryptow</div>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:40,textAlign:"center"}}>
        {analyses.length===0 ? (
          <>
            <div style={{fontSize:32,marginBottom:12}}>o</div>
            <div style={{color:C.text2,fontSize:14}}>Najpierw dodaj minimum 1 analize w zakladce ANALYZE</div>
          </>
        ) : (
          <>
            <div style={{fontSize:32,marginBottom:12,color:C.accent}}>O</div>
            <div style={{color:C.text2,fontSize:14,marginBottom:16}}>Masz {analyses.length} analiz gotowych</div>
            <button onClick={()=>buildPersona(analyses)} disabled={loading} style={{...s.btnAccent,opacity:loading?0.5:1}}>
              {loading?"Analizuje styl...":"+ Zbuduj persone AI"}
            </button>
            <ProgressBar active={loading} messages={["Analizuje styl mowienia...","Wyciagam signature phrases...","Mapuje zachowania na kamerze...","Buduje DNA creatora..."]} />
          </>
        )}
      </div>
    </div>
  );

  const TABS = [
    {id:"core", label:"CORE"},
    {id:"speech", label:"SPEECH DNA"},
    {id:"camera", label:"CAMERA DNA"},
    {id:"prompt", label:"AI PROMPT"},
  ];

  return (
    <div>
      {/* HEADER */}
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:20}}>
        <div style={{flex:1}}>
          {editMode ? (
            <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:6}}>
              <input value={draft.name||""} onChange={e=>setF("name",e.target.value)}
                style={{...s.input,fontSize:20,fontFamily:"'Syne',sans-serif",fontWeight:700,width:200,padding:"4px 10px"}} />
              <span style={{color:C.accent,fontSize:18}}>-</span>
              <input value={draft.archetype||""} onChange={e=>setF("archetype",e.target.value)}
                style={{...s.input,fontSize:13,width:200,padding:"4px 10px",color:C.accent,border:`1px solid ${C.accentDim}`,background:C.accentBg}} />
            </div>
          ) : (
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:700,letterSpacing:"-.03em",marginBottom:4}}>
              {persona.name} <span style={{color:C.accent}}>- {persona.archetype}</span>
            </div>
          )}
          {editMode
            ? <textarea value={draft.voice_fingerprint||""} onChange={e=>setF("voice_fingerprint",e.target.value)}
                placeholder="Unikalna esencja creatora - 1 zdanie..."
                style={{...s.input,width:"100%",minHeight:40,fontSize:12,color:C.accent,border:`1px solid ${C.accentDim}`,background:C.accentBg,marginTop:4}} />
            : <div style={{fontSize:12,color:C.accent,fontStyle:"italic",padding:"6px 0 4px 10px",borderLeft:`2px solid ${C.accent}`}}>
                "{persona.voice_fingerprint||"brak voice fingerprint - wygeneruj persone"}"
              </div>
          }
        </div>
        <div style={{display:"flex",gap:6,marginLeft:12,flexShrink:0}}>
          {editMode ? (
            <>
              <button onClick={cancelEdit} style={{...s.btn,fontSize:11}}>X Anuluj</button>
              <button onClick={saveEdit} style={{...s.btnAccent,fontSize:11}}>Zapisz</button>
            </>
          ) : (
            <>
              <button onClick={enterEdit} style={{...s.btn,fontSize:11,color:C.accent,borderColor:C.accentDim}}>Edytuj</button>
              {analyses.length>0 && (
                <button onClick={()=>buildPersona(analyses)} disabled={loading} style={{...s.btn,fontSize:11,opacity:loading?0.5:1}}>
                  {loading?"...":"Odswierz AI"}
                </button>
              <button onClick={()=>{
                if (!persona) return;
                const ts = new Date().toISOString().slice(0,10);
                const item = {ts, persona: JSON.stringify(persona)};
                localStorage.setItem("pendingLibraryPersona", JSON.stringify(item));
                alert("Persona gotowa!\nOtwórz Bibliotekę Person → kliknij 'Importuj z Creator Studio'.");
              }} style={{...s.btn,fontSize:11,color:"#47ffcf",borderColor:"#47ffcf44"}}>
                ⊕ Biblioteka
              </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* TABS */}
      <div style={{display:"flex",gap:3,marginBottom:16,background:C.surface2,borderRadius:10,padding:3}}>
        {TABS.map(t => (
          <button key={t.id} onClick={()=>setTab(t.id)}
            style={{flex:1,padding:"7px 4px",borderRadius:8,fontSize:11,fontWeight:600,border:"none",
              background:tab===t.id?C.surface:"transparent",
              color:tab===t.id?C.accent:C.text3,cursor:"pointer",transition:"all .15s",letterSpacing:".03em"}}>
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB: CORE */}
      {tab==="core" && (
        <div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Glos i Styl</span>
              <SectionField value={p && p.voice} onChange={v=>setF("voice",v)} multiline />
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Odbiorcy</span>
              <SectionField value={p && p.audience} onChange={v=>setF("audience",v)} multiline />
            </div>
          </div>

          <div style={s.card}>
            <span style={s.label}>Styl Score</span>
            {Object.entries((p && p.style_scores)||{}).map(([k,v]) => (
              <div key={k} style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,fontSize:12,color:C.text2}}>
                <span style={{minWidth:110,textTransform:"capitalize"}}>{k}</span>
                {editMode ? (
                  <input type="range" min={1} max={10} step={1} value={v}
                    onChange={e=>setDraft(d=>({...d,style_scores:{...(d.style_scores||{}),[k]:+e.target.value}}))}
                    style={{flex:1,accentColor:C.accent}} />
                ) : (
                  <div style={{flex:1,height:3,background:C.surface,borderRadius:99,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${(v/10)*100}%`,background:C.accent,borderRadius:99,transition:"width .8s ease"}} />
                  </div>
                )}
                <span style={{fontFamily:"'DM Mono',monospace",minWidth:24,color:editMode?C.accent:C.text2}}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Co robisz dobrze</span>
              {editMode
                ? <EditableList items={draft.do} onChange={(i,v)=>setListItem("do",i,v)} onAdd={()=>addListItem("do")} onRemove={(i)=>removeListItem("do",i)} />
                : (p&&p.do||[]).map((d,i)=><div key={i} style={{fontSize:12,color:C.green,marginBottom:5,display:"flex",gap:6}}><span>ok</span>{d}</div>)
              }
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Unikaj</span>
              {editMode
                ? <EditableList items={draft.dont} onChange={(i,v)=>setListItem("dont",i,v)} onAdd={()=>addListItem("dont")} onRemove={(i)=>removeListItem("dont",i)} />
                : (p&&p.dont||[]).map((d,i)=><div key={i} style={{fontSize:12,color:C.red,marginBottom:5,display:"flex",gap:6}}><span>x</span>{d}</div>)
              }
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Tematy</span>
              {editMode
                ? <EditableList items={draft.topics} onChange={(i,v)=>setListItem("topics",i,v)} onAdd={()=>addListItem("topics")} onRemove={(i)=>removeListItem("topics",i)} />
                : <ReadList items={p&&p.topics} />
              }
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Mocne Strony</span>
              {editMode
                ? <EditableList items={draft.strengths} onChange={(i,v)=>setListItem("strengths",i,v)} onAdd={()=>addListItem("strengths")} onRemove={(i)=>removeListItem("strengths",i)} />
                : <ReadList items={p&&p.strengths} prefix="* " />
              }
            </div>
          </div>
        </div>
      )}

      {/* TAB: SPEECH DNA */}
      {tab==="speech" && (
        <div>
          <div style={{...s.card,border:`1px solid ${C.accentDim}`,background:"rgba(232,255,71,.03)",marginBottom:12}}>
            <span style={{...s.label,color:C.accent}}>Signature Phrases - powtarzalne powiedzonka</span>
            <div style={{fontSize:11,color:C.text3,marginBottom:12}}>Frazy ktore creator powtarza - cytaty 1:1 z transkryptow</div>
            {editMode ? (
              <EditableList
                items={draft.speech_dna&&draft.speech_dna.signature_phrases}
                onChange={(i,v)=>setNestedListItem("speech_dna","signature_phrases",i,v)}
                onAdd={()=>addNestedListItem("speech_dna","signature_phrases")}
                onRemove={(i)=>removeNestedListItem("speech_dna","signature_phrases",i)}
                accent={true}
                placeholder='np. "Sluchajcie, bo to wazne..."'
              />
            ) : (
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {(p&&p.speech_dna&&p.speech_dna.signature_phrases||[]).map((ph,i)=>(
                  <div key={i} style={{background:C.accentBg,border:`1px solid ${C.accentDim}`,borderRadius:10,padding:"10px 14px",fontSize:13,color:C.accent,fontStyle:"italic"}}>
                    "{ph}"
                  </div>
                ))}
                {(!(p&&p.speech_dna&&p.speech_dna.signature_phrases&&p.speech_dna.signature_phrases.length)) && (
                  <div style={{color:C.text3,fontSize:12}}>Brak - wygeneruj persone lub dodaj recznie</div>
                )}
              </div>
            )}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Sentence Starters</span>
              <div style={{fontSize:10,color:C.text3,marginBottom:8}}>Jak zaczyna zdania</div>
              {editMode
                ? <EditableList items={draft.speech_dna&&draft.speech_dna.sentence_starters} onChange={(i,v)=>setNestedListItem("speech_dna","sentence_starters",i,v)} onAdd={()=>addNestedListItem("speech_dna","sentence_starters")} onRemove={(i)=>removeNestedListItem("speech_dna","sentence_starters",i)} placeholder='np. "Sluchaj..."' />
                : <ReadList items={p&&p.speech_dna&&p.speech_dna.sentence_starters} accent={true} />
              }
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Fillery i Powiedzonka</span>
              <div style={{fontSize:10,color:C.text3,marginBottom:8}}>Slowa-wypelniacze i nawyki</div>
              {editMode
                ? <EditableList items={draft.speech_dna&&draft.speech_dna.filler_words} onChange={(i,v)=>setNestedListItem("speech_dna","filler_words",i,v)} onAdd={()=>addNestedListItem("speech_dna","filler_words")} onRemove={(i)=>removeNestedListItem("speech_dna","filler_words",i)} placeholder='np. "no wlasnie"' />
                : <ReadList items={p&&p.speech_dna&&p.speech_dna.filler_words} />
              }
            </div>
          </div>

          <div style={{...s.card,marginBottom:12}}>
            <span style={s.label}>Catchphrases i Hasla</span>
            <div style={{fontSize:10,color:C.text3,marginBottom:8}}>Slogany, hasla, charakterystyczne zakonczenia</div>
            {editMode
              ? <EditableList items={draft.speech_dna&&draft.speech_dna.catchphrases} onChange={(i,v)=>setNestedListItem("speech_dna","catchphrases",i,v)} onAdd={()=>addNestedListItem("speech_dna","catchphrases")} onRemove={(i)=>removeNestedListItem("speech_dna","catchphrases",i)} accent={true} placeholder='np. "I to jest wlasnie to."' />
              : <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {(p&&p.speech_dna&&p.speech_dna.catchphrases||[]).map((c,i)=>(
                    <span key={i} style={{...s.tagAccent,fontSize:12,padding:"6px 14px"}}>"{c}"</span>
                  ))}
                </div>
            }
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Tempo mowienia</span>
              <SectionField value={p&&p.speech_dna&&p.speech_dna.speech_tempo} onChange={v=>setNested("speech_dna","speech_tempo",v)} multiline />
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Styl pauz</span>
              <SectionField value={p&&p.speech_dna&&p.speech_dna.pauses_style} onChange={v=>setNested("speech_dna","pauses_style",v)} multiline />
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Pytania do widowni</span>
              <SectionField value={p&&p.speech_dna&&p.speech_dna.question_style} onChange={v=>setNested("speech_dna","question_style",v)} multiline />
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Technika podkreslania</span>
              <SectionField value={p&&p.speech_dna&&p.speech_dna.emphasis_technique} onChange={v=>setNested("speech_dna","emphasis_technique",v)} multiline />
            </div>
          </div>
        </div>
      )}

      {/* TAB: CAMERA DNA */}
      {tab==="camera" && (
        <div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Opening Ritual</span>
              <div style={{fontSize:10,color:C.text3,marginBottom:8}}>Jak zaczyna kazdy film</div>
              <SectionField value={p&&p.camera_dna&&p.camera_dna.opening_ritual} onChange={v=>setNested("camera_dna","opening_ritual",v)} multiline />
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Closing Ritual</span>
              <div style={{fontSize:10,color:C.text3,marginBottom:8}}>Jak konczy kazdy film</div>
              <SectionField value={p&&p.camera_dna&&p.camera_dna.closing_ritual} onChange={v=>setNested("camera_dna","closing_ritual",v)} multiline />
            </div>
          </div>

          <div style={{...s.card,marginBottom:12}}>
            <span style={s.label}>Luk Energii</span>
            <div style={{fontSize:10,color:C.text3,marginBottom:8}}>Jak zmienia sie energia przez film</div>
            <SectionField value={p&&p.camera_dna&&p.camera_dna.energy_arc} onChange={v=>setNested("camera_dna","energy_arc",v)} multiline />
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Styl humoru</span>
              <SectionField value={p&&p.camera_dna&&p.camera_dna.humor_style} onChange={v=>setNested("camera_dna","humor_style",v)} multiline />
            </div>
            <div style={{...s.card,margin:0}}>
              <span style={s.label}>Technika storytellingu</span>
              <SectionField value={p&&p.camera_dna&&p.camera_dna.storytelling_style} onChange={v=>setNested("camera_dna","storytelling_style",v)} multiline />
            </div>
          </div>

          <div style={{...s.card,marginBottom:12}}>
            <span style={s.label}>Budowanie wezi z widzem</span>
            <SectionField value={p&&p.camera_dna&&p.camera_dna.audience_connection} onChange={v=>setNested("camera_dna","audience_connection",v)} multiline />
          </div>

          <div style={s.card}>
            <span style={s.label}>Charakterystyczne manieryzmy i gesty</span>
            <div style={{fontSize:10,color:C.text3,marginBottom:10}}>Unikalne zachowania, werbalne gesty, specyficzne zwroty</div>
            {editMode
              ? <EditableList items={draft.camera_dna&&draft.camera_dna.unique_mannerisms} onChange={(i,v)=>setNestedListItem("camera_dna","unique_mannerisms",i,v)} onAdd={()=>addNestedListItem("camera_dna","unique_mannerisms")} onRemove={(i)=>removeNestedListItem("camera_dna","unique_mannerisms",i)} placeholder='np. "Zawsze bierze gleboki oddech przed pointa"' />
              : <div>
                  {(p&&p.camera_dna&&p.camera_dna.unique_mannerisms||[]).map((m,i)=>(
                    <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start",marginBottom:8,padding:"8px 12px",background:C.surface2,borderRadius:8,fontSize:12,color:C.text}}>
                      <span style={{color:C.accent,flexShrink:0}}>*</span>{m}
                    </div>
                  ))}
                  {(!(p&&p.camera_dna&&p.camera_dna.unique_mannerisms&&p.camera_dna.unique_mannerisms.length)) && (
                    <div style={{color:C.text3,fontSize:12}}>Brak - wygeneruj persone lub dodaj recznie</div>
                  )}
                </div>
            }
          </div>
        </div>
      )}

      {/* TAB: AI PROMPT */}
      {tab==="prompt" && (
        <div>
          <div style={{...s.card,border:`1px solid ${C.accentDim}`,marginBottom:12}}>
            <span style={{...s.label,color:C.accent}}>Gotowy prompt do AI</span>
            <div style={{fontSize:11,color:C.text3,marginBottom:12}}>Skopiuj i wklej do ChatGPT/Claude aby pisac w stylu tej persony</div>
            {editMode
              ? <textarea value={draft.prompt_for_ai||""} onChange={e=>setF("prompt_for_ai",e.target.value)}
                  style={{...s.input,minHeight:200,fontFamily:"'DM Mono',monospace",fontSize:12}} />
              : <div style={{background:C.surface2,borderRadius:10,padding:16,fontFamily:"'DM Mono',monospace",fontSize:12,color:C.text,lineHeight:1.8,whiteSpace:"pre-wrap"}}>
                  {(p&&p.prompt_for_ai) || "Brak - wygeneruj persone z analiz aby uzyskac gotowy prompt"}
                </div>
            }
            {!editMode && p&&p.prompt_for_ai && (
              <button onClick={()=>navigator.clipboard&&navigator.clipboard.writeText(p.prompt_for_ai)} style={{...s.btnAccent,fontSize:11,marginTop:12}}>
                Kopiuj prompt
              </button>
            )}
          </div>

          <div style={{...s.card,marginBottom:12}}>
            <span style={s.label}>Voice Fingerprint</span>
            <div style={{fontSize:11,color:C.text3,marginBottom:8}}>Unikalna esencja tego creatora w jednym zdaniu</div>
            {editMode
              ? inp(draft.voice_fingerprint, v=>setF("voice_fingerprint",v), true, true)
              : <div style={{fontSize:14,color:C.accent,fontStyle:"italic",padding:"12px 16px",background:C.accentBg,border:`1px solid ${C.accentDim}`,borderRadius:10,lineHeight:1.7}}>
                  "{(p&&p.voice_fingerprint) || "brak"}"
                </div>
            }
          </div>

          <div style={s.card}>
            <span style={s.label}>Quick Reference - Styl mowienia</span>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div>
                <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>Top frazy</div>
                {(p&&p.speech_dna&&p.speech_dna.signature_phrases||[]).slice(0,4).map((ph,i)=>(
                  <div key={i} style={{fontSize:12,color:C.accent,marginBottom:4,fontStyle:"italic"}}>"{ph}"</div>
                ))}
              </div>
              <div>
                <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>Fillery</div>
                {(p&&p.speech_dna&&p.speech_dna.filler_words||[]).slice(0,5).map((f,i)=>(
                  <span key={i} style={s.tag}>{f}</span>
                ))}
                <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6,marginTop:12}}>Catchphrases</div>
                {(p&&p.speech_dna&&p.speech_dna.catchphrases||[]).slice(0,3).map((c,i)=>(
                  <span key={i} style={s.tagAccent}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {editMode && (
        <div style={{position:"sticky",bottom:0,background:C.bg,borderTop:`1px solid ${C.border}`,padding:"12px 0",marginTop:20,display:"flex",gap:8}}>
          <button onClick={cancelEdit} style={s.btn}>X Anuluj zmiany</button>
          <button onClick={saveEdit} style={{...s.btnAccent,flex:1}}>Zapisz wszystkie zmiany</button>
        </div>
      )}
    </div>
  );
}

function PageScript({ persona, scriptData, setScriptData, setActivePage }) {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [length, setLength] = useState(5);
  const [energy, setEnergy] = useState(7);
  const [edu, setEdu] = useState(50);
  const [variant, setVariant] = useState("A");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const TOPICS = ["Jak zarobić w internecie", "Mój Morning Routine", "3 błędy początkujących", "Review produktu", "Q&A z fanami", "Moja historia", "Tips & Tricks", "Challenge"];

  const run = async () => {
    if (!topic.trim()) { setError("Wpisz temat nagrania."); return; }
    setLoading(true); setError("");
    const r = await callAPI("generateScript", { topic, platform, persona, length, energy, edu });
    setLoading(false);
    if (!r.ok) { setError(r.error); return; }
    setScriptData(r.data);
  };

  const sc = scriptData?.[variant];

  return (
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
        Script <span style={{ color: C.accent }}>Generator</span>
      </div>
      <div style={{ fontSize: 13, color: C.text2, marginBottom: 28 }}>
        {persona ? `Persona: ${persona.name} — ${persona.archetype}` : "Brak persony — przejdź do PERSONA aby zbudować"}
      </div>

      <div style={s.card}>
        <span style={s.label}>Temat nagrania</span>
        <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 10 }}>
          {TOPICS.map(t => (
            <button key={t} onClick={() => setTopic(t)} style={{ ...s.tag, cursor: "pointer", background: topic === t ? C.accentBg : C.surface2, color: topic === t ? C.accent : C.text2, border: `1px solid ${topic === t ? C.accent : C.border}` }}>{t}</button>
          ))}
        </div>
        <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="lub wpisz własny temat..." style={{ ...s.input, marginBottom: 14 }} />

        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {["YouTube", "TikTok", "Instagram", "Podcast"].map(p => (
            <button key={p} onClick={() => setPlatform(p)} style={{ ...s.btn, background: platform === p ? C.accentBg : "transparent", color: platform === p ? C.accent : C.text2, borderColor: platform === p ? C.accent : C.border2, borderRadius: 99, fontSize: 11 }}>{p}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 14 }}>
          {[["Długość (min)", length, setLength, 1, 30, 1], ["Energia", energy, setEnergy, 1, 10, 1], ["Edu %", edu, setEdu, 0, 100, 10]].map(([label, val, setter, min, max, step]) => (
            <div key={label}>
              <div style={{ fontSize: 11, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 }}>{label}: <span style={{ color: C.accent, fontFamily: "'DM Mono',monospace" }}>{val}{label === "Energia" ? "/10" : label === "Edu %" ? "%" : " min"}</span></div>
              <input type="range" min={min} max={max} step={step} value={val} onChange={e => setter(+e.target.value)} style={{ width: "100%", accentColor: C.accent }} />
            </div>
          ))}
        </div>

        {error && <div style={{ color: C.red, fontSize: 12, marginBottom: 8 }}>{error}</div>}
        <ProgressBar active={loading} messages={["Wczytuję personę...", "Piszę hook...", "Buduję strukturę aktów...", "Piszę dialogi...", "Generuję wariant B..."]} />
        <button onClick={run} disabled={loading} style={{ ...s.btnAccent, opacity: loading ? .5 : 1, marginTop: loading ? 10 : 0 }}>
          {loading ? "Generuję..." : "▶ Generuj Scenariusz"}
        </button>
      </div>

      {scriptData && (
        <>
          <div style={{ display: "flex", gap: 4, marginBottom: 14, background: C.surface2, borderRadius: 10, padding: 3 }}>
            {["A", "B"].map(v => (
              <button key={v} onClick={() => setVariant(v)} style={{ flex: 1, padding: "7px", borderRadius: 8, fontSize: 12, fontWeight: 600, border: "none", background: variant === v ? C.surface : "transparent", color: variant === v ? C.accent : C.text3, cursor: "pointer" }}>
                Wariant {v}
              </button>
            ))}
          </div>

          {sc && (
            <>
              <div style={s.card}>
                <span style={s.label}>Hook — 3 sekundy</span>
                <div style={{ background: C.surface2, borderLeft: `2px solid ${C.accent}`, borderRadius: "0 10px 10px 0", padding: "14px 16px", fontSize: 14, lineHeight: 1.7, color: C.text }}>
                  "{sc.hook}"
                </div>
              </div>

              <div style={s.card}>
                <span style={s.label}>Struktura Aktów</span>
                {(sc.acts || []).map((a, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                    <span style={{ fontSize: 10, color: C.accent, fontFamily: "'DM Mono',monospace", minWidth: 40, paddingTop: 2 }}>AKT {i + 1}</span>
                    <div>
                      <div style={{ fontWeight: 500, color: C.text, marginBottom: 2, fontSize: 13 }}>{a.title}</div>
                      <div style={{ fontSize: 12, color: C.text2 }}>{a.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={s.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={s.label} >Dialog — pełny tekst</span>
                  <button onClick={() => navigator.clipboard.writeText(sc.dialog)} style={{ fontSize: 10, color: C.text3, cursor: "pointer", border: `1px solid ${C.border}`, background: "none", padding: "2px 8px", borderRadius: 6, fontFamily: "'DM Mono',monospace" }}>kopiuj</button>
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.9, whiteSpace: "pre-wrap", color: C.text2 }}>{sc.dialog}</div>
              </div>

              <div style={{ background: C.accentBg, border: `1px solid rgba(232,255,71,.2)`, borderRadius: 10, padding: 14, fontSize: 13, lineHeight: 1.7, color: C.accent, marginBottom: 12 }}>
                <strong>CTA:</strong> {sc.cta}
              </div>

              <button onClick={() => setActivePage("live")} style={{ ...s.btnAccent, width: "100%" }}>
                ▶ Idź do sesji LIVE →
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}

// ─── PAGE: LIVE ─────────────────────────────────────────────
// ══════════════════════════════════════════════════════════
// PAGE: LIVE GHOSTWRITER
// Dual-mic: You + Other person. Real-time AI suggestions.
// ══════════════════════════════════════════════════════════
function PageLive({ persona, scriptData, setSummaryData, setActivePage }) {
  const [phase, setPhase] = useState("setup");
  const [variant, setVariant] = useState("A");
  const [actIdx, setActIdx] = useState(0);

  // Dual transcripts
  const [myTranscript, setMyTranscript] = useState("");
  const [theirTranscript, setTheirTranscript] = useState("");
  const [myInterim, setMyInterim] = useState("");
  const [theirInterim, setTheirInterim] = useState("");

  // Mic states
  const [myMicOn, setMyMicOn] = useState(false);
  const [theirMicOn, setTheirMicOn] = useState(false);

  // Ghostwriter suggestions
  const [suggestions, setSuggestions] = useState([]);
  const [activeSuggestion, setActiveSuggestion] = useState(null);
  const [ghostLoading, setGhostLoading] = useState(false);
  const [lastGhostTime, setLastGhostTime] = useState(0);

  // Live coach tip (above suggestions)
  const [coachTip, setCoachTip] = useState("");

  const [timer, setTimer] = useState(0);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [ghostInterval, setGhostIntervalMs] = useState(8000); // ms between suggestions

  const myRecRef = useRef(null);
  const theirRecRef = useRef(null);
  const timerRef = useRef(null);
  const ghostTimerRef = useRef(null);
  const myWaveRef = useRef(null);
  const theirWaveRef = useRef(null);
  const myTranscriptRef = useRef("");
  const theirTranscriptRef = useRef("");

  // Keep refs in sync for intervals
  useEffect(() => { myTranscriptRef.current = myTranscript; }, [myTranscript]);
  useEffect(() => { theirTranscriptRef.current = theirTranscript; }, [theirTranscript]);

  const sc = scriptData?.[variant];
  const acts = sc?.acts || [];
  const currentAct = acts[actIdx];

  // ── TIMER ──
  useEffect(() => {
    if (phase === "live") {
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [phase]);

  // ── GHOSTWRITER ENGINE ──
  // Runs every N seconds, builds context from both mics + persona, fires GPT
  const fetchGhostSuggestions = useCallback(async () => {
    if (ghostLoading) return;
    const myText = myTranscriptRef.current.slice(-600);
    const theirText = theirTranscriptRef.current.slice(-400);
    if (!myText && !theirText) return;

    setGhostLoading(true);
    try {
      const r = await callAPI("ghostSuggest", {
        myTranscript: myText,
        theirTranscript: theirText,
        persona,
        act: currentAct?.title || "",
        actDescription: currentAct?.description || "",
        scriptHook: sc?.hook || "",
      });
      if (r.ok && r.suggestions) {
        setSuggestions(r.suggestions);
        setActiveSuggestion(0);
        setCoachTip(r.coach_tip || "");
        setLastGhostTime(Date.now());
      }
    } catch(e) {}
    setGhostLoading(false);
  }, [ghostLoading, persona, currentAct, sc]);

  // Auto-trigger ghostwriter every N seconds when live
  useEffect(() => {
    if (phase !== "live") { clearInterval(ghostTimerRef.current); return; }
    ghostTimerRef.current = setInterval(() => {
      fetchGhostSuggestions();
    }, ghostInterval);
    return () => clearInterval(ghostTimerRef.current);
  }, [phase, ghostInterval, fetchGhostSuggestions]);

  // ── WAVEFORM ANIMATION ──
  const animateWave = (ref, active) => {
    const bars = ref.current?.querySelectorAll(".wbar");
    bars?.forEach(b => {
      b.style.height = active ? (Math.random() * 20 + 4) + "px" : "3px";
      b.style.background = active ? C.accent : C.surface;
    });
  };

  useEffect(() => {
    if (phase !== "live") return;
    const iv = setInterval(() => {
      animateWave(myWaveRef, myMicOn);
      animateWave(theirWaveRef, theirMicOn);
    }, 80);
    return () => clearInterval(iv);
  }, [phase, myMicOn, theirMicOn]);

  // ── MIC FACTORY ──
  const createMic = (lang, onFinal, onInterim, onStop) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Potrzebujesz Chrome — Web Speech API jest wymagany."); return null; }
    const rec = new SR();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let interim = "", final = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t + " ";
        else interim += t;
      }
      if (final) onFinal(final);
      onInterim(interim);
    };
    rec.onerror = () => onStop();
    rec.onend = () => {
      // Auto-restart if still supposed to be on
      if (rec._shouldRun) { try { rec.start(); } catch(e){} }
    };
    return rec;
  };

  const startMyMic = () => {
    const rec = createMic("pl-PL",
      (t) => setMyTranscript(p => p + t),
      (t) => setMyInterim(t),
      () => setMyMicOn(false)
    );
    if (!rec) return;
    rec._shouldRun = true;
    rec.start();
    myRecRef.current = rec;
    setMyMicOn(true);
  };

  const stopMyMic = () => {
    if (myRecRef.current) { myRecRef.current._shouldRun = false; myRecRef.current.stop(); myRecRef.current = null; }
    setMyMicOn(false);
    setMyInterim("");
  };

  const startTheirMic = () => {
    const rec = createMic("pl-PL",
      (t) => setTheirTranscript(p => p + t),
      (t) => setTheirInterim(t),
      () => setTheirMicOn(false)
    );
    if (!rec) return;
    rec._shouldRun = true;
    rec.start();
    theirRecRef.current = rec;
    setTheirMicOn(true);
  };

  const stopTheirMic = () => {
    if (theirRecRef.current) { theirRecRef.current._shouldRun = false; theirRecRef.current.stop(); theirRecRef.current = null; }
    setTheirMicOn(false);
    setTheirInterim("");
  };

  const startLive = () => {
    setPhase("live");
    setActIdx(0);
    setTimer(0);
    setMyTranscript("");
    setTheirTranscript("");
    setSuggestions([]);
    setActiveSuggestion(null);
    setCoachTip("");
  };

  const endLive = async () => {
    stopMyMic();
    stopTheirMic();
    clearInterval(ghostTimerRef.current);
    setPhase("ended");
    setLoadingSummary(true);
    const r = await callAPI("generateSummary", {
      transcript: myTranscript,
      persona,
      scriptTopic: scriptData?._topic || "nagranie"
    });
    setLoadingSummary(false);
    if (r.ok) { setSummaryData(r.data); setActivePage("summary"); }
  };

  const fmt = (s) => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  // ─────────────────────────────────────────
  // SETUP PHASE
  // ─────────────────────────────────────────
  if (phase === "setup") return (
    <div>
      <div style={{fontFamily:"'Syne',sans-serif",fontSize:24,fontWeight:700,letterSpacing:"-.03em",marginBottom:4}}>
        Live <span style={{color:C.accent}}>Ghostwriter</span>
      </div>
      <div style={{fontSize:13,color:C.text2,marginBottom:28}}>
        AI slysza Ciebie i rozmowce — i co chwile podpowiada co powiedziec w Twoim stylu
      </div>

      {/* Persona preview */}
      {persona ? (
        <div style={{...s.card,border:`1px solid ${C.accentDim}`,marginBottom:16}}>
          <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
            <div style={{flex:1}}>
              <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:4}}>Aktywna persona</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:14,color:C.text,marginBottom:4}}>
                {persona.name} — <span style={{color:C.accent}}>{persona.archetype}</span>
              </div>
              <div style={{fontSize:11,color:C.accent,fontStyle:"italic",lineHeight:1.5,marginBottom:8}}>
                "{persona.voice_fingerprint || "brak"}"
              </div>
              {/* Top phrases preview */}
              <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                {(persona.speech_dna?.signature_phrases||persona.signature_phrases||[]).slice(0,4).map((ph,i)=>(
                  <span key={i} style={s.tagAccent}>{ph}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{...s.card,border:`1px solid ${C.red}33`,marginBottom:16,background:"rgba(255,80,80,.05)"}}>
          <div style={{fontSize:13,color:C.red,marginBottom:4}}>Brak persony</div>
          <div style={{fontSize:12,color:C.text3,marginBottom:10}}>Przejdz do PERSONA i zbuduj persone — wtedy sugestie beda w Twoim stylu</div>
          <button onClick={()=>{
            const raw = localStorage.getItem("activePersonaJson");
            if (raw) { try { const p = JSON.parse(raw); if (p && p.name) { alert("Persona '" + p.name + "' zaladowana z Biblioteki!"); window.location.reload(); } } catch(e){} }
            else window.location.href = "/Library";
          }} style={{...s.btn,fontSize:11,color:"#47ffcf",borderColor:"#47ffcf44"}}>
            ⊕ Zaladuj z Biblioteki
          </button>
        </div>
      )}

      {/* Script variant */}
      {scriptData && (
        <div style={{...s.card,marginBottom:16}}>
          <span style={s.label}>Scenariusz</span>
          <div style={{display:"flex",gap:4,background:C.surface2,borderRadius:10,padding:3}}>
            {["A","B"].map(v=>(
              <button key={v} onClick={()=>setVariant(v)}
                style={{flex:1,padding:"7px",borderRadius:8,fontSize:11,fontWeight:600,border:"none",
                  background:variant===v?C.surface:"transparent",color:variant===v?C.accent:C.text3,cursor:"pointer"}}>
                Wariant {v}
              </button>
            ))}
          </div>
          {sc && <div style={{fontSize:12,color:C.text2,marginTop:10,padding:"8px 12px",background:C.surface2,borderRadius:8,borderLeft:`2px solid ${C.accent}`}}>
            Hook: "{sc.hook}"
          </div>}
        </div>
      )}

      {/* Ghost interval */}
      <div style={{...s.card,marginBottom:20}}>
        <span style={s.label}>Czestotliwosc sugestii AI</span>
        <div style={{display:"flex",gap:4,marginTop:8}}>
          {[{label:"Co 5s",val:5000},{label:"Co 8s",val:8000},{label:"Co 12s",val:12000},{label:"Co 20s",val:20000}].map(o=>(
            <button key={o.val} onClick={()=>setGhostIntervalMs(o.val)}
              style={{...s.btn,fontSize:11,flex:1,
                background:ghostInterval===o.val?C.accentBg:"transparent",
                color:ghostInterval===o.val?C.accent:C.text3,
                borderColor:ghostInterval===o.val?C.accentDim:C.border2}}>
              {o.label}
            </button>
          ))}
        </div>
        <div style={{fontSize:10,color:C.text3,marginTop:6}}>
          Szybciej = wiecej kredytow AI. Dla rozmow: 8-12s. Dla nagran: 5-8s.
        </div>
      </div>

      <button onClick={startLive} style={{...s.btnAccent,width:"100%",padding:"16px",fontSize:15,letterSpacing:"-.01em"}}>
        URUCHOM GHOSTWRITER
      </button>
    </div>
  );

  // ─────────────────────────────────────────
  // LIVE PHASE — main ghostwriter UI
  // ─────────────────────────────────────────
  const sigPhrases = persona?.speech_dna?.signature_phrases || persona?.signature_phrases || [];
  const secondsSinceGhost = Math.round((Date.now() - lastGhostTime) / 1000);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:10,height:"calc(100vh - 80px)",overflow:"hidden"}}>

      {/* ── TOP BAR ── */}
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,flexShrink:0}}>
        <div style={{flex:1}}>
          <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:1}}>
            {persona?.name||"Creator"} — {currentAct?.title || "Start"} — Akt {actIdx+1}/{acts.length||4}
          </div>
          <div style={{fontSize:11,color:C.text2}}>{scriptData?._topic||"Live session"}</div>
        </div>

        {/* Timer */}
        <div style={{fontFamily:"'DM Mono',monospace",fontSize:22,fontWeight:700,color:C.accent,minWidth:70,textAlign:"center"}}>
          {fmt(timer)}
        </div>

        {/* Act nav */}
        <div style={{display:"flex",gap:4}}>
          <button onClick={()=>setActIdx(i=>Math.max(0,i-1))} disabled={actIdx===0}
            style={{...s.btn,fontSize:11,padding:"5px 10px",opacity:actIdx===0?.3:1}}>Prev</button>
          <button onClick={()=>setActIdx(i=>Math.min((acts.length||4)-1,i+1))} disabled={actIdx>=(acts.length||4)-1}
            style={{...s.btn,fontSize:11,padding:"5px 10px",opacity:actIdx>=(acts.length||4)-1?.3:1}}>Next</button>
        </div>

        <button onClick={endLive} disabled={loadingSummary}
          style={{...s.btn,color:C.red,borderColor:C.red,fontSize:11,flexShrink:0}}>
          {loadingSummary?"Generuje...":"STOP"}
        </button>
      </div>

      {/* ── MAIN GRID: 2 cols ── */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,flex:1,overflow:"hidden",minHeight:0}}>

        {/* ══ LEFT: GHOSTWRITER SUGGESTIONS ══ */}
        <div style={{display:"flex",flexDirection:"column",gap:8,overflow:"hidden"}}>

          {/* Coach tip bar */}
          {coachTip && (
            <div style={{background:C.accentBg,border:`1px solid ${C.accentDim}`,borderRadius:10,padding:"8px 12px",fontSize:12,color:C.accent,flexShrink:0}}>
              {coachTip}
            </div>
          )}

          {/* Suggestions header */}
          <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
            <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".1em",fontFamily:"'DM Mono',monospace"}}>
              Ghostwriter AI
            </div>
            <div style={{flex:1}} />
            {ghostLoading && (
              <div style={{fontSize:10,color:C.accent,animation:"pulse 1s infinite"}}>generuje...</div>
            )}
            {!ghostLoading && lastGhostTime>0 && (
              <div style={{fontSize:10,color:C.text3}}>
                {secondsSinceGhost}s temu
              </div>
            )}
            <button onClick={fetchGhostSuggestions} disabled={ghostLoading}
              style={{...s.btn,fontSize:10,padding:"4px 10px",color:C.accent,borderColor:C.accentDim,opacity:ghostLoading?.5:1}}>
              Odswiez
            </button>
          </div>

          {/* SUGGESTIONS LIST */}
          <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:6}}>
            {suggestions.length===0 && !ghostLoading && (
              <div style={{...s.card,margin:0,textAlign:"center",padding:30}}>
                <div style={{fontSize:24,marginBottom:8,color:C.text3}}>◎</div>
                <div style={{fontSize:12,color:C.text3,lineHeight:1.7}}>
                  Wlacz mikrofon i zacznij rozmowe.<br/>
                  AI zacznie podpowiadac za {Math.round(ghostInterval/1000)} sekund.
                </div>
              </div>
            )}

            {suggestions.map((sug, i) => (
              <div key={i} onClick={()=>setActiveSuggestion(activeSuggestion===i?null:i)}
                style={{
                  background: activeSuggestion===i ? C.accentBg : C.surface,
                  border: `1px solid ${activeSuggestion===i ? C.accent : C.border}`,
                  borderRadius:12,padding:"12px 14px",cursor:"pointer",
                  transition:"all .15s",flexShrink:0,
                }}>
                {/* Suggestion type badge */}
                <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                  <span style={{
                    fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:".08em",
                    padding:"2px 8px",borderRadius:99,
                    background: sug.type==="phrase" ? C.accentBg :
                                sug.type==="question" ? "rgba(100,200,255,.1)" :
                                sug.type==="bridge" ? "rgba(150,255,100,.1)" : C.surface2,
                    color: sug.type==="phrase" ? C.accent :
                           sug.type==="question" ? "#64c8ff" :
                           sug.type==="bridge" ? "#96ff64" : C.text3,
                  }}>{sug.type||"suggest"}</span>
                  <span style={{fontSize:10,color:C.text3,flex:1}}>{sug.context||""}</span>
                  {activeSuggestion===i && (
                    <span style={{fontSize:10,color:C.accent}}>kliknij aby ukryc</span>
                  )}
                </div>

                {/* Main suggestion text */}
                <div style={{
                  fontSize: activeSuggestion===i ? 16 : 14,
                  color: activeSuggestion===i ? C.accent : C.text,
                  lineHeight:1.6,fontWeight:500,
                  transition:"font-size .15s"
                }}>
                  "{sug.text}"
                </div>

                {/* Why this works */}
                {activeSuggestion===i && sug.reason && (
                  <div style={{fontSize:11,color:C.text3,marginTop:8,borderTop:`1px solid ${C.border}`,paddingTop:8,lineHeight:1.6}}>
                    {sug.reason}
                  </div>
                )}
              </div>
            ))}

            {/* Ghost loading skeleton */}
            {ghostLoading && suggestions.length===0 && (
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {[1,2,3].map(i=>(
                  <div key={i} style={{...s.card,margin:0,opacity:.4,height:70,background:C.surface2,borderRadius:12}} />
                ))}
              </div>
            )}
          </div>

          {/* Signature phrases quick bar */}
          {sigPhrases.length>0 && (
            <div style={{flexShrink:0,borderTop:`1px solid ${C.border}`,paddingTop:8}}>
              <div style={{fontSize:9,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>
                Twoje frazy — kliknij aby przypomniec
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                {sigPhrases.slice(0,6).map((ph,i)=>(
                  <button key={i} onClick={()=>setActiveSuggestion(-1-i)}
                    style={{...s.tagAccent,cursor:"pointer",border:`1px solid ${C.accentDim}`,background:C.accentBg,
                      fontSize:11,padding:"4px 10px",borderRadius:99}}>
                    {ph}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ══ RIGHT: DUAL MIC + TRANSCRIPTS ══ */}
        <div style={{display:"flex",flexDirection:"column",gap:8,overflow:"hidden"}}>

          {/* MY MIC */}
          <div style={{
            ...s.card,margin:0,flexShrink:0,
            border:`1px solid ${myMicOn ? C.accent : C.border}`,
            transition:"border-color .2s"
          }}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",flex:1}}>
                Ty — {persona?.name||"Creator"}
              </div>
              <div ref={myWaveRef} style={{display:"flex",alignItems:"center",gap:2,height:24}}>
                {Array.from({length:16}).map((_,i)=>(
                  <div key={i} className="wbar" style={{width:2,height:3,borderRadius:1,background:C.surface,transition:"height .08s"}} />
                ))}
              </div>
              <button onClick={()=>myMicOn?stopMyMic():startMyMic()}
                style={{
                  ...s.btn,fontSize:11,padding:"5px 12px",
                  background:myMicOn?C.red:"transparent",
                  color:myMicOn?"#fff":C.text3,
                  borderColor:myMicOn?C.red:C.border2,
                  transition:"all .15s"
                }}>
                {myMicOn?"STOP":"MIC"}
              </button>
            </div>
            {/* Last words I said */}
            <div style={{fontSize:12,color:C.text,lineHeight:1.6,minHeight:28,maxHeight:60,overflowY:"auto"}}>
              {myTranscript.slice(-200) || <span style={{color:C.text3}}>czekam na Twoj glos...</span>}
              {myInterim && <span style={{color:C.text3,fontStyle:"italic"}}> {myInterim}</span>}
            </div>
          </div>

          {/* THEIR MIC */}
          <div style={{
            ...s.card,margin:0,flexShrink:0,
            border:`1px solid ${theirMicOn ? "#64c8ff" : C.border}`,
            transition:"border-color .2s"
          }}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
              <div style={{fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",flex:1}}>
                Rozmowca / Klient
              </div>
              <div ref={theirWaveRef} style={{display:"flex",alignItems:"center",gap:2,height:24}}>
                {Array.from({length:16}).map((_,i)=>(
                  <div key={i} className="wbar" style={{width:2,height:3,borderRadius:1,background:C.surface,transition:"height .08s"}} />
                ))}
              </div>
              <button onClick={()=>theirMicOn?stopTheirMic():startTheirMic()}
                style={{
                  ...s.btn,fontSize:11,padding:"5px 12px",
                  background:theirMicOn?"#64c8ff33":"transparent",
                  color:theirMicOn?"#64c8ff":C.text3,
                  borderColor:theirMicOn?"#64c8ff":C.border2,
                  transition:"all .15s"
                }}>
                {theirMicOn?"STOP":"MIC"}
              </button>
            </div>
            <div style={{fontSize:12,color:C.text,lineHeight:1.6,minHeight:28,maxHeight:60,overflowY:"auto"}}>
              {theirTranscript.slice(-200) || <span style={{color:C.text3}}>czekam na glos rozmowcy...</span>}
              {theirInterim && <span style={{color:C.text3,fontStyle:"italic"}}> {theirInterim}</span>}
            </div>
          </div>

          {/* SCRIPT current act */}
          {sc && (
            <div style={{...s.card,margin:0,flexShrink:0,border:`1px solid ${C.accentDim}33`}}>
              <div style={{fontSize:9,color:C.text3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>
                Aktualny akt
              </div>
              <div style={{fontSize:13,color:C.accent,fontWeight:600,marginBottom:4}}>
                {actIdx===0 ? "HOOK" : currentAct?.title}
              </div>
              <div style={{fontSize:12,color:C.text2,lineHeight:1.6}}>
                {actIdx===0 ? sc.hook : currentAct?.description}
              </div>
            </div>
          )}

          {/* FULL TRANSCRIPT accordion */}
          <details style={{flexShrink:0}}>
            <summary style={{fontSize:10,color:C.text3,cursor:"pointer",textTransform:"uppercase",letterSpacing:".08em",
              padding:"8px 12px",background:C.surface2,borderRadius:8,userSelect:"none"}}>
              Pelny transkrypt ({myTranscript.split(" ").length} slow)
            </summary>
            <div style={{fontSize:11,color:C.text3,lineHeight:1.8,padding:"10px 12px",background:C.surface2,
              borderRadius:"0 0 8px 8px",maxHeight:120,overflowY:"auto",marginTop:2}}>
              <div style={{marginBottom:6,color:C.text3,fontSize:10}}>TY:</div>
              {myTranscript || "—"}
              {theirTranscript && <>
                <div style={{marginTop:8,marginBottom:4,color:"#64c8ff",fontSize:10}}>ROZMOWCA:</div>
                {theirTranscript}
              </>}
            </div>
          </details>

        </div>
      </div>
    </div>
  );
}
function PageSummary({ summaryData, setActivePage }) {
  if (!summaryData) return (
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
        Session <span style={{ color: C.accent }}>Summary</span>
      </div>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 40, textAlign: "center", marginTop: 28 }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>◈</div>
        <div style={{ color: C.text2, fontSize: 14 }}>Zakończ sesję LIVE aby zobaczyć podsumowanie</div>
      </div>
    </div>
  );

  const scoreColor = summaryData.score >= 80 ? C.green : summaryData.score >= 60 ? C.accent : C.red;

  return (
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
        Session <span style={{ color: C.accent }}>Summary</span>
      </div>
      <div style={{ fontSize: 13, color: C.text2, marginBottom: 28 }}>{summaryData.title}</div>

      {/* Score */}
      <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 52, fontWeight: 800, fontFamily: "'DM Mono',monospace", color: scoreColor }}>{summaryData.score}</div>
          <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".1em" }}>Score</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{summaryData.title}</div>
          <div style={{ fontSize: 12, color: C.text2 }}>Czas: {summaryData.duration}</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div style={{ ...s.card, margin: 0 }}>
          <span style={s.label}>✓ Mocne strony</span>
          {(summaryData.strengths || []).map((s2, i) => <div key={i} style={{ fontSize: 12, color: C.green, marginBottom: 5, display: "flex", gap: 6 }}><span>✓</span>{s2}</div>)}
        </div>
        <div style={{ ...s.card, margin: 0 }}>
          <span style={s.label}>↑ Do poprawy</span>
          {(summaryData.improvements || []).map((s2, i) => <div key={i} style={{ fontSize: 12, color: C.accent, marginBottom: 5, display: "flex", gap: 6 }}><span>↑</span>{s2}</div>)}
        </div>
      </div>

      <div style={s.card}>
        <span style={s.label}>Opis do social media</span>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.7, marginBottom: 10, whiteSpace: "pre-wrap" }}>{summaryData.description}</div>
        <div style={{ marginBottom: 8 }}>{(summaryData.hashtags || []).map(h => <span key={h} style={s.tagAccent}>#{h}</span>)}</div>
        <button onClick={() => navigator.clipboard.writeText(summaryData.description + "\n\n" + (summaryData.hashtags || []).map(h => "#" + h).join(" "))} style={{ ...s.btn, fontSize: 11 }}>📋 Kopiuj opis + hashtagi</button>
      </div>

      <div style={s.card}>
        <span style={s.label}>Następne kroki</span>
        {(summaryData.nextSteps || []).map((n, i) => <div key={i} style={{ fontSize: 12, color: C.text2, marginBottom: 6, display: "flex", gap: 8 }}><span style={{ color: C.accent, fontFamily: "'DM Mono',monospace" }}>{i + 1}.</span>{n}</div>)}
      </div>

      <button onClick={() => setActivePage("analyze")} style={{ ...s.btnAccent, width: "100%" }}>
        ↩ Nowa sesja
      </button>
    </div>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────
export default function CreatorStudio() {
  const [activePage, setActivePage] = useState("analyze");
  const [analyses, setAnalyses] = useState([]);
  const [persona, setPersona] = useState(() => {
    // Auto-load from Library on startup
    try {
      const raw = localStorage.getItem("activePersonaJson");
      if (raw) return JSON.parse(raw);
    } catch(e) {}
    return null;
  });
  const [personaLoading, setPersonaLoading] = useState(false);
  const [scriptData, setScriptData] = useState(null);
  const [summaryData, setSummaryData] = useState(null);

  const buildPersona = async (analyses) => {
    if (!analyses.length) return;
    setPersonaLoading(true);
    const r = await callAPI("buildPersona", { analyses });
    setPersonaLoading(false);
    if (r.ok) { setPersona(r.data); setActivePage("persona"); }
  };

  const sidebarW = 200;

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif", background: C.bg, color: C.text, minHeight: "100vh", display: "grid", gridTemplateColumns: `${sidebarW}px 1fr` }}>
      {/* Sidebar */}
      <div style={{ background: C.surface, borderRight: `1px solid ${C.border}`, padding: "24px 0", display: "flex", flexDirection: "column", gap: 2, position: "sticky", top: 0, height: "100vh" }}>
        <div style={{ padding: "0 20px 24px", fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, color: C.text, letterSpacing: "-.02em", borderBottom: `1px solid ${C.border}`, marginBottom: 8 }}>
          Creator<span style={{ color: C.accent }}>Studio</span>
        </div>
        {PAGES.map(p => (
          <div key={p.id} onClick={() => p.external ? (window.location.href = p.external) : setActivePage(p.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", fontSize: 12, fontWeight: 500, color: activePage === p.id ? C.accent : p.id === "library" ? "#47ffcf" : C.text3, cursor: "pointer", borderLeft: `2px solid ${activePage === p.id ? C.accent : p.id === "library" ? "#47ffcf44" : "transparent"}`, background: activePage === p.id ? C.accentBg : "transparent", letterSpacing: ".02em", textTransform: "uppercase" }}>
            <span style={{ width: 16, fontSize: 14 }}>{p.icon}</span>
            {p.label}
            {p.id === "analyze" && analyses.length > 0 && <span style={{ marginLeft: "auto", background: C.accent, color: "#000", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 99 }}>{analyses.length}</span>}
          </div>
        ))}
        {/* Persona indicator */}
        <div style={{ margin: "auto 16px 0", padding: 12, background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, fontSize: 11 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: C.text2, marginBottom: 4 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: persona ? C.accent : C.text3, boxShadow: persona ? `0 0 6px ${C.accent}` : "none" }} />
            Persona AI
          </div>
          <div style={{ fontSize: 12, color: C.text, fontWeight: 500, fontFamily: "'Syne',sans-serif" }}>
            {persona ? persona.name : "Brak persony"}
          </div>
          <div style={{ fontSize: 10, color: C.text3 }}>
            {persona ? persona.archetype : `${analyses.length} analiz`}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ overflowY: "auto", padding: 32, maxWidth: 900 }}>
        {activePage === "analyze" && <PageAnalyze analyses={analyses} setAnalyses={setAnalyses} persona={persona} buildPersona={buildPersona} personaLoading={personaLoading} />}
        {activePage === "persona" && <PagePersona persona={persona} setPersona={setPersona} analyses={analyses} buildPersona={buildPersona} loading={personaLoading} />}
        {activePage === "script" && <PageScript persona={persona} scriptData={scriptData} setScriptData={setScriptData} setActivePage={setActivePage} />}
        {activePage === "live" && <PageLive persona={persona} scriptData={scriptData} setSummaryData={setSummaryData} setActivePage={setActivePage} />}
        {activePage === "summary" && <PageSummary summaryData={summaryData} setActivePage={setActivePage} />}
      </div>
    </div>
  );
}
