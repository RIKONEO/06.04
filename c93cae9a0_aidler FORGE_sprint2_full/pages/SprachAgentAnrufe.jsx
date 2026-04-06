import { useState, useEffect } from "react";
import { Anruf } from "@/api/entities";

const STATUS_COLOR = {
  Angenommen: "bg-green-500/20 text-green-400",
  Verpasst: "bg-red-500/20 text-red-400",
  Weitergeleitet: "bg-blue-500/20 text-blue-400",
};

const ERGEBNIS_COLOR = {
  "Termin vereinbart": "text-green-400",
  "Information gegeben": "text-blue-400",
  "Rückruf gewünscht": "text-amber-400",
  "Kein Interesse": "text-zinc-500",
  "Sonstiges": "text-zinc-400",
};

export default function SprachAgentAnrufe() {
  const [anrufe, setAnrufe] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const load = () => {
    Anruf.list().then(data => {
      setAnrufe(data.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
      setLoading(false);
    });
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === "all" ? anrufe : anrufe.filter(a => a.status === filter);

  const kpis = {
    total: anrufe.length,
    angenommen: anrufe.filter(a => a.status === "Angenommen").length,
    termine: anrufe.filter(a => a.ergebnis === "Termin vereinbart").length,
    verpasst: anrufe.filter(a => a.status === "Verpasst").length,
  };

  const formatDuration = (sec) => {
    if (!sec) return "—";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")} Min.`;
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-[system-ui]">
      <nav className="border-b border-zinc-800 px-4 py-3 sticky top-0 bg-[#09090b]/95 backdrop-blur z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xs font-bold">S</div>
            <a href="/SprachAgentLanding" className="font-bold">SprachAgent</a>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400 text-sm">Anruf-Log</span>
          </div>
          <div className="flex gap-3">
            <a href="/SprachAgentDemo" className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
              Demo starten
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Anrufe gesamt", value: kpis.total, color: "" },
            { label: "Angenommen", value: kpis.angenommen, color: "text-green-400" },
            { label: "Termine vereinbart", value: kpis.termine, color: "text-violet-400" },
            { label: "Verpasst", value: kpis.verpasst, color: "text-red-400" },
          ].map(k => (
            <div key={k.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <div className="text-xs text-zinc-500 mb-1">{k.label}</div>
              <div className={`text-3xl font-bold ${k.color}`}>{k.value}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mb-4 flex-wrap">
          {["all", "Angenommen", "Verpasst", "Weitergeleitet"].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs transition-all ${filter === s ? "bg-violet-600 text-white" : "bg-zinc-800 text-zinc-400 hover:text-white"}`}>
              {s === "all" ? "Alle" : s}
            </button>
          ))}
          <button onClick={load} className="ml-auto text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-700 px-3 py-1.5 rounded-lg">
            ↺ Aktualisieren
          </button>
        </div>

        <div className="flex gap-6">
          <div className={`${selected ? "hidden md:block md:w-1/2" : "w-full"} space-y-3`}>
            {loading ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center text-zinc-500">Lädt...</div>
            ) : filtered.length === 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center text-zinc-500">Keine Anrufe vorhanden</div>
            ) : (
              filtered.map(a => (
                <div key={a.id} onClick={() => setSelected(a)}
                  className={`bg-zinc-900 border rounded-xl p-4 cursor-pointer hover:border-violet-500/40 transition-all ${selected?.id === a.id ? "border-violet-500" : "border-zinc-800"}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`text-2xl ${a.status === "Verpasst" ? "opacity-50" : ""}`}>
                        {a.status === "Verpasst" ? "📵" : "📞"}
                      </div>
                      <div>
                        <div className="font-semibold">{a.anrufer_name || "Unbekannt"}</div>
                        <div className="text-sm text-zinc-400">{a.anrufer_telefon} · {new Date(a.created_date).toLocaleDateString("de-DE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[a.status]}`}>{a.status}</span>
                      {a.ergebnis && <span className={`text-xs ${ERGEBNIS_COLOR[a.ergebnis]}`}>{a.ergebnis}</span>}
                      {a.dauer_sekunden > 0 && <span className="text-xs text-zinc-600">{formatDuration(a.dauer_sekunden)}</span>}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div className="w-full md:w-1/2 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden sticky top-[61px] self-start max-h-[calc(100vh-80px)] overflow-y-auto">
              <div className="p-5 border-b border-zinc-800 flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-lg">{selected.anrufer_name || "Unbekannt"}</h3>
                  <div className="text-sm text-zinc-400">{selected.anrufer_telefon}</div>
                </div>
                <button onClick={() => setSelected(null)} className="text-zinc-400 text-xl">×</button>
              </div>
              <div className="p-5 border-b border-zinc-800 grid grid-cols-2 gap-4 text-sm">
                {[
                  { l: "Status", v: selected.status, color: STATUS_COLOR[selected.status] },
                  { l: "Ergebnis", v: selected.ergebnis, color: ERGEBNIS_COLOR[selected.ergebnis] },
                  { l: "Dauer", v: formatDuration(selected.dauer_sekunden) },
                  { l: "Termin", v: selected.termin_datum ? new Date(selected.termin_datum).toLocaleString("de-DE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—" },
                ].map(i => (
                  <div key={i.l}>
                    <div className="text-xs text-zinc-500">{i.l}</div>
                    <div className={`font-medium mt-0.5 ${i.color || "text-zinc-200"}`}>{i.v || "—"}</div>
                  </div>
                ))}
              </div>
              {selected.agent_antwort && (
                <div className="p-5 border-b border-zinc-800">
                  <div className="text-xs text-zinc-500 mb-2 uppercase tracking-wider">KI Zusammenfassung</div>
                  <div className="bg-violet-500/10 border border-violet-500/20 rounded-lg px-4 py-3 text-violet-300 text-sm">
                    {selected.agent_antwort}
                  </div>
                </div>
              )}
              {selected.transkript && (
                <div className="p-5">
                  <div className="text-xs text-zinc-500 mb-3 uppercase tracking-wider">Gesprächsprotokoll</div>
                  <div className="bg-zinc-800 rounded-xl p-4 text-xs font-mono text-zinc-300 leading-relaxed whitespace-pre-line max-h-64 overflow-y-auto">
                    {selected.transkript}
                  </div>
                </div>
              )}
              {selected.notizen && (
                <div className="px-5 pb-5">
                  <div className="text-xs text-zinc-500 mb-2">Notizen</div>
                  <div className="text-sm text-zinc-300 bg-zinc-800 rounded-lg p-3">{selected.notizen}</div>
                </div>
              )}
              {selected.status === "Verpasst" && (
                <div className="px-5 pb-5">
                  <a href={`tel:${selected.anrufer_telefon}`}
                    className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold text-center block transition-colors">
                    📞 Jetzt zurückrufen
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
