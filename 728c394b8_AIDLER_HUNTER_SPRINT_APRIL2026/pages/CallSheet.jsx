import { useState, useEffect } from "react";
import { Prospect } from "@/api/entities";
import { Link } from "react-router-dom";

const CALL_SCRIPT = (company) =>
  `Guten Tag, mein Name ist Rikardo Adler von AiDLER aus Flensburg.\nIch habe mir erlaubt, eine moderne Webseite für ${company} zu erstellen.\nHätten Sie 2 Minuten? Ich würde Ihnen einfach den Link schicken.`;

const OBJECTIONS = [
  {
    label: "Kein Interesse",
    emoji: "🚫",
    response: "Verstehe ich. Darf ich Ihnen den Link trotzdem schicken? Kostet nichts und Sie können selbst entscheiden.",
    color: "bg-red-900 border-red-700 hover:bg-red-800",
  },
  {
    label: "Schon eine Webseite",
    emoji: "🌐",
    response: "Super! Meine Version hat Online-Buchung und KI-Assistent drin — darf ich kurz zeigen? Nur 5 Minuten.",
    color: "bg-blue-900 border-blue-700 hover:bg-blue-800",
  },
  {
    label: "Keine Zeit jetzt",
    emoji: "⏰",
    response: "Kein Problem. Wann darf ich nochmal anrufen? Ich passe mich Ihrem Zeitplan an.",
    color: "bg-yellow-900 border-yellow-700 hover:bg-yellow-800",
  },
  {
    label: "Zu teuer",
    emoji: "💶",
    response: "Verstehe. Was wäre für Sie ein fairer Preis? Wir haben flexible Modelle ab 79 EUR/Monat.",
    color: "bg-purple-900 border-purple-700 hover:bg-purple-800",
  },
];

const OUTCOMES = ["Positiv ✅", "Callback 📅", "Demo gesendet 🚀", "Negativ ❌", "Nicht erreicht 📵"];

function cleanPhone(phone) {
  if (!phone || phone === "(Website)") return null;
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  if (cleaned.startsWith("+49")) return cleaned.replace("+", "");
  if (cleaned.startsWith("0")) return "49" + cleaned.slice(1);
  return null;
}

