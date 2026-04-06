import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mic, Users, Clock, Euro, ChevronRight, Zap, BarChart2 } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-500 rounded-lg flex items-center justify-center">
            <Mic size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">MeetingROI</span>
        </div>
        <button onClick={() => nav('/analyze')} className="text-slate-400 hover:text-white text-sm transition">Analyse starten →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-violet-400" />
            <span className="text-violet-400 text-sm">Kostet Ihr Meeting mehr als es bringt?</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Jedes Meeting hat
            <br /><span className="text-violet-400">einen Preis.</span>
            <br />Kennen Sie Ihren?
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            MeetingROI nimmt Ihre Meetings auf, analysiert wer was beigetragen hat,
            zeigt den Kostenpreis in € — und liefert automatisch Action Items.
          </p>
          <button onClick={() => nav('/analyze')} className="bg-violet-500 hover:bg-violet-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Meeting analysieren <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-24">
          {[
            { icon: Mic, title: 'Aufnahme', desc: 'Browser-Aufnahme oder Datei-Upload' },
            { icon: Users, title: 'Speaker-Analyse', desc: 'Wer sprach wie lange & wie viel' },
            { icon: Euro, title: 'Kostenrechner', desc: 'Echte € basierend auf Stundensätzen' },
            { icon: BarChart2, title: 'Action Items', desc: 'AI extrahiert Aufgaben & Deadlines' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 text-left">
              <div className="w-9 h-9 bg-violet-500/20 rounded-lg flex items-center justify-center mb-3">
                <Icon size={18} className="text-violet-400" />
              </div>
              <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
              <p className="text-slate-400 text-xs">{desc}</p>
            </div>
          ))}
        </div>

        {/* Demo stat */}
        <div className="mt-16 bg-slate-800/60 border border-slate-700 rounded-2xl p-8">
          <div className="text-slate-400 text-sm mb-2">Beispiel: Status-Meeting, 8 Personen, 60 Minuten</div>
          <div className="grid grid-cols-3 gap-6 mt-4">
            <div><div className="text-3xl font-black text-white">8</div><div className="text-slate-400 text-sm">Teilnehmer</div></div>
            <div><div className="text-3xl font-black text-violet-400">624€</div><div className="text-slate-400 text-sm">Meetingkosten</div></div>
            <div><div className="text-3xl font-black text-red-400">3</div><div className="text-slate-400 text-sm">echte Action Items</div></div>
          </div>
          <div className="mt-4 text-slate-500 text-sm italic">"208€ pro Action Item. Empfehlung: Meeting auf 3 Personen reduzieren."</div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Team', price: '49€', period: '/Monat', features: ['Bis 20 Meetings/Monat', 'Speaker-Analyse', 'Action Items', 'Kostenrechner'] },
            { name: 'Business', price: '129€', period: '/Monat', features: ['Unbegrenzte Meetings', 'Calendar-Integration', 'Slack/Teams Export', 'Team-Analytics', 'API'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-violet-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}</ul>
              <button onClick={() => nav('/analyze')} className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-violet-600 hover:bg-violet-50' : 'bg-violet-500 text-white hover:bg-violet-600'}`}>Starten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
