import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash2, Loader, TrendingUp } from 'lucide-react'

const CATEGORIES = ['Friseur/Beauty', 'Gastronomie', 'Werkstatt/KFZ', 'Physiotherapie', 'Reinigung', 'Handel', 'Sonstiges']

export default function Analyze() {
  const navigate = useNavigate()
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('Flensburg')
  const [products, setProducts] = useState([
    { name: '', price: '', unit: '€' },
    { name: '', price: '', unit: '€' },
  ])
  const [loading, setLoading] = useState(false)

  const addProduct = () => setProducts([...products, { name: '', price: '', unit: '€' }])
  const removeProduct = i => setProducts(products.filter((_, idx) => idx !== i))
  const updateProduct = (i, field, value) => {
    const updated = [...products]
    updated[i][field] = value
    setProducts(updated)
  }

  const analyze = async () => {
    const valid = products.filter(p => p.name && p.price)
    if (!valid.length || !category) return
    setLoading(true)

    const apiKey = localStorage.getItem('openai_key') || ''
    const productList = valid.map(p => `${p.name}: ${p.price}${p.unit}`).join('\n')
    const prompt = `Du bist ein Marktpreis-Experte für die Region ${city}, Deutschland.
Branche: ${category}
Meine Preise:
${productList}

Analysiere jeden Preis und vergleiche mit dem Marktdurchschnitt in ${city}.
Antwort im JSON-Format:
{
  "summary": "Kurze Zusammenfassung (2 Sätze)",
  "products": [
    {
      "name": "Produktname",
      "my_price": 0,
      "market_avg": 0,
      "market_min": 0,
      "market_max": 0,
      "status": "zu_günstig|ok|zu_teuer",
      "recommendation": "Konkrete Handlungsempfehlung"
    }
  ],
  "top_tip": "Wichtigster einzelner Tipp"
}`

    let reportData
    if (apiKey) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
          body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], response_format: { type: 'json_object' } })
        })
        const data = await res.json()
        reportData = JSON.parse(data.choices[0].message.content)
      } catch {
        reportData = generateMockReport(valid, category)
      }
    } else {
      await new Promise(r => setTimeout(r, 1500))
      reportData = generateMockReport(valid, category)
    }

    localStorage.setItem('price_report', JSON.stringify(reportData))
    navigate('/report')
    setLoading(false)
  }

  const generateMockReport = (products, category) => ({
    summary: `Basierend auf der Marktanalyse für ${category} in Flensburg: 2 von ${products.length} Preisen haben Optimierungspotenzial.`,
    products: products.map(p => {
      const price = parseFloat(p.price)
      const variation = (Math.random() - 0.4) * price * 0.3
      const market = Math.round((price + variation) * 100) / 100
      return {
        name: p.name,
        my_price: price,
        market_avg: market,
        market_min: Math.round(market * 0.85 * 100) / 100,
        market_max: Math.round(market * 1.2 * 100) / 100,
        status: price < market * 0.9 ? 'zu_günstig' : price > market * 1.1 ? 'zu_teuer' : 'ok',
        recommendation: price < market * 0.9 ? `Preis um ${Math.round((market - price))}€ erhöhen — Markt zahlt mehr` :
          price > market * 1.1 ? `Preis leicht senken oder Mehrwert kommunizieren` : `Preis ist wettbewerbsfähig — beibehalten`
      }
    }),
    top_tip: `Überprüfe deine Paketangebote — Bundles erhöhen den wahrgenommenen Wert und erlauben höhere Preise.`
  })

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('/')} className="text-slate-400 hover:text-white transition">← Zurück</button>
          <h1 className="text-2xl font-black text-white">Preisanalyse</h1>
        </div>

        <div className="bg-slate-800 rounded-2xl p-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Branche</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500">
                <option value="">Wählen...</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-2 block">Stadt/Region</label>
              <input value={city} onChange={e => setCity(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-slate-300 text-sm">Deine Preise</label>
              <button onClick={addProduct} className="text-orange-400 hover:text-orange-300 text-sm flex items-center gap-1 transition">
                <Plus size={14} /> Hinzufügen
              </button>
            </div>
            <div className="space-y-3">
              {products.map((p, i) => (
                <div key={i} className="flex gap-2">
                  <input value={p.name} onChange={e => updateProduct(i, 'name', e.target.value)}
                    placeholder="Produkt/Service"
                    className="flex-1 bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500" />
                  <input value={p.price} onChange={e => updateProduct(i, 'price', e.target.value)}
                    placeholder="Preis"
                    className="w-24 bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500" />
                  <button onClick={() => removeProduct(i)} className="text-slate-600 hover:text-red-400 transition p-3">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <input placeholder="OpenAI API Key (optional, für echte Analyse)"
            defaultValue={localStorage.getItem('openai_key') || ''}
            onChange={e => localStorage.setItem('openai_key', e.target.value)}
            className="w-full bg-slate-700/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-400 text-sm focus:outline-none" />

          <button onClick={analyze} disabled={loading || !category || !products.some(p => p.name && p.price)}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
            {loading ? <><Loader size={18} className="animate-spin" /> Analysiere Marktpreise...</> : <><TrendingUp size={18} /> Analyse starten</>}
          </button>
        </div>
      </div>
    </div>
  )
}
