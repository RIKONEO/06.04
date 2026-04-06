import { useState, useEffect } from "react";
import { Lead, Interaction, Deal } from "@/api/entities";

const PRIORITY_STYLE = {
  A: "bg-red-500/20 text-red-400 border border-red-500/30",
  B: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  C: "bg-zinc-700 text-zinc-400",
};

const STATUS_STYLE = {
  Neu: "bg-blue-500/20 text-blue-400",
  Kontaktiert: "bg-purple-500/20 text-purple-400",
  Demo: "bg-amber-500/20 text-amber-400",
  Angebot: "bg-orange-500/20 text-orange-400",
  Gewonnen: "bg-green-500/20 text-green-400",
  Verloren: "bg-red-500/20 text-red-400",
  Pause: "bg-zinc-700 text-zinc-400",
};

const INDUSTRY_EMOJI = {
  Handwerk: "🔧", Gastronomie: "🍽️", Gesundheit: "🏥",
  Büro: "🏢", Automotive: "🚗", Handel: "🛒", Sonstiges: "📦"
};

const INTERACTION_ICON = {
  call: "📞", email: "✉️", whatsapp: "💬", meeting: "🤝", note: "📝"
};

const PIPELINE_STAGES = ["Neu", "Kontaktiert", "Demo", "Angebot", "Gewonnen", "Verloren"];

