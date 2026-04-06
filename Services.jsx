import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowUpRight, ArrowLeft, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SEOHead from '@/components/SEOHead';

const F = "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif";

// ─── ICON MAP — Lucide string → emoji ────────────────────
// base44 stores icon as a string like "wrench", "cog", "car" etc.
// We map those to emojis so they render properly everywhere.
const ICON_MAP = {
  wrench:      "🔧",
  settings:    "⚙️",
  cog:         "⚙️",
  car:         "🚗",
  circle:      "⭕",
  "circle-dot":"⭕",
  paintbrush:  "🎨",
  shield:      "🛡",
  zap:         "⚡",
  tool:        "🔧",
  award:       "🏆",
  check:       "✅",
  alert:       "⚠️",
  thermometer: "🌡️",
  droplet:     "💧",
  wind:        "💨",
  star:        "⭐",
  clock:       "⏱",
  calendar:    "📅",
  phone:       "📞",
  map:         "📍",
  truck:       "🚛",
  wrench2:     "🔩",
};

function resolveIcon(iconStr) {
  if (!iconStr) return "🔧";
  // Already an emoji or unicode
  if (/\p{Emoji}/u.test(iconStr) && iconStr.length <= 4) return iconStr;
  // Lucide name lookup
  const lower = iconStr.toLowerCase().replace(/[^a-z-]/g, "");
  return ICON_MAP[lower] || "🔧";
}

// ─── DIAGNOSTIC QUESTIONS ────────────────────────────────
const DIAGNOSTIC_QUESTIONS = {
  Wartung: [
    {
      q: "Wann war die letzte Inspektion?",
      hint: "Ungefähre Angabe reicht",
      opts: [
        { icon: "🟢", label: "Weniger als 1 Jahr", hint: "Routinewartung" },
        { icon: "🟡", label: "1–2 Jahre",           hint: "Empfohlen"      },
        { icon: "🔴", label: "Mehr als 2 Jahre",    hint: "Dringend"       },
        { icon: "❓", label: "Unbekannt",            hint: "Gebrauchtwagen" },
      ],
    },
    {
      q: "Leuchtet eine Warnlampe?",
      hint: "Wählen Sie die passende",
      opts: [
        { icon: "🔧", label: "Service-Lampe",  hint: "Ölwechsel fällig" },
        { icon: "⚡", label: "Motorlampe",     hint: "Check Engine"     },
        { icon: "❌", label: "Keine",          hint: "Vorsorge"         },
        { icon: "🔋", label: "Batterie",       hint: "Startprobleme"    },
      ],
    },
  ],
  Diagnose: [
    {
      q: "Welche Lampe leuchtet?",
      hint: "",
      opts: [
        { icon: "🔶", label: "Motorlampe",  hint: "Check Engine"   },
        { icon: "⚡", label: "Elektrik",    hint: "CAN-Bus Fehler" },
        { icon: "🌡️", label: "Temperatur",  hint: "Überhitzung"    },
        { icon: "💨", label: "Abgas",       hint: "Partikelfilter" },
      ],
    },
  ],
  Karosserie: [
    {
      q: "Art des Schadens?",
      hint: "",
      opts: [
        { icon: "💥", label: "Unfallschaden", hint: "Versicherungsfall" },
        { icon: "🔵", label: "Dellen",        hint: "Smart Repair"      },
        { icon: "🎨", label: "Lackschaden",   hint: "Kratzer, Rost"     },
        { icon: "🪟", label: "Scheibe",       hint: "Chip oder Riss"    },
      ],
    },
  ],
  Reifen: [
    {
      q: "Was brauchen Sie?",
      hint: "",
      opts: [
        { icon: "🔄", label: "Reifenwechsel", hint: "Sommer/Winter"   },
        { icon: "🏪", label: "Einlagerung",   hint: "Räder einlagern" },
        { icon: "⚖️", label: "Auswuchten",    hint: "Vibration"       },
        { icon: "🆕", label: "Neue Reifen",   hint: "Kauf + Montage"  },
      ],
    },
  ],
  Sonderarbeiten: [],
};

const COMMON_STEPS = [
  { type: "vehicle", q: "Ihr Fahrzeug",            hint: "Marke, Modell und Kennzeichen" },
  { type: "contact", q: "Wunschtermin & Kontakt",  hint: "Wir bestätigen so schnell wie möglich" },
];

