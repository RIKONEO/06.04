import { useState } from "react";

const FEATURES = [
  { icon: "📋", title: "Aufträge verwalten", desc: "Alle Aufträge übersichtlich auf einen Blick. Status, Termine, Beträge — alles digital." },
  { icon: "👥", title: "Kundenkartei", desc: "Vollständige Kundenhistorie: Kontakte, vergangene Aufträge, Notizen." },
  { icon: "🧾", title: "Rechnungen erstellen", desc: "Professionelle Rechnungen in Sekunden — mit MwSt., Positionen und PDF-Export." },
  { icon: "📞", title: "KI-Telefonassistent", desc: "Ihr AI nimmt Anrufe an, vereinbart Termine und protokolliert alles automatisch." },
  { icon: "📊", title: "Umsatz-Dashboard", desc: "Tagesumsatz, offene Rechnungen, beste Kunden — immer aktuell." },
  { icon: "📱", title: "Mobil-optimiert", desc: "Funktioniert auf dem Handy auf der Baustelle genauso wie im Büro." },
];

const TESTIMONIALS = [
  { name: "Klaus M., Elektriker", city: "Flensburg", text: "Früher hatte ich Zettel überall. Jetzt alles in einer App. Spart mir jeden Tag eine Stunde." },
  { name: "Jan P., SHK-Meister", city: "Schleswig", text: "Die Rechnungserstellung geht jetzt in 2 Minuten statt 20. Meine Buchhalterin ist begeistert." },
  { name: "Sandra W., Malerin", city: "Kiel", text: "Der KI-Assistent hat letzte Woche 3 Termine für mich vereinbart während ich auf der Leiter stand." },
];

export default function HandwerkProLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-[system-ui]">
      {/* Nav */}
      <nav className="border-b border-zinc-800 px-4 py-4 sticky top-0 bg-[#0a0a0a]/95 backdrop-blur z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#f97316] rounded-lg flex items-center justify-center font-bold text-sm text-white">H</div>
            <span className="font-bold text-lg">HandwerkPro</span>
            <span className="text-xs text-zinc-500 hidden md:block">by AiDLER</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/HandwerkProDashboard" className="text-sm text-zinc-400 hover:text-white transition-colors">Demo →</a>
            <a href="/HandwerkProDashboard" className="bg-[#f97316] hover:bg-[#ea6c0a] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Kostenlos testen
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-[#f97316]/10 border border-[#f97316]/20 text-[#f97316] text-xs px-3 py-1.5 rounded-full mb-6">
          🇩🇪 Für Handwerksbetriebe in Deutschland
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          Mehr Zeit auf der<br />
          <span className="text-[#f97316]">Baustelle.</span><br />
          Weniger Papierkram.
        </h1>
        <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
          HandwerkPro digitalisiert Ihren Betrieb in 15 Minuten. Aufträge, Kunden, Rechnungen und KI-Telefon — alles in einer App.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <a href="/HandwerkProDashboard"
            className="bg-[#f97316] hover:bg-[#ea6c0a] text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-orange-500/20">
            Jetzt kostenlos starten →
          </a>
          <a href="/HandwerkProAuftraege"
            className="border border-zinc-700 hover:border-zinc-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors">
            Live Demo ansehen
          </a>
        </div>
        <p className="text-zinc-500 text-sm">Keine Kreditkarte. Kein Vertrag. 14 Tage gratis.</p>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-800 py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "500+", label: "Betriebe in DACH" },
            { value: "15 Min", label: "Einrichtungszeit" },
            { value: "4,8 ★", label: "Bewertung" },
            { value: "49 €", label: "Pro Monat" },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-black text-[#f97316]">{s.value}</div>
              <div className="text-zinc-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-black text-center mb-4">Alles was Ihr Betrieb braucht</h2>
        <p className="text-zinc-400 text-center mb-12">Kein Schnickschnack. Nur das was täglich gebraucht wird.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-[#f97316]/40 transition-all">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-zinc-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-zinc-900/50 border-y border-zinc-800 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12">Was Handwerker sagen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <div className="text-[#f97316] text-lg mb-3">★★★★★</div>
                <p className="text-zinc-300 text-sm mb-4 italic">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-zinc-500 text-xs">{t.city}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-black text-center mb-4">Einfache Preise</h2>
        <p className="text-zinc-400 text-center mb-12">Alles inklusive. Keine versteckten Kosten.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { name: "Starter", price: "49", period: "/Monat", features: ["5 Aufträge/Monat", "Unbegrenzte Kunden", "Rechnungen", "E-Mail Support"], highlight: false },
            { name: "Pro", price: "99", period: "/Monat", features: ["Unbegrenzte Aufträge", "KI-Telefonassistent", "WhatsApp Benachrichtigungen", "Priority Support", "Analytics Dashboard"], highlight: true },
            { name: "Team", price: "199", period: "/Monat", features: ["Alles in Pro", "Bis zu 5 Nutzer", "Multi-Standort", "API-Zugang", "Dedizierter Support"], highlight: false },
          ].map(p => (
            <div key={p.name} className={`border rounded-xl p-6 relative ${p.highlight ? "border-[#f97316] bg-[#f97316]/5" : "border-zinc-800 bg-zinc-900"}`}>
              {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f97316] text-white text-xs px-3 py-1 rounded-full font-bold">BELIEBTESTE</div>}
              <div className="font-bold text-lg mb-1">{p.name}</div>
              <div className="flex items-end gap-1 mb-4">
                <span className={`text-4xl font-black ${p.highlight ? "text-[#f97316]" : ""}`}>{p.price} €</span>
                <span className="text-zinc-500 text-sm mb-1">{p.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {p.features.map(f => (
                  <li key={f} className="text-sm text-zinc-400 flex items-center gap-2">
                    <span className="text-[#f97316]">✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href="/HandwerkProDashboard"
                className={`block text-center py-3 rounded-lg font-semibold transition-colors ${p.highlight ? "bg-[#f97316] hover:bg-[#ea6c0a] text-white" : "border border-zinc-600 hover:border-zinc-400 text-zinc-300"}`}>
                Jetzt starten
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f97316] py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Bereit für die digitale Werkstatt?</h2>
          <p className="text-orange-100 mb-8">14 Tage kostenlos testen. Kein Risiko, keine Kreditkarte.</p>
          {submitted ? (
            <div className="bg-white/20 rounded-xl p-4 text-white font-semibold">✅ Danke! Wir melden uns in 24 Stunden.</div>
          ) : (
            <div className="flex gap-3 max-w-md mx-auto">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="ihre@email.de"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none" />
              <button onClick={() => email && setSubmitted(true)}
                className="bg-white text-[#f97316] px-6 py-3 rounded-xl font-bold hover:bg-orange-50 transition-colors">
                Starten →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
          <div>© 2026 HandwerkPro by AiDLER · Ricardo Adler · Flensburg</div>
          <div className="flex gap-4">
            <a href="/HandwerkProDashboard" className="hover:text-white transition-colors">Dashboard</a>
            <a href="/HandwerkProAuftraege" className="hover:text-white transition-colors">Aufträge</a>
            <a href="/HandwerkProKunden" className="hover:text-white transition-colors">Kunden</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
