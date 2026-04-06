import { useState, useEffect, useRef, useCallback, useMemo, memo, Component } from "react";

// ─── API ──────────────────────────────────────────────────────────────────────
const API_URL = "https://neo-06bb1b3f.base44.app/functions/creatorAI";

async function callAPI(action, payload = {}, retries = 1) {
  const attempt = async () => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...payload }),
    });
    return res.json();
  };
  try {
    return await attempt();
  } catch (err) {
    if (retries > 0) {
      await new Promise(r => setTimeout(r, 1000));
      try { return await attempt(); } catch (e2) {
        throw new Error("NETWORK_ERROR");
      }
    }
    throw new Error("NETWORK_ERROR");
  }
}

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg: "#060606", surface: "#0c0c0c", surface2: "#111111", surface3: "#181818",
  border: "#1c1c1c", border2: "#262626",
  text: "#ededed", text2: "#606060", text3: "#3a3a3a",
  accent: "#c8ff47", accentDim: "#8ab520", accentBg: "rgba(200,255,71,.04)",
  accentGlow: "rgba(200,255,71,.18)",
  red: "#f75f5f", green: "#3dffa0", blue: "#3db9ff",
};

const s = {
  input: {
    width: "100%",
    background: "rgba(255,255,255,.025)",
    border: "1px solid rgba(255,255,255,.07)",
    borderRadius: 10,
    padding: "10px 14px",
    fontSize: 13,
    fontFamily: "'DM Sans',sans-serif",
    color: C.text,
    resize: "none",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color .15s ease, box-shadow .15s ease",
  },
  btnAccent: {
    background: "linear-gradient(135deg, #c8ff47 0%, #a5d820 100%)",
    color: "#060606",
    border: "none",
    borderRadius: 10,
    padding: "9px 18px",
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'DM Sans',sans-serif",
    letterSpacing: ".03em",
    transition: "all .15s ease",
    boxShadow: "0 0 0 1px rgba(200,255,71,.25), 0 2px 12px rgba(200,255,71,.12)",
  },
  btn: {
    background: "rgba(255,255,255,.04)",
    color: C.text2,
    border: "1px solid rgba(255,255,255,.07)",
    borderRadius: 10,
    padding: "9px 16px",
    fontSize: 12,
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "'DM Sans',sans-serif",
    transition: "all .15s ease",
    backdropFilter: "blur(8px)",
  },
  card: {
    background: "rgba(255,255,255,.022)",
    border: "1px solid rgba(255,255,255,.06)",
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    backdropFilter: "blur(12px)",
    boxShadow: "0 1px 0 rgba(255,255,255,.04) inset, 0 4px 20px rgba(0,0,0,.45)",
  },
  label: {
    fontSize: 10,
    fontWeight: 700,
    color: C.text3,
    textTransform: "uppercase",
    letterSpacing: ".12em",
    marginBottom: 14,
    display: "block",
  },
  tag: {
    display: "inline-flex",
    alignItems: "center",
    padding: "3px 11px",
    borderRadius: 99,
    fontSize: 11,
    border: "1px solid rgba(255,255,255,.07)",
    background: "rgba(255,255,255,.03)",
    color: C.text2,
    margin: 3,
  },
  tagAccent: {
    display: "inline-flex",
    alignItems: "center",
    padding: "3px 11px",
    borderRadius: 99,
    fontSize: 11,
    border: `1px solid rgba(200,255,71,.3)`,
    background: "rgba(200,255,71,.05)",
    color: C.accent,
    margin: 3,
  },
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GLOBAL_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Mono:wght@400;500&family=Syne:wght@700;800&display=swap');

/* ── Animations ── */
@keyframes fadeInUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
@keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
@keyframes pulse    { 0%,100% { opacity:1; } 50% { opacity:.35; } }
@keyframes shimmer  { 0% { background-position:-500px 0; } 100% { background-position:500px 0; } }
@keyframes spin     { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
@keyframes glowPulse { 0%,100% { box-shadow:0 0 0 1px rgba(200,255,71,.2); } 50% { box-shadow:0 0 0 1px rgba(200,255,71,.5), 0 0 16px rgba(200,255,71,.12); } }
@keyframes accentLine { 0%,100% { opacity:.6; } 50% { opacity:1; } }

/* ── Utility classes ── */
.fade-in-up  { animation: fadeInUp .22s cubic-bezier(.16,1,.3,1) both; }
.fade-in     { animation: fadeIn .18s ease both; }
.active-nav-item { animation: accentLine 2.4s ease infinite; }

/* ── Shimmer skeleton ── */
.shimmer-bg {
  background: linear-gradient(90deg, #111 25%, #181818 50%, #111 75%);
  background-size: 500px 100%;
  animation: shimmer 1.6s infinite linear;
}

/* ── Input focus glow ── */
input:focus, textarea:focus, select:focus {
  border-color: rgba(200,255,71,.32) !important;
  box-shadow: 0 0 0 3px rgba(200,255,71,.06) !important;
}

/* ── Accent button hover ── */
.btn-accent-hover:hover {
  box-shadow: 0 0 0 1px rgba(200,255,71,.4), 0 4px 20px rgba(200,255,71,.2) !important;
  filter: brightness(1.06);
}

/* ── Subtle dot-grid background ── */
.dot-grid {
  background-image: radial-gradient(circle, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 28px 28px;
}

/* ── Ambient accent halo (top-right) ── */
.ambient-glow::before {
  content: '';
  position: fixed;
  top: -200px;
  right: -150px;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(200,255,71,.04) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

/* ── Glass card hover ── */
.glass-card {
  transition: border-color .2s ease, box-shadow .2s ease;
}
.glass-card:hover {
  border-color: rgba(255,255,255,.1) !important;
  box-shadow: 0 1px 0 rgba(255,255,255,.05) inset, 0 8px 32px rgba(0,0,0,.5) !important;
}

/* ── Nav item hover ── */
.nav-item {
  transition: background .15s ease, color .15s ease;
}
.nav-item:hover {
  background: rgba(255,255,255,.04) !important;
  color: #a0a0a0 !important;
}
`;

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useLocalStorage(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return typeof defaultValue === "function" ? defaultValue() : defaultValue;
      return JSON.parse(raw);
    } catch { return typeof defaultValue === "function" ? defaultValue() : defaultValue; }
  });
  const set = useCallback((val) => {
    setState(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [state, set];
}

function usePersonaCompleteness(persona) {
  return useMemo(() => {
    if (!persona) return { score: 0, missingFields: [] };
    const checks = [
      ["name", !!persona.name],
      ["archetype", !!persona.archetype],
      ["voice_fingerprint", !!persona.voice_fingerprint],
      ["voice", !!persona.voice],
      ["audience", !!persona.audience],
      ["do", (persona.do || []).length > 0],
      ["dont", (persona.dont || []).length > 0],
      ["topics", (persona.topics || []).length > 0],
      ["strengths", (persona.strengths || []).length > 0],
      ["style_scores", Object.keys(persona.style_scores || {}).length > 0],
      ["signature_phrases", (persona.speech_dna?.signature_phrases || []).length > 0],
      ["sentence_starters", (persona.speech_dna?.sentence_starters || []).length > 0],
      ["filler_words", (persona.speech_dna?.filler_words || []).length > 0],
      ["catchphrases", (persona.speech_dna?.catchphrases || []).length > 0],
      ["speech_tempo", !!persona.speech_dna?.speech_tempo],
      ["opening_ritual", !!persona.camera_dna?.opening_ritual],
      ["closing_ritual", !!persona.camera_dna?.closing_ritual],
      ["energy_arc", !!persona.camera_dna?.energy_arc],
      ["unique_mannerisms", (persona.camera_dna?.unique_mannerisms || []).length > 0],
      ["prompt_for_ai", !!persona.prompt_for_ai],
    ];
    const filled = checks.filter(([, v]) => v).length;
    const missing = checks.filter(([, v]) => !v).map(([k]) => k);
    return { score: Math.round((filled / checks.length) * 100), missingFields: missing };
  }, [persona]);
}

// ─── TOAST SYSTEM ─────────────────────────────────────────────────────────────
let _toastEmit = () => {};
function useToastSystem() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => {
    _toastEmit = (msg, type = "info") => {
      const id = Date.now() + Math.random();
      setToasts(prev => [...prev, { id, msg, type }]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
    };
  }, []);
  return { toasts, dismiss: (id) => setToasts(prev => prev.filter(t => t.id !== id)) };
}

const toast = {
  success: (msg) => _toastEmit(msg, "success"),
  error: (msg) => _toastEmit(msg, "error"),
  info: (msg) => _toastEmit(msg, "info"),
};

function ToastContainer({ toasts, dismiss }) {
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }}>
      {toasts.map(t => (
        <div key={t.id} role="alert" aria-live="polite" className="fade-in-up"
          onClick={() => dismiss(t.id)}
          style={{
            pointerEvents: "all", cursor: "pointer",
            background: t.type === "success" ? "#1a3a1a" : t.type === "error" ? "#3a1a1a" : "#2a2a1a",
            border: `1px solid ${t.type === "success" ? C.green : t.type === "error" ? C.red : C.accent}`,
            borderRadius: 12, padding: "12px 16px", maxWidth: 320, fontSize: 13,
            color: t.type === "success" ? C.green : t.type === "error" ? C.red : C.accent,
            boxShadow: "0 4px 24px rgba(0,0,0,.5)",
            display: "flex", alignItems: "center", gap: 10,
          }}>
          <span>{t.type === "success" ? "✓" : t.type === "error" ? "✕" : "ℹ"}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ─── ERROR BOUNDARY ───────────────────────────────────────────────────────────
class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) return (
      <div style={{ fontFamily: "'DM Sans',sans-serif", background: C.bg, color: C.text, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, padding: 32 }}>
        <div style={{ fontSize: 48 }}>⚠</div>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700 }}>Coś poszło nie tak</div>
        <div style={{ fontSize: 13, color: C.text2, maxWidth: 400, textAlign: "center", lineHeight: 1.7 }}>
          Wystąpił nieoczekiwany błąd. Twoje dane są bezpieczne w localStorage.
        </div>
        <div style={{ fontSize: 11, color: C.text3, fontFamily: "'DM Mono',monospace", background: C.surface2, padding: "8px 14px", borderRadius: 8, maxWidth: 500, wordBreak: "break-all" }}>
          {String(this.state.error)}
        </div>
        <button onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
          style={{ ...s.btnAccent, fontSize: 13, padding: "12px 24px" }}>
          Odśwież aplikację
        </button>
      </div>
    );
    return this.props.children;
  }
}

// ─── UI PRIMITIVES ────────────────────────────────────────────────────────────
function PressableButton({ onClick, style, children, disabled, ariaLabel, title }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick} disabled={disabled}
      aria-label={ariaLabel} title={title}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{ ...style, transform: pressed && !disabled ? "scale(0.97)" : "scale(1)", transition: "transform .1s, opacity .15s", opacity: disabled ? 0.5 : 1 }}>
      {children}
    </button>
  );
}

function ShimmerCard({ height = 70, style: extraStyle = {} }) {
  return <div className="shimmer-bg" style={{ height, borderRadius: 12, marginBottom: 8, ...extraStyle }} />;
}

function ProgressBarComp({ active, messages }) {
  const [pct, setPct] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  useEffect(() => {
    if (!active) { setPct(0); setMsgIdx(0); return; }
    const iv = setInterval(() => setPct(p => Math.min(p + 2, 90)), 80);
    const mv = setInterval(() => setMsgIdx(i => (i + 1) % messages.length), 1800);
    return () => { clearInterval(iv); clearInterval(mv); };
  }, [active, messages.length]);
  if (!active) return null;
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 11, color: C.text3, fontFamily: "'DM Mono',monospace", marginBottom: 6, animation: "pulse 1.2s infinite" }}>{messages[msgIdx]}</div>
      <div style={{ height: 2, background: C.surface3, borderRadius: 99 }} title={`${pct}% ukończono`}>
        <div style={{ height: "100%", width: `${pct}%`, background: C.accent, borderRadius: 99, transition: "width .4s ease" }} />
      </div>
    </div>
  );
}

function CompletenessBar({ score }) {
  const color = score >= 80 ? C.green : score >= 50 ? C.accent : C.red;
  return (
    <div style={{ marginBottom: 16, padding: "12px 16px", background: C.surface2, borderRadius: 10, border: `1px solid ${C.border}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em" }}>Kompletność persony</span>
        <span style={{ fontSize: 14, fontWeight: 700, fontFamily: "'DM Mono',monospace", color }}>{score}%</span>
      </div>
      <div style={{ height: 4, background: C.surface3, borderRadius: 99 }} title={`Kompletność: ${score}%`}>
        <div style={{ height: "100%", width: `${score}%`, background: color, borderRadius: 99, transition: "width .6s ease" }} />
      </div>
    </div>
  );
}

function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 9000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="fade-in-up" style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 28, maxWidth: 360, width: "90%" }}>
        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>{message}</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <PressableButton onClick={onCancel} style={s.btn}>Anuluj</PressableButton>
          <PressableButton onClick={onConfirm} style={{ ...s.btn, color: C.red, borderColor: C.red }}>Usuń wszystko</PressableButton>
        </div>
      </div>
    </div>
  );
}

