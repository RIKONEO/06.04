import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, Clock, Users, Bell, ChevronRight, Zap } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <FileText size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">Staff Briefing AI</span>
        </div>
        <button onClick={() => navigate('/history')} className="text-slate-400 hover:text-white text-sm transition">
          Verlauf →
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-emerald-400" />
            <span className="text-emerald-400 text-sm">Täglich um 07:00 Uhr automatisch</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            3 Sätze tippen.
            <br /><span className="text-emerald-400">Perfektes Briefing</span>
            <br />für dein Team.
          </h1>

          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            AI generiert täglich ein professionelles Morgen-Briefing, Checklisten und Erinnerungen 
            — automatisch versendet an dein Team per WhatsApp oder E-Mail.
          </p>

          <button onClick={() => navigate('/create')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Briefing erstellen <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Clock, title: 'Automatisch um 07:00', desc: 'AI sendet täglich das Briefing an dein Team — du musst nichts tun' },
            { icon: FileText, title: 'Professionell formatiert', desc: 'Tagesaufgaben, Checklisten, Prioritäten — alles strukturiert aufbereitet' },
            { icon: Bell, title: 'WhatsApp & E-Mail', desc: 'Direkter Versand ans Team über WhatsApp Business oder E-Mail' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-emerald-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Basic', price: '29€', period: '/Monat', features: ['1 Team (bis 10 Personen)', 'Tägliches Briefing', 'E-Mail Versand', '7 Tage Verlauf'] },
            { name: 'Business', price: '79€', period: '/Monat', features: ['Bis 5 Teams', 'WhatsApp Integration', 'Custom Branding', 'API Zugang', 'Analytics'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-emerald-500 text-white' : 'bg-slate-800 border border-slate-700'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">
                {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}
              </ul>
              <button onClick={() => navigate('/create')}
                className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-emerald-600 hover:bg-emerald-50' : 'bg-emerald-500 text-white hover:bg-emerald-600'}`}>
                Starten
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
