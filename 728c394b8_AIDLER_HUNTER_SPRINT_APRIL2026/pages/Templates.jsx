import { useState, useEffect } from "react";
import { Template } from "@/api/entities";
import { Link } from "react-router-dom";

const PRODUCTS = ["Alle","HandwerkPro","BewertungsKI","SprachAgent","TherapieBüro","AngebotGPT","FreelancerBüro","FotografenBüro","InhaltAI"];

export default function Templates() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Alle");
  const [copied, setCopied] = useState(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const t = await Template.list();
    setTemplates(t);
    setLoading(false);
  }

  const filtered = filter === "Alle" ? templates : templates.filter(t => t.product === filter);
  const grouped = filtered.reduce((acc, t) => {
    const key = t.product;
    if (!acc[key]) acc[key] = [];
    acc[key].push(t);
    return acc;
  }, {});

  function copyTemplate(t) {
    const text = t.subject ? `Betreff: ${t.subject}\n\n${t.body_de}` : t.body_de;
    navigator.clipboard.writeText(text);
    setCopied(t.id);
    setTimeout(() => setCopied(null), 2000);
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-orange-400 animate-pulse">Lade Templates...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-white">←</Link>
          <h1 className="text-xl font-bold text-white">Email Templates</h1>
          <span className="bg-orange-600 text-white text-xs px-2 py-1 rounded-full">{templates.length}</span>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-3 flex gap-2 flex-wrap">
        {PRODUCTS.map(p => (
          <button key={p} onClick={() => setFilter(p)}
            className={`text-xs px-3 py-1.5 rounded-full transition ${filter === p ? "bg-orange-600 text-white" : "bg-gray-800 hover:bg-gray-700 text-gray-300"}`}>
            {p}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6 space-y-8">
        {Object.entries(grouped).map(([product, temps]) => (
          <div key={product}>
            <h2 className="text-lg font-bold text-orange-400 mb-4">🎯 {product}</h2>
            <div className="space-y-3">
              {temps.sort((a,b) => a.step - b.step).map(t => (
                <div key={t.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                  <div
                    className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-800 transition"
                    onClick={() => setExpanded(expanded === t.id ? null : t.id)}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-bold px-2 py-1 rounded-lg ${
                        t.step === 1 ? "bg-blue-900 text-blue-300" :
                        t.step === 2 ? "bg-yellow-900 text-yellow-300" :
                        "bg-red-900 text-red-300"
                      }`}>
                        {t.step === 1 ? "Email 1" : t.step === 2 ? "Follow-up" : "Last Chance"}
                      </span>
                      <div>
                        <p className="text-white font-medium text-sm">{t.subject || "Kein Betreff"}</p>
                        <p className="text-gray-500 text-xs">{t.channel}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); copyTemplate(t); }}
                        className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${copied === t.id ? "bg-green-600 text-white" : "bg-orange-600 hover:bg-orange-500 text-white"}`}
                      >
                        {copied === t.id ? "✓ Kopiert!" : "Kopieren"}
                      </button>
                      <span className="text-gray-600">{expanded === t.id ? "▲" : "▼"}</span>
                    </div>
                  </div>
                  {expanded === t.id && (
                    <div className="px-4 pb-4 border-t border-gray-800">
                      {t.subject && (
                        <div className="mt-3 mb-2">
                          <span className="text-xs text-gray-400">Betreff: </span>
                          <span className="text-sm text-white font-medium">{t.subject}</span>
                        </div>
                      )}
                      <div className="bg-gray-950 rounded-lg p-3 mt-2">
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">{t.body_de}</pre>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