export default function CallSheet() {
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);
  const [shownObjection, setShownObjection] = useState(null);
  const [callNotes, setCallNotes] = useState({});
  const [saving, setSaving] = useState(null);
  const [scriptCopied, setScriptCopied] = useState(false);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const p = await Prospect.list();
    const sorted = p
      .filter(pr => pr.priority === "A")
      .sort((a, b) => (b.annual_value || 0) - (a.annual_value || 0));
    setProspects(sorted);
    setLoading(false);
  }

  async function saveOutcome(prospect, outcome, notes) {
    setSaving(prospect.id);
    const today = new Date().toISOString().split("T")[0];
    let nextDate = new Date();
    let newStatus = prospect.status;

    if (outcome.includes("Positiv")) { newStatus = "Antwort erhalten"; nextDate.setDate(nextDate.getDate() + 1); }
    else if (outcome.includes("Callback")) { newStatus = "Kontaktiert"; nextDate.setDate(nextDate.getDate() + 3); }
    else if (outcome.includes("Demo gesendet")) { newStatus = "Demo gesendet"; nextDate.setDate(nextDate.getDate() + 1); }
    else if (outcome.includes("Negativ")) { newStatus = "Verloren"; }
    else { nextDate.setDate(nextDate.getDate() + 2); }

    await Prospect.update(prospect.id, {
      status: newStatus,
      call_outcome: outcome,
      notes: notes || prospect.notes,
      last_contact_date: today,
      next_contact_date: nextDate.toISOString().split("T")[0],
    });
    setSaving(null);
    setActive(null);
    setShownObjection(null);
    loadData();
  }

  function copyScript(company) {
    navigator.clipboard.writeText(CALL_SCRIPT(company));
    setScriptCopied(true);
    setTimeout(() => setScriptCopied(false), 2000);
  }

  const statusColor = (s) => {
    if (s === "Gewonnen") return "text-green-400";
    if (s === "Verloren") return "text-red-400";
    if (s === "Demo gesendet") return "text-blue-400";
    if (s === "Antwort erhalten") return "text-yellow-400";
    if (s === "Kontaktiert") return "text-purple-400";
    return "text-gray-400";
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-orange-400 animate-pulse">Lade Call Sheet...</div>
    </div>
  );

  const activeProspect = prospects.find(p => p.id === active);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center gap-3">
        <Link to="/" className="text-gray-400 hover:text-white text-lg">←</Link>
        <span className="text-2xl">📞</span>
        <div>
          <h1 className="text-xl font-bold text-white">Call Sheet</h1>
          <p className="text-xs text-gray-400">Top {prospects.length} A-Priority Leads · Sortiert nach Jahreswert</p>
        </div>
        <div className="ml-auto text-sm text-gray-500">
          {prospects.filter(p => p.call_outcome).length} / {prospects.length} angerufen
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Lead list */}
        <div className={`${active ? "w-2/5" : "w-full max-w-3xl mx-auto"} overflow-y-auto`}>
          {prospects.map((p, i) => {
            const phone = cleanPhone(p.phone);
            const isActive = active === p.id;
            const called = !!p.call_outcome;

            return (
              <div
                key={p.id}
                onClick={() => setActive(isActive ? null : p.id)}
                className={`border-b border-gray-800 p-4 cursor-pointer transition hover:bg-gray-900 ${isActive ? "bg-gray-900 border-l-4 border-l-orange-500" : ""} ${called ? "opacity-60" : ""}`}
              >
                <div className="flex items-center gap-3">
                  {/* Rank badge */}
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${i < 3 ? "bg-orange-600 text-white" : "bg-gray-800 text-gray-400"}`}>
                    {i + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white truncate">{p.company}</span>
                      {p.annual_value && (
                        <span className="text-xs bg-green-900 text-green-300 px-2 py-0.5 rounded-full whitespace-nowrap">
                          {p.annual_value.toLocaleString("de-DE")}€/J
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs">
                      <span className="text-gray-400">{p.contact_name}</span>
                      {phone && <span className="text-gray-500">· {p.phone}</span>}
                      <span className={`ml-auto font-medium ${statusColor(p.status)}`}>{p.status}</span>
                    </div>
                    {p.call_outcome && (
                      <div className="text-xs text-gray-500 mt-0.5">
                        Ergebnis: <span className="text-gray-300">{p.call_outcome}</span>
                      </div>
                    )}
                  </div>

                  {/* Call button */}
                  {phone && (
                    <a
                      href={`tel:+${phone}`}
                      onClick={e => e.stopPropagation()}
                      className="flex-shrink-0 w-10 h-10 bg-green-700 hover:bg-green-600 rounded-full flex items-center justify-center text-lg transition"
                      title={`Anrufen: ${p.phone}`}
                    >
                      📞
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT: Active call panel */}
        {active && activeProspect && (
          <div className="w-3/5 border-l border-gray-800 overflow-y-auto bg-gray-950">
            <div className="p-5">
              {/* Company header */}
              <div className="bg-gradient-to-r from-orange-950 to-gray-900 border border-orange-800 rounded-xl p-4 mb-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{activeProspect.company}</h2>
                    <p className="text-orange-300 mt-0.5">{activeProspect.contact_name} · {activeProspect.industry}</p>
                    {activeProspect.phone && activeProspect.phone !== "(Website)" && (
                      <a href={`tel:${activeProspect.phone}`} className="inline-flex items-center gap-2 mt-2 text-green-400 hover:text-green-300 font-semibold text-lg">
                        📞 {activeProspect.phone}
                      </a>
                    )}
                  </div>
                  {activeProspect.annual_value && (
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-400">{activeProspect.annual_value.toLocaleString("de-DE")}€</div>
                      <div className="text-xs text-gray-500">Jahreswert</div>
                    </div>
                  )}
                </div>
                {activeProspect.demo_url && (
                  <div className="mt-3 flex items-center gap-2">
                    <a href={activeProspect.demo_url} target="_blank" rel="noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300 underline">
                      Demo ansehen: {activeProspect.demo_url}
                    </a>
                  </div>
                )}
              </div>

              {/* Call Script */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider">📋 Gesprächsskript</h3>
                  <button
                    onClick={() => copyScript(activeProspect.company)}
                    className={`text-xs px-3 py-1 rounded-lg transition ${scriptCopied ? "bg-green-600 text-white" : "bg-gray-800 hover:bg-gray-700 text-gray-300"}`}
                  >
                    {scriptCopied ? "✓ Kopiert!" : "Kopieren"}
                  </button>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-sm text-gray-200 leading-relaxed whitespace-pre-line">
                  {CALL_SCRIPT(activeProspect.company)}
                </div>
              </div>

              {/* Objection Handling */}
              <div className="mb-5">
                <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">⚡ Einwand-Antworten</h3>
                <div className="grid grid-cols-2 gap-2">
                  {OBJECTIONS.map((obj, i) => (
                    <div key={i}>
                      <button
                        onClick={() => setShownObjection(shownObjection === i ? null : i)}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-sm font-medium transition ${obj.color} text-white`}
                      >
                        {obj.emoji} {obj.label}
                      </button>
                      {shownObjection === i && (
                        <div className="mt-1 bg-gray-800 border border-gray-700 rounded-lg p-3 text-xs text-gray-200 italic">
                          „{obj.response}"
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="mb-5">
                <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-2">📝 Notizen</h3>
                <textarea
                  placeholder="Was hat er/sie gesagt? Nächste Schritte..."
                  value={callNotes[active] || ""}
                  onChange={e => setCallNotes(n => ({ ...n, [active]: e.target.value }))}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-white text-sm placeholder-gray-600 h-24 resize-none"
                />
              </div>

              {/* Outcome */}
              <div>
                <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3">✅ Gesprächsergebnis</h3>
                <div className="grid grid-cols-2 gap-2">
                  {OUTCOMES.map(outcome => (
                    <button
                      key={outcome}
                      onClick={() => saveOutcome(activeProspect, outcome, callNotes[active])}
                      disabled={saving === activeProspect.id}
                      className={`py-3 px-4 rounded-xl text-sm font-semibold transition ${
                        outcome.includes("Positiv") ? "bg-green-700 hover:bg-green-600 text-white" :
                        outcome.includes("Callback") ? "bg-yellow-700 hover:bg-yellow-600 text-white" :
                        outcome.includes("Demo") ? "bg-blue-700 hover:bg-blue-600 text-white" :
                        outcome.includes("Negativ") ? "bg-red-800 hover:bg-red-700 text-white" :
                        "bg-gray-700 hover:bg-gray-600 text-gray-200"
                      } ${saving === activeProspect.id ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      {saving === activeProspect.id ? "Speichere..." : outcome}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
