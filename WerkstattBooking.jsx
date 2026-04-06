import { useState } from "react";
import { ArrowUpRight, ArrowLeft, Check } from "lucide-react";

// ─── DATA ───────────────────────────────────────────────
const SERVICES = [
  { id: "inspektion", icon: "🔧", name: "Inspektion & Wartung", desc: "Ölwechsel, Filter, Herstellervorgaben", price: "ab 149 €" },
  { id: "gross",      icon: "⚙️",  name: "Große Inspektion",    desc: "Vollständiger Systemcheck nach Plan",  price: "ab 250 €" },
  { id: "bremsen",   icon: "🔴", name: "Bremsenservice",       desc: "Prüfung, Beläge, Scheiben",           price: "ab 199 €" },
  { id: "diagnose",  icon: "🔌", name: "Motordiagnose",        desc: "Computergestützte Fehleranalyse",      price: "ab 89 €"  },
  { id: "reifen",    icon: "⭕", name: "Reifenservice",        desc: "Wechsel, Einlagerung, Auswuchten",    price: "ab 59 €"  },
  { id: "karosserie",icon: "✨", name: "Karosserie & Lack",    desc: "Unfall, Dellen, Smart Repair",        price: "auf Anfrage" },
];

const FLOWS = {
  inspektion: [
    { q: "Wann war die letzte Inspektion?", hint: "Ungefähre Angabe reicht", opts: [
      { icon: "🟢", label: "Weniger als 1 Jahr", hint: "Routinewartung" },
      { icon: "🟡", label: "1–2 Jahre",           hint: "Empfohlen"      },
      { icon: "🔴", label: "Mehr als 2 Jahre",    hint: "Dringend"       },
      { icon: "❓", label: "Unbekannt",            hint: "Gebrauchtwagen" },
    ]},
    { q: "Leuchtet eine Warnlampe?", hint: "Wählen Sie die passende", opts: [
      { icon: "🔧", label: "Service-Lampe",  hint: "Ölwechsel fällig" },
      { icon: "⚡", label: "Motorlampe",     hint: "Check Engine"     },
      { icon: "❌", label: "Keine",          hint: "Vorsorge"         },
      { icon: "🔋", label: "Batterie",       hint: "Startprobleme"    },
    ]},
  ],
  bremsen: [
    { q: "Was haben Sie bemerkt?", hint: "Hauptproblem wählen", opts: [
      { icon: "🔊", label: "Quietschen",    hint: "Bremsbeläge verschlissen" },
      { icon: "📳", label: "Vibrieren",     hint: "Scheiben verzogen"        },
      { icon: "➡️", label: "Ziehen",        hint: "Bremse einseitig"         },
      { icon: "⬇️", label: "Pedal weich",   hint: "Bremsflüssigkeit?"        },
    ]},
    { q: "Welche Achse betroffen?", hint: "", opts: [
      { icon: "⬆️", label: "Vorne",     hint: "Hauptverschleiß"  },
      { icon: "⬇️", label: "Hinten",    hint: ""                 },
      { icon: "↔️", label: "Beide",     hint: "Komplettservice"  },
      { icon: "❓", label: "Unbekannt", hint: ""                 },
    ]},
  ],
  diagnose: [
    { q: "Welche Lampe leuchtet?", hint: "", opts: [
      { icon: "🔶", label: "Motorlampe",   hint: "Check Engine"    },
      { icon: "⚡", label: "Elektrik",     hint: "CAN-Bus Fehler"  },
      { icon: "🌡️", label: "Temperatur",   hint: "Überhitzung"     },
      { icon: "💨", label: "Abgas",        hint: "Partikelfilter"  },
    ]},
  ],
  reifen: [
    { q: "Was brauchen Sie?", hint: "", opts: [
      { icon: "🔄", label: "Reifenwechsel", hint: "Sommer/Winter"  },
      { icon: "🏪", label: "Einlagerung",   hint: "Räder einlagern" },
      { icon: "⚖️", label: "Auswuchten",    hint: "Vibration"       },
      { icon: "🆕", label: "Neue Reifen",   hint: "Kauf + Montage"  },
    ]},
  ],
  gross: [
    { q: "Kilometerstand des Fahrzeugs?", hint: "Ungefähr", opts: [
      { icon: "🟢", label: "Unter 60.000 km",    hint: "" },
      { icon: "🟡", label: "60.000–120.000 km",  hint: "" },
      { icon: "🟠", label: "120.000–200.000 km", hint: "" },
      { icon: "🔴", label: "Über 200.000 km",    hint: "Intensivcheck" },
    ]},
  ],
  karosserie: [
    { q: "Art des Schadens?", hint: "", opts: [
      { icon: "💥", label: "Unfallschaden", hint: "Versicherungsfall" },
      { icon: "🔵", label: "Dellen",        hint: "Smart Repair"      },
      { icon: "🎨", label: "Lackschaden",   hint: "Kratzer, Rost"     },
      { icon: "🪟", label: "Scheibe",       hint: "Chip oder Riss"    },
    ]},
  ],
};

