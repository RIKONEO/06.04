import { useState, useEffect, useRef, useCallback } from "react";
import { VideoAnalysis } from "@/api/entities";


const parseRecord = (r) => {
  if (!r) return r;
  const p = (v) => { try { return typeof v === "string" && (v.startsWith("[") || v.startsWith("{")) ? JSON.parse(v) : v; } catch { return v; } };
  return { ...r, result_labels: p(r.result_labels), result_shots: p(r.result_shots), result_objects: p(r.result_objects), result_text: p(r.result_text), result_explicit: p(r.result_explicit), result_speech: p(r.result_speech) };
};

const FEATURES = [
  { id: "LABEL_DETECTION", label: "🏷️ Labels", desc: "Erkennt Inhalte & Themen" },
  { id: "SHOT_CHANGE_DETECTION", label: "🎬 Szenen", desc: "Schnitterkennung" },
  { id: "OBJECT_TRACKING", label: "📦 Objekte", desc: "Verfolgt Objekte im Video" },
  { id: "TEXT_DETECTION", label: "🔤 Text (OCR)", desc: "Erkennt Text im Bild" },
  { id: "EXPLICIT_CONTENT_DETECTION", label: "🔞 Content-Filter", desc: "Prüft auf explizite Inhalte" },
  { id: "SPEECH_TRANSCRIPTION", label: "🎤 Sprache", desc: "Transkribiert gesprochene Sprache" },
];

const LIKELIHOOD_COLOR = {
  VERY_UNLIKELY: "#22c55e", UNLIKELY: "#86efac", POSSIBLE: "#fbbf24",
  LIKELY: "#f97316", VERY_LIKELY: "#ef4444",
};

function ProgressRing({ progress }) {
  const r = 54; const c = 2 * Math.PI * r;
  return (
    <svg width="130" height="130" viewBox="0 0 130 130">
      <circle cx="65" cy="65" r={r} fill="none" stroke="#1e293b" strokeWidth="10" />
      <circle cx="65" cy="65" r={r} fill="none" stroke="#6366f1" strokeWidth="10"
        strokeDasharray={c} strokeDashoffset={c - (c * progress) / 100}
        strokeLinecap="round" transform="rotate(-90 65 65)"
        style={{ transition: "stroke-dashoffset 0.5s ease" }} />
      <text x="65" y="65" textAnchor="middle" dominantBaseline="middle"
        fill="#f1f5f9" fontSize="22" fontWeight="bold">{progress}%</text>
      <text x="65" y="84" textAnchor="middle" fill="#94a3b8" fontSize="11">analysiert</text>
    </svg>
  );
}

function ConfidenceBar({ value, color = "#6366f1" }) {
  return (
    <div style={{ background: "#0f172a", borderRadius: 4, height: 6, overflow: "hidden", flex: 1 }}>
      <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.6s ease" }} />
    </div>
  );
}

function TabBtn({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{
      padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer",
      background: active ? "#6366f1" : "transparent",
      color: active ? "#fff" : "#64748b", fontWeight: active ? 700 : 500,
      fontSize: 14, transition: "all 0.2s",
    }}>{children}</button>
  );
}

