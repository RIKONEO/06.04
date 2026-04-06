import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Bot, MessageSquare, TrendingUp, Users, Plus } from 'lucide-react'

const twins = [
  { id: 'twin_abc123', name: 'Max (Friseur)', messages: 142, satisfaction: 94, active: true },
  { id: 'twin_def456', name: 'Anna (Physio)', messages: 87, satisfaction: 98, active: true },
]

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-black text-white">Meine AI Twins</h1>
            <p className="text-slate-400">Verwalte deine digitalen Klone</p>
          </div>
          <button onClick={() => navigate('/setup')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition">
            <Plus size={18} /> Neuer Twin
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Gesamt Nachrichten', value: '229', icon: MessageSquare },
            { label: 'Ø Zufriedenheit', value: '96%', icon: TrendingUp },
            { label: 'Aktive Twins', value: '2', icon: Users },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <Icon size={20} className="text-blue-400 mb-2" />
              <div className="text-2xl font-black text-white">{value}</div>
              <div className="text-slate-400 text-sm">{label}</div>
            </div>
          ))}
        </div>

        {/* Twins */}
        <div className="space-y-4">
          {twins.map(twin => (
            <div key={twin.id} className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Bot size={24} className="text-blue-400" />
                </div>
                <div>
                  <div className="text-white font-bold">{twin.name}</div>
                  <div className="text-slate-400 text-sm">{twin.messages} Nachrichten · {twin.satisfaction}% zufrieden</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-green-400 text-xs bg-green-400/10 px-2 py-1 rounded-full">Aktiv</span>
                <button onClick={() => navigate(`/chat/${twin.id}`)}
                  className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-4 py-2 rounded-lg text-sm transition">
                  Testen
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
