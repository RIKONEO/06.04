import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, AlertTriangle, CheckCircle, Clock, Plus, RefreshCw } from 'lucide-react'

const DEMO_DEALS = [
  { id: 1, name: 'Müller GmbH', product: 'ERP-Lizenz', value: 18000, score: 87, status: 'hot', last_activity: 8, contact: 'T. Müller', stage: 'Angebot' },
  { id: 2, name: 'Schmidt AG', product: 'Jahresvertrag', value: 34000, score: 62, status: 'warm', last_activity: 22, contact: 'K. Schmidt', stage: 'Verhandlung' },
  { id: 3, name: 'Weber KG', product: 'Onboarding Paket', value: 5400, score: 91, status: 'hot', last_activity: 3, contact: 'M. Weber', stage: 'Abschluss' },
  { id: 4, name: 'Becker & Co', product: 'Testphase', value: 12000, score: 24, status: 'dead', last_activity: 47, contact: 'P. Becker', stage: 'Demo' },
  { id: 5, name: 'Hoffmann GmbH', product: 'Support-Paket', value: 8800, score: 73, status: 'warm', last_activity: 12, contact: 'S. Hoffmann', stage: 'Angebot' },
  { id: 6, name: 'Lange & Partner', product: 'Enterprise Lizenz', value: 55000, score: 45, status: 'warm', last_activity: 31, contact: 'R. Lange', stage: 'Erstgespräch' },
]

export default function Dashboard() {
  const [deals] = useState(DEMO_DEALS)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? deals : deals.filter(d => d.status === filter)
  const totalPipeline = deals.reduce((s, d) => s + d.value, 0)
  const expectedClose = deals.filter(d => d.score >= 70).reduce((s, d) => s + d.value, 0)

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-cyan-500 rounded-lg flex items-center justify-center">
            <TrendingUp size={14} className="text-white" />
          </div>
          <span className="font-bold text-white">DealScore AI</span>
        </div>
        <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg text-sm font-bold transition">
          <RefreshCw size={14} /> CRM Sync
        </button>
      </nav>

      <div className="max-w-6xl mx-auto px-8 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Pipeline Gesamt', value: `${(totalPipeline/1000).toFixed(0)}k€`, color: 'text-white' },
            { label: 'Erwarteter Abschluss', value: `${(expectedClose/1000).toFixed(0)}k€`, color: 'text-cyan-400' },
            { label: 'Hot Deals', value: deals.filter(d=>d.status==='hot').length, color: 'text-green-400' },
            { label: 'Tote Deals', value: deals.filter(d=>d.status==='dead').length, color: 'text-red-400' },
          ].map(k => (
            <div key={k.label} className="bg-slate-800 rounded-xl p-4">
              <div className="text-slate-400 text-xs mb-1">{k.label}</div>
              <div className={`text-2xl font-black ${k.color}`}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6">
          {['all','hot','warm','dead'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${filter===f ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
              {f === 'all' ? 'Alle' : f === 'hot' ? '🔥 Hot' : f === 'warm' ? '⚡ Warm' : '💀 Dead'}
            </button>
          ))}
        </div>

        {/* Deal List */}
        <div className="space-y-3">
          {filtered.map(d => (
            <motion.div key={d.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="text-white font-bold">{d.name}</span>
                  <span className="text-slate-500 text-sm">— {d.product}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    d.status==='hot' ? 'bg-green-500/20 text-green-400' :
                    d.status==='warm' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>{d.stage}</span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                  <span>💰 {d.value.toLocaleString('de')}€</span>
                  <span>👤 {d.contact}</span>
                  <span className={d.last_activity > 30 ? 'text-red-400' : d.last_activity > 14 ? 'text-yellow-400' : 'text-slate-400'}>
                    ⏱ {d.last_activity} Tage inaktiv
                  </span>
                </div>
              </div>
              {/* Score Gauge */}
              <div className="flex flex-col items-center ml-6">
                <div className={`text-3xl font-black ${d.score >= 70 ? 'text-green-400' : d.score >= 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {d.score}
                </div>
                <div className="text-slate-500 text-xs">AI Score</div>
                <div className="w-16 h-2 bg-slate-700 rounded-full mt-1">
                  <div className={`h-2 rounded-full ${d.score >= 70 ? 'bg-green-400' : d.score >= 40 ? 'bg-yellow-400' : 'bg-red-400'}`}
                    style={{ width: `${d.score}%` }} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Recommendation */}
        <div className="mt-8 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-cyan-400" />
            <span className="text-cyan-400 font-bold">AI Empfehlung für diese Woche</span>
          </div>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>🔥 <strong>Weber KG</strong> — Score 91. Sofort anrufen, Abschluss ist zum Greifen nah.</li>
            <li>⚠️ <strong>Becker & Co</strong> — 47 Tage ohne Aktivität. Letzte Chance: persönliches Meeting anbieten oder Deal schließen.</li>
            <li>📈 <strong>Lange & Partner</strong> — Großes Potenzial (55k€) aber Score nur 45. Bedarfsanalyse wiederholen.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