function Badge({ children, color = "#6366f1" }) {
  return (
    <span style={{ background: color + "22", color, padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
      {children}
    </span>
  );
}

function AnalysisCard({ item, onSelect, selected }) {
  const statusColor = { pending: "#f59e0b", processing: "#6366f1", done: "#22c55e", error: "#ef4444" };
  const statusLabel = { pending: "⏳ Ausstehend", processing: "⚙️ Läuft...", done: "✅ Fertig", error: "❌ Fehler" };
  return (
    <div onClick={() => onSelect(item)} style={{
      background: selected ? "#1e1b4b" : "#0f172a",
      border: `1px solid ${selected ? "#6366f1" : "#1e293b"}`,
      borderRadius: 12, padding: "14px 18px", cursor: "pointer",
      transition: "all 0.2s", marginBottom: 8,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#f1f5f9", marginBottom: 4 }}>{item.title}</div>
          <div style={{ fontSize: 11, color: "#475569", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.video_url}</div>
        </div>
        <span style={{ background: statusColor[item.status] + "22", color: statusColor[item.status], padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
          {statusLabel[item.status]}
        </span>
      </div>
      {item.summary && <div style={{ marginTop: 8, fontSize: 11, color: "#64748b", lineHeight: 1.5 }}>{item.summary}</div>}
    </div>
  );
}

export default function VideoIntelligence() {
  const [view, setView] = useState("new"); // new | results | history
  const [analyses, setAnalyses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("labels");
  const [form, setForm] = useState({ title: "", videoUrl: "", videoSource: "gcs" });
  const [selectedFeatures, setSelectedFeatures] = useState(["LABEL_DETECTION", "SHOT_CHANGE_DETECTION", "OBJECT_TRACKING", "TEXT_DETECTION", "EXPLICIT_CONTENT_DETECTION"]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [pollingId, setPollingId] = useState(null);
  const pollRef = useRef(null);

  const loadAnalyses = useCallback(async () => {
    const data = await VideoAnalysis.list({ sort: "-created_date" });
    setAnalyses(data);
    if (selected) {
      const updated = data.find(d => d.id === selected.id);
      if (updated) setSelected(updated);
    }
  }, [selected]);

  useEffect(() => { loadAnalyses(); }, []);

  // Polling
  useEffect(() => {
    if (!pollingId) { clearInterval(pollRef.current); return; }
    pollRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/functions/analyzeVideo`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "poll", analysisId: pollingId }),
          credentials: "include",
        });
        const data = await res.json();
        if (data.status === "processing") {
          setProgress(data.progress || 0);
        } else if (data.status === "done") {
          clearInterval(pollRef.current);
          setPollingId(null);
          setLoading(false);
          setProgress(100);
          await loadAnalyses();
          setSelected(parseRecord(data.record));
          setView("results");
        } else if (data.status === "error") {
          clearInterval(pollRef.current);
          setPollingId(null);
          setLoading(false);
          setError(data.error || "Analyse fehlgeschlagen");
        }
      } catch (e) {
        console.error("Poll error:", e);
      }
    }, 4000);
    return () => clearInterval(pollRef.current);
  }, [pollingId, loadAnalyses]);

  const toggleFeature = (id) => {
    setSelectedFeatures(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const startAnalysis = async () => {
    if (!form.videoUrl) return setError("Bitte Video-URL eingeben");
    if (selectedFeatures.length === 0) return setError("Bitte mindestens eine Funktion wählen");
    setError(""); setLoading(true); setProgress(0);

    try {
      const res = await fetch("/functions/analyzeVideo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "start",
          videoUrl: form.videoUrl,
          videoSource: form.videoSource,
          features: selectedFeatures,
          title: form.title || `Analyse ${new Date().toLocaleString("de-DE")}`,
        }),
        credentials: "include",
      });
      const data = await res.json();
      if (data.error) { setError(data.error); setLoading(false); return; }
      setPollingId(data.recordId);
      await loadAnalyses();
    } catch (e) {
      setError(e.message); setLoading(false);
    }
  };

  const selectAndView = (item) => {
    const parsed = parseRecord(item);
    setSelected(parsed);
    if (item.status === "done") setView("results");
    else setView("history");
  };

  const r = selected;

  return (
    <div style={{ minHeight: "100vh", background: "#020617", fontFamily: "'Inter', sans-serif", color: "#f1f5f9", display: "flex", flexDirection: "column" }}>
      {/* NAV */}
      <nav style={{ background: "#0a0f1e", borderBottom: "1px solid #1e293b", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎥</div>
          <span style={{ fontWeight: 900, fontSize: 18, letterSpacing: "-0.5px" }}>Video<span style={{ color: "#6366f1" }}>Intelligence</span></span>
          <span style={{ fontSize: 11, color: "#475569", background: "#0f172a", padding: "2px 8px", borderRadius: 20, border: "1px solid #1e293b" }}>Google Cloud AI</span>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["new", "history"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{
              padding: "6px 16px", borderRadius: 8, border: "none", cursor: "pointer",
              background: view === v ? "#6366f1" : "transparent",
              color: view === v ? "#fff" : "#64748b", fontWeight: 600, fontSize: 13,
            }}>
              {v === "new" ? "＋ Neue Analyse" : `📂 Verlauf (${analyses.length})`}
            </button>
          ))}
        </div>
      </nav>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* SIDEBAR */}
        <div style={{ width: 300, background: "#0a0f1e", borderRight: "1px solid #1e293b", padding: "20px 16px", overflowY: "auto", flexShrink: 0 }}>
          <div style={{ fontSize: 11, color: "#475569", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Analysen</div>
          {analyses.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 0", color: "#334155", fontSize: 13 }}>Noch keine Analysen</div>
          ) : (
            analyses.map(item => <AnalysisCard key={item.id} item={item} onSelect={selectAndView} selected={selected?.id === item.id} />)
          )}
        </div>

        {/* MAIN */}
        <div style={{ flex: 1, overflowY: "auto", padding: "32px" }}>
          {/* ═══ NEW ANALYSIS FORM ═══ */}
          {view === "new" && !loading && (
            <div style={{ maxWidth: 760, margin: "0 auto" }}>
              <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 6 }}>🎥 Video analysieren</h1>
              <p style={{ color: "#64748b", marginBottom: 32, fontSize: 15 }}>Google Cloud Video Intelligence API — bis zu 6 KI-Features gleichzeitig</p>

              {/* URL Input */}
              <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b", marginBottom: 20 }}>
                <label style={{ fontSize: 12, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 10 }}>Video-Quelle</label>
                <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                  {[["gcs", "☁️ Google Cloud Storage (gs://...)"], ["url", "🌐 Öffentliche URL (https://...)"]].map(([v, l]) => (
                    <button key={v} onClick={() => setForm(f => ({ ...f, videoSource: v }))} style={{
                      flex: 1, padding: "10px", borderRadius: 10, border: `2px solid ${form.videoSource === v ? "#6366f1" : "#1e293b"}`,
                      background: form.videoSource === v ? "#1e1b4b" : "#0a0f1e",
                      color: form.videoSource === v ? "#a5b4fc" : "#64748b", cursor: "pointer", fontSize: 13, fontWeight: 600,
                    }}>{l}</button>
                  ))}
                </div>
                <input
                  value={form.videoUrl}
                  onChange={e => setForm(f => ({ ...f, videoUrl: e.target.value }))}
                  placeholder={form.videoSource === "gcs" ? "gs://dein-bucket/video.mp4" : "https://example.com/video.mp4"}
                  style={{ width: "100%", background: "#020617", border: "1px solid #1e293b", borderRadius: 10, padding: "12px 16px", color: "#f1f5f9", fontSize: 14, boxSizing: "border-box", outline: "none" }}
                />
                <div style={{ marginTop: 14 }}>
                  <label style={{ fontSize: 12, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Titel (optional)</label>
                  <input
                    value={form.title}
                    onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                    placeholder="z.B. Produktvideo Q1 2026"
                    style={{ width: "100%", background: "#020617", border: "1px solid #1e293b", borderRadius: 10, padding: "12px 16px", color: "#f1f5f9", fontSize: 14, boxSizing: "border-box", outline: "none" }}
                  />
                </div>
              </div>

              {/* Feature Selection */}
              <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b", marginBottom: 20 }}>
                <label style={{ fontSize: 12, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 14 }}>KI-Features auswählen</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {FEATURES.map(f => {
                    const on = selectedFeatures.includes(f.id);
                    return (
                      <div key={f.id} onClick={() => toggleFeature(f.id)} style={{
                        padding: "14px 16px", borderRadius: 12, border: `2px solid ${on ? "#6366f1" : "#1e293b"}`,
                        background: on ? "#1e1b4b" : "#0a0f1e", cursor: "pointer", transition: "all 0.15s",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${on ? "#6366f1" : "#334155"}`, background: on ? "#6366f1" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>
                            {on && "✓"}
                          </div>
                          <span style={{ fontWeight: 700, fontSize: 13, color: on ? "#a5b4fc" : "#94a3b8" }}>{f.label}</span>
                        </div>
                        <div style={{ fontSize: 11, color: "#475569", marginTop: 4, paddingLeft: 26 }}>{f.desc}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {error && (
                <div style={{ background: "#450a0a", border: "1px solid #7f1d1d", borderRadius: 10, padding: "12px 16px", color: "#fca5a5", marginBottom: 16, fontSize: 14 }}>
                  ❌ {error}
                </div>
              )}

              <button onClick={startAnalysis} disabled={!form.videoUrl || selectedFeatures.length === 0} style={{
                width: "100%", background: form.videoUrl ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "#1e293b",
                color: form.videoUrl ? "#fff" : "#475569", border: "none", padding: "16px", borderRadius: 12,
                fontWeight: 800, fontSize: 16, cursor: form.videoUrl ? "pointer" : "not-allowed",
                transition: "all 0.2s", letterSpacing: "0.02em",
              }}>
                🚀 Analyse starten
              </button>
              <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "#334155" }}>
                Unterstützte Formate: MP4, MOV, AVI, MKV, WebM · GCS-URIs bevorzugt
              </div>
            </div>
          )}

          {/* ═══ LOADING / PROGRESS ═══ */}
          {loading && (
            <div style={{ maxWidth: 500, margin: "80px auto", textAlign: "center" }}>
              <ProgressRing progress={progress} />
              <h2 style={{ fontWeight: 800, fontSize: 22, marginTop: 24, marginBottom: 8 }}>Video wird analysiert...</h2>
              <p style={{ color: "#64748b", fontSize: 14, marginBottom: 24 }}>Google Cloud Video Intelligence verarbeitet das Video.<br />Das kann je nach Länge 1–5 Minuten dauern.</p>
              <div style={{ background: "#0f172a", borderRadius: 10, padding: "12px 20px", border: "1px solid #1e293b", display: "inline-flex", gap: 8, alignItems: "center" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#6366f1", animation: "pulse 1.5s infinite" }} />
                <span style={{ fontSize: 13, color: "#94a3b8" }}>Features: {selectedFeatures.map(f => FEATURES.find(x => x.id === f)?.label).join(" · ")}</span>
              </div>
            </div>
          )}

          {/* ═══ RESULTS ═══ */}
          {view === "results" && r && r.status === "done" && (
            <div style={{ maxWidth: 900, margin: "0 auto" }}>
              {/* Header */}
              <div style={{ background: "linear-gradient(135deg,#1e1b4b,#0f172a)", borderRadius: 16, padding: "24px 28px", border: "1px solid #312e81", marginBottom: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
                  <div>
                    <h2 style={{ fontWeight: 900, fontSize: 22, marginBottom: 6 }}>{r.title}</h2>
                    <div style={{ fontSize: 13, color: "#64748b", marginBottom: 12 }}>🔗 {r.video_url}</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <Badge color="#22c55e">✅ Analyse abgeschlossen</Badge>
                      {r.duration_seconds > 0 && <Badge color="#6366f1">⏱ {r.duration_seconds.toFixed(1)}s</Badge>}
                      {r.result_shots?.length > 0 && <Badge color="#f59e0b">🎬 {r.result_shots.length} Szenen</Badge>}
                      {r.result_labels?.length > 0 && <Badge color="#8b5cf6">🏷️ {r.result_labels.length} Labels</Badge>}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", fontSize: 12, color: "#475569" }}>
                    <div>Gestartet: {new Date(r.processing_started).toLocaleTimeString("de-DE")}</div>
                    <div>Fertig: {r.processing_finished ? new Date(r.processing_finished).toLocaleTimeString("de-DE") : "–"}</div>
                  </div>
                </div>
                {r.summary && <div style={{ marginTop: 16, background: "#0f172a", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#94a3b8", border: "1px solid #1e293b" }}>{r.summary}</div>}
              </div>

              {/* Stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12, marginBottom: 24 }}>
                {[
                  ["🏷️", r.result_labels?.length || 0, "Labels"],
                  ["🎬", r.result_shots?.length || 0, "Szenen"],
                  ["📦", r.result_objects?.length || 0, "Objekte"],
                  ["🔤", r.result_text?.length || 0, "Texte"],
                  ["🎤", r.result_speech?.length || 0, "Sprach-Segs"],
                ].map(([icon, val, label]) => (
                  <div key={label} style={{ background: "#0f172a", borderRadius: 12, padding: "16px", border: "1px solid #1e293b", textAlign: "center" }}>
                    <div style={{ fontSize: 24 }}>{icon}</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: "#6366f1" }}>{val}</div>
                    <div style={{ fontSize: 11, color: "#475569" }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div style={{ background: "#0a0f1e", borderRadius: 12, padding: 4, border: "1px solid #1e293b", display: "inline-flex", gap: 2, marginBottom: 20 }}>
                {[
                  { id: "labels", label: "🏷️ Labels" },
                  { id: "shots", label: "🎬 Szenen" },
                  { id: "objects", label: "📦 Objekte" },
                  { id: "text", label: "🔤 Text" },
                  { id: "speech", label: "🎤 Sprache" },
                  { id: "explicit", label: "🔞 Safety" },
                ].map(t => <TabBtn key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</TabBtn>)}
              </div>

              {/* Tab: Labels */}
              {tab === "labels" && (
                <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b" }}>
                  <h3 style={{ fontWeight: 800, marginBottom: 20, color: "#a5b4fc" }}>Erkannte Labels & Themen</h3>
                  {(r.result_labels || []).length === 0 ? (
                    <div style={{ color: "#475569", textAlign: "center", padding: 40 }}>Keine Labels erkannt</div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {(r.result_labels || []).slice(0, 30).map((l, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 28, height: 28, borderRadius: 8, background: "#1e1b4b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#6366f1", fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                              <span style={{ fontWeight: 600, fontSize: 14 }}>{l.name}</span>
                              <span style={{ fontSize: 13, fontWeight: 700, color: l.confidence > 80 ? "#22c55e" : l.confidence > 50 ? "#f59e0b" : "#94a3b8" }}>{l.confidence}%</span>
                            </div>
                            <ConfidenceBar value={l.confidence} color={l.confidence > 80 ? "#22c55e" : l.confidence > 50 ? "#f59e0b" : "#6366f1"} />
                          </div>
                          {l.category && <Badge color="#475569">{l.category}</Badge>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Shots */}
              {tab === "shots" && (
                <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b" }}>
                  <h3 style={{ fontWeight: 800, marginBottom: 20, color: "#a5b4fc" }}>Szenen-Erkennung (Shot Changes)</h3>
                  {(r.result_shots || []).length === 0 ? (
                    <div style={{ color: "#475569", textAlign: "center", padding: 40 }}>Keine Szenen erkannt</div>
                  ) : (
                    <>
                      {/* Timeline visual */}
                      <div style={{ background: "#020617", borderRadius: 10, padding: "16px", marginBottom: 20, overflow: "hidden" }}>
                        <div style={{ fontSize: 11, color: "#475569", marginBottom: 10, fontWeight: 700 }}>TIMELINE</div>
                        <div style={{ display: "flex", height: 40, borderRadius: 8, overflow: "hidden", gap: 1 }}>
                          {(r.result_shots || []).map((s, i) => {
                            const pct = r.duration_seconds > 0 ? ((s.end - s.start) / r.duration_seconds) * 100 : (100 / r.result_shots.length);
                            const hue = (i * 37) % 360;
                            return (
                              <div key={i} style={{ flex: `0 0 ${pct}%`, background: `hsl(${hue},70%,40%)`, display: "flex", alignItems: "center", justifyContent: "center", minWidth: 2 }}>
                                {pct > 5 && <span style={{ fontSize: 10, color: "#fff", fontWeight: 700 }}>{i + 1}</span>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
                        {(r.result_shots || []).map((s, i) => {
                          const dur = s.end - s.start;
                          return (
                            <div key={i} style={{ background: "#020617", borderRadius: 10, padding: "12px 14px", border: "1px solid #1e293b" }}>
                              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                                <span style={{ fontWeight: 700, color: "#6366f1", fontSize: 13 }}>Szene {s.index}</span>
                                <Badge color="#475569">{dur.toFixed(1)}s</Badge>
                              </div>
                              <div style={{ fontSize: 12, color: "#64748b" }}>
                                {s.start.toFixed(2)}s → {s.end.toFixed(2)}s
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Tab: Objects */}
              {tab === "objects" && (
                <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b" }}>
                  <h3 style={{ fontWeight: 800, marginBottom: 20, color: "#a5b4fc" }}>Objekt-Tracking</h3>
                  {(r.result_objects || []).length === 0 ? (
                    <div style={{ color: "#475569", textAlign: "center", padding: 40 }}>Keine Objekte verfolgt</div>
                  ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
                      {(r.result_objects || []).map((obj, i) => (
                        <div key={i} style={{ background: "#020617", borderRadius: 10, padding: "14px 16px", border: "1px solid #1e293b" }}>
                          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>📦 {obj.name}</div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                            <span style={{ fontSize: 12, color: "#64748b" }}>Konfidenz</span>
                            <span style={{ fontWeight: 700, color: "#22c55e", fontSize: 13 }}>{obj.confidence}%</span>
                          </div>
                          <ConfidenceBar value={obj.confidence} color="#22c55e" />
                          <div style={{ marginTop: 8, fontSize: 11, color: "#475569" }}>{obj.count}× erkannt</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Text */}
              {tab === "text" && (
                <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b" }}>
                  <h3 style={{ fontWeight: 800, marginBottom: 20, color: "#a5b4fc" }}>Text-Erkennung (OCR)</h3>
                  {(r.result_text || []).length === 0 ? (
                    <div style={{ color: "#475569", textAlign: "center", padding: 40 }}>Kein Text erkannt</div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {(r.result_text || []).map((t, i) => (
                        <div key={i} style={{ background: "#020617", borderRadius: 10, padding: "12px 16px", border: "1px solid #1e293b", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                          <code style={{ fontFamily: "monospace", fontSize: 14, color: "#a5b4fc", flex: 1 }}>{t.text}</code>
                          {t.confidence > 0 && <Badge color="#6366f1">{t.confidence}%</Badge>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Speech */}
              {tab === "speech" && (
                <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b" }}>
                  <h3 style={{ fontWeight: 800, marginBottom: 20, color: "#a5b4fc" }}>Sprachtranskription</h3>
                  {(r.result_speech || []).length === 0 ? (
                    <div style={{ color: "#475569", textAlign: "center", padding: 40 }}>Keine Sprache erkannt oder Feature nicht aktiviert</div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      {(r.result_speech || []).map((s, i) => (
                        <div key={i} style={{ background: "#020617", borderRadius: 12, padding: "16px 18px", border: "1px solid #1e293b" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                            <span style={{ fontSize: 11, color: "#475569", fontWeight: 700 }}>SEGMENT {i + 1}</span>
                            {s.confidence > 0 && <Badge color="#22c55e">{s.confidence}%</Badge>}
                          </div>
                          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#e2e8f0" }}>"{s.transcript}"</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Explicit */}
              {tab === "explicit" && (
                <div style={{ background: "#0f172a", borderRadius: 16, padding: 24, border: "1px solid #1e293b" }}>
                  <h3 style={{ fontWeight: 800, marginBottom: 20, color: "#a5b4fc" }}>Content Safety</h3>
                  {!r.result_explicit ? (
                    <div style={{ color: "#475569", textAlign: "center", padding: 40 }}>Content-Filter nicht aktiviert</div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      <div style={{ background: "#020617", borderRadius: 12, padding: 20, border: "1px solid #1e293b", textAlign: "center" }}>
                        <div style={{ fontSize: 48, marginBottom: 12 }}>
                          {r.result_explicit.maxLikelihood === "VERY_UNLIKELY" || r.result_explicit.maxLikelihood === "UNLIKELY" ? "✅" : r.result_explicit.maxLikelihood === "POSSIBLE" ? "⚠️" : "🚫"}
                        </div>
                        <div style={{ fontWeight: 900, fontSize: 20, color: LIKELIHOOD_COLOR[r.result_explicit.maxLikelihood] || "#94a3b8" }}>
                          {r.result_explicit.maxLikelihood}
                        </div>
                        <div style={{ color: "#64748b", marginTop: 8, fontSize: 14 }}>Maximale Wahrscheinlichkeit für explizite Inhalte</div>
                        <div style={{ marginTop: 16, fontSize: 13, color: "#475569" }}>{r.result_explicit.frames} Frames analysiert</div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ═══ HISTORY VIEW ═══ */}
          {view === "history" && (
            <div style={{ maxWidth: 800, margin: "0 auto" }}>
              <h2 style={{ fontWeight: 900, fontSize: 24, marginBottom: 24 }}>📂 Analyse-Verlauf</h2>
              {analyses.length === 0 ? (
                <div style={{ textAlign: "center", padding: "80px 0", color: "#334155" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🎥</div>
                  <p>Noch keine Analysen. Starte deine erste!</p>
                  <button onClick={() => setView("new")} style={{ marginTop: 16, background: "#6366f1", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>
                    ＋ Erste Analyse starten
                  </button>
                </div>
              ) : (
                analyses.map(item => (
                  <div key={item.id} onClick={() => selectAndView(item)} style={{
                    background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14,
                    padding: "18px 22px", marginBottom: 12, cursor: "pointer", transition: "border-color 0.2s",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: 16 }}>{item.title}</span>
                      <span style={{ fontSize: 11, color: "#475569" }}>{new Date(item.created_date).toLocaleDateString("de-DE")}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "#475569", marginBottom: 10, fontFamily: "monospace" }}>{item.video_url}</div>
                    {item.summary && <div style={{ fontSize: 13, color: "#64748b" }}>{item.summary}</div>}
                    {item.status === "done" && (
                      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                        {item.result_labels?.length > 0 && <Badge color="#6366f1">🏷️ {item.result_labels.length} Labels</Badge>}
                        {item.result_shots?.length > 0 && <Badge color="#f59e0b">🎬 {item.result_shots.length} Szenen</Badge>}
                        {item.result_objects?.length > 0 && <Badge color="#22c55e">📦 {item.result_objects.length} Objekte</Badge>}
                        <button onClick={e => { e.stopPropagation(); setSelected(item); setTab("labels"); setView("results"); }} style={{ marginLeft: "auto", background: "#6366f1", color: "#fff", border: "none", padding: "4px 14px", borderRadius: 8, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
                          Ergebnisse →
                        </button>
                      </div>
                    )}
                    {item.status === "error" && (
                      <div style={{ marginTop: 8, color: "#ef4444", fontSize: 12 }}>❌ {item.error_message}</div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 3px; }
      `}</style>
    </div>
  );
}
