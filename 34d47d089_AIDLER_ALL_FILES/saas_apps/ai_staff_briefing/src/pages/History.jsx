import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Plus } from 'lucide-react'

export default function History() {
  const navigate = useNavigate()
  const [history] = useState(() => JSON.parse(localStorage.getItem('briefing_history') || '[]'))

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <button onClick={() => navigate('/')} className="text-slate-400 hover:text-white text-sm transition mb-2 block">← Zurück</button>
            <h1 className="text-2xl font-black text-white">Briefing-Verlauf</h1>
          </div>
          <button onClick={() => navigate('/create')}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition">
            <Plus size={16} /> Neu
          </button>
        </div>

        {history.length === 0 ? (
          <div className="bg-slate-800 rounded-2xl p-12 text-center">
            <FileText size={40} className="text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">Noch keine Briefings erstellt</p>
            <button onClick={() => navigate('/create')} className="mt-4 text-emerald-400 hover:text-emerald-300 text-sm transition">
              Erstes Briefing erstellen →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={18} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-white font-medium">{item.date}</div>
                  <div className="text-slate-400 text-sm">{item.industry} · {item.preview}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
