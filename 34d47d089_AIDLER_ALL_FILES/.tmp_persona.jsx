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

