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
          <div style={{fontSize:12,color:C.text3}}>Przejdz do PERSONA i zbuduj persone — wtedy sugestie beda w Twoim stylu</div>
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
