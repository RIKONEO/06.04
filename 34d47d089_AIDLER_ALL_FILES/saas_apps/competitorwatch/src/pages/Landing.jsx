import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, Bell, TrendingUp, Briefcase, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
            <Eye size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">CompetitorWatch</span>
        </div>
        <button onClick={() => nav('/dashboard')} className="text-slate-400 hover:text-white text-sm transition">Dashboard →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-rose-400" />
            <span className="text-rose-400 text-sm">Wöchentlicher Konkurrenz-Radar</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Was macht Ihre
            <br /><span className="text-rose-400">Konkurrenz</span>
            <br />gerade?
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            AI überwacht Websites, Preise, Stellenausschreibungen und Social Media Ihrer
            Konkurrenten — und sendet Ihnen jeden Montag einen strategischen Bericht.
          </p>
          <button onClick={() => nav('/dashboard')} className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Konkurrenten hinzufügen <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-24">
          {[
            { icon: Eye, title: 'Website-Änderungen', desc: 'Neue Seiten, veränderte Preise, neue Produkte' },
            { icon: TrendingUp, title: 'Preisbewegungen', desc: 'Preiserhöhungen & Aktionen sofort erkennen' },
            { icon: Briefcase, title: 'Stellenanzeigen', desc: 'Was rekrutieren sie? = strategische Signale' },
            { icon: Bell, title: 'Wöchentlicher Report', desc: 'Montags um 08:00 in Ihrem Postfach' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 text-left">
              <div className="w-9 h-9 bg-rose-500/20 rounded-lg flex items-center justify-center mb-3">
                <Icon size={16} className="text-rose-400" />
              </div>
              <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
              <p className="text-slate-400 text-xs">{desc}</p>
            </div>
          ))}
        </div>

        {/* Sample intel */}
        <div className="mt-16 bg-slate-800/60 border border-slate-700 rounded-2xl p-8 text-left">
          <div className="text-slate-400 text-xs mb-4 font-bold uppercase tracking-wide">Beispiel-Bericht vom Montag</div>
          <div className="space-y-3">
            {[
              { company: 'TechRival GmbH', signal: 'Preis für "Pro-Plan" um 15% erhöht (49€ → 57€)', type: '📈 Preis', color: 'text-green-400' },
              { company: 'DigitalCo', signal: '3 neue Stellenanzeigen für "AI Engineer" — expandieren in KI-Bereich', type: '💼 Hiring', color: 'text-yellow-400' },
              { company: 'Startup XY', signal: 'Neue Landingpage für Enterprise-Kunden aufgeschaltet', type: '🌐 Website', color: 'text-blue-400' },
              { company: 'TechRival GmbH', signal: 'Haben aktive Google Ads Kampagne für Keyword "CRM Software KMU"', type: '📣 Marketing', color: 'text-purple-400' },
            ].map(s => (
              <div key={s.signal} className="flex items-start gap-3 bg-slate-900/50 rounded-xl p-3">
                <span className={`text-xs font-bold shrink-0 mt-0.5 ${s.color}`}>{s.type}</span>
                <div>
                  <span className="text-white font-medium text-sm">{s.company}</span>
                  <span className="text-slate-400 text-sm"> — {s.signal}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Starter', price: '49€', period: '/Monat', features: ['Bis 5 Konkurrenten', 'Wöchentlicher Report', 'Preis-Monitoring', 'E-Mail Alerts'] },
            { name: 'Pro', price: '129€', period: '/Monat', features: ['Bis 20 Konkurrenten', 'Tägliche Updates', 'Hiring-Intelligence', 'Ad-Tracking', 'Slack-Integration'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-rose-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}</ul>
              <button onClick={() => nav('/dashboard')} className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-rose-600 hover:bg-rose-50' : 'bg-rose-500 text-white hover:bg-rose-600'}`}>Starten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