const faqs = [
  { q: "Wie lange dauert eine Inspektion?",      a: "Eine Inspektion dauert je nach Umfang zwischen 1–3 Stunden. Wir bieten Ihnen gerne einen Warteplatz oder einen Ersatzwagen an." },
  { q: "Bieten Sie auch Abholservice an?",        a: "Ja, im Raum Flensburg holen wir Ihr Fahrzeug gerne ab und bringen es nach der Reparatur zurück." },
  { q: "Welche Zahlungsarten werden akzeptiert?", a: "Wir akzeptieren Barzahlung, EC-Karte, Kreditkarte und bieten auch Ratenzahlung bei größeren Reparaturen an." },
  { q: "Arbeiten Sie mit Original-Ersatzteilen?", a: "Ja, wir verwenden ausschließlich Original-Ersatzteile oder qualitativ gleichwertige Teile." },
  { q: "Gibt es Garantie auf die Reparaturen?",   a: "Alle unsere Arbeiten haben 12 Monate Garantie. Bei Ersatzteilen gilt die Herstellergarantie." },
];

const CATEGORIES = ["Wartung", "Diagnose", "Karosserie", "Reifen", "Sonderarbeiten"];

const inputStyle = {
  background: "rgba(255,255,255,.05)",
  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: 4, padding: "13px 16px",
  color: "#fff", fontSize: 15,
  fontFamily: F, fontWeight: 600,
  outline: "none", width: "100%",
};

const labelStyle = {
  color: "rgba(255,255,255,.38)", fontSize: 10,
  fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase",
};