const COMMON_STEPS = [
  { type: "vehicle", q: "Ihr Fahrzeug",            hint: "Marke, Modell und Kennzeichen" },
  { type: "contact", q: "Wunschtermin & Kontakt",  hint: "Wir bestätigen so schnell wie möglich" },
];

// ─── MAIN COMPONENT ──────────────────────────────────────
export default function WerkstattBooking() {
  const [page, setPage] = useState("grid"); // grid | flow | success
  const [service, setService] = useState(null);
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [vehicle, setVehicle] = useState({ marke: "", modell: "", jahr: "", kz: "", km: "", getriebe: "" });
  const [contact, setContact] = useState({ name: "", tel: "", email: "", datum: "", notes: "" });
  const [refCode, setRefCode] = useState("");

  const startFlow = (svc) => {
    const specific = (FLOWS[svc.id] || []).map(s => ({ ...s, type: "options" }));
    const allSteps = [...specific, ...COMMON_STEPS];
    setService(svc);
    setSteps(allSteps);
    setStepIdx(0);
    setAnswers({ service: svc.name });
    setSelected(null);
    setPage("flow");
  };

  const goBack = () => {
    if (stepIdx > 0) { setStepIdx(i => i - 1); setSelected(null); }
    else setPage("grid");
  };

  const nextStep = () => {
    const newAnswers = stepIdx < steps.length && steps[stepIdx].type === "options"
      ? { ...answers, [`q${stepIdx}`]: selected }
      : answers;
    setAnswers(newAnswers);
    setSelected(null);
    setStepIdx(i => i + 1);
  };

  const saveVehicle = () => {
    setAnswers(a => ({ ...a, fahrzeug: `${vehicle.marke} ${vehicle.modell}`, kennzeichen: vehicle.kz, baujahr: vehicle.jahr }));
    setStepIdx(i => i + 1);
  };

  const submitForm = async () => {
    const finalAnswers = { ...answers, kontakt_name: contact.name, kontakt_tel: contact.tel, kontakt_email: contact.email, wunschtermin: contact.datum, notizen: contact.notes };
    const ref = "NAS-" + Math.random().toString(36).substr(2, 6).toUpperCase();
    setRefCode(ref);
    // base44: await BookingRequest.create({ ...finalAnswers, ref_code: ref, status: "new" });
    setPage("success");
  };

  const step = steps[stepIdx];
  const total = steps.length;
  const progress = Math.round((stepIdx / total) * 100);

  // ── GRID ────────────────────────────────────────────────
  if (page === "grid") return (
    <div style={{ background: "#0f1318", width: "100%", fontFamily: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif" }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap" />

      <div style={{ padding: "64px 48px 52px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 14 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />
            Werkstatt-Services
          </div>
          <h1 style={{ color: "#fff", fontSize: "clamp(52px,6vw,88px)", fontWeight: 800, lineHeight: .93, textTransform: "uppercase", letterSpacing: "-.02em", margin: 0 }}>
            Unsere<br /><span style={{ color: "#E53935" }}>Leistungen</span>
          </h1>
        </div>
        <p style={{ color: "rgba(255,255,255,.35)", fontSize: 14, fontFamily: "Arial,sans-serif", lineHeight: 1.6, maxWidth: 300, textAlign: "right" }}>
          Wählen Sie einen Service — wir führen Sie durch eine kurze Diagnose zur Terminbuchung.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
        {SERVICES.map((s, i) => {
          const col = i % 3; const row = Math.floor(i / 3); const rows = Math.ceil(SERVICES.length / 3);
          return (
            <ServiceCard key={s.id} s={s} col={col} row={row} totalRows={rows} onClick={() => startFlow(s)} />
          );
        })}
      </div>
    </div>
  );

  // ── SUCCESS ─────────────────────────────────────────────
  if (page === "success") return (
    <div style={{ background: "#0f1318", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", padding: "80px 40px", fontFamily: "'Barlow Condensed',Arial,sans-serif" }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap" />
      <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#E53935", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px" }}>
        <Check size={36} color="#fff" />
      </div>
      <h2 style={{ color: "#fff", fontSize: "clamp(40px,5vw,72px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.02em", marginBottom: 16 }}>
        Anfrage<br /><span style={{ color: "#E53935" }}>Gesendet!</span>
      </h2>
      <p style={{ color: "rgba(255,255,255,.45)", fontSize: 15, fontFamily: "Arial,sans-serif", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.6 }}>
        Wir melden uns innerhalb von 24 Stunden mit einem Terminvorschlag. Danke für Ihr Vertrauen!
      </p>
      <div style={{ background: "rgba(229,57,53,.12)", border: "1px solid rgba(229,57,53,.3)", borderRadius: 4, padding: "12px 24px", color: "rgba(255,255,255,.7)", fontSize: 13, fontWeight: 700, letterSpacing: ".1em", marginBottom: 36 }}>
        REF: {refCode}
      </div>
      <button onClick={() => setPage("grid")} style={{ background: "transparent", border: "1.5px solid rgba(255,255,255,.2)", color: "rgba(255,255,255,.65)", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", padding: "14px 28px", borderRadius: 4, cursor: "pointer" }}>
        ← Zurück zur Übersicht
      </button>
    </div>
  );

  // ── FLOW ─────────────────────────────────────────────────
  return (
    <div style={{ background: "#0f1318", minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "'Barlow Condensed',Arial,sans-serif" }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap" />

      {/* Header */}
      <div style={{ padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,.06)", background: "#0a0d10" }}>
        <button onClick={goBack} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,.5)", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", background: "none", border: "1px solid rgba(255,255,255,.15)", borderRadius: 3, padding: "8px 14px", cursor: "pointer" }}>
          <ArrowLeft size={13} /> Zurück
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,.7)", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em" }}>
          <span style={{ fontSize: 18 }}>{service?.icon}</span>
          {service?.name}
          <span style={{ background: "#E53935", color: "#fff", fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 3, letterSpacing: ".1em" }}>Termin buchen</span>
        </div>
        <div style={{ color: "rgba(255,255,255,.3)", fontSize: 12, fontWeight: 600, letterSpacing: ".06em" }}>
          Schritt {stepIdx + 1} / {total}
        </div>
      </div>

      {/* Progress */}
      <div style={{ height: 3, background: "rgba(255,255,255,.07)" }}>
        <div style={{ height: "100%", width: progress + "%", background: "#E53935", transition: "width .4s ease" }} />
      </div>

      {/* Step body */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 40px" }}>
        <div style={{ width: "100%", maxWidth: 760 }}>
          <div style={{ color: "rgba(255,255,255,.25)", fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 16 }}>
            Schritt {stepIdx + 1} von {total}
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", lineHeight: .95, margin: "0 0 10px" }}>
            {step?.q}
          </h2>
          <p style={{ color: "rgba(255,255,255,.35)", fontSize: 14, fontFamily: "Arial,sans-serif", marginBottom: 36 }}>{step?.hint}</p>

          {step?.type === "options" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
              {step.opts.map((o) => (
                <div key={o.label} onClick={() => setSelected(o.label)} style={{
                  position: "relative", padding: "24px 20px",
                  background: selected === o.label ? "rgba(229,57,53,.15)" : "rgba(255,255,255,.04)",
                  border: `1.5px solid ${selected === o.label ? "#E53935" : "rgba(255,255,255,.1)"}`,
                  borderRadius: 5, cursor: "pointer", transition: "all .2s",
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{o.icon}</div>
                  <div style={{ color: "#fff", fontSize: 16, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", marginBottom: 4 }}>{o.label}</div>
                  <div style={{ color: "rgba(255,255,255,.4)", fontSize: 12, fontFamily: "Arial,sans-serif" }}>{o.hint}</div>
                </div>
              ))}
            </div>
          )}

          {step?.type === "vehicle" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 8 }}>
              {[
                { id: "marke",    label: "Marke *",       ph: "z.B. BMW",      required: true  },
                { id: "modell",   label: "Modell *",      ph: "z.B. 320d",     required: true  },
                { id: "jahr",     label: "Baujahr",       ph: "z.B. 2019",     required: false },
                { id: "kz",       label: "Kennzeichen",   ph: "z.B. SL-AB 123",required: false },
                { id: "km",       label: "Kilometerstand",ph: "z.B. 85.000",   required: false },
              ].map(f => (
                <div key={f.id} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ color: "rgba(255,255,255,.4)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>{f.label}</label>
                  <input value={vehicle[f.id]} onChange={e => setVehicle(v => ({ ...v, [f.id]: e.target.value }))}
                    placeholder={f.ph}
                    style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, padding: "14px 16px", color: "#fff", fontSize: 15, fontFamily: "inherit", fontWeight: 600, outline: "none" }} />
                </div>
              ))}
            </div>
          )}

          {step?.type === "contact" && (
            <>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                {Object.entries(answers).filter(([k]) => k !== "service").map(([k, v]) => (
                  <div key={k} style={{ background: "rgba(229,57,53,.12)", border: "1px solid rgba(229,57,53,.3)", color: "rgba(255,255,255,.8)", fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "6px 12px", borderRadius: 3 }}>{v}</div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 8 }}>
                {[
                  { id: "name",  label: "Name *",        ph: "Vor- und Nachname", full: false },
                  { id: "tel",   label: "Telefon *",     ph: "04639 ...",          full: false },
                  { id: "email", label: "E-Mail",        ph: "name@email.de",      full: false },
                  { id: "datum", label: "Wunschtermin",  ph: "",  type: "date",    full: false },
                ].map(f => (
                  <div key={f.id} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ color: "rgba(255,255,255,.4)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>{f.label}</label>
                    <input type={f.type || "text"} value={contact[f.id]} onChange={e => setContact(c => ({ ...c, [f.id]: e.target.value }))}
                      placeholder={f.ph}
                      style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, padding: "14px 16px", color: "#fff", fontSize: 15, fontFamily: "inherit", fontWeight: 600, outline: "none" }} />
                  </div>
                ))}
                <div style={{ gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: 6 }}>
                  <label style={{ color: "rgba(255,255,255,.4)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>Anmerkungen</label>
                  <textarea value={contact.notes} onChange={e => setContact(c => ({ ...c, notes: e.target.value }))}
                    placeholder="Weitere Hinweise zum Fahrzeug oder Problem..." rows={3}
                    style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, padding: "14px 16px", color: "#fff", fontSize: 15, fontFamily: "inherit", fontWeight: 600, outline: "none", resize: "none" }} />
                </div>
              </div>
            </>
          )}

          {/* Nav */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 36 }}>
            <button onClick={goBack} style={{ background: "transparent", border: "1.5px solid rgba(255,255,255,.15)", color: "rgba(255,255,255,.5)", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "15px 28px", borderRadius: 4, cursor: "pointer" }}>
              ← Zurück
            </button>

            {step?.type === "options" && (
              <button onClick={nextStep} disabled={!selected} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: selected ? "#E53935" : "rgba(229,57,53,.3)", color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "16px 36px", borderRadius: 4, border: "none", cursor: selected ? "pointer" : "not-allowed" }}>
                Weiter →
              </button>
            )}
            {step?.type === "vehicle" && (
              <button onClick={saveVehicle} disabled={!vehicle.marke || !vehicle.modell} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: vehicle.marke && vehicle.modell ? "#E53935" : "rgba(229,57,53,.3)", color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "16px 36px", borderRadius: 4, border: "none", cursor: vehicle.marke && vehicle.modell ? "pointer" : "not-allowed" }}>
                Weiter →
              </button>
            )}
            {step?.type === "contact" && (
              <button onClick={submitForm} disabled={!contact.name || !contact.tel} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: contact.name && contact.tel ? "#E53935" : "rgba(229,57,53,.3)", color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "16px 36px", borderRadius: 4, border: "none", cursor: contact.name && contact.tel ? "pointer" : "not-allowed" }}>
                Termin anfragen ✓
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SERVICE CARD ────────────────────────────────────────
function ServiceCard({ s, col, row, totalRows, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={onClick} style={{
      position: "relative", minHeight: 280, padding: "44px 40px", cursor: "pointer", overflow: "hidden",
      borderRight: col < 2 ? "1px solid rgba(255,255,255,.06)" : "none",
      borderBottom: row < totalRows - 1 ? "1px solid rgba(255,255,255,.06)" : "none",
      background: hovered ? "rgba(229,57,53,.05)" : "transparent", transition: "background .25s",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: "#E53935", transform: hovered ? "scaleY(1)" : "scaleY(0)", transformOrigin: "top", transition: "transform .3s" }} />
      <div style={{ width: 56, height: 56, borderRadius: 6, background: hovered ? "#E53935" : "rgba(229,57,53,.14)", border: `1px solid ${hovered ? "#E53935" : "rgba(229,57,53,.3)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 22, transition: "background .25s" }}>
        {s.icon}
      </div>
      <div style={{ color: "#fff", fontSize: "clamp(20px,2.2vw,28px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", lineHeight: 1, marginBottom: 10 }}>{s.name}</div>
      <p style={{ color: "rgba(255,255,255,.4)", fontSize: 13, fontFamily: "Arial,sans-serif", lineHeight: 1.5, marginBottom: 20 }}>{s.desc}</p>
      <div style={{ color: "#E53935", fontSize: 17, fontWeight: 800 }}>{s.price}</div>
      <div style={{ position: "absolute", bottom: 24, right: 24, color: hovered ? "#E53935" : "rgba(255,255,255,.15)", transform: hovered ? "translate(3px,-3px)" : "translate(0,0)", transition: "color .2s, transform .2s" }}>
        <ArrowUpRight size={22} />
      </div>
    </div>
  );
}
