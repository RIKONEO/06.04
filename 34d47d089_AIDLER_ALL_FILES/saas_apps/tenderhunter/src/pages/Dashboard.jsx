import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Bell, Filter, Clock, ExternalLink, Star } from 'lucide-react'

const TENDERS = [
  { id: 1, title: 'Webentwicklung Stadtportal Kiel', buyer: 'Stadt Kiel', budget: '120.000€', deadline: '25. Apr 2026', source: 'DTVP', match: 94, category: 'IT', saved: true },
  { id: 2, title: 'KI-Schulung Bundesbehörde Berlin', buyer: 'Bundesministerium des Innern', budget: '45.000€', deadline: '18. Apr 2026', source: 'Bund', match: 91, category: 'Beratung', saved: false },
  { id: 3, title: 'IT-Sicherheitsberatung Kreis Schleswig', buyer: 'Kreis Schleswig-Flensburg', budget: '80.000€', deadline: '03. Mai 2026', source: 'Vergabe24', match: 87, category: 'IT', saved: false },
  { id: 4, title: 'Digitalisierung Gemeindeverwaltung Rendsburg', buyer: 'Stadt Rendsburg', budget: '35.000€', deadline: '30. Apr 2026', source: 'DTVP', match: 82, category: 'IT', saved: false },
  { id: 5, title: 'Software-Wartung Finanzamt Hamburg', buyer: 'Finanzbehörde Hamburg', budget: '220.000€', deadline: '15. Mai 2026', source: 'TED', match: 75, category: 'IT', saved: false },
]

export default function Dashboard() {
  const [filter, setFilter] = useState('all')
  const [tenders, setTenders] = useState(TENDERS)

  const toggleSave = (id) => setTenders(t => t.map(x => x.id === id ? { ...x, saved: !x.saved } : x))
  const filtered = filter === 'all' ? tenders : tenders.filter(t => t.category === filter)

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-sky-500 rounded-lg flex items-center justify-center">
            <Search size={14} className="text-white" />
          </div>
          <span className="font-bold">TenderHunter</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1.5 rounded-full">Letzter Scan: vor 12 Min.</span>
          <button className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 px-4 py-2 rounded-lg text-sm font-bold transition">
            <Bell size={14} /> Alerts einrichten
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Neue heute', value: '3', color: 'text-sky-400' },
            { label: 'Diese Woche', value: '12', color: 'text-white' },
            { label: 'Gespeichert', value: '1', color: 'text-yellow-400' },
            { label: 'Avg. Match', value: '86%', color: 'text-green-400' },
          ].map(k => (
            <div key={k.label} className="bg-slate-800 rounded-xl p-4">
              <div className="text-slate-400 text-xs mb-1">{k.label}</div>
              <div className={`text-2xl font-black ${k.color}`}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6">
          {['all','IT','Beratung','Bau','Marketing'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition ${filter===f ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
              {f === 'all' ? 'Alle' : f}
            </button>
          ))}
        </div>

        {/* Tender List */}
        <div className="space-y-3">
          {filtered.map(t => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800 border border-slate-700 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">{t.source}</span>
                    <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">{t.category}</span>
                  </div>
                  <h3 className="text-white font-bold">{t.title}</h3>
                  <div className="text-slate-400 text-sm mt-1">{t.buyer}</div>
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                    <span>💰 {t.budget}</span>
                    <span className={`flex items-center gap-1 ${new Date(t.deadline.split(' ').reverse().join('-')) < new Date(Date.now() + 7*24*60*60*1000) ? 'text-red-400' : ''}`}>
                      <Clock size={11} /> Frist: {t.deadline}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className={`text-sm font-black px-3 py-1.5 rounded-full ${t.match >= 90 ? 'bg-green-500/20 text-green-400' : t.match >= 80 ? 'bg-sky-500/20 text-sky-400' : 'bg-slate-700 text-slate-400'}`}>
                    {t.match}% Match
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => toggleSave(t.id)} className={`p-2 rounded-lg transition ${t.saved ? 'bg-yellow-500/20 text-yellow-400' : 'bg-slate-700 text-slate-400 hover:text-white'}`}>
                      <Star size={14} fill={t.saved ? 'currentColor' : 'none'} />
                    </button>
                    <button className="p-2 bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white rounded-lg transition">
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