// ─── MAIN PAGE ───────────────────────────────────────────

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("Wartung");
  const [flowService, setFlowService] = useState(null);

  const { data: services = [], isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: () => base44.entities.Service.list("order"),
  });

  const filtered = services.filter(s => s.category === activeCategory);

  return (
    <>
      <SEOHead
        title="Werkstatt-Services – Norden Auto & Services"
        description="Professionelle KFZ-Services in Flensburg: Inspektion, Wartung, Reparatur, TÜV-Vorbereitung. Meisterbetrieb mit modernster Technik."
      />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap" />

      {/* ── HERO ── */}
      <section style={{ position: "relative", paddingTop: 140, paddingBottom: 100, background: "#0a0d10", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.2)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(229,57,53,.45) 0%, transparent 55%)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(to right, #E53935 0%, rgba(229,57,53,.3) 50%, transparent 100%)" }} />

        <div style={{ position: "relative", zIndex: 10, padding: "0 56px" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 18, fontFamily: F }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />
              Werkstatt-Services
            </div>
            <h1 style={{ color: "#fff", fontSize: "clamp(56px,7vw,100px)", fontWeight: 800, lineHeight: .9, textTransform: "uppercase", letterSpacing: "-.02em", margin: "0 0 28px", fontFamily: F }}>
              Unsere<br /><span style={{ color: "#E53935" }}>Leistungen</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,.48)", fontSize: 16, fontFamily: "Arial,sans-serif", maxWidth: 500, lineHeight: 1.65, marginBottom: 40 }}>
              Vom Ölwechsel bis zur Motorüberholung — unser Meisterbetrieb bietet das komplette Service-Spektrum auf höchstem Niveau.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[["🏆", "Meisterbetrieb"], ["🛡", "12 Mon. Garantie"], ["⚡", "Express-Service"]].map(([icon, label]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 4, padding: "10px 18px" }}>
                  <span style={{ fontSize: 16 }}>{icon}</span>
                  <span style={{ color: "rgba(255,255,255,.78)", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", fontFamily: F }}>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STICKY CATEGORY BAR ── */}
      <div style={{ background: "#0f1318", borderBottom: "1px solid rgba(255,255,255,.07)", position: "sticky", top: 0, zIndex: 40 }}>
        <div style={{ padding: "0 56px", display: "flex", gap: 0, overflowX: "auto" }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: "20px 28px",
              background: "none", border: "none",
              borderBottom: activeCategory === cat ? "3px solid #E53935" : "3px solid transparent",
              color: activeCategory === cat ? "#fff" : "rgba(255,255,255,.35)",
              fontSize: 13, fontWeight: 800, letterSpacing: ".1em",
              textTransform: "uppercase", cursor: "pointer",
              fontFamily: F, transition: "color .2s",
              whiteSpace: "nowrap", marginBottom: -1, flexShrink: 0,
            }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── SERVICE GRID — full width, no maxWidth constraint ── */}
      <section style={{ background: "#0f1318", paddingBottom: 0 }}>
        {isLoading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
            {[1,2,3,4,5,6].map(i => (
              <div key={i} style={{ minHeight: 320, background: i % 2 === 0 ? "rgba(255,255,255,.02)" : "rgba(255,255,255,.03)", borderRight: i % 3 < 2 ? "1px solid rgba(255,255,255,.06)" : "none", borderBottom: "1px solid rgba(255,255,255,.06)" }} />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
            {filtered.map((svc, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              const rows = Math.ceil(filtered.length / 3);
              return (
                <motion.div
                  key={svc.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ServiceTile
                    svc={svc}
                    col={col} row={row} totalRows={rows}
                    onClick={() => setFlowService(svc)}
                  />
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: "100px 56px", textAlign: "center", color: "rgba(255,255,255,.22)", fontFamily: F, fontSize: 20, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".12em" }}>
            Keine Services in dieser Kategorie.
          </div>
        )}
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: "#0a0d10", padding: "100px 0 100px", borderTop: "1px solid rgba(255,255,255,.06)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 56px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 16, fontFamily: F }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />
              FAQ
            </div>
            <h2 style={{ color: "#fff", fontSize: "clamp(40px,5vw,72px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.02em", lineHeight: .92, margin: 0, fontFamily: F }}>
              Häufige <span style={{ color: "#E53935" }}>Fragen</span>
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 4, padding: "0 24px", overflow: "hidden" }}
                className="border-0"
              >
                <AccordionTrigger
                  style={{ color: "#fff", fontFamily: F, fontSize: 17, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".02em", padding: "22px 0", textAlign: "left" }}
                  className="hover:no-underline [&>svg]:text-red-500"
                >
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent style={{ color: "rgba(255,255,255,.48)", fontFamily: "Arial,sans-serif", fontSize: 14, lineHeight: 1.7, paddingBottom: 22 }}>
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── BOOKING MODAL ── */}
      <AnimatePresence>
        {flowService && (
          <BookingFlow service={flowService} onClose={() => setFlowService(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── SERVICE TILE ─────────────────────────────────────────

function ServiceTile({ svc, col, row, totalRows, onClick }) {
  const [hovered, setHovered] = useState(false);
  const emoji = resolveIcon(svc.icon);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        position: "relative",
        minHeight: 320,
        padding: "52px 48px 44px",
        cursor: "pointer",
        overflow: "hidden",
        borderRight:  col < 2            ? "1px solid rgba(255,255,255,.07)" : "none",
        borderBottom: row < totalRows - 1 ? "1px solid rgba(255,255,255,.07)" : "none",
        background: hovered ? "rgba(229,57,53,.06)" : "transparent",
        transition: "background .3s ease",
      }}
    >
      {/* Left red hover bar */}
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: 3, height: "100%",
        background: "#E53935",
        transform: hovered ? "scaleY(1)" : "scaleY(0)",
        transformOrigin: "top",
        transition: "transform .35s ease",
      }} />

      {/* Icon — emoji, never broken Lucide string */}
      <div style={{
        width: 60, height: 60, borderRadius: 6,
        background: hovered ? "#E53935" : "rgba(229,57,53,.12)",
        border: `1px solid ${hovered ? "#E53935" : "rgba(229,57,53,.25)"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 26, marginBottom: 24,
        transition: "background .3s, border-color .3s",
        flexShrink: 0,
      }}>
        {emoji}
      </div>

      {/* Duration badge */}
      {svc.duration && (
        <div style={{
          position: "absolute", top: 20, right: 20,
          background: "rgba(0,0,0,.55)",
          border: "1px solid rgba(255,255,255,.1)",
          borderRadius: 3, padding: "4px 10px",
          color: "rgba(255,255,255,.45)", fontSize: 10,
          fontWeight: 700, letterSpacing: ".08em",
          textTransform: "uppercase", fontFamily: F,
        }}>
          ⏱ {svc.duration}
        </div>
      )}

      {/* Name */}
      <div style={{
        color: "#fff",
        fontSize: "clamp(20px, 2vw, 28px)",
        fontWeight: 800,
        textTransform: "uppercase",
        letterSpacing: "-.01em",
        lineHeight: 1,
        marginBottom: 12,
        fontFamily: F,
      }}>
        {svc.name}
      </div>

      {/* Description */}
      {svc.description && (
        <p style={{
          color: "rgba(255,255,255,.38)",
          fontSize: 13,
          fontFamily: "Arial, sans-serif",
          lineHeight: 1.6,
          marginBottom: 20,
        }}>
          {svc.description}
        </p>
      )}

      {/* Price */}
      {svc.price_from && (
        <div style={{
          color: "#E53935",
          fontSize: 18,
          fontWeight: 800,
          fontFamily: F,
          letterSpacing: ".02em",
        }}>
          ab {svc.price_from} €
        </div>
      )}

      {/* Arrow */}
      <div style={{
        position: "absolute", bottom: 24, right: 24,
        color: hovered ? "#E53935" : "rgba(255,255,255,.1)",
        transform: hovered ? "translate(3px,-3px)" : "translate(0,0)",
        transition: "color .2s, transform .2s",
      }}>
        <ArrowUpRight size={22} />
      </div>
    </div>
  );
}

// ─── BOOKING FLOW (RIGHT SLIDE-IN PANEL) ─────────────────

function BookingFlow({ service, onClose }) {
  const category = service.category || "Wartung";
  const diagnosticQs = (DIAGNOSTIC_QUESTIONS[category] || []).map(q => ({ ...q, type: "options" }));
  const allSteps = [...diagnosticQs, ...COMMON_STEPS];

  const [stepIdx, setStepIdx]       = useState(0);
  const [done, setDone]             = useState(false);
  const [selected, setSelected]     = useState(null);
  const [answers, setAnswers]       = useState({ service_name: service.name, service_id: service.id });
  const [vehicle, setVehicle]       = useState({ marke: "", modell: "", jahr: "", kz: "", km: "" });
  const [contact, setContact]       = useState({ name: "", tel: "", email: "", datum: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode]       = useState("");

  const step     = allSteps[stepIdx];
  const total    = allSteps.length;
  const progress = Math.round((stepIdx / total) * 100);

  const goBack = () => {
    if (stepIdx > 0) { setStepIdx(i => i - 1); setSelected(null); }
    else onClose();
  };

  const nextStep = () => {
    if (step.type === "options") setAnswers(a => ({ ...a, [`q${stepIdx}`]: selected }));
    setSelected(null);
    setStepIdx(i => i + 1);
  };

  const saveVehicle = () => {
    setAnswers(a => ({
      ...a,
      fahrzeug:    `${vehicle.marke} ${vehicle.modell}`,
      kennzeichen: vehicle.kz,
      baujahr:     vehicle.jahr,
    }));
    setStepIdx(i => i + 1);
  };

  const submitForm = async () => {
    setSubmitting(true);
    const ref = "NAS-" + Math.random().toString(36).substr(2, 6).toUpperCase();
    try {
      await base44.entities.BookingRequest.create({
        service_name:       service.name,
        service_id:         service.id,
        diagnostic_answers: JSON.stringify(
          Object.fromEntries(Object.entries(answers).filter(([k]) => k.startsWith("q")))
        ),
        fahrzeug:    answers.fahrzeug    || "",
        kennzeichen: answers.kennzeichen || "",
        baujahr:     answers.baujahr     || "",
        kontakt_name:  contact.name,
        kontakt_tel:   contact.tel,
        kontakt_email: contact.email,
        wunschtermin:  contact.datum || null,
        notizen:       contact.notes,
        ref_code:      ref,
        status:        "new",
      });
      setRefCode(ref);
      setDone(true);
    } catch (e) {
      console.error("BookingRequest.create failed:", e);
    }
    setSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.82)", zIndex: 100, display: "flex", alignItems: "stretch", justifyContent: "flex-end" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        style={{ width: "min(740px, 100vw)", background: "#0f1318", display: "flex", flexDirection: "column", height: "100vh", overflowY: "auto", position: "relative" }}
      >
        {/* Close btn */}
        <button onClick={onClose} style={{ position: "absolute", top: 20, right: 20, width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 10 }}>
          <X size={16} color="rgba(255,255,255,.55)" />
        </button>

        {/* Panel header */}
        <div style={{ padding: "32px 44px 24px", borderBottom: "1px solid rgba(255,255,255,.07)", background: "#0a0d10" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ background: "#E53935", color: "#fff", fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 3, letterSpacing: ".1em", fontFamily: F }}>
              Termin buchen
            </span>
            <span style={{ color: "rgba(255,255,255,.55)", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", fontFamily: F }}>
              {service.name}
            </span>
          </div>
          {!done && (
            <div style={{ color: "rgba(255,255,255,.22)", fontSize: 11, fontWeight: 600, letterSpacing: ".06em", fontFamily: F }}>
              Schritt {stepIdx + 1} von {total}
            </div>
          )}
        </div>

        {/* Progress bar */}
        {!done && (
          <div style={{ height: 3, background: "rgba(255,255,255,.06)" }}>
            <div style={{ height: "100%", width: progress + "%", background: "#E53935", transition: "width .45s ease" }} />
          </div>
        )}

        {/* Body */}
        <div style={{ flex: 1, padding: "44px" }}>

          {/* ── SUCCESS STATE ── */}
          {done ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 420, textAlign: "center" }}>
              <div style={{ width: 76, height: 76, borderRadius: "50%", background: "#E53935", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px" }}>
                <Check size={34} color="#fff" />
              </div>
              <h2 style={{ color: "#fff", fontSize: "clamp(36px,5vw,56px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.02em", marginBottom: 16, fontFamily: F }}>
                Anfrage<br /><span style={{ color: "#E53935" }}>Gesendet!</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,.42)", fontSize: 14, fontFamily: "Arial,sans-serif", maxWidth: 380, margin: "0 auto 28px", lineHeight: 1.65 }}>
                Wir melden uns innerhalb von 24 Stunden mit einem Terminvorschlag. Danke für Ihr Vertrauen!
              </p>
              <div style={{ background: "rgba(229,57,53,.1)", border: "1px solid rgba(229,57,53,.28)", borderRadius: 4, padding: "11px 22px", color: "rgba(255,255,255,.65)", fontSize: 12, fontWeight: 700, letterSpacing: ".12em", marginBottom: 32, fontFamily: F }}>
                REF: {refCode}
              </div>
              <button onClick={onClose} style={{ background: "transparent", border: "1.5px solid rgba(255,255,255,.18)", color: "rgba(255,255,255,.55)", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", padding: "13px 28px", borderRadius: 4, cursor: "pointer", fontFamily: F }}>
                ← Schließen
              </button>
            </div>

          ) : (
            <>
              <div style={{ color: "rgba(255,255,255,.2)", fontSize: 10, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 16, fontFamily: F }}>
                Schritt {stepIdx + 1} von {total}
              </div>
              <h2 style={{ color: "#fff", fontSize: "clamp(26px,3.5vw,42px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", lineHeight: .93, margin: "0 0 10px", fontFamily: F }}>
                {step?.q}
              </h2>
              <p style={{ color: "rgba(255,255,255,.3)", fontSize: 13, fontFamily: "Arial,sans-serif", marginBottom: 30 }}>
                {step?.hint}
              </p>

              {/* OPTIONS */}
              {step?.type === "options" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {step.opts.map(o => (
                    <div key={o.label} onClick={() => setSelected(o.label)} style={{
                      padding: "22px 18px",
                      background: selected === o.label ? "rgba(229,57,53,.16)" : "rgba(255,255,255,.04)",
                      border: `1.5px solid ${selected === o.label ? "#E53935" : "rgba(255,255,255,.09)"}`,
                      borderRadius: 5, cursor: "pointer", transition: "all .2s",
                    }}>
                      <div style={{ fontSize: 26, marginBottom: 10 }}>{o.icon}</div>
                      <div style={{ color: "#fff", fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", marginBottom: 4, fontFamily: F }}>
                        {o.label}
                      </div>
                      <div style={{ color: "rgba(255,255,255,.35)", fontSize: 12, fontFamily: "Arial,sans-serif" }}>
                        {o.hint}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* VEHICLE */}
              {step?.type === "vehicle" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  {[
                    { id: "marke",  label: "Marke *",       ph: "z.B. BMW"       },
                    { id: "modell", label: "Modell *",       ph: "z.B. 320d"      },
                    { id: "jahr",   label: "Baujahr",        ph: "z.B. 2019"      },
                    { id: "kz",     label: "Kennzeichen",    ph: "z.B. SL-AB 123" },
                    { id: "km",     label: "Kilometerstand", ph: "z.B. 85.000"    },
                  ].map(f => (
                    <div key={f.id} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                      <label style={labelStyle}>{f.label}</label>
                      <input
                        value={vehicle[f.id]}
                        onChange={e => setVehicle(v => ({ ...v, [f.id]: e.target.value }))}
                        placeholder={f.ph}
                        style={inputStyle}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* CONTACT */}
              {step?.type === "contact" && (
                <>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 22 }}>
                    {Object.entries(answers)
                      .filter(([k]) => k.startsWith("q") || k === "fahrzeug")
                      .map(([k, v]) => (
                        <div key={k} style={{ background: "rgba(229,57,53,.1)", border: "1px solid rgba(229,57,53,.25)", color: "rgba(255,255,255,.72)", fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "5px 10px", borderRadius: 3, fontFamily: F }}>
                          {v}
                        </div>
                      ))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    {[
                      { id: "name",  label: "Name *",      ph: "Vor- und Nachname" },
                      { id: "tel",   label: "Telefon *",   ph: "04639 ..."          },
                      { id: "email", label: "E-Mail",       ph: "name@email.de"     },
                      { id: "datum", label: "Wunschtermin", ph: "", type: "date"    },
                    ].map(f => (
                      <div key={f.id} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                        <label style={labelStyle}>{f.label}</label>
                        <input
                          type={f.type || "text"}
                          value={contact[f.id]}
                          onChange={e => setContact(c => ({ ...c, [f.id]: e.target.value }))}
                          placeholder={f.ph}
                          style={inputStyle}
                        />
                      </div>
                    ))}
                    <div style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: 5 }}>
                      <label style={labelStyle}>Anmerkungen</label>
                      <textarea
                        value={contact.notes}
                        onChange={e => setContact(c => ({ ...c, notes: e.target.value }))}
                        placeholder="Weitere Hinweise zum Fahrzeug oder Problem..."
                        rows={3}
                        style={{ ...inputStyle, resize: "none" }}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* NAV BUTTONS */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 36 }}>
                <button onClick={goBack} style={{ background: "transparent", border: "1.5px solid rgba(255,255,255,.12)", color: "rgba(255,255,255,.42)", fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "13px 24px", borderRadius: 4, cursor: "pointer", fontFamily: F }}>
                  ← Zurück
                </button>

                {step?.type === "options" && (
                  <button onClick={nextStep} disabled={!selected} style={{ background: selected ? "#E53935" : "rgba(229,57,53,.22)", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "15px 34px", borderRadius: 4, border: "none", cursor: selected ? "pointer" : "not-allowed", fontFamily: F }}>
                    Weiter →
                  </button>
                )}
                {step?.type === "vehicle" && (
                  <button onClick={saveVehicle} disabled={!vehicle.marke || !vehicle.modell} style={{ background: vehicle.marke && vehicle.modell ? "#E53935" : "rgba(229,57,53,.22)", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "15px 34px", borderRadius: 4, border: "none", cursor: vehicle.marke && vehicle.modell ? "pointer" : "not-allowed", fontFamily: F }}>
                    Weiter →
                  </button>
                )}
                {step?.type === "contact" && (
                  <button onClick={submitForm} disabled={!contact.name || !contact.tel || submitting} style={{ background: contact.name && contact.tel ? "#E53935" : "rgba(229,57,53,.22)", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "15px 34px", borderRadius: 4, border: "none", cursor: contact.name && contact.tel ? "pointer" : "not-allowed", fontFamily: F }}>
                    {submitting ? "Sende..." : "Termin anfragen ✓"}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