// ─── TABS COMPONENT (accessible) ──────────────────────────────────────────────
function TabBar({ tabs, activeTab, onChange }) {
  const handleKey = useCallback((e, id) => {
    const ids = tabs.map(t => t.id);
    const idx = ids.indexOf(id);
    if (e.key === "ArrowRight" && idx < ids.length - 1) { onChange(ids[idx + 1]); }
    if (e.key === "ArrowLeft" && idx > 0) { onChange(ids[idx - 1]); }
  }, [tabs, onChange]);
  return (
    <div role="tablist" style={{ display: "flex", gap: 3, marginBottom: 16, background: C.surface2, borderRadius: 10, padding: 3 }}>
      {tabs.map(t => (
        <button key={t.id} role="tab" aria-selected={activeTab === t.id}
          onClick={() => onChange(t.id)}
          onKeyDown={(e) => handleKey(e, t.id)}
          tabIndex={activeTab === t.id ? 0 : -1}
          style={{ flex: 1, padding: "7px 4px", borderRadius: 8, fontSize: 11, fontWeight: 600, border: "none", background: activeTab === t.id ? C.surface : "transparent", color: activeTab === t.id ? C.accent : C.text3, cursor: "pointer", transition: "all .15s", letterSpacing: ".03em" }}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ─── PAGE: ANALYZE ────────────────────────────────────────────────────────────
const PageAnalyze = memo(function PageAnalyze({ analyses, setAnalyses, persona, buildPersona, personaLoading }) {
  const [inputTab, setInputTab] = useState("url");
  const [urlInput, setUrlInput] = useState("");
  const [transcriptInput, setTranscriptInput] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const getInput = () => inputTab === "url" ? urlInput : transcriptInput;

  const validate = useCallback(() => {
    const errs = {};
    const input = getInput().trim();
    if (!input) { errs.input = "Wklej link lub transkrypt."; }
    else if (inputTab === "url" && !input.startsWith("http")) { errs.input = "URL musi zaczynać się od http."; }
    else if (inputTab === "transcript" && input.length < 50) { errs.input = "Transkrypt musi mieć co najmniej 50 znaków."; }
    return errs;
  }, [inputTab, urlInput, transcriptInput]);

  const run = useCallback(async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const input = getInput();
      const r = await callAPI("analyze", { input, platform });
      if (!r.ok) { toast.error(r.error || "Błąd analizy."); }
      else {
        setAnalyses(prev => [...prev, { ...r.data, _ts: Date.now() }]);
        setUrlInput(""); setTranscriptInput("");
        toast.success("Analiza zakończona pomyślnie!");
      }
    } catch (e) {
      toast.error("Błąd połączenia — sprawdź internet i spróbuj ponownie.");
    }
    setLoading(false);
  }, [validate, platform, setAnalyses]);

  const removeAnalysis = useCallback((i) => setAnalyses(prev => prev.filter((_, idx) => idx !== i)), [setAnalyses]);

  const PLATFORMS = ["YouTube", "TikTok", "Instagram", "Podcast"];
  const INPUT_TABS = [{ id: "url", label: "URL / Link" }, { id: "transcript", label: "Transkrypt / Tekst" }];

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
          Content <span style={{ color: C.accent }}>Analyzer</span>
        </div>
        <div style={{ fontSize: 13, color: C.text2 }}>Wklej link lub transkrypt — AI wyciągnie kluczowe informacje o Twoim stylu</div>
      </div>

      <div style={s.card} className="fade-in-up">
        <span style={s.label}>Platforma</span>
        <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
          {PLATFORMS.map(p => (
            <PressableButton key={p} onClick={() => setPlatform(p)}
              style={{ ...s.btn, background: platform === p ? C.accentBg : "transparent", color: platform === p ? C.accent : C.text2, borderColor: platform === p ? C.accent : C.border2, borderRadius: 99, fontSize: 11 }}>
              {p}
            </PressableButton>
          ))}
        </div>

        <TabBar tabs={INPUT_TABS} activeTab={inputTab} onChange={setInputTab} />

        {inputTab === "url" ? (
          <input value={urlInput} onChange={e => { setUrlInput(e.target.value); setErrors({}); }}
            placeholder="https://youtube.com/watch?v=... lub opis contentu"
            style={{ ...s.input, marginBottom: errors.input ? 4 : 10 }} />
        ) : (
          <textarea value={transcriptInput} onChange={e => { setTranscriptInput(e.target.value); setErrors({}); }}
            placeholder="Wklej transkrypt, opis, lub tekst nagrania..."
            style={{ ...s.input, minHeight: 120, marginBottom: errors.input ? 4 : 10 }} />
        )}
        {errors.input && <div role="alert" aria-live="polite" style={{ color: C.red, fontSize: 12, marginBottom: 8 }}>{errors.input}</div>}

        <ProgressBarComp active={loading} messages={["Analizuję content...", "Wyciągam kluczowe momenty...", "Generuję hashtagi...", "Buduję profil creatora..."]} />
        <div style={{ display: "flex", gap: 8, marginTop: loading ? 10 : 0 }}>
          <PressableButton onClick={run} disabled={loading} style={{ ...s.btnAccent }} ariaLabel="Analizuj content">
            {loading ? "Analizuję..." : "▶ Analizuj"}
          </PressableButton>
          {analyses.length > 0 && (
            <PressableButton onClick={() => buildPersona(analyses)} disabled={personaLoading}
              style={{ ...s.btn, color: C.accent, borderColor: C.accentDim }} ariaLabel="Zbuduj personę AI">
              {personaLoading ? "Buduję personę..." : `⊕ Buduj personę (${analyses.length})`}
            </PressableButton>
          )}
        </div>
      </div>

      {analyses.length > 0 && (
        <div style={s.card} className="fade-in-up">
          <span style={s.label}>Analizy <span style={{ color: C.accent }}>{analyses.length}</span></span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
            {analyses.map((a, i) => (
              <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "5px 10px", fontSize: 11, color: C.text2 }}>
                <span style={{ color: C.accent }}>◎</span>
                {a.title}
                <button aria-label={`Usuń analizę ${a.title}`} style={{ color: C.text3, cursor: "pointer", fontSize: 14, background: "none", border: "none" }} onClick={() => removeAnalysis(i)}>×</button>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gap: 12 }}>
            {analyses.map((a, i) => (
              <div key={i} className="fade-in-up" style={{ background: C.surface2, borderRadius: 10, padding: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{a.title}</div>
                <div style={{ fontSize: 12, color: C.text2, lineHeight: 1.6, marginBottom: 10 }}>{a.summary}</div>
                <div style={{ marginBottom: 8 }}>{(a.hashtags || []).map(h => <span key={h} style={s.tagAccent}>#{h}</span>)}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {a.tone && <div><div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", marginBottom: 3 }}>Ton</div><div style={{ fontSize: 12, color: C.text2 }}>{a.tone}</div></div>}
                  {a.audience && <div><div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", marginBottom: 3 }}>Odbiorcy</div><div style={{ fontSize: 12, color: C.text2 }}>{a.audience}</div></div>}
                </div>
                {a.strengths && <div style={{ marginTop: 8 }}>{a.strengths.map(s2 => <span key={s2} style={s.tag}>✓ {s2}</span>)}</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

// ─── PAGE: PERSONA ────────────────────────────────────────────────────────────
const PagePersona = memo(function PagePersona({ persona, setPersona, analyses, buildPersona, loading, savedPersonas, setSavedPersonas }) {
  const [editMode, setEditMode] = useState(false);
  const [draft, setDraft] = useState(null);
  const [tab, setTab] = useState("core");
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const fileInputRef = useRef(null);
  const { score: completeness } = usePersonaCompleteness(persona);
  const { score: draftCompleteness } = usePersonaCompleteness(draft);

  const enterEdit = useCallback(() => {
    const snap = JSON.parse(JSON.stringify(persona));
    setDraft(snap);
    setHistory([snap]);
    setRedoStack([]);
    setEditMode(true);
  }, [persona]);

  const cancelEdit = useCallback(() => { setDraft(null); setEditMode(false); setHistory([]); setRedoStack([]); }, []);

  const saveEdit = useCallback(() => {
    setPersona(draft);
    setDraft(null);
    setEditMode(false);
    setHistory([]);
    setRedoStack([]);
    toast.success("Persona zapisana!");
  }, [draft, setPersona]);

  const pushHistory = useCallback((newDraft) => {
    setHistory(prev => {
      const next = [...prev, newDraft].slice(-20);
      return next;
    });
    setRedoStack([]);
  }, []);

  const undo = useCallback(() => {
    setHistory(prev => {
      if (prev.length < 2) return prev;
      const newHist = prev.slice(0, -1);
      const prevState = newHist[newHist.length - 1];
      setRedoStack(rs => [...rs, draft]);
      setDraft(JSON.parse(JSON.stringify(prevState)));
      return newHist;
    });
  }, [draft]);

  const redo = useCallback(() => {
    setRedoStack(prev => {
      if (!prev.length) return prev;
      const next = prev[prev.length - 1];
      setHistory(h => [...h, next]);
      setDraft(JSON.parse(JSON.stringify(next)));
      return prev.slice(0, -1);
    });
  }, []);

  useEffect(() => {
    if (!editMode) return;
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === "Z") { e.preventDefault(); redo(); }
      else if (e.ctrlKey && e.key === "z") { e.preventDefault(); undo(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [editMode, undo, redo]);

  const updateDraft = useCallback((updater) => {
    setDraft(prev => {
      const next = updater(prev);
      pushHistory(next);
      return next;
    });
  }, [pushHistory]);

  const p = editMode ? draft : persona;

  // Deep path utils
  const getPath = (obj, path) => path.reduce((o, k) => (o || {})[k], obj);
  const setF = (field, val) => updateDraft(d => ({ ...d, [field]: val }));
  const setNested = (section, field, val) => updateDraft(d => ({ ...d, [section]: { ...(d[section] || {}), [field]: val } }));
  const setListItem = (field, idx, val) => updateDraft(d => { const a = [...(d[field] || [])]; a[idx] = val; return { ...d, [field]: a }; });
  const setNestedListItem = (sec, field, idx, val) => updateDraft(d => { const a = [...((d[sec] || {})[field] || [])]; a[idx] = val; return { ...d, [sec]: { ...(d[sec] || {}), [field]: a } }; });
  const addListItem = (field) => updateDraft(d => ({ ...d, [field]: [...(d[field] || []), ""] }));
  const addNestedListItem = (sec, field) => updateDraft(d => ({ ...d, [sec]: { ...(d[sec] || {}), [field]: [...((d[sec] || {})[field] || []), ""] } }));
  const removeListItem = (field, idx) => updateDraft(d => ({ ...d, [field]: (d[field] || []).filter((_, i) => i !== idx) }));
  const removeNestedListItem = (sec, field, idx) => updateDraft(d => ({ ...d, [sec]: { ...(d[sec] || {}), [field]: ((d[sec] || {})[field] || []).filter((_, i) => i !== idx) } }));

  const exportPersona = useCallback(() => {
    const blob = new Blob([JSON.stringify(persona, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `persona-${persona.name || "export"}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); URL.revokeObjectURL(url);
    toast.success("Persona wyeksportowana jako JSON!");
  }, [persona]);

  const importPersona = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!data.name) throw new Error("Brak pola 'name'");
        setPersona(data);
        toast.success(`Persona "${data.name}" zaimportowana!`);
      } catch (err) {
        toast.error("Nieprawidłowy plik JSON persony.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }, [setPersona]);

  const saveToLibrary = useCallback(() => {
    if (!persona) return;
    setSavedPersonas(prev => {
      const exists = prev.some(p2 => p2.name === persona.name);
      if (exists) { toast.info("Persona o tej nazwie już istnieje w bibliotece."); return prev; }
      const next = [{ ...persona, _savedAt: Date.now() }, ...prev].slice(0, 10);
      toast.success("Persona zapisana do biblioteki!");
      return next;
    });
  }, [persona, setSavedPersonas]);

  const inp = (val, onChange, multiline = false, accent = false) => multiline
    ? <textarea value={val || ""} onChange={e => onChange(e.target.value)} style={{ ...s.input, minHeight: 70, marginTop: 4, ...(accent ? { color: C.accent, border: `1px solid ${C.accentDim}`, background: C.accentBg } : {}) }} />
    : <input value={val || ""} onChange={e => onChange(e.target.value)} style={{ ...s.input, marginTop: 4, ...(accent ? { color: C.accent, border: `1px solid ${C.accentDim}`, background: C.accentBg } : {}) }} />;

  const EditableList = ({ items, onChange, onAdd, onRemove, accent = false, placeholder = "", showCharCount = false }) => (
    <div>
      {(items || []).map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6, flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 6 }}>
            <input value={item} onChange={e => onChange(i, e.target.value)} placeholder={placeholder || `Pozycja ${i + 1}...`}
              style={{ ...s.input, flex: 1, padding: "6px 10px", fontSize: 12, ...(accent ? { color: C.accent, border: `1px solid ${C.accentDim}`, background: C.accentBg } : {}) }} />
            <button onClick={() => onRemove(i)} aria-label="Usuń pozycję" style={{ background: "none", border: "none", color: C.text3, cursor: "pointer", fontSize: 16, padding: "0 4px" }}>×</button>
          </div>
          {showCharCount && <div style={{ fontSize: 10, color: C.text3, textAlign: "right" }}>{item.length} znaków</div>}
        </div>
      ))}
      <PressableButton onClick={onAdd} style={{ ...s.btn, fontSize: 10, marginTop: 2 }}>+ Dodaj</PressableButton>
    </div>
  );

  const ReadList = ({ items, accent = false, prefix = "" }) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 4 }}>
      {(items || []).map((it, i) => <span key={i} style={accent ? s.tagAccent : s.tag}>{prefix}{it}</span>)}
    </div>
  );

  const SectionField = ({ label, value, onChange, multiline = false, accent = false }) => (
    <div style={{ marginBottom: 14 }}>
      {label && <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 2 }}>{label}</div>}
      {editMode ? inp(value, onChange, multiline, accent) : <div style={{ fontSize: 13, color: accent ? C.accent : C.text, lineHeight: 1.7, padding: "6px 0" }}>{value || "—"}</div>}
    </div>
  );

  const PERSONA_TABS = [{ id: "core", label: "CORE" }, { id: "speech", label: "SPEECH DNA" }, { id: "camera", label: "CAMERA DNA" }, { id: "prompt", label: "AI PROMPT" }];

  if (!persona) return (
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>AI <span style={{ color: C.accent }}>Persona</span></div>
      <div style={{ fontSize: 13, color: C.text2, marginBottom: 28 }}>Styl mówienia, zachowania, DNA creatora z Twoich transkryptów</div>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 40, textAlign: "center" }}>
        {analyses.length === 0 ? (
          <>
            <div style={{ fontSize: 32, marginBottom: 12 }}>○</div>
            <div style={{ color: C.text2, fontSize: 14 }}>Najpierw dodaj minimum 1 analizę w zakładce ANALYZE</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 32, marginBottom: 12, color: C.accent }}>○</div>
            <div style={{ color: C.text2, fontSize: 14, marginBottom: 16 }}>Masz {analyses.length} analiz gotowych</div>
            <PressableButton onClick={() => buildPersona(analyses)} disabled={loading} style={{ ...s.btnAccent }}>
              {loading ? "Analizuję styl..." : "+ Zbuduj personę AI"}
            </PressableButton>
            <ProgressBarComp active={loading} messages={["Analizuję styl mówienia...", "Wyciągam signature phrases...", "Mapuję zachowania na kamerze...", "Buduję DNA creatora..."]} />
          </>
        )}
      </div>
      {/* Import from file even with no persona */}
      <div style={{ marginTop: 16, textAlign: "center" }}>
        <input ref={fileInputRef} type="file" accept=".json" onChange={importPersona} style={{ display: "none" }} />
        <PressableButton onClick={() => fileInputRef.current?.click()} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Importuj personę z pliku JSON">
          ⬆ Importuj personę z JSON
        </PressableButton>
      </div>
    </div>
  );

  const wordCountPrompt = (persona?.prompt_for_ai || "").split(/\s+/).filter(Boolean).length;
  const draftWordCount = (draft?.prompt_for_ai || "").split(/\s+/).filter(Boolean).length;

  return (
    <div>
      <input ref={fileInputRef} type="file" accept=".json" onChange={importPersona} style={{ display: "none" }} />

      {/* COMPLETENESS BAR */}
      <CompletenessBar score={editMode ? draftCompleteness : completeness} />

      {/* HEADER */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ flex: 1 }}>
          {editMode ? (
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
              <input value={draft.name || ""} onChange={e => setF("name", e.target.value)}
                style={{ ...s.input, fontSize: 20, fontFamily: "'Syne',sans-serif", fontWeight: 700, width: 200, padding: "4px 10px" }} />
              <span style={{ color: C.accent, fontSize: 18 }}>-</span>
              <input value={draft.archetype || ""} onChange={e => setF("archetype", e.target.value)}
                style={{ ...s.input, fontSize: 13, width: 200, padding: "4px 10px", color: C.accent, border: `1px solid ${C.accentDim}`, background: C.accentBg }} />
            </div>
          ) : (
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
              {persona.name} <span style={{ color: C.accent }}>- {persona.archetype}</span>
            </div>
          )}
          {editMode
            ? <textarea value={draft.voice_fingerprint || ""} onChange={e => setF("voice_fingerprint", e.target.value)}
                placeholder="Unikalna esencja creatora - 1 zdanie..."
                style={{ ...s.input, width: "100%", minHeight: 40, fontSize: 12, color: C.accent, border: `1px solid ${C.accentDim}`, background: C.accentBg, marginTop: 4 }} />
            : <div style={{ fontSize: 12, color: C.accent, fontStyle: "italic", padding: "6px 0 4px 10px", borderLeft: `2px solid ${C.accent}` }}>
                "{persona.voice_fingerprint || "brak voice fingerprint - wygeneruj personę"}"
              </div>
          }
        </div>
        <div style={{ display: "flex", gap: 6, marginLeft: 12, flexShrink: 0, flexWrap: "wrap" }}>
          {editMode ? (
            <>
              <div style={{ fontSize: 10, color: C.text3, alignSelf: "center" }}>Ctrl+Z undo · Ctrl+Shift+Z redo</div>
              <PressableButton onClick={undo} disabled={history.length < 2} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Cofnij (Ctrl+Z)">↩ Cofnij</PressableButton>
              <PressableButton onClick={redo} disabled={redoStack.length === 0} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Ponów (Ctrl+Shift+Z)">↪ Ponów</PressableButton>
              <PressableButton onClick={cancelEdit} style={{ ...s.btn, fontSize: 11 }}>✕ Anuluj</PressableButton>
              <PressableButton onClick={saveEdit} style={{ ...s.btnAccent, fontSize: 11 }}>Zapisz</PressableButton>
            </>
          ) : (
            <>
              <PressableButton onClick={() => fileInputRef.current?.click()} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Importuj personę z JSON">⬆ Importuj</PressableButton>
              <PressableButton onClick={exportPersona} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Eksportuj personę jako JSON">⬇ Eksportuj</PressableButton>
              <PressableButton onClick={saveToLibrary} style={{ ...s.btn, fontSize: 11, color: "#47ffcf", borderColor: "#47ffcf44" }} ariaLabel="Zapisz do biblioteki">⊕ Biblioteka</PressableButton>
              <PressableButton onClick={enterEdit} style={{ ...s.btn, fontSize: 11, color: C.accent, borderColor: C.accentDim }} ariaLabel="Edytuj personę">Edytuj</PressableButton>
              {analyses.length > 0 && (
                <PressableButton onClick={() => buildPersona(analyses)} disabled={loading} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Odśwież personę AI">
                  {loading ? "..." : "Odśwież AI"}
                </PressableButton>
              )}
            </>
          )}
        </div>
      </div>

      <TabBar tabs={PERSONA_TABS} activeTab={tab} onChange={setTab} />

      {/* TAB: CORE */}
      {tab === "core" && (
        <div className="fade-in-up">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Głos i Styl</span>
              <SectionField value={p?.voice} onChange={v => setF("voice", v)} multiline />
            </div>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Odbiorcy</span>
              <SectionField value={p?.audience} onChange={v => setF("audience", v)} multiline />
            </div>
          </div>

          <div style={s.card}>
            <span style={s.label}>Styl Score</span>
            {Object.entries(p?.style_scores || {}).map(([k, v]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 12, color: C.text2 }}>
                <span style={{ minWidth: 110, textTransform: "capitalize" }}>{k}</span>
                {editMode ? (
                  <input type="range" min={1} max={10} step={1} value={v}
                    onChange={e => updateDraft(d => ({ ...d, style_scores: { ...(d.style_scores || {}), [k]: +e.target.value } }))}
                    style={{ flex: 1, accentColor: C.accent }} />
                ) : (
                  <div style={{ flex: 1, height: 3, background: C.surface, borderRadius: 99, overflow: "hidden" }} title={`${k}: ${v}/10`}>
                    <div style={{ height: "100%", width: `${(v / 10) * 100}%`, background: C.accent, borderRadius: 99, transition: "width .8s ease" }} />
                  </div>
                )}
                <span style={{ fontFamily: "'DM Mono',monospace", minWidth: 24, color: editMode ? C.accent : C.text2 }}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Co robisz dobrze</span>
              {editMode
                ? <EditableList items={draft.do} onChange={(i, v) => setListItem("do", i, v)} onAdd={() => addListItem("do")} onRemove={(i) => removeListItem("do", i)} />
                : (p?.do || []).map((d, i) => <div key={i} style={{ fontSize: 12, color: C.green, marginBottom: 5, display: "flex", gap: 6 }}><span>✓</span>{d}</div>)
              }
            </div>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Unikaj</span>
              {editMode
                ? <EditableList items={draft.dont} onChange={(i, v) => setListItem("dont", i, v)} onAdd={() => addListItem("dont")} onRemove={(i) => removeListItem("dont", i)} />
                : (p?.dont || []).map((d, i) => <div key={i} style={{ fontSize: 12, color: C.red, marginBottom: 5, display: "flex", gap: 6 }}><span>✕</span>{d}</div>)
              }
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Tematy</span>
              {editMode
                ? <EditableList items={draft.topics} onChange={(i, v) => setListItem("topics", i, v)} onAdd={() => addListItem("topics")} onRemove={(i) => removeListItem("topics", i)} />
                : <ReadList items={p?.topics} />
              }
            </div>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Mocne Strony</span>
              {editMode
                ? <EditableList items={draft.strengths} onChange={(i, v) => setListItem("strengths", i, v)} onAdd={() => addListItem("strengths")} onRemove={(i) => removeListItem("strengths", i)} />
                : <ReadList items={p?.strengths} prefix="★ " />
              }
            </div>
          </div>
        </div>
      )}

      {/* TAB: SPEECH DNA */}
      {tab === "speech" && (
        <div className="fade-in-up">
          <div style={{ ...s.card, border: `1px solid ${C.accentDim}`, background: "rgba(232,255,71,.03)", marginBottom: 12 }}>
            <span style={{ ...s.label, color: C.accent }}>Signature Phrases — powtarzalne powiedzonka</span>
            <div style={{ fontSize: 11, color: C.text3, marginBottom: 12 }}>Frazy które creator powtarza — cytaty 1:1 z transkryptów</div>
            {editMode ? (
              <EditableList
                items={draft.speech_dna?.signature_phrases}
                onChange={(i, v) => setNestedListItem("speech_dna", "signature_phrases", i, v)}
                onAdd={() => addNestedListItem("speech_dna", "signature_phrases")}
                onRemove={(i) => removeNestedListItem("speech_dna", "signature_phrases", i)}
                accent={true} showCharCount={true}
                placeholder='np. "Słuchajcie, bo to ważne..."'
              />
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {(p?.speech_dna?.signature_phrases || []).map((ph, i) => (
                  <div key={i} style={{ background: C.accentBg, border: `1px solid ${C.accentDim}`, borderRadius: 10, padding: "10px 14px", fontSize: 13, color: C.accent, fontStyle: "italic" }}>
                    "{ph}"
                  </div>
                ))}
                {!(p?.speech_dna?.signature_phrases?.length) && <div style={{ color: C.text3, fontSize: 12 }}>Brak — wygeneruj personę lub dodaj ręcznie</div>}
              </div>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Sentence Starters</span>
              <div style={{ fontSize: 10, color: C.text3, marginBottom: 8 }}>Jak zaczyna zdania</div>
              {editMode
                ? <EditableList items={draft.speech_dna?.sentence_starters} onChange={(i, v) => setNestedListItem("speech_dna", "sentence_starters", i, v)} onAdd={() => addNestedListItem("speech_dna", "sentence_starters")} onRemove={(i) => removeNestedListItem("speech_dna", "sentence_starters", i)} placeholder='np. "Słuchaj..."' showCharCount={true} />
                : <ReadList items={p?.speech_dna?.sentence_starters} accent={true} />
              }
            </div>
            <div style={{ ...s.card, margin: 0 }}>
              <span style={s.label}>Fillery i Powiedzonka</span>
              <div style={{ fontSize: 10, color: C.text3, marginBottom: 8 }}>Słowa-wypełniacze i nawyki</div>
              {editMode
                ? <EditableList items={draft.speech_dna?.filler_words} onChange={(i, v) => setNestedListItem("speech_dna", "filler_words", i, v)} onAdd={() => addNestedListItem("speech_dna", "filler_words")} onRemove={(i) => removeNestedListItem("speech_dna", "filler_words", i)} placeholder='np. "no właśnie"' showCharCount={true} />
                : <ReadList items={p?.speech_dna?.filler_words} />
              }
            </div>
          </div>

          <div style={{ ...s.card, marginBottom: 12 }}>
            <span style={s.label}>Catchphrases i Hasła</span>
            <div style={{ fontSize: 10, color: C.text3, marginBottom: 8 }}>Slogany, hasła, charakterystyczne zakończenia</div>
            {editMode
              ? <EditableList items={draft.speech_dna?.catchphrases} onChange={(i, v) => setNestedListItem("speech_dna", "catchphrases", i, v)} onAdd={() => addNestedListItem("speech_dna", "catchphrases")} onRemove={(i) => removeNestedListItem("speech_dna", "catchphrases", i)} accent={true} showCharCount={true} placeholder='np. "I to jest właśnie to."' />
              : <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {(p?.speech_dna?.catchphrases || []).map((c, i) => <span key={i} style={{ ...s.tagAccent, fontSize: 12, padding: "6px 14px" }}>"{c}"</span>)}
                </div>
            }
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Tempo mówienia</span><SectionField value={p?.speech_dna?.speech_tempo} onChange={v => setNested("speech_dna", "speech_tempo", v)} multiline /></div>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Styl pauz</span><SectionField value={p?.speech_dna?.pauses_style} onChange={v => setNested("speech_dna", "pauses_style", v)} multiline /></div>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Pytania do widowni</span><SectionField value={p?.speech_dna?.question_style} onChange={v => setNested("speech_dna", "question_style", v)} multiline /></div>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Technika podkreślania</span><SectionField value={p?.speech_dna?.emphasis_technique} onChange={v => setNested("speech_dna", "emphasis_technique", v)} multiline /></div>
          </div>
        </div>
      )}

      {/* TAB: CAMERA DNA */}
      {tab === "camera" && (
        <div className="fade-in-up">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Opening Ritual</span><div style={{ fontSize: 10, color: C.text3, marginBottom: 8 }}>Jak zaczyna każdy film</div><SectionField value={p?.camera_dna?.opening_ritual} onChange={v => setNested("camera_dna", "opening_ritual", v)} multiline /></div>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Closing Ritual</span><div style={{ fontSize: 10, color: C.text3, marginBottom: 8 }}>Jak kończy każdy film</div><SectionField value={p?.camera_dna?.closing_ritual} onChange={v => setNested("camera_dna", "closing_ritual", v)} multiline /></div>
          </div>
          <div style={{ ...s.card, marginBottom: 12 }}><span style={s.label}>Łuk Energii</span><div style={{ fontSize: 10, color: C.text3, marginBottom: 8 }}>Jak zmienia się energia przez film</div><SectionField value={p?.camera_dna?.energy_arc} onChange={v => setNested("camera_dna", "energy_arc", v)} multiline /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Styl humoru</span><SectionField value={p?.camera_dna?.humor_style} onChange={v => setNested("camera_dna", "humor_style", v)} multiline /></div>
            <div style={{ ...s.card, margin: 0 }}><span style={s.label}>Technika storytellingu</span><SectionField value={p?.camera_dna?.storytelling_style} onChange={v => setNested("camera_dna", "storytelling_style", v)} multiline /></div>
          </div>
          <div style={{ ...s.card, marginBottom: 12 }}><span style={s.label}>Budowanie więzi z widzem</span><SectionField value={p?.camera_dna?.audience_connection} onChange={v => setNested("camera_dna", "audience_connection", v)} multiline /></div>
          <div style={s.card}>
            <span style={s.label}>Charakterystyczne manieryzmy i gesty</span>
            <div style={{ fontSize: 10, color: C.text3, marginBottom: 10 }}>Unikalne zachowania, werbalne gesty, specyficzne zwroty</div>
            {editMode
              ? <EditableList items={draft.camera_dna?.unique_mannerisms} onChange={(i, v) => setNestedListItem("camera_dna", "unique_mannerisms", i, v)} onAdd={() => addNestedListItem("camera_dna", "unique_mannerisms")} onRemove={(i) => removeNestedListItem("camera_dna", "unique_mannerisms", i)} placeholder='np. "Zawsze bierze głęboki oddech przed pointą"' />
              : <div>
                  {(p?.camera_dna?.unique_mannerisms || []).map((m, i) => <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8, padding: "8px 12px", background: C.surface2, borderRadius: 8, fontSize: 12, color: C.text }}><span style={{ color: C.accent, flexShrink: 0 }}>★</span>{m}</div>)}
                  {!(p?.camera_dna?.unique_mannerisms?.length) && <div style={{ color: C.text3, fontSize: 12 }}>Brak — wygeneruj personę lub dodaj ręcznie</div>}
                </div>
            }
          </div>
        </div>
      )}

      {/* TAB: AI PROMPT */}
      {tab === "prompt" && (
        <div className="fade-in-up">
          <div style={{ ...s.card, border: `1px solid ${C.accentDim}`, marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ ...s.label, color: C.accent, marginBottom: 0 }}>Gotowy prompt do AI</span>
              <span style={{ fontSize: 10, color: C.text3, fontFamily: "'DM Mono',monospace" }}>
                {editMode ? draftWordCount : wordCountPrompt} słów
              </span>
            </div>
            <div style={{ fontSize: 11, color: C.text3, marginBottom: 12 }}>Skopiuj i wklej do ChatGPT/Claude aby pisać w stylu tej persony</div>
            {editMode
              ? <textarea value={draft.prompt_for_ai || ""} onChange={e => setF("prompt_for_ai", e.target.value)}
                  style={{ ...s.input, minHeight: 200, fontFamily: "'DM Mono',monospace", fontSize: 12 }} />
              : <div style={{ background: C.surface2, borderRadius: 10, padding: 16, fontFamily: "'DM Mono',monospace", fontSize: 12, color: C.text, lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
                  {p?.prompt_for_ai || "Brak — wygeneruj personę z analiz aby uzyskać gotowy prompt"}
                </div>
            }
            {!editMode && p?.prompt_for_ai && (
              <PressableButton onClick={() => { navigator.clipboard?.writeText(p.prompt_for_ai); toast.success("Prompt skopiowany!"); }} style={{ ...s.btnAccent, fontSize: 11, marginTop: 12 }} ariaLabel="Kopiuj prompt do schowka">
                📋 Kopiuj prompt
              </PressableButton>
            )}
          </div>

          <div style={{ ...s.card, marginBottom: 12 }}>
            <span style={s.label}>Voice Fingerprint</span>
            <div style={{ fontSize: 11, color: C.text3, marginBottom: 8 }}>Unikalna esencja tego creatora w jednym zdaniu</div>
            {editMode
              ? inp(draft.voice_fingerprint, v => setF("voice_fingerprint", v), true, true)
              : <div style={{ fontSize: 14, color: C.accent, fontStyle: "italic", padding: "12px 16px", background: C.accentBg, border: `1px solid ${C.accentDim}`, borderRadius: 10, lineHeight: 1.7 }}>
                  "{p?.voice_fingerprint || "brak"}"
                </div>
            }
          </div>

          <div style={s.card}>
            <span style={s.label}>Quick Reference — Styl mówienia</span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 }}>Top frazy</div>
                {(p?.speech_dna?.signature_phrases || []).slice(0, 4).map((ph, i) => <div key={i} style={{ fontSize: 12, color: C.accent, marginBottom: 4, fontStyle: "italic" }}>"{ph}"</div>)}
              </div>
              <div>
                <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 }}>Fillery</div>
                {(p?.speech_dna?.filler_words || []).slice(0, 5).map((f, i) => <span key={i} style={s.tag}>{f}</span>)}
                <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6, marginTop: 12 }}>Catchphrases</div>
                {(p?.speech_dna?.catchphrases || []).slice(0, 3).map((c, i) => <span key={i} style={s.tagAccent}>{c}</span>)}
              </div>
            </div>
          </div>
        </div>
      )}

      {editMode && (
        <div style={{ position: "sticky", bottom: 0, background: C.bg, borderTop: `1px solid ${C.border}`, padding: "12px 0", marginTop: 20, display: "flex", gap: 8 }}>
          <PressableButton onClick={cancelEdit} style={s.btn}>✕ Anuluj zmiany</PressableButton>
          <PressableButton onClick={saveEdit} style={{ ...s.btnAccent, flex: 1 }}>Zapisz wszystkie zmiany</PressableButton>
        </div>
      )}
    </div>
  );
});

// ─── PAGE: SCRIPT ─────────────────────────────────────────────────────────────
const PageScript = memo(function PageScript({ persona, scriptData, setScriptData, setActivePage }) {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("YouTube");
  const [length, setLength] = useState(5);
  const [energy, setEnergy] = useState(7);
  const [edu, setEdu] = useState(50);
  const [variant, setVariant] = useState("A");
  const [loading, setLoading] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [scriptHistory, setScriptHistory] = useLocalStorage("cs_scriptHistory", []);

  const TOPICS = ["Jak zarobić w internecie", "Mój Morning Routine", "3 błędy początkujących", "Review produktu", "Q&A z fanami", "Moja historia", "Tips & Tricks", "Challenge"];
  const PLATFORMS = ["YouTube", "TikTok", "Instagram", "Podcast"];
  const VARIANT_TABS = [{ id: "A", label: "Wariant A" }, { id: "B", label: "Wariant B" }];

  const validate = () => {
    const errs = {};
    if (!topic.trim()) errs.topic = "Wpisz temat nagrania.";
    return errs;
  };

  const run = useCallback(async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const r = await callAPI("generateScript", { topic, platform, persona, length, energy, edu });
      if (!r.ok) { toast.error(r.error || "Błąd generowania scenariusza."); }
      else {
        const data = { ...r.data, _topic: topic, _platform: platform, _ts: Date.now() };
        setScriptData(data);
        setScriptHistory(prev => [{ topic, platform, ts: Date.now(), data }, ...prev].slice(0, 5));
        toast.success("Scenariusz wygenerowany!");
      }
    } catch { toast.error("Błąd połączenia — sprawdź internet i spróbuj ponownie."); }
    setLoading(false);
  }, [topic, platform, persona, length, energy, edu, setScriptData, setScriptHistory]);

  const regenerateHook = useCallback(async () => {
    if (!scriptData) return;
    setRegenLoading(true);
    try {
      const r = await callAPI("regenerateHook", { topic: scriptData._topic || topic, platform, persona, scriptContext: scriptData });
      if (!r.ok) { toast.error(r.error || "Błąd regeneracji hooka."); }
      else {
        setScriptData(prev => ({ ...prev, A: { ...prev.A, hook: r.hook || r.data?.hook || prev.A.hook } }));
        toast.success("Hook zregenerowany!");
      }
    } catch { toast.error("Błąd połączenia — sprawdź internet i spróbuj ponownie."); }
    setRegenLoading(false);
  }, [scriptData, topic, platform, persona, setScriptData]);

  const copyFullScript = useCallback(() => {
    if (!scriptData) return;
    const sc = scriptData[variant];
    if (!sc) return;
    const acts = (sc.acts || []).map((a, i) => `AKT ${i + 1}: ${a.title}\n${a.description}`).join("\n\n");
    const text = `HOOK:\n"${sc.hook}"\n\n${acts}\n\nDIALOG:\n${sc.dialog}\n\nCTA:\n${sc.cta}`;
    navigator.clipboard?.writeText(text);
    toast.success("Scenariusz skopiowany do schowka!");
  }, [scriptData, variant]);

  const sc = scriptData?.[variant];
  const dialogWordCount = sc?.dialog ? sc.dialog.split(/\s+/).filter(Boolean).length : 0;
  const readingMinutes = Math.ceil(dialogWordCount / 130);

  return (
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
        Script <span style={{ color: C.accent }}>Generator</span>
      </div>
      <div style={{ fontSize: 13, color: C.text2, marginBottom: 28 }}>
        {persona ? `Persona: ${persona.name} — ${persona.archetype}` : "Brak persony — przejdź do PERSONA aby zbudować"}
      </div>

      <div style={s.card} className="fade-in-up">
        <span style={s.label}>Temat nagrania</span>
        <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 10 }}>
          {TOPICS.map(t => (
            <PressableButton key={t} onClick={() => { setTopic(t); setErrors({}); }}
              style={{ ...s.tag, cursor: "pointer", background: topic === t ? C.accentBg : C.surface2, color: topic === t ? C.accent : C.text2, border: `1px solid ${topic === t ? C.accent : C.border}` }}>
              {t}
            </PressableButton>
          ))}
        </div>
        <input value={topic} onChange={e => { setTopic(e.target.value); setErrors({}); }} placeholder="lub wpisz własny temat..." style={{ ...s.input, marginBottom: errors.topic ? 4 : 14 }} />
        {errors.topic && <div role="alert" aria-live="polite" style={{ color: C.red, fontSize: 12, marginBottom: 8 }}>{errors.topic}</div>}

        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {PLATFORMS.map(p => (
            <PressableButton key={p} onClick={() => setPlatform(p)}
              style={{ ...s.btn, background: platform === p ? C.accentBg : "transparent", color: platform === p ? C.accent : C.text2, borderColor: platform === p ? C.accent : C.border2, borderRadius: 99, fontSize: 11 }}>
              {p}
            </PressableButton>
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

        <ProgressBarComp active={loading} messages={["Wczytuję personę...", "Piszę hook...", "Buduję strukturę aktów...", "Piszę dialogi...", "Generuję wariant B..."]} />
        <div style={{ display: "flex", gap: 8, marginTop: loading ? 10 : 0, flexWrap: "wrap" }}>
          <PressableButton onClick={run} disabled={loading} style={{ ...s.btnAccent }} ariaLabel="Generuj scenariusz">
            {loading ? "Generuję..." : "▶ Generuj Scenariusz"}
          </PressableButton>
          {scriptData && (
            <>
              <PressableButton onClick={regenerateHook} disabled={regenLoading} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Regeneruj hook">
                {regenLoading ? "..." : "↻ Regeneruj Hook"}
              </PressableButton>
              <PressableButton onClick={copyFullScript} style={{ ...s.btn, fontSize: 11 }} ariaLabel="Kopiuj cały scenariusz">
                📋 Kopiuj cały scenariusz
              </PressableButton>
            </>
          )}
        </div>
      </div>

      {/* Script History */}
      {scriptHistory.length > 0 && !scriptData && (
        <div style={s.card}>
          <span style={s.label}>Historia scenariuszy</span>
          <div style={{ display: "grid", gap: 8 }}>
            {scriptHistory.map((h, i) => (
              <div key={i} onClick={() => setScriptData(h.data)} className="fade-in-up"
                style={{ display: "flex", gap: 12, alignItems: "center", background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", cursor: "pointer" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.text, marginBottom: 2 }}>{h.topic}</div>
                  <div style={{ fontSize: 10, color: C.text3 }}>{h.platform} · {new Date(h.ts).toLocaleDateString("pl-PL")}</div>
                </div>
                <span style={{ fontSize: 10, color: C.accent }}>Wczytaj →</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {scriptData && (
        <>
          <TabBar tabs={VARIANT_TABS} activeTab={variant} onChange={setVariant} />
          {sc && (
            <>
              <div style={s.card} className="fade-in-up">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={s.label} >Hook — 3 sekundy</span>
                  <PressableButton onClick={regenerateHook} disabled={regenLoading} style={{ ...s.btn, fontSize: 10, padding: "3px 10px" }} ariaLabel="Regeneruj hook">
                    {regenLoading ? "..." : "↻ Nowy Hook"}
                  </PressableButton>
                </div>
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
                  <span style={s.label}>Dialog — pełny tekst</span>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 10, color: C.text3, fontFamily: "'DM Mono',monospace" }}>~{readingMinutes} min czytania</span>
                    <PressableButton onClick={() => { navigator.clipboard?.writeText(sc.dialog); toast.success("Dialog skopiowany!"); }} style={{ fontSize: 10, color: C.text3, cursor: "pointer", border: `1px solid ${C.border}`, background: "none", padding: "2px 8px", borderRadius: 6, fontFamily: "'DM Mono',monospace" }} ariaLabel="Kopiuj dialog">kopiuj</PressableButton>
                  </div>
                </div>
                <div style={{ fontSize: 13, lineHeight: 1.9, whiteSpace: "pre-wrap", color: C.text2 }}>{sc.dialog}</div>
              </div>

              <div style={{ background: C.accentBg, border: `1px solid rgba(232,255,71,.2)`, borderRadius: 10, padding: 14, fontSize: 13, lineHeight: 1.7, color: C.accent, marginBottom: 12 }}>
                <strong>CTA:</strong> {sc.cta}
              </div>

              <PressableButton onClick={() => setActivePage("live")} style={{ ...s.btnAccent, width: "100%", padding: "14px" }} ariaLabel="Przejdź do sesji LIVE">
                ▶ Idź do sesji LIVE →
              </PressableButton>
            </>
          )}
        </>
      )}
    </div>
  );
});

// ─── PAGE: LIVE ────────────────────────────────────────────────────────────────
const PageLive = memo(function PageLive({ persona, scriptData, setSummaryData, setActivePage, isFullscreen, setIsFullscreen }) {
  const [phase, setPhase] = useState("setup");
  const [variant, setVariant] = useState("A");
  const [actIdx, setActIdx] = useState(0);
  const [myTranscript, setMyTranscript] = useState("");
  const [theirTranscript, setTheirTranscript] = useState("");
  const [myInterim, setMyInterim] = useState("");
  const [theirInterim, setTheirInterim] = useState("");
  const [myMicOn, setMyMicOn] = useState(false);
  const [theirMicOn, setTheirMicOn] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [usedSuggestions, setUsedSuggestions] = useState([]);
  const [suggestionHistory, setSuggestionHistory] = useState([]);
  const [showSuggestionHistory, setShowSuggestionHistory] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(null);
  const [ghostLoading, setGhostLoading] = useState(false);
  const [lastGhostTime, setLastGhostTime] = useState(0);
  const [lastUsedTranscriptSnippet, setLastUsedTranscriptSnippet] = useState("");
  const [coachTip, setCoachTip] = useState("");
  const [timer, setTimer] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [ghostInterval, setGhostIntervalMs] = useState(8000);

  const myRecRef = useRef(null);
  const theirRecRef = useRef(null);
  const timerRef = useRef(null);
  const ghostTimerRef = useRef(null);
  const myWaveRef = useRef(null);
  const theirWaveRef = useRef(null);
  const myTranscriptRef = useRef("");
  const theirTranscriptRef = useRef("");

  useEffect(() => { myTranscriptRef.current = myTranscript; }, [myTranscript]);
  useEffect(() => { theirTranscriptRef.current = theirTranscript; }, [theirTranscript]);

  const sc = scriptData?.[variant];
  const acts = sc?.acts || [];
  const currentAct = acts[actIdx];

  useEffect(() => {
    if (phase === "live" && !paused) {
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [phase, paused]);

  const fetchGhostSuggestions = useCallback(async () => {
    if (ghostLoading || paused) return;
    const myText = myTranscriptRef.current.slice(-600);
    const theirText = theirTranscriptRef.current.slice(-400);
    if (!myText && !theirText) return;
    const snippet = myText.slice(-100);
    if (snippet === lastUsedTranscriptSnippet) return;
    setGhostLoading(true);
    try {
      const r = await callAPI("ghostSuggest", { myTranscript: myText, theirTranscript: theirText, persona, act: currentAct?.title || "", actDescription: currentAct?.description || "", scriptHook: sc?.hook || "" });
      if (r.ok && r.suggestions) {
        setSuggestions(r.suggestions);
        setSuggestionHistory(prev => [...prev, ...r.suggestions.map(sg => ({ ...sg, ts: Date.now() }))].slice(-50));
        setActiveSuggestion(0);
        setCoachTip(r.coach_tip || "");
        setLastGhostTime(Date.now());
        setLastUsedTranscriptSnippet(snippet);
      }
    } catch { }
    setGhostLoading(false);
  }, [ghostLoading, paused, persona, currentAct, sc, lastUsedTranscriptSnippet]);

  useEffect(() => {
    if (phase !== "live" || paused) { clearInterval(ghostTimerRef.current); return; }
    ghostTimerRef.current = setInterval(fetchGhostSuggestions, ghostInterval);
    return () => clearInterval(ghostTimerRef.current);
  }, [phase, ghostInterval, fetchGhostSuggestions, paused]);

  const animateWave = (ref, active) => {
    const bars = ref.current?.querySelectorAll(".wbar");
    bars?.forEach(b => {
      b.style.height = active ? (Math.random() * 20 + 4) + "px" : "3px";
      b.style.background = active ? C.accent : C.surface;
    });
  };

  useEffect(() => {
    if (phase !== "live") return;
    const iv = setInterval(() => { animateWave(myWaveRef, myMicOn); animateWave(theirWaveRef, theirMicOn); }, 80);
    return () => clearInterval(iv);
  }, [phase, myMicOn, theirMicOn]);

  const createMic = (lang, onFinal, onInterim, onStop) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast.error("Potrzebujesz Chrome — Web Speech API jest wymagany."); return null; }
    const rec = new SR();
    rec.lang = lang; rec.continuous = true; rec.interimResults = true;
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
    rec.onend = () => { if (rec._shouldRun) { try { rec.start(); } catch (e) { } } };
    return rec;
  };

  const startMyMic = () => {
    const rec = createMic("pl-PL", t => setMyTranscript(p => p + t), t => setMyInterim(t), () => setMyMicOn(false));
    if (!rec) return;
    rec._shouldRun = true; rec.start(); myRecRef.current = rec; setMyMicOn(true);
  };
  const stopMyMic = () => {
    if (myRecRef.current) { myRecRef.current._shouldRun = false; myRecRef.current.stop(); myRecRef.current = null; }
    setMyMicOn(false); setMyInterim("");
  };
  const startTheirMic = () => {
    const rec = createMic("pl-PL", t => setTheirTranscript(p => p + t), t => setTheirInterim(t), () => setTheirMicOn(false));
    if (!rec) return;
    rec._shouldRun = true; rec.start(); theirRecRef.current = rec; setTheirMicOn(true);
  };
  const stopTheirMic = () => {
    if (theirRecRef.current) { theirRecRef.current._shouldRun = false; theirRecRef.current.stop(); theirRecRef.current = null; }
    setTheirMicOn(false); setTheirInterim("");
  };

  const startLive = () => {
    setPhase("live"); setActIdx(0); setTimer(0); setPaused(false);
    setMyTranscript(""); setTheirTranscript(""); setSuggestions([]); setActiveSuggestion(null); setCoachTip("");
    setSuggestionHistory([]); setUsedSuggestions([]); setLastUsedTranscriptSnippet("");
  };

  const endLive = async () => {
    stopMyMic(); stopTheirMic(); clearInterval(ghostTimerRef.current);
    setPhase("ended"); setLoadingSummary(true);
    try {
      const r = await callAPI("generateSummary", { transcript: myTranscript, persona, scriptTopic: scriptData?._topic || "nagranie" });
      setLoadingSummary(false);
      if (r.ok) { setSummaryData({ ...r.data, _ts: Date.now(), _acts: acts }); setActivePage("summary"); }
      else toast.error(r.error || "Błąd generowania podsumowania.");
    } catch { setLoadingSummary(false); toast.error("Błąd połączenia — sprawdź internet i spróbuj ponownie."); }
  };

  const markUsed = (i) => {
    setUsedSuggestions(prev => [...prev, i]);
    const sug = suggestions[i];
    if (sug) setSuggestionHistory(prev => prev.map(h => h.text === sug.text ? { ...h, used: true } : h));
    toast.success("✓ Zaznaczono jako użyte!");
  };

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const wpm = timer > 0 ? Math.round((myTranscript.split(/\s+/).filter(Boolean).length) / (timer / 60)) : 0;
  const secondsSinceGhost = Math.round((Date.now() - lastGhostTime) / 1000);
  const sigPhrases = persona?.speech_dna?.signature_phrases || persona?.signature_phrases || [];

  const VARIANT_TABS = [{ id: "A", label: "Wariant A" }, { id: "B", label: "Wariant B" }];

  if (phase === "setup") return (
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
        Live <span style={{ color: C.accent }}>Ghostwriter</span>
      </div>
      <div style={{ fontSize: 13, color: C.text2, marginBottom: 28 }}>
        AI słyszy Ciebie i rozmówcę — i co chwilę podpowiada co powiedzieć w Twoim stylu
      </div>

      {persona ? (
        <div style={{ ...s.card, border: `1px solid ${C.accentDim}`, marginBottom: 16 }} className="fade-in-up">
          <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 4 }}>Aktywna persona</div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 4 }}>
            {persona.name} — <span style={{ color: C.accent }}>{persona.archetype}</span>
          </div>
          <div style={{ fontSize: 11, color: C.accent, fontStyle: "italic", lineHeight: 1.5, marginBottom: 8 }}>"{persona.voice_fingerprint || "brak"}"</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {(persona.speech_dna?.signature_phrases || persona.signature_phrases || []).slice(0, 4).map((ph, i) => <span key={i} style={s.tagAccent}>{ph}</span>)}
          </div>
        </div>
      ) : (
        <div style={{ ...s.card, border: `1px solid ${C.red}33`, marginBottom: 16, background: "rgba(255,80,80,.05)" }} className="fade-in-up">
          <div style={{ fontSize: 13, color: C.red, marginBottom: 4 }}>Brak persony</div>
          <div style={{ fontSize: 12, color: C.text3, marginBottom: 10 }}>Przejdź do PERSONA i zbuduj personę — wtedy sugestie będą w Twoim stylu</div>
        </div>
      )}

      {scriptData && (
        <div style={{ ...s.card, marginBottom: 16 }}>
          <span style={s.label}>Scenariusz</span>
          <TabBar tabs={VARIANT_TABS} activeTab={variant} onChange={setVariant} />
          {sc && <div style={{ fontSize: 12, color: C.text2, marginTop: 4, padding: "8px 12px", background: C.surface2, borderRadius: 8, borderLeft: `2px solid ${C.accent}` }}>
            Hook: "{sc.hook}"
          </div>}
        </div>
      )}

      <div style={{ ...s.card, marginBottom: 20 }}>
        <span style={s.label}>Częstotliwość sugestii AI</span>
        <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
          {[{ label: "Co 5s", val: 5000 }, { label: "Co 8s", val: 8000 }, { label: "Co 12s", val: 12000 }, { label: "Co 20s", val: 20000 }].map(o => (
            <PressableButton key={o.val} onClick={() => setGhostIntervalMs(o.val)}
              style={{ ...s.btn, fontSize: 11, flex: 1, background: ghostInterval === o.val ? C.accentBg : "transparent", color: ghostInterval === o.val ? C.accent : C.text3, borderColor: ghostInterval === o.val ? C.accentDim : C.border2 }}>
              {o.label}
            </PressableButton>
          ))}
        </div>
        <div style={{ fontSize: 10, color: C.text3, marginTop: 6 }}>Szybciej = więcej kredytów AI. Dla rozmów: 8-12s. Dla nagrań: 5-8s.</div>
      </div>

      <PressableButton onClick={startLive} style={{ ...s.btnAccent, width: "100%", padding: "16px", fontSize: 15, letterSpacing: "-.01em" }} ariaLabel="Uruchom ghostwriter">
        URUCHOM GHOSTWRITER
      </PressableButton>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, height: isFullscreen ? "100vh" : "calc(100vh - 80px)", overflow: "hidden" }}>
      {/* TOP BAR */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, flexShrink: 0 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 1 }}>
            {persona?.name || "Creator"} — {currentAct?.title || "Start"} — Akt {actIdx + 1}/{acts.length || 4}
          </div>
          <div style={{ fontSize: 11, color: C.text2 }}>{scriptData?._topic || "Live session"}</div>
        </div>

        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 22, fontWeight: 700, color: paused ? C.text3 : C.accent, minWidth: 70, textAlign: "center" }}>
          {fmt(timer)}
        </div>

        <PressableButton onClick={() => setPaused(p => !p)} style={{ ...s.btn, fontSize: 11, color: paused ? C.accent : C.text2, borderColor: paused ? C.accent : C.border2 }} ariaLabel={paused ? "Wznów sesję" : "Pauzuj sesję"}>
          {paused ? "▶ Wznów" : "⏸ Pauza"}
        </PressableButton>

        <div style={{ display: "flex", gap: 4 }}>
          <PressableButton onClick={() => setActIdx(i => Math.max(0, i - 1))} disabled={actIdx === 0}
            style={{ ...s.btn, fontSize: 11, padding: "5px 10px" }} ariaLabel="Poprzedni akt">Prev</PressableButton>
          <PressableButton onClick={() => setActIdx(i => Math.min((acts.length || 4) - 1, i + 1))} disabled={actIdx >= (acts.length || 4) - 1}
            style={{ ...s.btn, fontSize: 11, padding: "5px 10px" }} ariaLabel="Następny akt">Next</PressableButton>
        </div>

        <PressableButton onClick={() => setIsFullscreen(f => !f)} style={{ ...s.btn, fontSize: 11, padding: "5px 10px" }} ariaLabel={isFullscreen ? "Wyjdź z pełnego ekranu" : "Tryb pełnoekranowy"}>
          {isFullscreen ? "⊡" : "⊞"}
        </PressableButton>

        <PressableButton onClick={endLive} disabled={loadingSummary}
          style={{ ...s.btn, color: C.red, borderColor: C.red, fontSize: 11, flexShrink: 0 }} ariaLabel="Zakończ sesję">
          {loadingSummary ? "Generuję..." : "STOP"}
        </PressableButton>
      </div>

      {/* MAIN GRID */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, flex: 1, overflow: "hidden", minHeight: 0 }}>

        {/* LEFT: GHOSTWRITER */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
          {coachTip && (
            <div style={{ background: C.accentBg, border: `1px solid ${C.accentDim}`, borderRadius: 10, padding: "8px 12px", fontSize: 12, color: C.accent, flexShrink: 0 }}>
              {coachTip}
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".1em", fontFamily: "'DM Mono',monospace" }}>Ghostwriter AI</div>
            <div style={{ flex: 1 }} />
            {ghostLoading && <div style={{ fontSize: 10, color: C.accent, animation: "pulse 1s infinite" }}>generuje...</div>}
            {!ghostLoading && lastGhostTime > 0 && <div style={{ fontSize: 10, color: C.text3 }}>{secondsSinceGhost}s temu</div>}
            <PressableButton onClick={() => setShowSuggestionHistory(s => !s)} style={{ ...s.btn, fontSize: 10, padding: "4px 10px" }} ariaLabel="Historia sugestii">
              Historia ({suggestionHistory.length})
            </PressableButton>
            <PressableButton onClick={fetchGhostSuggestions} disabled={ghostLoading}
              style={{ ...s.btn, fontSize: 10, padding: "4px 10px", color: C.accent, borderColor: C.accentDim }} ariaLabel="Odśwież sugestie">
              Odśwież
            </PressableButton>
          </div>

          {/* Suggestion history panel */}
          {showSuggestionHistory && (
            <div style={{ background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10, padding: 12, maxHeight: 180, overflowY: "auto", flexShrink: 0 }}>
              <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", marginBottom: 8 }}>Historia sugestii tej sesji</div>
              {suggestionHistory.length === 0 && <div style={{ fontSize: 11, color: C.text3 }}>Brak sugestii jeszcze</div>}
              {[...suggestionHistory].reverse().map((h, i) => (
                <div key={i} style={{ fontSize: 11, color: h.used ? C.green : C.text2, borderBottom: `1px solid ${C.border}`, padding: "4px 0", display: "flex", gap: 6, alignItems: "flex-start" }}>
                  {h.used && <span style={{ color: C.green, flexShrink: 0 }}>✓</span>}
                  <span>"{h.text}"</span>
                </div>
              ))}
            </div>
          )}

          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
            {suggestions.length === 0 && !ghostLoading && (
              <div style={{ ...s.card, margin: 0, textAlign: "center", padding: 30 }}>
                <div style={{ fontSize: 24, marginBottom: 8, color: C.text3 }}>◎</div>
                <div style={{ fontSize: 12, color: C.text3, lineHeight: 1.7 }}>
                  Włącz mikrofon i zacznij rozmowę.<br />
                  AI zacznie podpowiadać za {Math.round(ghostInterval / 1000)} sekund.
                </div>
              </div>
            )}

            {ghostLoading && suggestions.length === 0 && [1, 2, 3].map(i => <ShimmerCard key={i} height={80} />)}

            {suggestions.map((sug, i) => (
              <div key={i} className="fade-in-up" onClick={() => setActiveSuggestion(activeSuggestion === i ? null : i)}
                style={{ background: activeSuggestion === i ? C.accentBg : C.surface, border: `1px solid ${activeSuggestion === i ? C.accent : C.border}`, borderRadius: 12, padding: "12px 14px", cursor: "pointer", transition: "all .15s", flexShrink: 0, opacity: usedSuggestions.includes(i) ? 0.5 : 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                  <span style={{ fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", padding: "2px 8px", borderRadius: 99, background: sug.type === "phrase" ? C.accentBg : sug.type === "question" ? "rgba(100,200,255,.1)" : sug.type === "bridge" ? "rgba(150,255,100,.1)" : C.surface2, color: sug.type === "phrase" ? C.accent : sug.type === "question" ? "#64c8ff" : sug.type === "bridge" ? "#96ff64" : C.text3 }}>{sug.type || "suggest"}</span>
                  <span style={{ fontSize: 10, color: C.text3, flex: 1 }}>{sug.context || ""}</span>
                  {usedSuggestions.includes(i) && <span style={{ fontSize: 10, color: C.green }}>✓ Użyte</span>}
                </div>
                <div style={{ fontSize: activeSuggestion === i ? 16 : 14, color: activeSuggestion === i ? C.accent : C.text, lineHeight: 1.6, fontWeight: 500 }}>
                  "{sug.text}"
                </div>
                {activeSuggestion === i && (
                  <>
                    {sug.reason && <div style={{ fontSize: 11, color: C.text3, marginTop: 8, borderTop: `1px solid ${C.border}`, paddingTop: 8, lineHeight: 1.6 }}>{sug.reason}</div>}
                    {!usedSuggestions.includes(i) && (
                      <PressableButton onClick={(e) => { e.stopPropagation(); markUsed(i); }}
                        style={{ ...s.btn, fontSize: 10, marginTop: 8, color: C.green, borderColor: C.green }} ariaLabel="Oznacz jako użyte">
                        ✓ Użyłem
                      </PressableButton>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          {sigPhrases.length > 0 && (
            <div style={{ flexShrink: 0, borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
              <div style={{ fontSize: 9, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 }}>Twoje frazy</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {sigPhrases.slice(0, 6).map((ph, i) => (
                  <PressableButton key={i} onClick={() => setActiveSuggestion(-1 - i)}
                    style={{ ...s.tagAccent, cursor: "pointer", fontSize: 11, padding: "4px 10px", borderRadius: 99 }} ariaLabel={`Fraza: ${ph}`}>
                    {ph}
                  </PressableButton>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: MICS */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
          {/* MY MIC */}
          <div style={{ ...s.card, margin: 0, flexShrink: 0, border: `1px solid ${myMicOn ? C.accent : C.border}`, transition: "border-color .2s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em" }}>Ty — {persona?.name || "Creator"}</div>
                {timer > 0 && <div style={{ fontSize: 10, color: C.accent, fontFamily: "'DM Mono',monospace" }}>{wpm} WPM</div>}
              </div>
              <div ref={myWaveRef} style={{ display: "flex", alignItems: "center", gap: 2, height: 24 }}>
                {Array.from({ length: 16 }).map((_, i) => <div key={i} className="wbar" style={{ width: 2, height: 3, borderRadius: 1, background: C.surface, transition: "height .08s" }} />)}
              </div>
              <PressableButton onClick={() => myMicOn ? stopMyMic() : startMyMic()}
                style={{ ...s.btn, fontSize: 11, padding: "5px 12px", background: myMicOn ? C.red : "transparent", color: myMicOn ? "#fff" : C.text3, borderColor: myMicOn ? C.red : C.border2 }} ariaLabel={myMicOn ? "Wyłącz mikrofon" : "Włącz mikrofon"}>
                {myMicOn ? "STOP" : "MIC"}
              </PressableButton>
            </div>
            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.6, minHeight: 28, maxHeight: 60, overflowY: "auto" }}>
              {myTranscript.slice(-200) || <span style={{ color: C.text3 }}>czekam na Twój głos...</span>}
              {myInterim && <span style={{ color: C.text3, fontStyle: "italic" }}> {myInterim}</span>}
            </div>
          </div>

          {/* THEIR MIC */}
          <div style={{ ...s.card, margin: 0, flexShrink: 0, border: `1px solid ${theirMicOn ? "#64c8ff" : C.border}`, transition: "border-color .2s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", flex: 1 }}>Rozmówca / Klient</div>
              <div ref={theirWaveRef} style={{ display: "flex", alignItems: "center", gap: 2, height: 24 }}>
                {Array.from({ length: 16 }).map((_, i) => <div key={i} className="wbar" style={{ width: 2, height: 3, borderRadius: 1, background: C.surface, transition: "height .08s" }} />)}
              </div>
              <PressableButton onClick={() => theirMicOn ? stopTheirMic() : startTheirMic()}
                style={{ ...s.btn, fontSize: 11, padding: "5px 12px", background: theirMicOn ? "#64c8ff33" : "transparent", color: theirMicOn ? "#64c8ff" : C.text3, borderColor: theirMicOn ? "#64c8ff" : C.border2 }} ariaLabel={theirMicOn ? "Wyłącz mikrofon rozmówcy" : "Włącz mikrofon rozmówcy"}>
                {theirMicOn ? "STOP" : "MIC"}
              </PressableButton>
            </div>
            <div style={{ fontSize: 12, color: C.text, lineHeight: 1.6, minHeight: 28, maxHeight: 60, overflowY: "auto" }}>
              {theirTranscript.slice(-200) || <span style={{ color: C.text3 }}>czekam na głos rozmówcy...</span>}
              {theirInterim && <span style={{ color: C.text3, fontStyle: "italic" }}> {theirInterim}</span>}
            </div>
          </div>

          {sc && (
            <div style={{ ...s.card, margin: 0, flexShrink: 0, border: `1px solid ${C.accentDim}33` }}>
              <div style={{ fontSize: 9, color: C.text3, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 6 }}>Aktualny akt</div>
              <div style={{ fontSize: 13, color: C.accent, fontWeight: 600, marginBottom: 4 }}>{actIdx === 0 ? "HOOK" : currentAct?.title}</div>
              <div style={{ fontSize: 12, color: C.text2, lineHeight: 1.6 }}>{actIdx === 0 ? sc.hook : currentAct?.description}</div>
            </div>
          )}

          <details style={{ flexShrink: 0 }}>
            <summary style={{ fontSize: 10, color: C.text3, cursor: "pointer", textTransform: "uppercase", letterSpacing: ".08em", padding: "8px 12px", background: C.surface2, borderRadius: 8, userSelect: "none" }}>
              Pełny transkrypt ({myTranscript.split(" ").length} słów)
            </summary>
            <div style={{ fontSize: 11, color: C.text3, lineHeight: 1.8, padding: "10px 12px", background: C.surface2, borderRadius: "0 0 8px 8px", maxHeight: 120, overflowY: "auto", marginTop: 2 }}>
              <div style={{ marginBottom: 6, color: C.text3, fontSize: 10 }}>TY:</div>
              {myTranscript || "—"}
              {theirTranscript && <><div style={{ marginTop: 8, marginBottom: 4, color: "#64c8ff", fontSize: 10 }}>ROZMÓWCA:</div>{theirTranscript}</>}
            </div>
          </details>
        </div>
      </div>
    </div>
  );
});

// ─── PAGE: SUMMARY ────────────────────────────────────────────────────────────
const PageSummary = memo(function PageSummary({ summaryData, setActivePage }) {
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
  const dateStr = new Date().toISOString().slice(0, 10);

  const exportHTML = useCallback(() => {
    const html = `<!DOCTYPE html><html lang="pl"><head><meta charset="UTF-8"><title>Raport Sesji ${dateStr}</title><style>
      body{font-family:'DM Sans',sans-serif;background:#0d0d0d;color:#f0f0f0;margin:0;padding:40px;line-height:1.7;}
      h1{font-family:'Syne',sans-serif;font-size:32px;font-weight:800;color:#f0f0f0;margin:0 0 8px;}
      .accent{color:#e8ff47;} .green{color:#47ff8c;} .red{color:#ff4f4f;}
      .card{background:#141414;border:1px solid #2a2a2a;border-radius:14px;padding:24px;margin-bottom:16px;}
      .score{font-size:64px;font-weight:800;font-family:'DM Mono',monospace;color:${scoreColor};}
      .tag{display:inline-flex;padding:4px 12px;border-radius:99px;font-size:12px;border:1px solid #e8ff47;background:rgba(232,255,71,.07);color:#e8ff47;margin:3px;}
      .label{font-size:10px;font-weight:600;color:#555;text-transform:uppercase;letter-spacing:.1em;margin-bottom:12px;}
      ul{padding-left:20px;margin:8px 0;} li{margin-bottom:6px;font-size:13px;color:#888;}
    </style></head><body>
      <h1>Session <span class="accent">Summary</span></h1>
      <p style="color:#888;font-size:13px;">${summaryData.title} · Wygenerowano: ${dateStr}</p>
      <div class="card"><div class="score">${summaryData.score}</div><div class="label">Score ogólny</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;">
        <div class="card"><div class="label">✓ Mocne strony</div><ul>${(summaryData.strengths || []).map(s => `<li class="green">✓ ${s}</li>`).join("")}</ul></div>
        <div class="card"><div class="label">↑ Do poprawy</div><ul>${(summaryData.improvements || []).map(s => `<li class="accent">↑ ${s}</li>`).join("")}</ul></div>
      </div>
      <div class="card"><div class="label">Opis do social media</div><p style="font-size:13px;color:#f0f0f0;">${summaryData.description}</p>
        <div style="margin-top:12px;">${(summaryData.hashtags || []).map(h => `<span class="tag">#${h}</span>`).join("")}</div></div>
      <div class="card"><div class="label">Następne kroki</div><ol>${(summaryData.nextSteps || []).map((n, i) => `<li>${n}</li>`).join("")}</ol></div>
    </body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `raport-sesji-${dateStr}.html`; a.click();
    URL.revokeObjectURL(url);
    toast.success("Raport wyeksportowany!");
  }, [summaryData, dateStr, scoreColor]);

  const shareText = (platform) => {
    const base = `${summaryData.title} - Score: ${summaryData.score}/100\n\n${summaryData.description}`;
    const tags = (summaryData.hashtags || []).map(h => `#${h}`).join(" ");
    const texts = {
      twitter: `${base.slice(0, 200)}...\n${tags}`,
      linkedin: `🎬 Właśnie zakończyłem sesję nagraniową!\n\n${base}\n\n${tags}`,
      instagram: `${base}\n.\n.\n.\n${tags}`,
    };
    navigator.clipboard?.writeText(texts[platform]);
    toast.success(`Tekst dla ${platform === "twitter" ? "Twitter/X" : platform === "linkedin" ? "LinkedIn" : "Instagram"} skopiowany!`);
  };

  const acts = summaryData._acts || [];

  return (
    <div>
      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: "-.03em", marginBottom: 4 }}>
        Session <span style={{ color: C.accent }}>Summary</span>
      </div>
      <div style={{ fontSize: 13, color: C.text2, marginBottom: 28 }}>{summaryData.title}</div>

      <div style={{ ...s.card, display: "flex", alignItems: "center", gap: 20 }} className="fade-in-up">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 52, fontWeight: 800, fontFamily: "'DM Mono',monospace", color: scoreColor }}>{summaryData.score}</div>
          <div style={{ fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: ".1em" }}>Score</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{summaryData.title}</div>
          <div style={{ fontSize: 12, color: C.text2 }}>Czas: {summaryData.duration}</div>
        </div>
        <PressableButton onClick={exportHTML} style={{ ...s.btn, fontSize: 11, color: C.accent, borderColor: C.accentDim }} ariaLabel="Eksportuj raport HTML">
          ⬇ Eksportuj raport
        </PressableButton>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div style={{ ...s.card, margin: 0 }} className="fade-in-up">
          <span style={s.label}>✓ Mocne strony</span>
          {(summaryData.strengths || []).map((s2, i) => <div key={i} style={{ fontSize: 12, color: C.green, marginBottom: 5, display: "flex", gap: 6 }}><span>✓</span>{s2}</div>)}
        </div>
        <div style={{ ...s.card, margin: 0 }} className="fade-in-up">
          <span style={s.label}>↑ Do poprawy</span>
          {(summaryData.improvements || []).map((s2, i) => <div key={i} style={{ fontSize: 12, color: C.accent, marginBottom: 5, display: "flex", gap: 6 }}><span>↑</span>{s2}</div>)}
        </div>
      </div>

      <div style={s.card} className="fade-in-up">
        <span style={s.label}>Opis do social media</span>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.7, marginBottom: 10, whiteSpace: "pre-wrap" }}>{summaryData.description}</div>
        <div style={{ marginBottom: 8 }}>{(summaryData.hashtags || []).map(h => <span key={h} style={s.tagAccent}>#{h}</span>)}</div>
        <PressableButton onClick={() => { navigator.clipboard?.writeText(summaryData.description + "\n\n" + (summaryData.hashtags || []).map(h => "#" + h).join(" ")); toast.success("Opis skopiowany!"); }}
          style={{ ...s.btn, fontSize: 11 }} ariaLabel="Kopiuj opis i hashtagi">
          📋 Kopiuj opis + hashtagi
        </PressableButton>
      </div>

      {/* SHARE */}
      <div style={s.card} className="fade-in-up">
        <span style={s.label}>Udostępnij</span>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[{ id: "twitter", label: "🐦 Twitter/X" }, { id: "linkedin", label: "💼 LinkedIn" }, { id: "instagram", label: "📸 Instagram" }].map(plat => (
            <PressableButton key={plat.id} onClick={() => shareText(plat.id)} style={{ ...s.btn, fontSize: 12 }} ariaLabel={`Kopiuj tekst dla ${plat.label}`}>
              {plat.label}
            </PressableButton>
          ))}
        </div>
      </div>

      <div style={s.card} className="fade-in-up">
        <span style={s.label}>Następne kroki</span>
        {(summaryData.nextSteps || []).map((n, i) => <div key={i} style={{ fontSize: 12, color: C.text2, marginBottom: 6, display: "flex", gap: 8 }}><span style={{ color: C.accent, fontFamily: "'DM Mono',monospace" }}>{i + 1}.</span>{n}</div>)}
      </div>

      {/* ACT TIMELINE */}
      {acts.length > 0 && (
        <div style={{ ...s.card }} className="fade-in-up">
          <span style={s.label}>Przebieg sesji — akty</span>
          <div style={{ display: "flex", alignItems: "center", gap: 0, overflowX: "auto", paddingBottom: 8 }}>
            {acts.map((act, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                <div title={act.description || act.title} style={{ textAlign: "center", padding: "8px 12px", background: C.surface2, border: `1px solid ${C.accentDim}`, borderRadius: 8 }}>
                  <div style={{ fontSize: 9, color: C.text3, textTransform: "uppercase", marginBottom: 4 }}>Akt {i + 1}</div>
                  <div style={{ fontSize: 11, color: C.accent, fontWeight: 600, maxWidth: 80 }}>{act.title}</div>
                </div>
                {i < acts.length - 1 && <div style={{ width: 24, height: 2, background: C.accentDim, flexShrink: 0 }} />}
              </div>
            ))}
          </div>
        </div>
      )}

      <PressableButton onClick={() => setActivePage("analyze")} style={{ ...s.btnAccent, width: "100%", padding: "14px" }} ariaLabel="Zacznij nową sesję">
        ↩ Nowa sesja
      </PressableButton>
    </div>
  );
});

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const PAGES = [
  { id: "analyze", icon: "◎", label: "ANALYZE", shortcut: "Alt+1" },
  { id: "persona", icon: "◉", label: "PERSONA", shortcut: "Alt+2" },
  { id: "script", icon: "▤", label: "SCRIPT", shortcut: "Alt+3" },
  { id: "live", icon: "⊙", label: "LIVE", shortcut: "Alt+4" },
  { id: "summary", icon: "◈", label: "SUMMARY", shortcut: "Alt+5" },
];

function Sidebar({ activePage, setActivePage, analyses, persona, scriptData, summaryData, savedPersonas, setPersona, onClearAll, collapsed, setCollapsed }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [showPersonaMenu, setShowPersonaMenu] = useState(false);

  const progress = {
    analyze: analyses.length > 0,
    persona: !!persona,
    script: !!scriptData,
    live: false,
    summary: !!summaryData,
  };

  const sidebarW = collapsed ? 48 : 200;

  return (
    <>
      {showConfirm && (
        <ConfirmModal
          message="Wyczyścić wszystkie dane? Tej operacji nie można cofnąć."
          onConfirm={() => { onClearAll(); setShowConfirm(false); }}
          onCancel={() => setShowConfirm(false)}
        />
      )}
      <div style={{
        background: "rgba(8,8,8,.96)",
        backdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(255,255,255,.055)",
        padding: "20px 0",
        display: "flex", flexDirection: "column", gap: 1,
        position: "sticky", top: 0, height: "100vh",
        width: sidebarW,
        transition: "width .22s cubic-bezier(.16,1,.3,1)",
        overflow: "hidden", flexShrink: 0,
        boxShadow: "4px 0 24px rgba(0,0,0,.4)",
      }}>
        {/* Ambient top accent glow */}
        <div style={{ position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)", width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,255,71,.07) 0%, transparent 70%)", pointerEvents: "none" }} />

        {/* Logo + collapse toggle */}
        <div style={{ padding: collapsed ? "0 0 20px" : "0 18px 20px", borderBottom: "1px solid rgba(255,255,255,.05)", marginBottom: 6, display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "space-between", position: "relative" }}>
          {!collapsed && (
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 800, letterSpacing: "-.03em" }}>
              <span style={{ background: "linear-gradient(135deg, #ededed 30%, #888 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Creator</span>
              <span style={{ background: `linear-gradient(135deg, ${C.accent} 0%, ${C.accentDim} 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Studio</span>
            </div>
          )}
          <PressableButton
            onClick={() => setCollapsed(c => !c)}
            style={{ background: "rgba(255,255,255,.04)", color: C.text3, border: "1px solid rgba(255,255,255,.06)", borderRadius: 7, padding: "5px 8px", fontSize: 10, cursor: "pointer" }}
            ariaLabel={collapsed ? "Rozwiń sidebar" : "Zwiń sidebar"}
          >
            {collapsed ? "▷" : "◁"}
          </PressableButton>
        </div>

        {/* NAV ITEMS */}
        {PAGES.map((p) => {
          const isActive = activePage === p.id;
          const isDone = progress[p.id];
          return (
            <div key={p.id} onClick={() => setActivePage(p.id)}
              title={collapsed ? `${p.label} (${p.shortcut})` : p.shortcut}
              className={`nav-item${isActive ? " active-nav-item" : ""}`}
              style={{
                display: "flex", alignItems: "center",
                gap: collapsed ? 0 : 10,
                padding: collapsed ? "11px 0" : "10px 18px",
                justifyContent: collapsed ? "center" : "flex-start",
                fontSize: 11, fontWeight: 600,
                color: isActive ? C.accent : C.text3,
                cursor: "pointer",
                borderLeft: collapsed ? "none" : `2px solid ${isActive ? C.accent : "transparent"}`,
                background: isActive ? "rgba(200,255,71,.05)" : "transparent",
                letterSpacing: ".07em", textTransform: "uppercase",
                position: "relative",
                boxShadow: isActive && !collapsed ? `inset 0 0 20px rgba(200,255,71,.03)` : "none",
              }}>
              <span style={{ width: 16, fontSize: 13, flexShrink: 0, opacity: isActive ? 1 : 0.55 }}>{p.icon}</span>
              {!collapsed && <span style={{ flex: 1 }}>{p.label}</span>}
              {!collapsed && isDone && <span style={{ fontSize: 9, color: C.green, opacity: .8 }}>✓</span>}
              {!collapsed && p.id === "analyze" && analyses.length > 0 && (
                <span style={{ background: "linear-gradient(135deg, #c8ff47, #a5d820)", color: "#060606", fontSize: 9, fontWeight: 800, padding: "1px 6px", borderRadius: 99 }}>{analyses.length}</span>
              )}
            </div>
          );
        })}

        {/* SAVED PERSONAS */}
        {!collapsed && savedPersonas.length > 0 && (
          <div style={{ margin: "6px 10px 0", padding: "8px 10px", background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.05)", borderRadius: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ fontSize: 9, color: C.text3, textTransform: "uppercase", letterSpacing: ".1em" }}>Biblioteka person</div>
              <PressableButton onClick={() => setShowPersonaMenu(m => !m)} style={{ background: "none", border: "none", color: C.text3, fontSize: 9, padding: "2px 4px", cursor: "pointer" }} ariaLabel="Przełącz widok biblioteki">
                {showPersonaMenu ? "▲" : "▼"}
              </PressableButton>
            </div>
            {showPersonaMenu && savedPersonas.map((sp, i) => (
              <div key={i} onClick={() => { setPersona(sp); setActivePage("persona"); }}
                style={{ fontSize: 11, color: persona?.name === sp.name ? C.accent : C.text2, padding: "4px 6px", borderRadius: 6, cursor: "pointer", background: persona?.name === sp.name ? "rgba(200,255,71,.05)" : "transparent", marginBottom: 2, transition: "background .12s" }}>
                {sp.name}
              </div>
            ))}
          </div>
        )}

        {/* PERSONA INDICATOR */}
        {!collapsed && (
          <div style={{
            margin: "auto 12px 0",
            padding: "12px 14px",
            background: "rgba(255,255,255,.025)",
            border: `1px solid ${persona ? "rgba(200,255,71,.15)" : "rgba(255,255,255,.05)"}`,
            borderRadius: 12,
            fontSize: 11,
            boxShadow: persona ? "0 0 16px rgba(200,255,71,.04)" : "none",
            transition: "border-color .3s, box-shadow .3s",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, color: C.text2, marginBottom: 5 }}>
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: persona ? C.accent : C.text3,
                boxShadow: persona ? `0 0 8px ${C.accentGlow}` : "none",
                flexShrink: 0,
              }} />
              <span style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: ".1em" }}>Persona AI</span>
            </div>
            <div style={{ fontSize: 12, color: C.text, fontWeight: 600, fontFamily: "'Syne',sans-serif", letterSpacing: "-.01em" }}>{persona ? persona.name : "Brak persony"}</div>
            <div style={{ fontSize: 10, color: C.text3, marginTop: 2 }}>{persona ? persona.archetype : `${analyses.length} analiz`}</div>
          </div>
        )}

        {/* CLEAR ALL */}
        {!collapsed && (
          <div style={{ padding: "6px 12px 0" }}>
            <PressableButton onClick={() => setShowConfirm(true)}
              style={{ ...s.btn, width: "100%", fontSize: 10, color: `${C.red}99`, borderColor: `${C.red}22`, marginTop: 6, padding: "7px 12px" }}
              ariaLabel="Wyczyść wszystkie dane">
              🗑 Wyczyść wszystko
            </PressableButton>
          </div>
        )}
      </div>
    </>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function CreatorStudio() {
  const { toasts, dismiss } = useToastSystem();
  const [activePage, setActivePage] = useLocalStorage("cs_activePage", "analyze");
  const [analyses, setAnalyses] = useLocalStorage("cs_analyses", []);
  const [persona, setPersona] = useLocalStorage("cs_persona", null);
  const [personaLoading, setPersonaLoading] = useState(false);
  const [scriptData, setScriptData] = useLocalStorage("cs_scriptData", null);
  const [summaryData, setSummaryData] = useLocalStorage("cs_summaryData", null);
  const [savedPersonas, setSavedPersonas] = useLocalStorage("cs_savedPersonas", []);
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage("cs_sidebarCollapsed", false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (!e.altKey) return;
      const map = { "1": "analyze", "2": "persona", "3": "script", "4": "live", "5": "summary" };
      if (map[e.key]) { e.preventDefault(); setActivePage(map[e.key]); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setActivePage]);

  const buildPersona = useCallback(async (analyses) => {
    if (!analyses.length) return;
    setPersonaLoading(true);
    try {
      const r = await callAPI("buildPersona", { analyses });
      if (r.ok) {
        setPersona({ ...r.data, _ts: Date.now() });
        setActivePage("persona");
        toast.success("Persona zbudowana pomyślnie!");
      } else { toast.error(r.error || "Błąd budowania persony."); }
    } catch { toast.error("Błąd połączenia — sprawdź internet i spróbuj ponownie."); }
    setPersonaLoading(false);
  }, [setPersona, setActivePage]);

  const handleClearAll = useCallback(() => {
    setAnalyses([]);
    setPersona(null);
    setScriptData(null);
    setSummaryData(null);
    setSavedPersonas([]);
    setActivePage("analyze");
    toast.info("Wszystkie dane zostały wyczyszczone.");
  }, [setAnalyses, setPersona, setScriptData, setSummaryData, setSavedPersonas, setActivePage]);

  const sidebarW = sidebarCollapsed ? 48 : 200;

  return (
    <ErrorBoundary>
      <style>{GLOBAL_STYLES}</style>
      <div style={{ fontFamily: "'DM Sans',sans-serif", background: C.bg, color: C.text, minHeight: "100vh", display: "flex" }}>
        {/* Sidebar — hidden in fullscreen */}
        {!isFullscreen && (
          <Sidebar
            activePage={activePage}
            setActivePage={setActivePage}
            analyses={analyses}
            persona={persona}
            scriptData={scriptData}
            summaryData={summaryData}
            savedPersonas={savedPersonas}
            setPersona={setPersona}
            onClearAll={handleClearAll}
            collapsed={sidebarCollapsed}
            setCollapsed={setSidebarCollapsed}
          />
        )}

        {/* Main content */}
        <div style={{ flex: 1, overflowY: "auto", padding: isFullscreen ? 16 : 32, maxWidth: isFullscreen ? "100%" : 900 }}>
          {activePage === "analyze" && (
            <PageAnalyze analyses={analyses} setAnalyses={setAnalyses} persona={persona} buildPersona={buildPersona} personaLoading={personaLoading} />
          )}
          {activePage === "persona" && (
            <PagePersona persona={persona} setPersona={setPersona} analyses={analyses} buildPersona={buildPersona} loading={personaLoading} savedPersonas={savedPersonas} setSavedPersonas={setSavedPersonas} />
          )}
          {activePage === "script" && (
            <PageScript persona={persona} scriptData={scriptData} setScriptData={setScriptData} setActivePage={setActivePage} />
          )}
          {activePage === "live" && (
            <PageLive persona={persona} scriptData={scriptData} setSummaryData={setSummaryData} setActivePage={setActivePage} isFullscreen={isFullscreen} setIsFullscreen={setIsFullscreen} />
          )}
          {activePage === "summary" && (
            <PageSummary summaryData={summaryData} setActivePage={setActivePage} />
          )}
        </div>
      </div>
      <ToastContainer toasts={toasts} dismiss={dismiss} />
    </ErrorBoundary>
  );
}