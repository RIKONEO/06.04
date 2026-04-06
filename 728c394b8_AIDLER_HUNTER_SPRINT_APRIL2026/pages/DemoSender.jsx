import { useState, useEffect } from "react";
import { Prospect } from "@/api/entities";
import { Link } from "react-router-dom";

const KNOWN_DEMOS = {
  "Kleintierpraxis Weiche": "https://neo-app-2bc50c68.base44.app/kleintierpraxis_weiche/Home",
  "Physio Gartenstadt": "https://neo-app-2bc50c68.base44.app/physio_gartenstadt/Home",
  "Elite Aesthetik": "https://neo-app-2bc50c68.base44.app/elite_aesthetik/Home",
  "renailssance": "https://neo-app-2bc50c68.base44.app/renailssance/Home",
  "Physio Klink": "https://neo-app-2bc50c68.base44.app/physio_klink/Home",
};

const ANNUAL_VALUES = {
  "Kleintierpraxis Weiche": 2448,
  "Physio Gartenstadt": 1988,
  "Elite Aesthetik": 1768,
  "Physio Klink": 1800,
  "renailssance": 1328,
};

function buildWhatsAppMsg(prospect) {
  const firstName = prospect.contact_name?.split(" ")[0] || "Sie";
  const url = prospect.demo_url || KNOWN_DEMOS[prospect.company] || "";
  return encodeURIComponent(
    `Hallo ${firstName}, ich habe eine Webseite für ${prospect.company} gebaut. Schauen Sie mal rein: ${url} — Ich würde gerne kurz telefonieren. Wann passt es Ihnen? Gruß, Rikardo von AiDLER`
  );
}

function cleanPhone(phone) {
  if (!phone) return null;
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  if (cleaned.startsWith("+49")) return cleaned.replace("+", "");
  if (cleaned.startsWith("0")) return "49" + cleaned.slice(1);
  return null;
}

