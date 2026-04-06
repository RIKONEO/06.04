import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, TrendingDown, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react'

const STATUS = {
  zu_günstig: { label: 'Zu günstig', color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/30', icon: TrendingDown },
  ok: { label: 'Wettbewerbsfähig', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/30', icon: CheckCircle },
  zu_teuer: { label: 'Zu teuer', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30', icon: AlertTriangle },
}

export default function Report() {
  const navigate = useNavigate()
  const report = JSON.parse(localStorage.getItem('price_report') || 'null')

  if (!report) {
    navigate('/analyze')
    return null
  }

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('/analyze')} className="text-slate-400 hover:text-white transition">← Neue Analyse</button>
          <h1 className="text-2xl font-black text-white">Preisbericht</h1>
        </div>

        {/* Summary */}
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-6 mb-6">
          <p className="text-orange-200">{report.summary}</p>
        </div>

        {/* Products */}
        <div className="space-y-4 mb-6">
          {report.products?.map((p, i) => {
            const s = STATUS[p.status] || STATUS.ok
            const Icon = s.icon
            const diff = ((p.my_price - p.market_avg) / p.market_avg * 100).toFixed(1)
            return (
              <div key={i} className={`bg-slate-800 border rounded-xl p-5 ${s.bg}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-white font-bold">{p.name}</div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${s.color}`}>
                    <Icon size={14} /> {s.label}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center mb-4">
                  <div>
                    <div className="text-slate-400 text-xs mb-1">Dein Preis</div>
                    <div className="text-white font-black text-xl">{p.my_price}€</div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs mb-1">Markt Ø</div>
                    <div className="text-slate-300 font-bold text-xl">{p.market_avg}€</div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs mb-1">Abweichung</div>
                    <div className={`font-bold text-xl ${parseFloat(diff) > 0 ? 'text-red-400' : parseFloat(diff) < -5 ? 'text-blue-400' : 'text-green-400'}`}>
                      {diff > 0 ? '+' : ''}{diff}%
                    </div>
                  </div>
                </div>
                <div className="bg-slate-700/50 rounded-lg px-4 py-3 text-slate-300 text-sm">
                  💡 {p.recommendation}
                </div>
              </div>
            )
          })}
        </div>

        {/* Top tip */}
        <div className="bg-slate-800 border border-yellow-500/30 rounded-xl p-5 flex gap-3">
          <Lightbulb size={20} className="text-yellow-400 flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-yellow-400 font-bold text-sm mb-1">Top-Empfehlung</div>
            <div className="text-slate-300 text-sm">{report.top_tip}</div>
          </div>
        </div>

        <button onClick={() => navigate('/analyze')} className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition">
          Neue Analyse
        </button>
      </div>
    </div>
  )
}
