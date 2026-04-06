import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, Zap, Clock, Star, ChevronRight } from 'lucide-react'

export default function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <FileText size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl">ProposalEngine</span>
        </div>
        <button onClick={() => nav('/generate')} className="text-slate-400 hover:text-white text-sm transition">Angebot erstellen →</button>
      </nav>

      <div className="max-w-4xl mx-auto px-8 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-4 py-2 mb-8">
            <Zap size={14} className="text-indigo-400" />
            <span className="text-indigo-400 text-sm">Professionelles Angebot in 60 Sekunden</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Brief rein.
            <br /><span className="text-indigo-400">Perfektes Angebot</span>
            <br />raus.
          </h1>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">
            Fügen Sie den Kunden-Brief oder die Anforderungen ein. AI erstellt in 60 Sekunden
            ein vollständiges, professionelles Angebot — in Ihrem Corporate Design.
          </p>
          <button onClick={() => nav('/generate')} className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 mx-auto transition">
            Jetzt Angebot erstellen <ChevronRight size={18} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: Clock, title: '60 Sekunden', desc: 'Von Kunden-Brief bis fertigem Angebot — inklusive Preisberechnung und Leistungsbeschreibung' },
            { icon: Star, title: 'Ihr Branding', desc: 'Logo, Farben, Schriften — AI erstellt das Angebot in Ihrem Corporate Design' },
            { icon: FileText, title: 'PDF & Word Export', desc: 'Direkt versandfertig als PDF oder bearbeitbar als Word-Dokument' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} className="text-indigo-400" />
              </div>
              <h3 className="text-white font-bold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        {/* Before/After */}
        <div className="mt-16 grid md:grid-cols-2 gap-4">
          <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 text-left">
            <div className="text-slate-400 text-xs mb-3 font-bold uppercase tracking-wide">Vorher — Kundenanfrage</div>
            <p className="text-slate-300 text-sm italic">"Hallo, wir brauchen eine neue Website mit Webshop, ca. 50 Produkte, Zahlungsanbindung und SEO. Wann könnten Sie starten und was würde das kosten?"</p>
          </div>
          <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-2xl p-6 text-left">
            <div className="text-indigo-400 text-xs mb-3 font-bold uppercase tracking-wide">Nachher — AI-Angebot (Auszug)</div>
            <p className="text-slate-300 text-sm">
              <strong className="text-white">Projekt:</strong> E-Commerce Website<br/>
              <strong className="text-white">Leistungen:</strong> Design, Entwicklung, 50 Produkte, Stripe-Integration, On-Page SEO<br/>
              <strong className="text-white">Investition:</strong> 4.800€ netto<br/>
              <strong className="text-white">Starttermin:</strong> 28. April 2026
            </p>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { name: 'Freelancer', price: '29€', period: '/Monat', features: ['20 Angebote/Monat', 'PDF Export', '3 Branchen-Templates', 'Preiskalkulator'] },
            { name: 'Agentur', price: '89€', period: '/Monat', features: ['Unbegrenzte Angebote', 'Custom Branding', 'Word & PDF Export', 'Angebotsverfolgung', 'Team-Zugang'], highlight: true },
          ].map(p => (
            <div key={p.name} className={`rounded-2xl p-8 text-left ${p.highlight ? 'bg-indigo-500 text-white' : 'bg-slate-800 border border-slate-700 text-white'}`}>
              <div className="text-sm font-semibold mb-2 opacity-70">{p.name}</div>
              <div className="text-4xl font-black mb-1">{p.price}<span className="text-lg font-normal opacity-70">{p.period}</span></div>
              <ul className="mt-6 space-y-2">{p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm"><span>✓</span>{f}</li>)}</ul>
              <button onClick={() => nav('/generate')} className={`w-full mt-8 py-3 rounded-xl font-bold transition ${p.highlight ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'bg-indigo-500 text-white hover:bg-indigo-600'}`}>Starten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