export default function DemoSender() {
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sent, setSent] = useState({});
  const [filter, setFilter] = useState("alle");
  const [sortBy, setSortBy] = useState("value");

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const p = await Prospect.list();
    // Merge KNOWN_DEMOS into prospects that don't have demo_url yet
    const enriched = p.map(pr => ({
      ...pr,
      demo_url: pr.demo_url || KNOWN_DEMOS[pr.company] || null,
      annual_value: pr.annual_value || ANNUAL_VALUES[pr.company] || null,
    }));
    setProspects(enriched);
    setLoading(false);
  }

  async function markDemoSent(prospect) {
    const now = new Date().toISOString();
    const next = new Date();
    next.setDate(next.getDate() + 1);
    await Prospect.update(prospect.id, {
      status: "Demo gesendet",
      demo_sent_at: now,
      last_contact_date: now.split("T")[0],
      next_contact_date: next.toISOString().split("T")[0],
    });
    setSent(s => ({ ...s, [prospect.id]: true }));
    loadData();
  }

  const filtered = prospects
    .filter(p => {
      if (filter === "mit_demo") return !!p.demo_url;
      if (filter === "gesendet") return p.status === "Demo gesendet";
      if (filter === "offen") return p.status !== "Demo gesendet" && p.status !== "Gewonnen" && p.status !== "Verloren";
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "value") return (b.annual_value || 0) - (a.annual_value || 0);
      if (sortBy === "priority") return (a.priority || "C").localeCompare(b.priority || "C");
      return a.company.localeCompare(b.company);
    });

  const sentCount = prospects.filter(p => p.status === "Demo gesendet").length;
  const withDemo = prospects.filter(p => !!p.demo_url).length;
  const totalValue = prospects.filter(p => p.status === "Demo gesendet")
    .reduce((s, p) => s + (p.annual_value || 0), 0);

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-orange-400 animate-pulse">Lade Demo Sender...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-white text-lg">←</Link>
          <span className="text-2xl">🚀</span>
          <div>
            <h1 className="text-xl font-bold text-white">Demo Sender</h1>
            <p className="text-xs text-gray-400">WhatsApp · 1-Click · Automatischer Status</p>
          </div>
        </div>
        <div className="flex gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-orange-400">{sentCount}</div>
            <div className="text-xs text-gray-500">gesendet</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-400">{withDemo}</div>
            <div className="text-xs text-gray-500">mit Demo</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">{totalValue.toLocaleString("de-DE")}€</div>
            <div className="text-xs text-gray-500">Pipeline/Jahr</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-3 flex items-center gap-3 flex-wrap">
        <div className="flex gap-2">
          {[
            { key: "alle", label: "Alle" },
            { key: "offen", label: "Offen" },
            { key: "mit_demo", label: "Mit Demo-URL" },
            { key: "gesendet", label: "✅ Gesendet" },
          ].map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className={`text-xs px-3 py-1.5 rounded-full transition ${filter === f.key ? "bg-orange-600 text-white" : "bg-gray-800 hover:bg-gray-700 text-gray-300"}`}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2 text-xs text-gray-500">
          Sortieren:
          {[["value","💰 Wert"],["priority","⭐ Priorität"],["name","A-Z"]].map(([k,l]) => (
            <button key={k} onClick={() => setSortBy(k)}
              className={`px-2 py-1 rounded transition ${sortBy === k ? "text-orange-400" : "hover:text-white"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-3">
        {filtered.map((p, i) => {
          const phone = cleanPhone(p.phone);
          const hasDemo = !!p.demo_url;
          const isGesendet = p.status === "Demo gesendet";
          const waMsg = buildWhatsAppMsg(p);
          const waUrl = phone ? `https://wa.me/${phone}?text=${waMsg}` : null;

          return (
            <div key={p.id} className={`bg-gray-900 border rounded-xl p-4 transition ${isGesendet ? "border-green-800 opacity-70" : "border-gray-800 hover:border-orange-700"}`}>
              <div className="flex items-start gap-4">
                {/* Rank */}
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-sm font-bold text-gray-400">
                  {i + 1}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-white">{p.company}</span>
                    <span className={`text-xs font-bold ${p.priority === "A" ? "text-orange-400" : "text-yellow-400"}`}>
                      [{p.priority}]
                    </span>
                    {p.annual_value && (
                      <span className="text-xs bg-green-900 text-green-300 px-2 py-0.5 rounded-full font-semibold">
                        {p.annual_value.toLocaleString("de-DE")}€/Jahr
                      </span>
                    )}
                    {isGesendet && (
                      <span className="text-xs bg-green-800 text-green-300 px-2 py-0.5 rounded-full">✅ Demo gesendet</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-400 flex-wrap">
                    <span>{p.contact_name}</span>
                    <span>·</span>
                    <span>{p.industry}</span>
                    {p.phone && p.phone !== "(Website)" && (
                      <>
                        <span>·</span>
                        <span className="text-gray-300">{p.phone}</span>
                      </>
                    )}
                    {p.demo_sent_at && (
                      <>
                        <span>·</span>
                        <span className="text-gray-500">gesendet: {new Date(p.demo_sent_at).toLocaleDateString("de-DE")}</span>
                      </>
                    )}
                  </div>
                  {hasDemo && (
                    <div className="mt-2 flex items-center gap-2">
                      <a href={p.demo_url} target="_blank" rel="noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300 underline truncate max-w-xs">
                        {p.demo_url}
                      </a>
                    </div>
                  )}
                  {/* WhatsApp preview message */}
                  {hasDemo && !isGesendet && (
                    <div className="mt-2 bg-gray-800 rounded-lg px-3 py-2 text-xs text-gray-300 italic border-l-2 border-green-700">
                      „Hallo {p.contact_name?.split(" ")[0] || "Sie"}, ich habe eine Webseite für {p.company} gebaut. Schauen Sie mal rein: {p.demo_url?.substring(0, 50)}... — Wann passt ein kurzes Telefonat?"
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  {hasDemo && waUrl && !isGesendet ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => markDemoSent(p)}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                    >
                      <span>💬</span> WhatsApp senden
                    </a>
                  ) : hasDemo && !waUrl && !isGesendet ? (
                    <button
                      onClick={() => markDemoSent(p)}
                      className="flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                    >
                      <span>✅</span> Als gesendet markieren
                    </button>
                  ) : isGesendet ? (
                    <span className="text-green-400 text-sm font-semibold px-4 py-2">✓ Erledigt</span>
                  ) : (
                    <span className="text-gray-600 text-xs px-4 py-2">Keine Demo-URL</span>
                  )}

                  {hasDemo && (
                    <a href={p.demo_url} target="_blank" rel="noreferrer"
                      className="text-center text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition">
                      Demo ansehen 👁️
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-3">📭</div>
            <p>Keine Prospects in dieser Ansicht</p>
          </div>
        )}
      </div>
    </div>
  );
}
