import { useState, useEffect } from "react";
import { Prospect, OutreachSequence, Template } from "@/api/entities";
import { Link } from "react-router-dom";

const STATUSES = ["Neu","Kontaktiert","Antwort erhalten","Demo geplant","Demo gemacht","Angebot gesendet","Verhandlung","Gewonnen","Verloren","Pause"];
const INDUSTRIES = ["Alle","Elektriker","SHK","Maler/Lackierer","Physiotherapie","Psychiatrie/Psychotherapie","Fotografie","Friseur","KFZ-Werkstatt","Gastronomie","Elektriker/SHK"];

export default function Prospects() {
  const [prospects, setProspects] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [sequences, setSequences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ priority: "Alle", industry: "Alle", status: "Alle" });
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProspect, setNewProspect] = useState({ company: "", contact_name: "", email: "", phone: "", industry: "", product_match: "", priority: "A", status: "Neu", notes: "" });

  useEffect(() => {
    loadData();
    // Check URL param
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (id) setSelected(id);
  }, []);

  async function loadData() {
    const [p, t, s] = await Promise.all([Prospect.list(), Template.list(), OutreachSequence.list()]);
    setProspects(p);
    setTemplates(t);
    setSequences(s);
    setLoading(false);
  }

  const filtered = prospects.filter(p => {
    if (filter.priority !== "Alle" && p.priority !== filter.priority) return false;
    if (filter.industry !== "Alle" && p.industry !== filter.industry) return false;
    if (filter.status !== "Alle" && p.status !== filter.status) return false;
    return true;
  }).sort((a, b) => {
    const order = { A: 0, B: 1, C: 2 };
    return (order[a.priority] || 2) - (order[b.priority] || 2);
  });

  const selectedProspect = prospects.find(p => p.id === selected);
  const prospectTemplates = selectedProspect
    ? templates.filter(t => {
        const product = selectedProspect.product_match?.split("+")[0].trim();
        return t.product === product || t.product === selectedProspect.product_match;
      })
    : [];

  async function updateStatus(id, status) {
    await Prospect.update(id, { status, last_contact_date: new Date().toISOString().split("T")[0] });
    // Auto-set next contact
    const nextDays = { "Kontaktiert": 3, "Antwort erhalten": 1, "Demo geplant": 1 };
    if (nextDays[status]) {
      const next = new Date();
      next.setDate(next.getDate() + nextDays[status]);
      await Prospect.update(id, { next_contact_date: next.toISOString().split("T")[0] });
    }
    loadData();
  }

  async function markSent(prospectId, templateId, channel) {
    await OutreachSequence.create({
      prospect_id: prospectId,
      channel: channel || "email",
      step_number: (sequences.filter(s => s.prospect_id === prospectId).length || 0) + 1,
      sent_at: new Date().toISOString(),
      reply_type: "pending",
      template_id: templateId,
    });
    // Auto-set follow-up reminders
    const step = sequences.filter(s => s.prospect_id === prospectId).length + 1;
    const followupDays = step === 1 ? 3 : step === 2 ? 7 : 0;
    if (followupDays > 0) {
      const next = new Date();
      next.setDate(next.getDate() + followupDays);
      await Prospect.update(prospectId, {
        status: "Kontaktiert",
        last_contact_date: new Date().toISOString().split("T")[0],
        next_contact_date: next.toISOString().split("T")[0],
      });
    }
    loadData();
  }

  async function addProspect() {
    await Prospect.create(newProspect);
    setShowAddModal(false);
    setNewProspect({ company: "", contact_name: "", email: "", phone: "", industry: "", product_match: "", priority: "A", status: "Neu", notes: "" });
    loadData();
  }

  function copyToClipboard(text, id) {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-orange-400 animate-pulse">Lade Prospects...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-white">←</Link>
          <h1 className="text-xl font-bold text-white">Prospects</h1>
          <span className="bg-orange-600 text-white text-xs px-2 py-1 rounded-full">{filtered.length}</span>
        </div>
        <button onClick={() => setShowAddModal(true)} className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
          + Prospect hinzufügen
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-3 flex gap-3 flex-wrap">
        {[
          { key: "priority", options: ["Alle", "A", "B", "C"] },
          { key: "status", options: ["Alle", ...STATUSES] },
          { key: "industry", options: INDUSTRIES },
        ].map(({ key, options }) => (
          <select
            key={key}
            value={filter[key]}
            onChange={e => setFilter(f => ({ ...f, [key]: e.target.value }))}
            className="bg-gray-800 border border-gray-700 text-gray-200 text-sm rounded-lg px-3 py-1.5"
          >
            {options.map(o => <option key={o}>{o}</option>)}
          </select>
        ))}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* List */}
        <div className={`${selected ? "w-1/2" : "w-full"} overflow-y-auto`}>
          {filtered.map(p => {
            const sentCount = sequences.filter(s => s.prospect_id === p.id).length;
            return (
              <div
                key={p.id}
                onClick={() => setSelected(selected === p.id ? null : p.id)}
                className={`p-4 border-b border-gray-800 cursor-pointer transition hover:bg-gray-900 ${selected === p.id ? "bg-gray-900 border-l-2 border-l-orange-500" : ""}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-bold ${p.priority === "A" ? "text-orange-400" : p.priority === "B" ? "text-yellow-400" : "text-gray-500"}`}>
                        {p.priority}
                      </span>
                      <span className="font-semibold text-white truncate">{p.company}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-xs text-gray-400">{p.industry}</span>
                      <span className="text-xs text-orange-300">{p.product_match?.split("+")[0].trim()}</span>
                      {sentCount > 0 && (
                        <span className="text-xs bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded">{sentCount} gesendet</span>
                      )}
                      {p.next_contact_date && (
                        <span className={`text-xs px-1.5 py-0.5 rounded ${p.next_contact_date <= new Date().toISOString().split("T")[0] ? "bg-orange-900 text-orange-300" : "bg-gray-800 text-gray-400"}`}>
                          📅 {p.next_contact_date}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
                    p.status === "Gewonnen" ? "bg-green-900 text-green-300" :
                    p.status === "Verloren" ? "bg-red-900 text-red-300" :
                    p.status === "Demo geplant" ? "bg-purple-900 text-purple-300" :
                    p.status === "Kontaktiert" ? "bg-blue-900 text-blue-300" :
                    "bg-gray-700 text-gray-300"
                  }`}>{p.status}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail Panel */}
        {selected && selectedProspect && (
          <div className="w-1/2 border-l border-gray-800 overflow-y-auto bg-gray-950">
            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedProspect.company}</h2>
                  <p className="text-gray-400 text-sm">{selectedProspect.industry} · {selectedProspect.contact_name}</p>
                </div>
                <span className={`text-lg font-bold ${selectedProspect.priority === "A" ? "text-orange-400" : "text-yellow-400"}`}>
                  Priorität {selectedProspect.priority}
                </span>
              </div>

              {/* Contact info */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {selectedProspect.phone && (
                  <a href={`tel:${selectedProspect.phone}`} className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 rounded-lg px-3 py-2 text-sm transition">
                    <span>📞</span> <span className="text-gray-300 truncate">{selectedProspect.phone}</span>
                  </a>
                )}
                {selectedProspect.email && (
                  <a href={`mailto:${selectedProspect.email}`} className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 rounded-lg px-3 py-2 text-sm transition">
                    <span>✉️</span> <span className="text-gray-300 truncate">{selectedProspect.email}</span>
                  </a>
                )}
                {selectedProspect.linkedin_url && (
                  <a href={selectedProspect.linkedin_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 rounded-lg px-3 py-2 text-sm transition">
                    <span>💼</span> <span className="text-gray-300">LinkedIn</span>
                  </a>
                )}
              </div>

              {/* Product match */}
              <div className="bg-orange-950 border border-orange-800 rounded-lg p-3 mb-4">
                <p className="text-xs text-orange-300 mb-1">Empfohlene Produkte</p>
                <p className="text-orange-100 font-semibold">{selectedProspect.product_match}</p>
              </div>

              {/* Status update */}
              <div className="mb-4">
                <p className="text-xs text-gray-400 mb-2">Status aktualisieren</p>
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map(s => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selectedProspect.id, s)}
                      className={`text-xs px-3 py-1.5 rounded-lg transition ${selectedProspect.status === s ? "bg-orange-600 text-white" : "bg-gray-800 hover:bg-gray-700 text-gray-300"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {selectedProspect.notes && (
                <div className="bg-gray-900 rounded-lg p-3 mb-4">
                  <p className="text-xs text-gray-400 mb-1">Notizen</p>
                  <p className="text-gray-300 text-sm">{selectedProspect.notes}</p>
                </div>
              )}

              {/* Templates — One-Click Copy */}
              <div>
                <p className="text-sm font-semibold text-white mb-3">📋 Vorlagen — 1-Click Kopieren</p>
                {prospectTemplates.length === 0 ? (
                  <p className="text-gray-500 text-sm">Keine passenden Vorlagen gefunden.</p>
                ) : (
                  <div className="space-y-3">
                    {prospectTemplates.map((t, i) => (
                      <div key={t.id} className="bg-gray-900 border border-gray-800 rounded-xl p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded">Step {t.step}</span>
                            <span className="text-xs text-orange-400">{t.product}</span>
                            <span className="text-xs text-gray-500">{t.channel}</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => copyToClipboard(t.subject ? `Betreff: ${t.subject}\n\n${t.body_de}` : t.body_de, `copy-${t.id}`)}
                              className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${copied === `copy-${t.id}` ? "bg-green-600 text-white" : "bg-orange-600 hover:bg-orange-500 text-white"}`}
                            >
                              {copied === `copy-${t.id}` ? "✓ Kopiert!" : "Kopieren"}
                            </button>
                            <button
                              onClick={() => markSent(selectedProspect.id, t.id, t.channel)}
                              className="text-xs px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-200 transition"
                            >
                              Gesendet ✓
                            </button>
                          </div>
                        </div>
                        {t.subject && (
                          <p className="text-xs text-gray-400 mb-1 font-medium">Betreff: {t.subject}</p>
                        )}
                        <p className="text-xs text-gray-300 whitespace-pre-line line-clamp-3">{t.body_de}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sequence history */}
              {sequences.filter(s => s.prospect_id === selectedProspect.id).length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white mb-2">📨 Verlauf</p>
                  <div className="space-y-2">
                    {sequences.filter(s => s.prospect_id === selectedProspect.id).map(s => (
                      <div key={s.id} className="flex items-center gap-3 bg-gray-900 rounded-lg px-3 py-2">
                        <span className="text-xs text-gray-500">Step {s.step_number}</span>
                        <span className="text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded">{s.channel}</span>
                        <span className="text-xs text-gray-400">{s.sent_at ? new Date(s.sent_at).toLocaleDateString("de-DE") : "—"}</span>
                        <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                          s.reply_type === "positive" ? "bg-green-900 text-green-300" :
                          s.reply_type === "negative" ? "bg-red-900 text-red-300" :
                          "bg-gray-700 text-gray-400"
                        }`}>{s.reply_type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add Prospect Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold text-white mb-4">Neuer Prospect</h3>
            <div className="space-y-3">
              {[
                { key: "company", label: "Firma *", type: "text" },
                { key: "contact_name", label: "Kontaktperson", type: "text" },
                { key: "email", label: "Email", type: "email" },
                { key: "phone", label: "Telefon", type: "text" },
                { key: "industry", label: "Branche", type: "text" },
                { key: "product_match", label: "Produkt (AiDLER)", type: "text" },
              ].map(f => (
                <input
                  key={f.key}
                  type={f.type}
                  placeholder={f.label}
                  value={newProspect[f.key]}
                  onChange={e => setNewProspect(n => ({ ...n, [f.key]: e.target.value }))}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500"
                />
              ))}
              <div className="flex gap-2">
                {["A","B","C"].map(p => (
                  <button key={p} onClick={() => setNewProspect(n => ({ ...n, priority: p }))}
                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${newProspect.priority === p ? "bg-orange-600 text-white" : "bg-gray-800 text-gray-400"}`}>
                    Priorität {p}
                  </button>
                ))}
              </div>
              <textarea
                placeholder="Notizen..."
                value={newProspect.notes}
                onChange={e => setNewProspect(n => ({ ...n, notes: e.target.value }))}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 h-20 resize-none"
              />
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 py-2 rounded-lg transition">
                Abbrechen
              </button>
              <button onClick={addProspect} className="flex-1 bg-orange-600 hover:bg-orange-500 text-white py-2 rounded-lg font-semibold transition">
                Hinzufügen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