export default function CRMLite() {
  const [view, setView] = useState("list"); // list | pipeline | today
  const [leads, setLeads] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [deals, setDeals] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterIndustry, setFilterIndustry] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [showAddInteraction, setShowAddInteraction] = useState(false);
  const [showAddLead, setShowAddLead] = useState(false);
  const [newInteraction, setNewInteraction] = useState({ type: "call", notes: "", outcome: "neutral", next_action: "" });
  const [newLead, setNewLead] = useState({ company_name: "", contact_name: "", phone: "", email: "", city: "Flensburg", industry: "Handwerk", priority: "B", status: "Neu", deal_value_eur: 0 });
  const [saving, setSaving] = useState(false);

  const loadAll = async () => {
    const [l, i, d] = await Promise.all([Lead.list(), Interaction.list(), Deal.list()]);
    setLeads(l.sort((a, b) => {
      const p = { A: 0, B: 1, C: 2 };
      return (p[a.priority] || 2) - (p[b.priority] || 2);
    }));
    setInteractions(i.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
    setDeals(d);
  };

  useEffect(() => { loadAll(); }, []);

  const filteredLeads = leads.filter(l => {
    if (filterPriority !== "all" && l.priority !== filterPriority) return false;
    if (filterIndustry !== "all" && l.industry !== filterIndustry) return false;
    if (filterStatus !== "all" && l.status !== filterStatus) return false;
    if (searchText && !l.company_name?.toLowerCase().includes(searchText.toLowerCase()) &&
        !l.contact_name?.toLowerCase().includes(searchText.toLowerCase())) return false;
    return true;
  });

  const today = new Date().toISOString().split("T")[0];
  const todayLeads = leads.filter(l => l.next_follow_up_date === today);

  const kpis = {
    total: leads.length,
    active: leads.filter(l => !["Gewonnen", "Verloren"].includes(l.status)).length,
    thisWeek: interactions.filter(i => {
      const d = new Date(i.created_date);
      const now = new Date();
      const weekAgo = new Date(now - 7 * 24 * 3600 * 1000);
      return d > weekAgo;
    }).length,
    pipeline: leads.reduce((sum, l) => sum + (l.deal_value_eur || 0), 0),
    won: leads.filter(l => l.status === "Gewonnen").reduce((sum, l) => sum + (l.deal_value_eur || 0), 0),
  };

  const leadInteractions = selectedLead
    ? interactions.filter(i => i.lead_id === selectedLead.id)
    : [];

  const handleAddInteraction = async () => {
    if (!selectedLead || !newInteraction.notes) return;
    setSaving(true);
    await Interaction.create({
      ...newInteraction,
      lead_id: selectedLead.id,
      lead_name: selectedLead.company_name,
      date: new Date().toISOString(),
    });
    setSaving(false);
    setShowAddInteraction(false);
    setNewInteraction({ type: "call", notes: "", outcome: "neutral", next_action: "" });
    loadAll();
  };

  const handleUpdateStatus = async (leadId, status) => {
    await Lead.update(leadId, { status });
    if (selectedLead?.id === leadId) setSelectedLead({ ...selectedLead, status });
    loadAll();
  };

  const handleAddLead = async () => {
    if (!newLead.company_name) return;
    setSaving(true);
    await Lead.create(newLead);
    setSaving(false);
    setShowAddLead(false);
    setNewLead({ company_name: "", contact_name: "", phone: "", email: "", city: "Flensburg", industry: "Handwerk", priority: "B", status: "Neu", deal_value_eur: 0 });
    loadAll();
  };

  return (
    <div className="min-h-screen bg-gray-50 font-[system-ui]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[#16a34a] rounded-lg flex items-center justify-center text-white text-xs font-bold">A</div>
              <span className="font-bold text-gray-900">AiDLER CRM</span>
              <span className="text-gray-400 text-sm hidden md:block">— Flensburg Pipeline</span>
            </div>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              {[["list","📋 Lista"],["pipeline","📊 Pipeline"],["today","⏰ Heute"]].map(([v, l]) => (
                <button key={v} onClick={() => setView(v)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${view === v ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => setShowAddLead(true)}
            className="bg-[#16a34a] hover:bg-[#15803d] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
            + Lead hinzufügen
          </button>
        </div>
      </div>

      {/* KPI Bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-7xl mx-auto flex gap-6 overflow-x-auto">
          {[
            { label: "Aktive Leads", value: kpis.active, sub: `von ${kpis.total} gesamt` },
            { label: "Diese Woche kontaktiert", value: kpis.thisWeek, sub: "Interaktionen" },
            { label: "Pipeline (EUR)", value: kpis.pipeline.toLocaleString("de-DE") + " €", sub: "Gesamtwert" },
            { label: "Gewonnen", value: kpis.won.toLocaleString("de-DE") + " €", sub: "Abgeschlossen" },
            { label: "Heute fällig", value: todayLeads.length, sub: "Follow-ups", urgent: todayLeads.length > 0 },
          ].map(k => (
            <div key={k.label} className="shrink-0">
              <div className={`text-xl font-bold ${k.urgent ? "text-red-600" : "text-gray-900"}`}>{k.value}</div>
              <div className="text-xs text-gray-400">{k.label}</div>
              <div className="text-xs text-gray-300">{k.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* TODAY VIEW */}
        {view === "today" && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              ⏰ Heute zu erledigen — {new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}
            </h2>
            {todayLeads.length === 0 ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="text-3xl mb-2">✅</div>
                <div className="font-semibold text-green-800">Keine Follow-ups für heute!</div>
                <div className="text-green-600 text-sm mt-1">Sie sind auf dem neuesten Stand.</div>
              </div>
            ) : (
              <div className="space-y-3">
                {todayLeads.map(lead => (
                  <div key={lead.id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between hover:border-[#16a34a] transition-all cursor-pointer"
                    onClick={() => { setSelectedLead(lead); setView("list"); }}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{INDUSTRY_EMOJI[lead.industry]}</span>
                      <div>
                        <div className="font-semibold text-gray-900">{lead.company_name}</div>
                        <div className="text-sm text-gray-500">{lead.contact_name} · {lead.phone}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${STATUS_STYLE[lead.status]}`}>{lead.status}</span>
                      <span className={`text-xs px-2 py-1 rounded-full font-bold ${PRIORITY_STYLE[lead.priority]}`}>{lead.priority}</span>
                      <div className="flex gap-2">
                        <a href={`tel:${lead.phone}`} className="bg-[#16a34a] text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#15803d]" onClick={e => e.stopPropagation()}>
                          📞 Anrufen
                        </a>
                        <a href={`https://wa.me/${lead.phone?.replace(/[^0-9]/g,"")}`} target="_blank" rel="noopener" className="bg-[#25d366] text-white px-3 py-1.5 rounded-lg text-xs font-semibold" onClick={e => e.stopPropagation()}>
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PIPELINE VIEW */}
        {view === "pipeline" && (
          <div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
              {PIPELINE_STAGES.map(stage => {
                const stageLeads = leads.filter(l => l.status === stage);
                const value = stageLeads.reduce((sum, l) => sum + (l.deal_value_eur || 0), 0);
                return (
                  <div key={stage} className="bg-white border border-gray-200 rounded-xl p-3 text-center">
                    <div className={`text-xs px-2 py-0.5 rounded-full mb-2 inline-block ${STATUS_STYLE[stage]}`}>{stage}</div>
                    <div className="text-2xl font-bold text-gray-900">{stageLeads.length}</div>
                    <div className="text-xs text-gray-400">{value.toLocaleString("de-DE")} €</div>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
              {PIPELINE_STAGES.map(stage => (
                <div key={stage} className="space-y-2">
                  {leads.filter(l => l.status === stage).map(lead => (
                    <div key={lead.id} onClick={() => { setSelectedLead(lead); setView("list"); }}
                      className="bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-[#16a34a] transition-all">
                      <div className="font-medium text-sm text-gray-900 mb-1 leading-tight">{lead.company_name}</div>
                      <div className="text-xs text-gray-400">{INDUSTRY_EMOJI[lead.industry]} {lead.industry}</div>
                      {lead.deal_value_eur > 0 && (
                        <div className="text-xs font-semibold text-[#16a34a] mt-1">{lead.deal_value_eur.toLocaleString("de-DE")} €</div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LIST VIEW */}
        {view === "list" && (
          <div className="flex gap-6">
            {/* Left: Lead List */}
            <div className={`${selectedLead ? "hidden md:block md:w-1/2" : "w-full"}`}>
              {/* Filters */}
              <div className="flex flex-wrap gap-2 mb-4">
                <input type="text" value={searchText} onChange={e => setSearchText(e.target.value)}
                  placeholder="Suchen..."
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-[150px] focus:outline-none focus:border-[#16a34a]" />
                <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]">
                  <option value="all">Priorität: Alle</option>
                  <option value="A">Priorität A</option>
                  <option value="B">Priorität B</option>
                  <option value="C">Priorität C</option>
                </select>
                <select value={filterIndustry} onChange={e => setFilterIndustry(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]">
                  <option value="all">Branche: Alle</option>
                  {["Handwerk","Gastronomie","Gesundheit","Büro","Automotive","Handel","Sonstiges"].map(i => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]">
                  <option value="all">Status: Alle</option>
                  {PIPELINE_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="text-xs text-gray-400 mb-3">{filteredLeads.length} Leads gefunden</div>
              <div className="space-y-2">
                {filteredLeads.map(lead => (
                  <div key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className={`bg-white border rounded-xl p-4 cursor-pointer hover:border-[#16a34a] transition-all ${selectedLead?.id === lead.id ? "border-[#16a34a] shadow-sm" : "border-gray-200"}`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xl shrink-0">{INDUSTRY_EMOJI[lead.industry]}</span>
                        <div className="min-w-0">
                          <div className="font-semibold text-gray-900 truncate">{lead.company_name}</div>
                          <div className="text-xs text-gray-400 truncate">{lead.contact_name} · {lead.city}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {lead.next_follow_up_date === today && (
                          <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">Heute!</span>
                        )}
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${PRIORITY_STYLE[lead.priority]}`}>{lead.priority}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[lead.status]}`}>{lead.status}</span>
                        {lead.deal_value_eur > 0 && (
                          <span className="text-xs font-semibold text-[#16a34a] hidden md:block">{lead.deal_value_eur.toLocaleString("de-DE")} €</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Lead Detail Panel */}
            {selectedLead && (
              <div className="w-full md:w-1/2 bg-white border border-gray-200 rounded-xl overflow-hidden sticky top-[73px] self-start max-h-[calc(100vh-100px)] overflow-y-auto">
                <div className="p-5 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{INDUSTRY_EMOJI[selectedLead.industry]}</span>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{selectedLead.company_name}</h3>
                        <div className="text-sm text-gray-500">{selectedLead.contact_name} · {selectedLead.city}</div>
                      </div>
                    </div>
                    <button onClick={() => setSelectedLead(null)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="p-4 border-b border-gray-100">
                  <div className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Quick Actions</div>
                  <div className="flex flex-wrap gap-2">
                    <a href={`tel:${selectedLead.phone}`} className="bg-[#16a34a] text-white px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1">
                      📞 Anrufen
                    </a>
                    <a href={`https://wa.me/${selectedLead.phone?.replace(/[^0-9]/g,"")}`} target="_blank" rel="noopener"
                      className="bg-[#25d366] text-white px-3 py-2 rounded-lg text-xs font-semibold">
                      💬 WhatsApp
                    </a>
                    <a href={`mailto:${selectedLead.email}`} className="bg-blue-500 text-white px-3 py-2 rounded-lg text-xs font-semibold">
                      ✉️ E-Mail
                    </a>
                    <button onClick={() => setShowAddInteraction(true)} className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-gray-200">
                      + Notiz
                    </button>
                  </div>
                </div>

                {/* Lead Info */}
                <div className="p-4 border-b border-gray-100">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <div className="text-xs text-gray-400">Status</div>
                      <select value={selectedLead.status} onChange={e => handleUpdateStatus(selectedLead.id, e.target.value)}
                        className="mt-1 border border-gray-200 rounded-lg px-2 py-1 text-sm w-full focus:outline-none focus:border-[#16a34a]">
                        {PIPELINE_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Deal-Wert</div>
                      <div className="font-semibold text-[#16a34a] mt-1">{(selectedLead.deal_value_eur || 0).toLocaleString("de-DE")} €</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Telefon</div>
                      <div className="font-medium mt-1">{selectedLead.phone || "—"}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">E-Mail</div>
                      <div className="font-medium mt-1 truncate">{selectedLead.email || "—"}</div>
                    </div>
                    {selectedLead.next_follow_up_date && (
                      <div>
                        <div className="text-xs text-gray-400">Nächster Follow-up</div>
                        <div className={`font-medium mt-1 ${selectedLead.next_follow_up_date === today ? "text-red-600" : ""}`}>
                          {new Date(selectedLead.next_follow_up_date).toLocaleDateString("de-DE")}
                          {selectedLead.next_follow_up_date === today && " ⚠️"}
                        </div>
                      </div>
                    )}
                    {selectedLead.product_match && (
                      <div className="col-span-2">
                        <div className="text-xs text-gray-400">Passendes Produkt</div>
                        <div className="text-sm text-gray-700 mt-1">{selectedLead.product_match}</div>
                      </div>
                    )}
                    {selectedLead.notes && (
                      <div className="col-span-2">
                        <div className="text-xs text-gray-400">Notizen</div>
                        <div className="text-sm text-gray-700 mt-1 bg-gray-50 rounded-lg p-2">{selectedLead.notes}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs text-gray-400 uppercase tracking-wider">Verlauf ({leadInteractions.length})</div>
                    <button onClick={() => setShowAddInteraction(true)} className="text-xs text-[#16a34a] hover:text-[#15803d] font-semibold">
                      + Eintrag
                    </button>
                  </div>
                  {leadInteractions.length === 0 ? (
                    <div className="text-center py-6 text-gray-400 text-sm">Noch keine Einträge</div>
                  ) : (
                    <div className="space-y-3">
                      {leadInteractions.map(inter => (
                        <div key={inter.id} className="flex gap-3">
                          <span className="text-xl shrink-0 mt-0.5">{INTERACTION_ICON[inter.type]}</span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold text-gray-700 capitalize">{inter.type}</span>
                              <span className={`text-xs px-1.5 py-0.5 rounded ${
                                inter.outcome === "positiv" ? "bg-green-100 text-green-700" :
                                inter.outcome === "negativ" ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-600"
                              }`}>{inter.outcome}</span>
                              <span className="text-xs text-gray-400">{new Date(inter.created_date).toLocaleDateString("de-DE")}</span>
                            </div>
                            <p className="text-sm text-gray-700">{inter.notes}</p>
                            {inter.next_action && (
                              <div className="text-xs text-blue-600 mt-1">→ {inter.next_action}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Interaction Modal */}
      {showAddInteraction && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Interaktion hinzufügen</h3>
              <button onClick={() => setShowAddInteraction(false)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Typ</label>
                <div className="flex gap-2">
                  {["call","email","whatsapp","meeting","note"].map(t => (
                    <button key={t} onClick={() => setNewInteraction({...newInteraction, type: t})}
                      className={`flex-1 py-2 rounded-lg text-xs transition-all ${newInteraction.type === t ? "bg-[#16a34a] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                      {INTERACTION_ICON[t]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Notizen *</label>
                <textarea value={newInteraction.notes} onChange={e => setNewInteraction({...newInteraction, notes: e.target.value})}
                  placeholder="Was wurde besprochen?"
                  rows={3} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a] resize-none" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Ergebnis</label>
                <select value={newInteraction.outcome} onChange={e => setNewInteraction({...newInteraction, outcome: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]">
                  {["positiv","neutral","negativ","kein Kontakt"].map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Nächste Aktion</label>
                <input type="text" value={newInteraction.next_action} onChange={e => setNewInteraction({...newInteraction, next_action: e.target.value})}
                  placeholder="z.B. Angebot senden bis Freitag"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]" />
              </div>
              <button onClick={handleAddInteraction} disabled={!newInteraction.notes || saving}
                className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-40 text-white py-3 rounded-xl font-semibold transition-colors">
                {saving ? "Speichern..." : "Speichern"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {showAddLead && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Neuer Lead</h3>
              <button onClick={() => setShowAddLead(false)} className="text-gray-400 text-xl">×</button>
            </div>
            <div className="space-y-3">
              {[
                { key: "company_name", label: "Firmenname *", type: "text", placeholder: "Elektro Müller GmbH" },
                { key: "contact_name", label: "Ansprechpartner", type: "text", placeholder: "Thomas Müller" },
                { key: "phone", label: "Telefon", type: "tel", placeholder: "+49 461 12345" },
                { key: "email", label: "E-Mail", type: "email", placeholder: "info@firma.de" },
                { key: "city", label: "Stadt", type: "text", placeholder: "Flensburg" },
                { key: "deal_value_eur", label: "Deal-Wert (EUR)", type: "number", placeholder: "2500" },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs text-gray-500 mb-1 block">{f.label}</label>
                  <input type={f.type} value={newLead[f.key]} onChange={e => setNewLead({...newLead, [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value})}
                    placeholder={f.placeholder}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]" />
                </div>
              ))}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Branche</label>
                <select value={newLead.industry} onChange={e => setNewLead({...newLead, industry: e.target.value})}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]">
                  {["Handwerk","Gastronomie","Gesundheit","Büro","Automotive","Handel","Sonstiges"].map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">Priorität</label>
                  <select value={newLead.priority} onChange={e => setNewLead({...newLead, priority: e.target.value})}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]">
                    <option value="A">A – Hoch</option><option value="B">B – Mittel</option><option value="C">C – Niedrig</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-500 mb-1 block">Status</label>
                  <select value={newLead.status} onChange={e => setNewLead({...newLead, status: e.target.value})}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#16a34a]">
                    {PIPELINE_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={handleAddLead} disabled={!newLead.company_name || saving}
                className="w-full bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-40 text-white py-3 rounded-xl font-semibold transition-colors mt-2">
                {saving ? "Speichern..." : "Lead hinzufügen"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
