import { useState } from "react";
import { AgentConfig } from "@/api/entities";

const BRANCHEN = [
  { id: "Handwerk", emoji: "🔧", label: "Handwerk", beispiel: "Elektriker, Klempner, Maler" },
  { id: "Gastronomie", emoji: "🍽️", label: "Gastronomie", beispiel: "Restaurant, Café, Catering" },
  { id: "Gesundheit", emoji: "🏥", label: "Gesundheit", beispiel: "Physiotherapie, Praxis" },
  { id: "Friseursalon", emoji: "💇", label: "Friseursalon", beispiel: "Friseur, Kosmetik, Beauty" },
  { id: "Zahnarzt", emoji: "🦷", label: "Zahnarzt", beispiel: "Zahnarztpraxis, Kieferorthopäde" },
  { id: "Kanzlei", emoji: "⚖️", label: "Kanzlei / Büro", beispiel: "Steuerberater, Anwalt, Agentur" },
  { id: "Sonstiges", emoji: "🏢", label: "Sonstiges", beispiel: "Andere Branchen" },
];

const STIMMEN = [
  { id: "Sara (weiblich)", emoji: "👩", desc: "Warm & professionell" },
  { id: "Max (männlich)", emoji: "👨", desc: "Freundlich & kompetent" },
  { id: "Lena (weiblich)", emoji: "👩‍💼", desc: "Klar & effizient" },
  { id: "Tom (männlich)", emoji: "👨‍💼", desc: "Seriös & vertrauenswürdig" },
];

const TAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const TAGE_FULL = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

const DEFAULT_ZEITEN = {
  Mo: { aktiv: true, von: "08:00", bis: "18:00" },
  Di: { aktiv: true, von: "08:00", bis: "18:00" },
  Mi: { aktiv: true, von: "08:00", bis: "18:00" },
  Do: { aktiv: true, von: "08:00", bis: "18:00" },
  Fr: { aktiv: true, von: "08:00", bis: "17:00" },
  Sa: { aktiv: false, von: "09:00", bis: "13:00" },
  So: { aktiv: false, von: "09:00", bis: "13:00" },
};

const FAQ_VORSCHLAEGE = {
  Handwerk: [
    { frage: "Welche Leistungen bieten Sie an?", antwort: "Wir bieten elektrische Installationen, Reparaturen und Notdienst an." },
    { frage: "Wie schnell können Sie kommen?", antwort: "Bei Notfällen sind wir innerhalb von 2 Stunden vor Ort. Normale Aufträge vereinbaren wir terminlich." },
    { frage: "Was kostet ein Serviceeinsatz?", antwort: "Unsere Anfahrtspauschale beträgt 49 €. Die Stundenrate teilen wir Ihnen gerne im Gespräch mit." },
  ],
  Gastronomie: [
    { frage: "Kann ich einen Tisch reservieren?", antwort: "Ja, gerne! Ich nehme Ihre Reservierung direkt auf." },
    { frage: "Haben Sie vegetarische Gerichte?", antwort: "Ja, wir haben eine umfangreiche vegetarische Speisekarte." },
    { frage: "Wie sind Ihre Öffnungszeiten?", antwort: "Wir sind täglich von 11 bis 22 Uhr geöffnet." },
  ],
  Gesundheit: [
    { frage: "Kann ich einen Termin vereinbaren?", antwort: "Ja, ich nehme Ihren Terminwunsch gerne auf." },
    { frage: "Nehmen Sie neue Patienten an?", antwort: "Ja, wir freuen uns über neue Patienten. Ich kann Ihnen direkt einen Ersttermin eintragen." },
    { frage: "Welche Krankenkassen akzeptieren Sie?", antwort: "Wir arbeiten mit allen gesetzlichen und den meisten privaten Krankenkassen zusammen." },
  ],
  Friseursalon: [
    { frage: "Kann ich einen Termin buchen?", antwort: "Ja, ich buche Ihren Wunschtermin direkt." },
    { frage: "Was kostet ein Haarschnitt?", antwort: "Preise ab 25 € für Damen, ab 18 € für Herren. Gerne informiere ich Sie über aktuelle Angebote." },
    { frage: "Brauche ich einen Termin oder kann ich vorbeikommen?", antwort: "Wir empfehlen eine Terminbuchung, nehmen aber auch Walk-ins an wenn Kapazität frei ist." },
  ],
  Zahnarzt: [
    { frage: "Ich habe Zahnschmerzen, können Sie mir helfen?", antwort: "Ja, bei akuten Schmerzen haben wir Notfalltermine frei. Ich trage Sie sofort ein." },
    { frage: "Nehmen Sie neue Patienten an?", antwort: "Ja, neue Patienten sind herzlich willkommen. Ich kann direkt einen Ersttermin vereinbaren." },
    { frage: "Führen Sie auch Zahnreinigungen durch?", antwort: "Ja, professionelle Zahnreinigung ist Teil unseres Angebots." },
  ],
  Kanzlei: [
    { frage: "Ich brauche einen Beratungstermin.", antwort: "Gerne — ich notiere Ihr Anliegen und vereinbare einen Rückruf mit unserem Team." },
    { frage: "In welchen Bereichen sind Sie tätig?", antwort: "Wir beraten in den Bereichen Steuerrecht, Buchführung und Unternehmensberatung." },
    { frage: "Was kostet eine Erstberatung?", antwort: "Die Erstberatung ist kostenfrei. Ich kann Ihnen gerne einen Termin eintragen." },
  ],
  Sonstiges: [
    { frage: "Wie kann ich Sie erreichen?", antwort: "Sie haben uns gerade erreicht! Wie kann ich Ihnen helfen?" },
    { frage: "Wann sind Sie geöffnet?", antwort: "Unsere Öffnungszeiten teile ich Ihnen gerne mit." },
  ],
};

