import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, AlertTriangle, CheckCircle, Clock, Bell } from 'lucide-react'

const ALERTS = [
  { id: 1, title: 'MDR Annex IX Update', source: 'EU-Amtsblatt', date: '04. Apr 2026', severity: 'critical', branch: 'Medizin', deadline: '01. Mai 2026',
    summary: 'Neue Anforderungen an klinische Bewertung für Klasse IIb-Medizinprodukte.',
    actions: ['Klinische Bewertungsdokumentation aktualisieren', 'Benannte Stelle informieren', 'Technische Dok. Abschnitt 6.3 ergänzen'] },
  { id: 2, title: 'DSGVO Durchführungsbeschluss — KI-Systeme', source: 'Bundesanzeiger', date: '01. Apr 2026', severity: 'high', branch: 'IT/Alle', deadline: '01. Jul 2026',
    summary: 'Neue Transparenzpflichten für automatisierte Entscheidungssysteme.',
    actions: ['KI-Systeme inventarisieren und dokumentieren', 'Datenschutzerklärung um KI-Abschnitt erweitern', 'Betroffenenrechte prüfen'] },
  { id: 3, title: 'Arbeitszeitgesetz Änderung — digitale Erfassung', source: 'BMAS', date: '28. Mrz 2026', severity: 'medium', branch: 'Alle', deadline: '01. Jan 2027',
    summary: 'Elektronische Arbeitszeiterfassung wird für alle Betriebe ab 50 MA Pflicht.',
    actions: ['Geeignetes Zeiterfassungssystem auswählen', 'Betriebsrat einbinden', 'Einführung bis Jahresende planen'] },
  { id: 4, title: 'GEG 2026 — Heizungsaustausch Fristen', source: 'BMJ', date: '20. Mrz 2026', severity: 'low', branch: 'Immobilien/Bau', deadline: '31. Dez 2026',
    summary: 'Präzisierung der Austauschfristen für Öl- und Gasheizungen.',
    actions: ['Bestandsheizungen inventarisieren', 'Kunden über neue Fristen informieren'] },
]

const severityConfig = {
  critical: { color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', badge: 'bg-red-500/30 text-red-400', label: '🚨 KRITISCH' },
  high: { color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20', badge: 'bg-orange-500/30 text-orange-400', label: '⚠ HOCH' },
  medium: { color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', badge: 'bg-yellow-500/30 text-yellow-400', label: '⚡ MITTEL' },
  low: { color: 'text-slate-400', bg: 'bg-slate-700/30 border-slate-600/30', badge: 'bg-slate-600 text-slate-400', label: 'ℹ INFO' },
}

export default function Dashboard() {
  const [expanded, setExpanded] = useState(null)

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center">
            <Shield size={14} className="text-white" />
          </div>
          <span className="font-bold">RegWatch</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1.5 rounded-full">Branchen: Medizin, IT, Bau</span>
          <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg text-sm font-bold transition">
            <Bell size={14} /> Alerts
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Kritische Alerts', value: '1', color: 'text-red-400' },
            { label: 'Hohe Priorität', value: '1', color: 'text-orange-400' },
            { label: 'Offene To-Dos', value: '8', color: 'text-white' },
            { label: 'Nächste Frist', value: '25 Tage', color: 'text-yellow-400' },
          ].map(k => (
            <div key={k.label} className="bg-slate-800 rounded-xl p-4">
              <div className="text-slate-400 text-xs mb-1">{k.label}</div>
              <div className={`text-2xl font-black ${k.color}`}>{k.value}</div>
            </div>
          ))}
        </div>

        <h3 className="font-bold mb-4 text-sm text-slate-400 uppercase tracking-wide">Aktuelle Regulierungs-Alerts</h3>
        <div className="space-y-4">
          {ALERTS.map(alert => {
            const cfg = severityConfig[alert.severity]
            const isOpen = expanded === alert.id
            return (
              <motion.div key={alert.id} className={`rounded-2xl border ${cfg.bg} overflow-hidden`}>
                <div className="p-5 cursor-pointer" onClick={() => setExpanded(isOpen ? null : alert.id)}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-black px-2 py-0.5 rounded-full ${cfg.badge}`}>{cfg.label}</span>
                        <span className="text-slate-500 text-xs">{alert.branch}</span>
                      </div>
                      <h3 className="text-white font-bold">{alert.title}</h3>
                      <p className="text-slate-400 text-sm mt-1">{alert.summary}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-slate-400 text-xs">{alert.source}</div>
                      <div className={`text-xs font-bold mt-1 flex items-center gap-1 ${cfg.color}`}>
                        <Clock size={11} /> Frist: {alert.deadline}
                      </div>
                    </div>
                  </div>
                </div>
                {isOpen && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-5 pb-5 border-t border-white/10">
                    <div className="pt-4">
                      <div className="text-green-400 font-bold text-sm mb-3 flex items-center gap-2">
                        <CheckCircle size={14} /> Was Sie konkret tun müssen:
                      </div>
                      <ul className="space-y-2">
                        {alert.actions.map((a, i) => (
                          <li key={i} className="flex items-start gap-3 bg-slate-900/50 rounded-xl p-3">
                            <span className="w-5 h-5 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-xs font-bold shrink-0">{i+1}</span>
                            <span className="text-slate-300 text-sm">{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
