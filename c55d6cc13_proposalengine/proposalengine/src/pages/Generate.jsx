import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Zap, Download, Copy, CheckCircle } from 'lucide-react'

const DEMO_PROPOSAL = `ANGEBOT Nr. 2026-047

An: Schmidt & Partner GmbH
Von: [Ihr Unternehmen]
Datum: 06. April 2026

PROJEKT: E-Commerce Website mit Webshop

─────────────────────────────────────────

LEISTUNGSUMFANG

1. Website-Design & Entwicklung
   • Responsives Design (Desktop, Tablet, Mobile)
   • Bis zu 8 Unterseiten inkl. Startseite
   • Kontaktformular mit DSGVO-konformer Verarbeitung
   Pauschal: 1.800€

2. Webshop-Integration
   • WooCommerce Einrichtung
   • Bis zu 50 Produkte inkl. Kategorien
   • Stripe & PayPal Zahlungsanbindung
   • Automatische Bestellbestätigung per E-Mail
   Pauschal: 2.200€

3. SEO-Grundoptimierung
   • On-Page Optimierung aller Seiten
   • Google Search Console Einrichtung
   • XML-Sitemap & robots.txt
   Pauschal: 600€

─────────────────────────────────────────

INVESTITION

Netto-Gesamtbetrag:  4.600,00€
MwSt. 19%:             874,00€
Brutto-Gesamtbetrag: 5.474,00€

Zahlungsbedingungen:
• 50% Anzahlung bei Auftragserteilung
• 50% nach Abnahme

─────────────────────────────────────────

PROJEKTPLAN

Kickoff:          14. April 2026
Design-Freigabe:  21. April 2026
Entwicklung:      22. April – 09. Mai 2026
Abnahme & Launch: 12. Mai 2026

Angebot gültig bis: 20. April 2026`

export default function Generate() {
  const [brief, setBrief] = useState('')
  const [company, setCompany] = useState('')
  const [stage, setStage] = useState('form') // form | loading | result
  const [copied, setCopied] = useState(false)

  const handleGenerate = () => {
    setStage('loading')
    setTimeout(() => setStage('result'), 2200)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(DEMO_PROPOSAL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center gap-3 px-8 py-5 border-b border-slate-800">
        <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center">
          <FileText size={14} className="text-white" />
        </div>
        <span className="font-bold">ProposalEngine</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {stage === 'form' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-2xl font-black mb-2">Angebot generieren</h2>
            <p className="text-slate-400 mb-8">Kunden-Brief oder Anforderungen einfügen — AI erledigt den Rest.</p>

            <div className="space-y-5">
              <div>
                <label className="text-slate-300 text-sm font-medium mb-2 block">Ihr Unternehmensname</label>
                <input value={company} onChange={e => setCompany(e.target.value)}
                  placeholder="z.B. Adler Digital Solutions"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
              </div>

              <div>
                <label className="text-slate-300 text-sm font-medium mb-2 block">Kunden-Anfrage / Brief</label>
                <textarea value={brief} onChange={e => setBrief(e.target.value)}
                  rows={8} placeholder="Hallo, wir suchen einen Anbieter für..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-300 text-sm font-medium mb-2 block">Branche</label>
                  <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500">
                    <option>IT & Software</option>
                    <option>Marketing & Design</option>
                    <option>Beratung</option>
                    <option>Handwerk</option>
                    <option>Sonstige</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 text-sm font-medium mb-2 block">Angebotsstil</label>
                  <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500">
                    <option>Professionell</option>
                    <option>Freundlich</option>
                    <option>Premium / Luxus</option>
                  </select>
                </div>
              </div>

              <button onClick={handleGenerate}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition">
                <Zap size={18} /> Angebot in 60 Sek. generieren
              </button>
              <button onClick={() => setStage('result')} className="w-full text-slate-400 hover:text-white text-sm transition">
                Demo-Ergebnis anzeigen →
              </button>
            </div>
          </motion.div>
        )}

        {stage === 'loading' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
            <div className="text-white font-bold text-lg mb-2">AI schreibt Ihr Angebot...</div>
            <div className="text-slate-400 text-sm">Leistungen kalkulieren · Preise berechnen · Formatieren...</div>
          </motion.div>
        )}

        {stage === 'result' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black">Angebot fertig ✓</h2>
              <div className="flex gap-2">
                <button onClick={handleCopy} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-lg text-sm font-bold transition">
                  {copied ? <><CheckCircle size={14} className="text-green-400" /> Kopiert!</> : <><Copy size={14} /> Kopieren</>}
                </button>
                <button className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold transition">
                  <Download size={14} /> PDF
                </button>
              </div>
            </div>
            <div className="bg-white text-slate-900 rounded-2xl p-8 font-mono text-sm whitespace-pre-wrap leading-relaxed">
              {DEMO_PROPOSAL}
            </div>
            <button onClick={() => setStage('form')} className="w-full mt-6 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-white py-3 rounded-xl text-sm font-bold transition">
              ← Neues Angebot erstellen
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
