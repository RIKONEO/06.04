import { useState, useEffect } from "react";
import { Service, Package, Quote } from "@/api/entities";

const INDUSTRIES = [
  { id: "Handwerk", label: "Handwerk", emoji: "🔧", desc: "Elektriker, Klempner, Maler, Tischler" },
  { id: "Gastronomie", label: "Gastronomie", emoji: "🍽️", desc: "Restaurants, Cafés, Catering" },
  { id: "Gesundheit", label: "Gesundheit", emoji: "🏥", desc: "Physiotherapie, Praxen, Wellness" },
  { id: "Büro", label: "Büro & Verwaltung", emoji: "🏢", desc: "Kanzleien, Agenturen, Dienstleister" },
];

const STATUS_COLORS = {
  Neu: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  "In Arbeit": "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
  Gesendet: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  Gewonnen: "bg-green-500/20 text-green-400 border border-green-500/30",
  Verloren: "bg-red-500/20 text-red-400 border border-red-500/30",
};

export default function PricingCalculator() {
  const [view, setView] = useState("calculator"); // calculator | admin
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [filteredServices, setFilteredServices] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [clientInfo, setClientInfo] = useState({ name: "", email: "", company: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [adminFilter, setAdminFilter] = useState("all");

  useEffect(() => {
    Service.list().then(setServices);
    Package.list().then(setPackages);
  }, []);

  useEffect(() => {
    if (selectedIndustry) {
      const filtered = services.filter(
        (s) => s.category === selectedIndustry || s.category === "All"
      );
      setFilteredServices(filtered);
    }
  }, [selectedIndustry, services]);

  const loadQuotes = () => {
    Quote.list().then(setQuotes);
    setView("admin");
  };

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.find((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service]
    );
  };

  const getMultiplier = () => {
    if (!selectedPackage) return 1;
    return selectedPackage.multiplier || 1;
  };

  const subtotal = selectedServices.reduce((sum, s) => sum + (s.base_price_eur || 0), 0);
  const total = Math.round(subtotal * getMultiplier());
  const mwst = Math.round(total * 0.19);
  const totalBrutto = total + mwst;

  const handleSubmit = async () => {
    if (!clientInfo.name || !clientInfo.email) return;
    setSubmitting(true);
    await Quote.create({
      client_name: clientInfo.name,
      client_email: clientInfo.email,
      client_company: clientInfo.company,
      client_industry: selectedIndustry,
      selected_services: selectedServices.map((s) => ({
        id: s.id,
        name_de: s.name_de,
        base_price_eur: s.base_price_eur,
      })),
      package_name: selectedPackage?.name || "Starter",
      subtotal_eur: subtotal,
      total_eur: total,
      status: "Neu",
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  const updateQuoteStatus = async (id, status) => {
    await Quote.update(id, { status });
    loadQuotes();
  };

  if (view === "admin") {
    const filtered = adminFilter === "all" ? quotes : quotes.filter((q) => q.status === adminFilter);
    return (
      <div className="min-h-screen bg-[#09090b] text-white font-[system-ui]">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="text-[#22c55e] font-mono text-xs tracking-widest mb-1">AIDLER — ADMIN</div>
              <h1 className="text-2xl font-bold">Anfragen-Übersicht</h1>
            </div>
            <button onClick={() => setView("calculator")} className="text-sm text-zinc-400 hover:text-white border border-zinc-700 px-4 py-2 rounded-lg">
              ← Zum Kalkulator
            </button>
          </div>
          <div className="flex gap-2 mb-6 flex-wrap">
            {["all", "Neu", "In Arbeit", "Gesendet", "Gewonnen", "Verloren"].map((s) => (
              <button
                key={s}
                onClick={() => setAdminFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${adminFilter === s ? "bg-[#16a34a] text-white" : "bg-zinc-800 text-zinc-400 hover:text-white"}`}
              >
                {s === "all" ? "Alle" : s} {s !== "all" && `(${quotes.filter((q) => q.status === s).length})`}
              </button>
            ))}
          </div>
          <div className="grid gap-4">
            {filtered.length === 0 && (
              <div className="text-center py-16 text-zinc-500">Noch keine Anfragen vorhanden.</div>
            )}
            {filtered.map((q) => (
              <div key={q.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-semibold text-lg">{q.client_name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${STATUS_COLORS[q.status]}`}>{q.status}</span>
                    </div>
                    <div className="text-zinc-400 text-sm">{q.client_email} {q.client_company && `· ${q.client_company}`}</div>
                    <div className="text-zinc-500 text-xs mt-1">{q.client_industry} · Paket: {q.package_name}</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(q.selected_services || []).map((s, i) => (
                        <span key={i} className="bg-zinc-800 text-zinc-300 text-xs px-2 py-1 rounded">{s.name_de}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl font-mono font-bold text-[#22c55e]">{(q.total_eur || 0).toLocaleString("de-DE")} €</div>
                    <div className="text-xs text-zinc-500 mt-1">netto</div>
                    <div className="mt-3 flex gap-2 flex-wrap justify-end">
                      {["Neu", "In Arbeit", "Gesendet", "Gewonnen", "Verloren"].map((s) => (
                        <button
                          key={s}
                          onClick={() => updateQuoteStatus(q.id, s)}
                          className={`text-xs px-2 py-1 rounded transition-all ${q.status === s ? "bg-[#16a34a] text-white" : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Neu", "In Arbeit", "Gewonnen", "Verloren"].map((s) => {
              const count = quotes.filter((q) => q.status === s).length;
              const value = quotes.filter((q) => q.status === s).reduce((sum, q) => sum + (q.total_eur || 0), 0);
              return (
                <div key={s} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                  <div className="text-zinc-400 text-xs mb-1">{s}</div>
                  <div className="text-xl font-bold font-mono">{count}</div>
                  <div className="text-[#22c55e] text-sm font-mono">{value.toLocaleString("de-DE")} €</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-white px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-2xl font-bold mb-3">Anfrage erhalten!</h2>
          <p className="text-zinc-400 mb-2">Vielen Dank, <strong>{clientInfo.name}</strong>.</p>
          <p className="text-zinc-400 mb-8">Wir melden uns innerhalb von 24 Stunden mit Ihrem individuellen Angebot.</p>
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 text-left mb-6">
            <div className="text-xs text-zinc-500 mb-3 font-mono">IHRE ANFRAGE — ZUSAMMENFASSUNG</div>
            <div className="space-y-2">
              {selectedServices.map((s) => (
                <div key={s.id} className="flex justify-between text-sm">
                  <span className="text-zinc-300">{s.name_de}</span>
                  <span className="font-mono text-zinc-400">{s.base_price_eur?.toLocaleString("de-DE")} €</span>
                </div>
              ))}
              <div className="border-t border-zinc-800 pt-2 mt-2">
                <div className="flex justify-between font-bold">
                  <span>Gesamt (netto)</span>
                  <span className="font-mono text-[#22c55e]">{total.toLocaleString("de-DE")} €</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setSubmitted(false); setStep(1); setSelectedServices([]); setSelectedPackage(null); setClientInfo({name:"",email:"",company:""}); }}
              className="bg-[#16a34a] hover:bg-[#15803d] text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Neue Anfrage
            </button>
            <button onClick={loadQuotes} className="border border-zinc-700 text-zinc-300 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Admin
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-[system-ui]">
      {/* Header */}
      <div className="border-b border-zinc-800 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#16a34a] rounded-lg flex items-center justify-center font-bold text-sm">A</div>
            <div>
              <div className="font-bold text-sm">AiDLER</div>
              <div className="text-xs text-zinc-500">Preiskalkulator</div>
            </div>
          </div>
          <button onClick={loadQuotes} className="text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-800 px-3 py-1.5 rounded-lg transition-colors">
            Admin →
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Steps indicator */}
        <div className="flex items-center gap-2 mb-10 justify-center">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${step >= s ? "bg-[#16a34a] text-white" : "bg-zinc-800 text-zinc-500"}`}>{s}</div>
              {s < 4 && <div className={`w-12 h-px transition-all ${step > s ? "bg-[#16a34a]" : "bg-zinc-800"}`} />}
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-8 mb-8 text-xs text-zinc-500">
          {["Branche", "Leistungen", "Paket", "Anfrage"].map((l, i) => (
            <span key={l} className={step === i + 1 ? "text-[#22c55e] font-semibold" : ""}>{l}</span>
          ))}
        </div>

        {/* STEP 1 — Branche */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-2 text-center">Was ist Ihre Branche?</h2>
            <p className="text-zinc-400 text-center mb-8">Wir zeigen Ihnen die passenden Lösungen für Ihr Unternehmen.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => { setSelectedIndustry(ind.id); setStep(2); }}
                  className="bg-zinc-900 border border-zinc-800 hover:border-[#16a34a] rounded-xl p-6 text-left transition-all group"
                >
                  <div className="text-3xl mb-3">{ind.emoji}</div>
                  <div className="font-semibold text-lg group-hover:text-[#22c55e] transition-colors">{ind.label}</div>
                  <div className="text-zinc-500 text-sm mt-1">{ind.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 — Leistungen */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-2 text-center">Leistungen auswählen</h2>
            <p className="text-zinc-400 text-center mb-8">Wählen Sie die Leistungen, die Sie interessieren. Mehrfachauswahl möglich.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {filteredServices.map((s) => {
                const isSelected = selectedServices.find((sel) => sel.id === s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => toggleService(s)}
                    className={`border rounded-xl p-4 text-left transition-all ${isSelected ? "border-[#16a34a] bg-[#16a34a]/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className={`font-semibold text-sm ${isSelected ? "text-[#22c55e]" : "text-white"}`}>{s.name_de}</div>
                        <div className="text-zinc-500 text-xs mt-1">{s.description_de}</div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-mono font-bold text-sm">{(s.base_price_eur || 0).toLocaleString("de-DE")} €</div>
                        <div className={`w-5 h-5 rounded-full border-2 mt-2 ml-auto flex items-center justify-center ${isSelected ? "bg-[#16a34a] border-[#16a34a]" : "border-zinc-600"}`}>
                          {isSelected && <span className="text-xs">✓</span>}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            {selectedServices.length > 0 && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 text-sm">{selectedServices.length} Leistung(en) ausgewählt</span>
                  <span className="font-mono font-bold text-[#22c55e]">∑ {subtotal.toLocaleString("de-DE")} €</span>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="border border-zinc-700 text-zinc-300 px-5 py-2.5 rounded-lg">← Zurück</button>
              <button onClick={() => setStep(3)} disabled={selectedServices.length === 0} className="flex-1 bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg font-semibold transition-colors">
                Weiter ({selectedServices.length} ausgewählt) →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 — Paket */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold mb-2 text-center">Paket wählen</h2>
            <p className="text-zinc-400 text-center mb-8">Wählen Sie das passende Service-Level für Ihr Projekt.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {packages.map((pkg) => {
                const pkgTotal = Math.round(subtotal * (pkg.multiplier || 1));
                const isSelected = selectedPackage?.id === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`border rounded-xl p-5 text-left transition-all relative ${isSelected ? "border-[#16a34a] bg-[#16a34a]/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"} ${pkg.name === "Growth" ? "ring-1 ring-[#16a34a]/30" : ""}`}
                  >
                    {pkg.name === "Growth" && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#16a34a] text-white text-xs px-3 py-1 rounded-full font-mono">EMPFOHLEN</div>
                    )}
                    <div className={`font-bold text-lg mb-1 ${isSelected ? "text-[#22c55e]" : ""}`}>{pkg.name}</div>
                    <div className="text-zinc-400 text-xs mb-4">{pkg.description_de}</div>
                    <div className="font-mono font-bold text-2xl mb-1">{pkgTotal.toLocaleString("de-DE")} €</div>
                    <div className="text-zinc-500 text-xs mb-4">netto (×{pkg.multiplier})</div>
                    <ul className="space-y-1.5">
                      {(pkg.features_list || []).map((f, i) => (
                        <li key={i} className="text-xs text-zinc-400 flex items-center gap-2">
                          <span className="text-[#22c55e]">✓</span>{f}
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="border border-zinc-700 text-zinc-300 px-5 py-2.5 rounded-lg">← Zurück</button>
              <button onClick={() => setStep(4)} disabled={!selectedPackage} className="flex-1 bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg font-semibold transition-colors">
                Weiter →
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 — Kontaktformular */}
        {step === 4 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-center">Ihre Anfrage absenden</h2>
            <p className="text-zinc-400 text-center mb-8">Wir erstellen Ihr persönliches Angebot innerhalb von 24 Stunden.</p>
            
            {/* Summary */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
              <div className="text-xs text-zinc-500 font-mono mb-3">ZUSAMMENFASSUNG</div>
              {selectedServices.map((s) => (
                <div key={s.id} className="flex justify-between text-sm py-1.5 border-b border-zinc-800/50 last:border-0">
                  <span className="text-zinc-300">{s.name_de}</span>
                  <span className="font-mono text-zinc-400">{s.base_price_eur?.toLocaleString("de-DE")} €</span>
                </div>
              ))}
              <div className="mt-3 pt-3 border-t border-zinc-700 space-y-1">
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>Zwischensumme</span>
                  <span className="font-mono">{subtotal.toLocaleString("de-DE")} €</span>
                </div>
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>Paket: {selectedPackage?.name} (×{selectedPackage?.multiplier})</span>
                  <span className="font-mono">+ {(total - subtotal).toLocaleString("de-DE")} €</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2">
                  <span>Gesamt netto</span>
                  <span className="font-mono text-[#22c55e]">{total.toLocaleString("de-DE")} €</span>
                </div>
                <div className="flex justify-between text-sm text-zinc-500">
                  <span>zzgl. 19% MwSt.</span>
                  <span className="font-mono">{mwst.toLocaleString("de-DE")} €</span>
                </div>
                <div className="flex justify-between text-sm text-zinc-400 font-semibold">
                  <span>Gesamt brutto</span>
                  <span className="font-mono">{totalBrutto.toLocaleString("de-DE")} €</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">Ihr Name *</label>
                <input
                  type="text"
                  value={clientInfo.name}
                  onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                  placeholder="Max Mustermann"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#16a34a] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">E-Mail-Adresse *</label>
                <input
                  type="email"
                  value={clientInfo.email}
                  onChange={(e) => setClientInfo({ ...clientInfo, email: e.target.value })}
                  placeholder="max@firma.de"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#16a34a] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">Firmenname (optional)</label>
                <input
                  type="text"
                  value={clientInfo.company}
                  onChange={(e) => setClientInfo({ ...clientInfo, company: e.target.value })}
                  placeholder="Mustermann GmbH"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#16a34a] transition-colors"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(3)} className="border border-zinc-700 text-zinc-300 px-5 py-3 rounded-lg">← Zurück</button>
              <button
                onClick={handleSubmit}
                disabled={!clientInfo.name || !clientInfo.email || submitting}
                className="flex-1 bg-[#16a34a] hover:bg-[#15803d] disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-3 rounded-lg font-semibold transition-colors"
              >
                {submitting ? "Wird gesendet..." : "Kostenloses Angebot anfragen →"}
              </button>
            </div>
            <p className="text-center text-xs text-zinc-600 mt-4">Kein Spam. Keine Verpflichtung. Antwort innerhalb von 24 Stunden.</p>
          </div>
        )}
      </div>
    </div>
  );
}
