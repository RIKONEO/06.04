import { useState, useEffect } from "react";
import { Prospect, OutreachSequence, Appointment } from "@/api/entities";
import { Link } from "react-router-dom";

export default function WeeklyReport() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    const [prospects, sequences, appointments] = await Promise.all([
      Prospect.list(), OutreachSequence.list(), Appointment.list()
    ]);

    const now = new Date();
    const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);

    const weekSequences = sequences.filter(s => s.sent_at && new Date(s.sent_at) >= weekAgo);
    const weekPositive = weekSequences.filter(s => s.reply_type === "positive");
    const weekNegative = weekSequences.filter(s => s.reply_type === "negative");
    const weekDemos = appointments.filter(a => a.scheduled_at && new Date(a.scheduled_at) >= weekAgo);
    const won = prospects.filter(p => p.status === "Gewonnen");
    const mrr = won.length * 99;

    // Pipeline breakdown
    const pipeline = {};
    prospects.forEach(p => { pipeline[p.status] = (pipeline[p.status] || 0) + 1; });

    // By product
    const byProduct = {};
    prospects.forEach(p => {
      const prod = p.product_match?.split("+")[0].trim() || "Unbekannt";
      byProduct[prod] = (byProduct[prod] || 0) + 1;
    });

    setData({
      totalProspects: prospects.length,
      sentThisWeek: weekSequences.length,
      positiveReplies: weekPositive.length,
      negativeReplies: weekNegative.length,
      demosThisWeek: weekDemos.length,
      wonTotal: won.length,
      mrrTotal: mrr,
      convRate: prospects.length > 0 ? Math.round((won.length / prospects.length) * 100) : 0,
      replyRate: weekSequences.length > 0 ? Math.round(((weekPositive.length + weekNegative.length) / weekSequences.length) * 100) : 0,
      pipeline,
      byProduct,
      topProspects: prospects.filter(p => p.priority === "A" && p.status !== "Gewonnen" && p.status !== "Verloren").slice(0, 5),
    });
    setLoading(false);
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-orange-400 animate-pulse">Erstelle Bericht...</div>
    </div>
  );

  const { totalProspects, sentThisWeek, positiveReplies, demosThisWeek, wonTotal, mrrTotal, convRate, replyRate, pipeline, byProduct, topProspects } = data;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-gray-400 hover:text-white">←</Link>
          <h1 className="text-xl font-bold text-white">Wochenbericht</h1>
          <span className="text-gray-400 text-sm">{new Date().toLocaleDateString("de-DE", {day:"2-digit",month:"long",year:"numeric"})}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6">
        {/* Headline KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Diese Woche gesendet", value: sentThisWeek, icon: "📨", color: "text-blue-400" },
            { label: "Positive Antworten", value: positiveReplies, icon: "✅", color: "text-green-400" },
            { label: "Demos diese Woche", value: demosThisWeek, icon: "🎬", color: "text-purple-400" },
            { label: "Reply Rate", value: `${replyRate}%`, icon: "📊", color: "text-orange-400" },
          ].map((k, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">{k.icon}</div>
              <div className={`text-3xl font-bold ${k.color}`}>{k.value}</div>
              <div className="text-xs text-gray-400 mt-1">{k.label}</div>
            </div>
          ))}
        </div>

        {/* MRR Progress */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-white">🎯 Ziel: 1.000.000 EUR / Jahr</h2>
            <span className="text-green-400 font-bold text-lg">{mrrTotal} EUR MRR</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-4 mb-2">
            <div className="bg-gradient-to-r from-orange-500 to-green-500 h-4 rounded-full transition-all"
              style={{width: `${Math.min((mrrTotal / 84000) * 100, 100)}%`}}></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>{wonTotal} Kunden × 99 EUR = {mrrTotal} EUR MRR</span>
            <span>Ziel: 84.000 EUR MRR ({Math.round((mrrTotal/84000)*100)}%)</span>
          </div>
          <div className="mt-3 bg-gray-800 rounded-lg p-3 text-sm text-gray-400">
            Noch <span className="text-orange-400 font-bold">{Math.max(0, 850 - wonTotal)} Kunden</span> bis zum Ziel ·{" "}
            Ø Deal-Wert 99 EUR/Monat · Jahresziel 1.000.000 EUR
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Pipeline Breakdown */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h2 className="font-bold text-white mb-4">Pipeline Status</h2>
            <div className="space-y-2">
              {Object.entries(pipeline).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{status}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-gray-800 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{width: `${(count / totalProspects) * 100}%`}}></div>
                    </div>
                    <span className="text-sm text-orange-400 font-bold w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* By Product */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h2 className="font-bold text-white mb-4">Nach Produkt</h2>
            <div className="space-y-2">
              {Object.entries(byProduct).sort((a,b) => b[1]-a[1]).map(([prod, count]) => (
                <div key={prod} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{prod}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-gray-800 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: `${(count / totalProspects) * 100}%`}}></div>
                    </div>
                    <span className="text-sm text-blue-400 font-bold w-6 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Prospects to Close */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h2 className="font-bold text-white mb-4">🔥 Top Prospects — jetzt abschließen</h2>
          <div className="space-y-3">
            {topProspects.map(p => (
              <div key={p.id} className="flex items-center gap-4 bg-gray-800 rounded-lg p-3">
                <span className="text-orange-400 font-bold text-lg">A</span>
                <div className="flex-1">
                  <p className="text-white font-semibold">{p.company}</p>
                  <p className="text-gray-400 text-xs">{p.product_match} · {p.status}</p>
                </div>
                {p.phone && (
                  <a href={`tel:${p.phone}`} className="text-green-400 text-xl hover:text-green-300">📞</a>
                )}
                {p.email && (
                  <a href={`mailto:${p.email}`} className="text-blue-400 text-xl hover:text-blue-300">✉️</a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
