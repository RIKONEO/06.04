import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, TrendingUp, AlertTriangle, Euro, Clock } from 'lucide-react'

const MONTHS = ['Apr', 'Mai', 'Jun', 'Jul']
const CASHFLOW = [42000, 38000, 31000, 22000, 18000, 12000, 8000, 14000, 21000, 28000, 35000, 40000]
const LATE_PAYERS = [
  { name: 'Müller GmbH', avg_delay: 34, open: 8400 },
  { name: 'Becker AG', avg_delay: 22, open: 3200 },
  { name: 'Klein & Co', avg_delay: 18, open: 1800 },
]
const OPEN_INVOICES = [
  { nr: 'RE-2024-112', client: 'Müller GmbH', amount: 4200, due: '01.04.', overdue: true },
  { nr: 'RE-2024-118', client: 'Schmidt KG', amount: 2800, due: '05.04.', overdue: true },
  { nr: 'RE-2024-121', client: 'Weber GmbH', amount: 6500, due: '12.04.', overdue: false },
  { nr: 'RE-2024-124', client: 'Hoffmann AG', amount: 1900, due: '18.04.', overdue: false },
]

export default function Forecast() {
  const max = Math.max(...CASHFLOW)
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
            <Euro size={14} className="text-white" />
          </div>
          <span className="font-bold">InvoiceWhisperer</span>
        </div>
        <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 px-4 py-2 rounded-lg text-sm font-bold transition">
          <Upload size={14} /> Rechnungen importieren
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Alert */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 mb-8 flex items-center gap-3">
          <AlertTriangle size={20} className="text-red-400 shrink-0" />
          <div>
            <span className="text-red-400 font-bold">Liquiditätswarnung:</span>
            <span className="text-slate-300 text-sm ml-2">In ca. 7 Wochen droht ein Cashflow-Engpass unter 10.000€. Empfehlung: Offene Rechnungen priorisieren & Zahlungsziele verkürzen.</span>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Aktueller Bestand', value: '42.000€', color: 'text-white' },
            { label: 'Offene Forderungen', value: '15.400€', color: 'text-amber-400' },
            { label: 'Durchschn. Zahlungsverzug', value: '18 Tage', color: 'text-yellow-400' },
            { label: 'Prognose Min (90d)', value: '8.000€', color: 'text-red-400' },
          ].map(k => (
            <div key={k.label} className="bg-slate-800 rounded-xl p-4">
              <div className="text-slate-400 text-xs mb-1">{k.label}</div>
              <div className={`text-xl font-black ${k.color}`}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="bg-slate-800 rounded-2xl p-6 mb-6">
          <h3 className="font-bold mb-6">90-Tage Cashflow-Prognose</h3>
          <div className="flex items-end gap-1.5 h-40">
            {CASHFLOW.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t transition-all"
                  style={{ height: `${(v/max)*100}%`, background: v < 15000 ? '#ef4444' : v < 25000 ? '#f59e0b' : '#22c55e', opacity: 0.75 }} />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-slate-500 text-xs mt-3 px-1">
            <span>Jetzt</span><span>+1 Mon</span><span>+2 Mon</span><span>+3 Mon</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Open Invoices */}
          <div className="bg-slate-800 rounded-2xl p-5">
            <h3 className="font-bold mb-4 text-sm flex items-center gap-2"><Euro size={14} className="text-amber-400" /> Offene Rechnungen</h3>
            <div className="space-y-2">
              {OPEN_INVOICES.map(inv => (
                <div key={inv.nr} className="flex justify-between items-center py-2 border-b border-slate-700 last:border-0">
                  <div>
                    <div className="text-white text-sm font-medium">{inv.client}</div>
                    <div className="text-slate-400 text-xs">{inv.nr} · fällig {inv.due}</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold text-sm ${inv.overdue ? 'text-red-400' : 'text-white'}`}>{inv.amount.toLocaleString('de')}€</div>
                    {inv.overdue && <div className="text-red-400 text-xs">überfällig</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Late payers */}
          <div className="bg-slate-800 rounded-2xl p-5">
            <h3 className="font-bold mb-4 text-sm flex items-center gap-2"><Clock size={14} className="text-red-400" /> Chronische Spätzahler</h3>
            <div className="space-y-3">
              {LATE_PAYERS.map(lp => (
                <div key={lp.name} className="bg-slate-900/50 rounded-xl p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white text-sm font-medium">{lp.name}</span>
                    <span className="text-red-400 text-xs font-bold">⌀ {lp.avg_delay} Tage Verzug</span>
                  </div>
                  <div className="text-slate-400 text-xs">Offen: {lp.open.toLocaleString('de')}€</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