const STEPS = ["Ihr Betrieb", "KI-Agent", "Erreichbarkeit", "Häufige Fragen", "Fertig"];

export default function SprachAgentOnboarding() {
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState(null);

  // Step 1
  const [firma, setFirma] = useState({ name: "", branche: "", email: "", telefon: "" });
  // Step 2
  const [agent, setAgent] = useState({ name: "", stimme: "Sara (weiblich)", begruessung: "" });
  // Step 3
  const [zeiten, setZeiten] = useState(DEFAULT_ZEITEN);
  const [weiterleitungs_nummer, setWeiterleitung] = useState("");
  const [notfall_nummer, setNotfall] = useState("");
  // Step 4
  const [faq, setFaq] = useState([]);
  const [newFaq, setNewFaq] = useState({ frage: "", antwort: "" });

  const updateZeit = (tag, field, value) => {
    setZeiten(prev => ({ ...prev, [tag]: { ...prev[tag], [field]: value } }));
  };

  const addFaq = () => {
    if (!newFaq.frage || !newFaq.antwort) return;
    setFaq(prev => [...prev, newFaq]);
    setNewFaq({ frage: "", antwort: "" });
  };

  const removeFaq = (i) => setFaq(prev => prev.filter((_, idx) => idx !== i));

  const loadVorschlaege = () => {
    const v = FAQ_VORSCHLAEGE[firma.branche] || FAQ_VORSCHLAEGE["Sonstiges"];
    setFaq(v);
  };

  const generateBegruessung = () => {
    const n = agent.name || "Ihr digitaler Assistent";
    const f = firma.name || "unserem Unternehmen";
    setAgent(prev => ({
      ...prev,
      begruessung: `Guten Tag! Sie rufen bei ${f} an. Mein Name ist ${n}, Ihr digitaler Assistent. Wie kann ich Ihnen helfen?`
    }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    const record = await AgentConfig.create({
      firma_name: firma.name,
      branche: firma.branche,
      kontakt_email: firma.email,
      kontakt_telefon: firma.telefon,
      agent_name: agent.name || "Sara",
      agent_stimme: agent.stimme,
      begruessung: agent.begruessung,
      oeffnungszeiten: zeiten,
      faq,
      weiterleitungs_nummer,
      notfall_nummer,
      status: "Entwurf",
      paket: "Starter",
    });
    setSavedId(record.id);
    setSaving(false);
    setStep(5);
  };

  const canNext = () => {
    if (step === 1) return firma.name && firma.branche && firma.email;
    if (step === 2) return agent.stimme && agent.begruessung;
    if (step === 3) return Object.values(zeiten).some(z => z.aktiv);
    if (step === 4) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-[system-ui]">
      {/* Nav */}
      <nav className="border-b border-zinc-800 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xs font-bold">S</div>
            <a href="/SprachAgentLanding" className="font-bold">SprachAgent</a>
            <span className="text-zinc-600 hidden md:block">·</span>
            <span className="text-zinc-500 text-sm hidden md:block">Agent einrichten</span>
          </div>
          <a href="/SprachAgentLanding" className="text-xs text-zinc-500 hover:text-zinc-300">← Zurück</a>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-10">

        {/* Step Indicator */}
        {step < 5 && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-3">
              {STEPS.slice(0, 4).map((label, i) => (
                <div key={label} className="flex items-center gap-2 flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${step > i + 1 ? "bg-violet-600 text-white" : step === i + 1 ? "bg-violet-600 text-white ring-4 ring-violet-500/20" : "bg-zinc-800 text-zinc-500"}`}>
                      {step > i + 1 ? "✓" : i + 1}
                    </div>
                    <span className={`text-xs hidden md:block ${step === i + 1 ? "text-violet-400" : "text-zinc-600"}`}>{label}</span>
                  </div>
                  {i < 3 && <div className={`flex-1 h-px mx-2 transition-all ${step > i + 1 ? "bg-violet-600" : "bg-zinc-800"}`} />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── STEP 1: Betrieb ─── */}
        {step === 1 && (
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-black mb-2">Erzählen Sie uns von Ihrem Betrieb</h1>
              <p className="text-zinc-400">Diese Infos helfen uns, Ihren KI-Agenten optimal einzurichten.</p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Firmenname *</label>
                <input type="text" value={firma.name} onChange={e => setFirma({ ...firma, name: e.target.value })}
                  placeholder="z.B. Elektro Müller Flensburg"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors text-lg" />
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-3 block">Branche *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {BRANCHEN.map(b => (
                    <button key={b.id} onClick={() => setFirma({ ...firma, branche: b.id })}
                      className={`border rounded-xl p-3 text-left transition-all ${firma.branche === b.id ? "border-violet-500 bg-violet-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"}`}>
                      <div className="text-2xl mb-1">{b.emoji}</div>
                      <div className={`font-semibold text-sm ${firma.branche === b.id ? "text-violet-300" : ""}`}>{b.label}</div>
                      <div className="text-zinc-600 text-xs mt-0.5">{b.beispiel}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">E-Mail *</label>
                  <input type="email" value={firma.email} onChange={e => setFirma({ ...firma, email: e.target.value })}
                    placeholder="info@ihre-firma.de"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors" />
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Telefonnummer</label>
                  <input type="tel" value={firma.telefon} onChange={e => setFirma({ ...firma, telefon: e.target.value })}
                    placeholder="+49 461 12345"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── STEP 2: KI-Agent ─── */}
        {step === 2 && (
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-black mb-2">Gestalten Sie Ihren KI-Agenten</h1>
              <p className="text-zinc-400">Geben Sie Ihrem Agenten einen Namen und eine Stimme.</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-sm text-zinc-400 mb-2 block">Name des Agenten</label>
                <input type="text" value={agent.name} onChange={e => setAgent({ ...agent, name: e.target.value })}
                  placeholder="z.B. Sara, Lena, Max..."
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors" />
                <p className="text-xs text-zinc-600 mt-1">Dieser Name wird im Gespräch verwendet.</p>
              </div>

              <div>
                <label className="text-sm text-zinc-400 mb-3 block">Stimme & Persönlichkeit *</label>
                <div className="grid grid-cols-2 gap-3">
                  {STIMMEN.map(s => (
                    <button key={s.id} onClick={() => setAgent({ ...agent, stimme: s.id })}
                      className={`border rounded-xl p-4 text-left transition-all ${agent.stimme === s.id ? "border-violet-500 bg-violet-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"}`}>
                      <div className="text-2xl mb-2">{s.emoji}</div>
                      <div className={`font-semibold text-sm ${agent.stimme === s.id ? "text-violet-300" : ""}`}>{s.id}</div>
                      <div className="text-zinc-500 text-xs">{s.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-zinc-400">Begrüßungstext *</label>
                  <button onClick={generateBegruessung}
                    className="text-xs text-violet-400 hover:text-violet-300 border border-violet-500/30 px-3 py-1 rounded-lg transition-colors">
                    ✨ Auto-generieren
                  </button>
                </div>
                <textarea value={agent.begruessung} onChange={e => setAgent({ ...agent, begruessung: e.target.value })}
                  placeholder='z.B. "Guten Tag! Sie rufen bei Elektro Müller an. Mein Name ist Sara. Wie kann ich Ihnen helfen?"'
                  rows={4}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors resize-none" />
                {agent.begruessung && (
                  <div className="mt-3 bg-violet-500/10 border border-violet-500/20 rounded-xl p-4 font-mono text-sm">
                    <div className="text-xs text-violet-400 mb-2">🎙️ Vorschau</div>
                    <p className="text-zinc-200 leading-relaxed">"{agent.begruessung}"</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── STEP 3: Erreichbarkeit ─── */}
        {step === 3 && (
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-black mb-2">Wann ist Ihr Betrieb erreichbar?</h1>
              <p className="text-zinc-400">Der Agent meldet sich außerhalb der Zeiten mit einer Abwesenheitsnachricht.</p>
            </div>

            <div className="space-y-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-800 text-xs text-zinc-500 uppercase tracking-wider">Öffnungszeiten</div>
                <div className="divide-y divide-zinc-800">
                  {TAGE.map((tag, i) => (
                    <div key={tag} className="px-4 py-3 flex items-center gap-4">
                      <button onClick={() => updateZeit(tag, "aktiv", !zeiten[tag].aktiv)}
                        className={`w-10 h-6 rounded-full transition-all relative ${zeiten[tag].aktiv ? "bg-violet-600" : "bg-zinc-700"}`}>
                        <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${zeiten[tag].aktiv ? "left-5" : "left-1"}`} />
                      </button>
                      <span className={`w-8 text-sm font-semibold ${zeiten[tag].aktiv ? "text-white" : "text-zinc-600"}`}>{TAGE_FULL[i].slice(0, 2)}</span>
                      <span className={`hidden sm:block text-sm w-24 ${zeiten[tag].aktiv ? "text-zinc-300" : "text-zinc-600"}`}>{TAGE_FULL[i]}</span>
                      {zeiten[tag].aktiv ? (
                        <div className="flex items-center gap-2 flex-1">
                          <input type="time" value={zeiten[tag].von} onChange={e => updateZeit(tag, "von", e.target.value)}
                            className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500 w-28" />
                          <span className="text-zinc-600 text-sm">–</span>
                          <input type="time" value={zeiten[tag].bis} onChange={e => updateZeit(tag, "bis", e.target.value)}
                            className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-violet-500 w-28" />
                        </div>
                      ) : (
                        <span className="text-xs text-zinc-600 flex-1">Geschlossen</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Weiterleitungsnummer</label>
                  <input type="tel" value={weiterleitungs_nummer} onChange={e => setWeiterleitung(e.target.value)}
                    placeholder="+49 461 12345"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors" />
                  <p className="text-xs text-zinc-600 mt-1">Agent leitet komplexe Anrufe hierhin weiter</p>
                </div>
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Notfallnummer</label>
                  <input type="tel" value={notfall_nummer} onChange={e => setNotfall(e.target.value)}
                    placeholder="+49 157 12345678"
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 transition-colors" />
                  <p className="text-xs text-zinc-600 mt-1">Für echte Notfälle außerhalb der Öffnungszeiten</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── STEP 4: FAQ ─── */}
        {step === 4 && (
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-black mb-2">Häufige Fragen Ihrer Kunden</h1>
              <p className="text-zinc-400">Der Agent lernt diese Antworten und gibt sie automatisch am Telefon.</p>
            </div>

            <div className="space-y-5">
              {firma.branche && faq.length === 0 && (
                <button onClick={loadVorschlaege}
                  className="w-full border border-dashed border-violet-500/40 bg-violet-500/5 hover:bg-violet-500/10 rounded-xl p-4 text-violet-400 text-sm transition-all flex items-center justify-center gap-2">
                  ✨ Vorschläge für {firma.branche} laden
                </button>
              )}

              {faq.length > 0 && (
                <div className="space-y-3">
                  {faq.map((item, i) => (
                    <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 group">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-violet-300 mb-1">❓ {item.frage}</div>
                          <div className="text-sm text-zinc-400 leading-relaxed">💬 {item.antwort}</div>
                        </div>
                        <button onClick={() => removeFaq(i)}
                          className="text-zinc-700 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 shrink-0 text-lg">×</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-4 space-y-3">
                <div className="text-xs text-zinc-500 uppercase tracking-wider">+ Neue Frage hinzufügen</div>
                <input type="text" value={newFaq.frage} onChange={e => setNewFaq({ ...newFaq, frage: e.target.value })}
                  placeholder='Frage: z.B. "Wie lange dauert ein Termin?"'
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500" />
                <textarea value={newFaq.antwort} onChange={e => setNewFaq({ ...newFaq, antwort: e.target.value })}
                  placeholder='Antwort: z.B. "Ein normaler Termin dauert ca. 45 Minuten."'
                  rows={2}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500 resize-none" />
                <button onClick={addFaq} disabled={!newFaq.frage || !newFaq.antwort}
                  className="bg-zinc-700 hover:bg-zinc-600 disabled:opacity-40 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                  Hinzufügen
                </button>
              </div>

              <div className="bg-zinc-800/50 rounded-xl p-4 text-xs text-zinc-500">
                💡 <strong className="text-zinc-400">Tipp:</strong> Fügen Sie 5–10 häufige Fragen hinzu. Je mehr der Agent weiß, desto besser kann er Ihren Kunden helfen. Sie können jederzeit weitere Fragen ergänzen.
              </div>
            </div>
          </div>
        )}

        {/* ─── STEP 5: Fertig ─── */}
        {step === 5 && (
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg shadow-violet-500/30">
              🎉
            </div>
            <h1 className="text-3xl font-black mb-3">Ihr Agent ist konfiguriert!</h1>
            <p className="text-zinc-400 mb-8 max-w-md mx-auto">
              Wir haben Ihre Einstellungen gespeichert. Das AiDLER-Team richtet Ihren SprachAgent innerhalb von <strong className="text-white">24 Stunden</strong> ein.
            </p>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-left mb-8 max-w-md mx-auto">
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-4">Ihre Konfiguration</div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Firma</span>
                  <span className="font-semibold">{firma.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Branche</span>
                  <span>{BRANCHEN.find(b => b.id === firma.branche)?.emoji} {firma.branche}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Agent</span>
                  <span>{agent.name || "Sara"} · {agent.stimme}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">FAQ Einträge</span>
                  <span className="text-violet-400 font-semibold">{faq.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Öffnungstage</span>
                  <span className="text-violet-400 font-semibold">{Object.values(zeiten).filter(z => z.aktiv).length} Tage/Woche</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-4 text-sm text-zinc-300">
                📧 Bestätigung wurde an <strong>{firma.email}</strong> gesendet
              </div>
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                <a href="/SprachAgentDemo"
                  className="border border-zinc-700 hover:border-zinc-500 text-zinc-300 py-3 rounded-xl font-semibold text-sm text-center transition-colors">
                  Demo ansehen
                </a>
                <a href="/SprachAgentLanding"
                  className="bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold text-sm text-center transition-colors">
                  Zur Startseite →
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 5 && (
          <div className="flex gap-3 mt-10">
            {step > 1 && (
              <button onClick={() => setStep(s => s - 1)}
                className="border border-zinc-700 text-zinc-300 hover:text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                ← Zurück
              </button>
            )}
            {step < 4 ? (
              <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                className="flex-1 bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold transition-colors">
                Weiter →
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={saving}
                className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 disabled:opacity-40 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-violet-500/20">
                {saving ? "Wird gespeichert..." : "🚀 Agent aktivieren →"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
