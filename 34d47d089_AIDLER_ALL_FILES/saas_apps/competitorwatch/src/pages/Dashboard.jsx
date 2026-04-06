import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Plus, TrendingUp, Briefcase, Globe, Bell } from 'lucide-react'

const COMPETITORS = [
  { id: 1, name: 'TechRival GmbH', url: 'techrival.de', alerts: 4, last_change: '2 Tage', status: 'active' },
  { id: 2, name: 'DigitalCo AG', url: 'digitalco.com', alerts: 2, last_change: '5 Tage', status: 'active' },
  { id: 3, name: 'Startup XY', url: 'startupxy.io', alerts: 1, last_change: 'Heute', status: 'active' },
]

const INTEL = [
  { company: 'TechRival GmbH', type: 'price', icon: '📈', text: 'Pro-Plan Preis: 49€ → 57€ (+15%)', date: 'Heute', urgent: true },
  { company: 'DigitalCo AG', type: 'hiring', icon: '💼', text: '3 neue KI-Stellen ausgeschrieben (AI Engineer, ML Ops, Prompt Engineer)', date: 'Gestern', urgent: false },
  { company: 'Startup XY', type: 'web', icon: '🌐', text: 'Neue Enterprise-Landingpage live geschaltet', date: 'Vor 3 Tagen', urgent: false },
  { company: 'TechRival GmbH', type: 'ads', icon: '📣', text: 'Schalten Google Ads auf "CRM Software KMU"', date: 'Vor 4 Tagen', urgent: false },
  { company: 'DigitalCo AG', type: 'web', icon: '🌐', text: 'Pricing-Seite komplett überarbeitet — neues Paket "Starter 19€"', date: 'Vor 5 Tagen', urgent: false },
]

export default function Dashboard() {
  const [showAdd, setShowAdd] = useState(false)
  const [newUrl, setNewUrl] = useState('')

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-rose-500 rounded-lg flex items-center justify-center">
            <Eye size={14} className="text-white" />
          </div>
          <span className="font-bold">CompetitorWatch</span>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 px-4 py-2 rounded-lg text-sm font-bold transition">
          <Plus size={14} /> Konkurrent hinzufügen
        </button>
      </nav>

      {showAdd && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setShowAdd(false)}>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 w-96" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-lg mb-4">Konkurrent hinzufügen</h3>
            <input value={newUrl} onChange={e => setNewUrl(e.target.value)}
              placeholder="website.de" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white mb-4 focus:outline-none focus:border-rose-500" />
            <button onClick={() => setShowAdd(false)} className="w-full bg-rose-500 hover:bg-rose-600 py-3 rounded-xl font-bold transition">Hinzufügen & Scan starten</button>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Überwachte Konkurrenten', value: '3' },
            { label: 'Neue Signale diese Woche', value: '7', color: 'text-rose-400' },
            { label: 'Kritische Alerts', value: '1', color: 'text-red-400' },
          ].map(k => (
            <div key={k.label} className="bg-slate-800 rounded-xl p-4">
              <div className="text-slate-400 text-xs mb-1">{k.label}</div>
              <div className={`text-2xl font-black ${k.color || 'text-white'}`}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Competitors */}
        <h3 className="font-bold mb-3 text-sm text-slate-400 uppercase tracking-wide">Überwachte Konkurrenten</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {COMPETITORS.map(c => (
            <div key={c.id} className="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-bold text-sm">{c.name}</span>
                <span className={`w-2 h-2 rounded-full ${c.status==='active' ? 'bg-green-400' : 'bg-slate-500'}`} />
              </div>
              <div className="text-slate-400 text-xs mb-3">{c.url}</div>
              <div className="flex justify-between text-xs">
                <span className="text-rose-400 font-bold">{c.alerts} neue Signale</span>
                <span className="text-slate-500">letzte Änderung: {c.last_change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Intel Feed */}
        <h3 className="font-bold mb-3 text-sm text-slate-400 uppercase tracking-wide">Intelligence Feed</h3>
        <div className="space-y-3">
          {INTEL.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className={`bg-slate-800 border rounded-xl p-4 flex items-start gap-4 ${item.urgent ? 'border-red-500/30' : 'border-slate-700'}`}>
              <span className="text-xl shrink-0">{item.icon}</span>
              <div className="flex-1">
                <span className="text-white font-medium text-sm">{item.company}</span>
                <p className="text-slate-300 text-sm mt-0.5">{item.text}</p>
              </div>
              <div className="text-slate-500 text-xs shrink-0">{item.date}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
