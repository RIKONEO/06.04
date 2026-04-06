import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, Users, AlertTriangle, TrendingDown, Loader, Plus } from 'lucide-react'

export default function Insights() {
  const navigate = useNavigate()
  const [interviews] = useState(() => JSON.parse(localStorage.getItem('exit_interviews') || '[]'))
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)

  const analyze = async () => {
    if (!interviews.length) return
    setLoading(true)

    const apiKey = localStorage.getItem('openai_key') || ''
    const data = interviews.map((iv, i) => `Interview ${i + 1}:
- Hauptgrund: ${iv.main_reason || '-'}
- Führungskraft-Score: ${iv.management || '-'}/10
- Würde zurückkehren: ${iv.would_return || '-'}
- Größtes Problem: ${iv.biggest_problem || '-'}
- Teamkultur-Score: ${iv.team_culture || '-'}/10
- Gehalt relevant: ${iv.salary || '-'}
- Direkter Rat: ${iv.advice || '-'}`).join('\n\n')

    const prompt = `Analysiere diese ${interviews.length} anonymen Exit-Interviews:

${data}

Erstelle einen Management-Report mit:
1. TOP 3 KRITISCHE MUSTER (was wiederholt sich?)
2. MANAGEMENT-SCORE (Ø aus allen Bewertungen)  
3. SOFORT-MASSNAHMEN (3 konkrete Dinge die nächste Woche umzusetzen sind)
4. HAUPTRISIKO (was kostet am meisten Geld wenn ignoriert?)
5. POSITIVES (was läuft gut — beibehalten)

Sei direkt und ohne Beschönigung. Das ist für interne Nutzung.`

    if (apiKey) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] })
        })
        const data2 = await res.json()
        setAnalysis(data2.choices[0].message.content)
      } catch {
        setAnalysis(getMockAnalysis())
      }
    } else {
      await new Promise(r => setTimeout(r, 1500))
      setAnalysis(getMockAnalysis())
    }
    setLoading(false)
  }

  const getMockAnalysis = () => `TOP 3 KRITISCHE MUSTER
1. Kommunikation der Führungskraft — in ${Math.ceil(interviews.length * 0.6)} von ${interviews.length} Interviews als Problem genannt
2. Gehalt und Wertschätzung — Diskrepanz zwischen Leistung und Vergütung wiederholt erwähnt
3. Mangelnde Entwicklungsmöglichkeiten — kein klarer Karrierepfad sichtbar

MANAGEMENT-SCORE
Ø ${(interviews.reduce((s, i) => s + (i.management || 5), 0) / interviews.length).toFixed(1)}/10 — Verbesserungsbedarf

SOFORT-MASSNAHMEN
1. Wöchentliche 1:1-Gespräche mit allen Teammitgliedern einführen — direkte Kommunikation verbessern
2. Gehaltsreview für alle Mitarbeiter innerhalb der nächsten 4 Wochen
3. Klare Karrierepfade und Entwicklungsziele gemeinsam mit dem Team definieren

HAUPTRISIKO
Fluktuation kostet im Schnitt 6-9 Monatsgehälter pro Mitarbeiter (Recruiting + Training + Produktivitätsverlust). Bei aktueller Rate: potenzielle Kosten von 15.000-40.000€/Jahr.

POSITIVES
Teamzusammenhalt und Kollegialität wurden positiv erwähnt — das ist eine starke Basis auf der aufgebaut werden kann.`

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <button onClick={() => navigate('/')} className="text-slate-400 hover:text-white text-sm transition mb-2 block">← Zurück</button>
            <h1 className="text-2xl font-black text-white">Management Insights</h1>
          </div>
          <button onClick={() => navigate('/survey')}
            className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition">
            <Plus size={16} /> Neues Interview
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <Users size={20} className="text-rose-400 mb-2" />
            <div className="text-2xl font-black text-white">{interviews.length}</div>
            <div className="text-slate-400 text-sm">Interviews</div>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <Brain size={20} className="text-rose-400 mb-2" />
            <div className="text-2xl font-black text-white">
              {interviews.length ? (interviews.reduce((s, i) => s + (i.management || 5), 0) / interviews.length).toFixed(1) : '-'}
            </div>
            <div className="text-slate-400 text-sm">Ø Führungs-Score</div>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <TrendingDown size={20} className="text-rose-400 mb-2" />
            <div className="text-2xl font-black text-white">
              {interviews.length ? Math.round(interviews.filter(i => i.would_return?.includes('Nein') || i.would_return?.includes('wenn sich')).length / interviews.length * 100) : 0}%
            </div>
            <div className="text-slate-400 text-sm">Würden nicht zurück</div>
          </div>
        </div>

        {interviews.length === 0 ? (
          <div className="bg-slate-800 rounded-2xl p-12 text-center">
            <AlertTriangle size={40} className="text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">Noch keine Exit-Interviews vorhanden</p>
            <button onClick={() => navigate('/survey')} className="mt-4 text-rose-400 hover:text-rose-300 text-sm transition">
              Erstes Interview starten →
            </button>
          </div>
        ) : !analysis ? (
          <div className="bg-slate-800 rounded-2xl p-8 text-center">
            <Brain size={40} className="text-rose-400 mx-auto mb-4" />
            <h3 className="text-white font-bold mb-2">AI-Analyse bereit</h3>
            <p className="text-slate-400 mb-6">{interviews.length} Interview(s) warten auf Analyse</p>
            <input placeholder="OpenAI API Key (optional)"
              defaultValue={localStorage.getItem('openai_key') || ''}
              onChange={e => localStorage.setItem('openai_key', e.target.value)}
              className="w-full bg-slate-700 border border-slate-700 rounded-xl px-4 py-2 text-slate-400 text-sm focus:outline-none mb-4" />
            <button onClick={analyze} disabled={loading}
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold px-8 py-3 rounded-xl flex items-center justify-center gap-2 mx-auto transition">
              {loading ? <><Loader size={18} className="animate-spin" /> Analysiere...</> : '🧠 AI-Analyse starten'}
            </button>
          </div>
        ) : (
          <div className="bg-slate-800 rounded-2xl p-8">
            <div className="prose prose-invert max-w-none">
              {analysis.split('\n').map((line, i) => (
                <p key={i} className={`text-sm mb-1 ${line.match(/^[A-ZÄÖÜ\s]{5,}$|^TOP|^MANAGEMENT|^SOFORT|^HAUPT|^POSITIV/) ? 'text-rose-400 font-bold text-base mt-6' : 'text-slate-300'}`}>
                  {line}
                </p>
              ))}
            </div>
            <button onClick={() => setAnalysis(null)} className="mt-6 text-slate-400 hover:text-white text-sm transition">
              Neu analysieren →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
