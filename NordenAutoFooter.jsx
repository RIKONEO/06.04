import { useState } from "react";

const TRUST = [
  { icon: "🏆", label: "Meisterbetrieb",      sub: "Zertifiziert & geprüft"  },
  { icon: "🛡",  label: "12 Monate Garantie",  sub: "Auf alle Arbeiten"        },
  { icon: "⚡",  label: "Express-Service",      sub: "Schnelle Abwicklung"      },
  { icon: "👥", label: "Persönliche Beratung", sub: "Immer für Sie da"         },
];

const NAV_LINKS    = ["Startseite", "Werkstatt-Services", "Fahrzeuge kaufen", "Über uns", "Kontakt"];
const SERVICE_LINKS = ["Inspektion & Wartung", "Bremsenservice", "Motordiagnose", "Reifenservice", "Karosseriearbeiten", "HU/AU Vorbereitung"];

const CONTACT = [
  { icon: "📍", label: "Adresse",         val: "Hauptstrasse 1\n24980 Wallsbüll",                    href: null },
  { icon: "📞", label: "Telefon",         val: "04639 783 0025",                                      href: "tel:046397830025" },
  { icon: "💬", label: "WhatsApp",        val: "Nachricht senden",                                    href: "https://wa.me/49463978300025" },
  { icon: "✉️", label: "E-Mail",          val: "norden.nas@yahoo.com",                                href: "mailto:norden.nas@yahoo.com" },
  { icon: "🕐", label: "Öffnungszeiten",  val: "Mo–Fr: 08:00 – 18:00\nSa: 09:00 – 14:00\nSo: Geschlossen", href: null, redLast: true },
];

// ── Tiny sub-components ──────────────────────────────────

function TrustItem({ icon, label, sub }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ padding: "28px 32px", display: "flex", alignItems: "center", gap: 14,
        borderRight: "1px solid rgba(255,255,255,.06)", position: "relative", overflow: "hidden",
        background: h ? "rgba(229,57,53,.04)" : "transparent", transition: "background .25s", cursor: "default" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 3, background: "#E53935",
        transform: h ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform .3s" }} />
      <div style={{ width: 42, height: 42, borderRadius: 4, background: h ? "#E53935" : "rgba(229,57,53,.12)",
        border: `1px solid ${h ? "#E53935" : "rgba(229,57,53,.25)"}`, display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: 18, flexShrink: 0, transition: "background .25s" }}>
        {icon}
      </div>
      <div>
        <div style={{ color: "#fff", fontSize: 17, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", lineHeight: 1 }}>{label}</div>
        <div style={{ color: "rgba(255,255,255,.35)", fontSize: 11, fontFamily: "Arial,sans-serif", marginTop: 3 }}>{sub}</div>
      </div>
    </div>
  );
}

function FooterLink({ children, href = "#" }) {
  const [h, setH] = useState(false);
  return (
    <a href={href} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: "block", color: h ? "#fff" : "rgba(255,255,255,.38)", fontSize: 14, fontWeight: 600,
        textDecoration: "none", letterSpacing: ".02em", padding: "5px 0", paddingLeft: h ? 6 : 0,
        transition: "color .2s, padding-left .2s", textTransform: "uppercase" }}>
      {children}
    </a>
  );
}

function SocialBtn({ children, href = "#" }) {
  const [h, setH] = useState(false);
  return (
    <a href={href} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ width: 38, height: 38, borderRadius: 4, border: `1px solid ${h ? "#E53935" : "rgba(255,255,255,.12)"}`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer",
        color: h ? "#fff" : "rgba(255,255,255,.5)", background: h ? "rgba(229,57,53,.1)" : "transparent",
        textDecoration: "none", transition: "all .2s" }}>
      {children}
    </a>
  );
}

// ── MAIN ─────────────────────────────────────────────────
export default function NordenAutoFooter() {
  return (
    <footer style={{ background: "#0a0d10", fontFamily: "'Barlow Condensed','Arial Narrow',Arial,sans-serif" }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap" />

      {/* ── TRUST BAR ── */}
      <div style={{ background: "#0f1318", borderTop: "1px solid rgba(255,255,255,.06)", borderBottom: "1px solid rgba(255,255,255,.06)",
        display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
        {TRUST.map((t, i) => (
          <div key={t.label} style={{ borderRight: i < 3 ? "1px solid rgba(255,255,255,.06)" : "none" }}>
            <TrustItem {...t} />
          </div>
        ))}
      </div>

      {/* ── MAIN FOOTER ── */}
      <div style={{ padding: "72px 48px 56px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 48,
        borderBottom: "1px solid rgba(255,255,255,.06)" }}>

        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: 8, background: "#E53935", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🚗</div>
            <div>
              <div style={{ color: "#fff", fontSize: 22, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", lineHeight: 1 }}>Norden Auto</div>
              <div style={{ color: "rgba(255,255,255,.35)", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", marginTop: 2 }}>&amp; Services</div>
            </div>
          </div>
          <p style={{ color: "rgba(255,255,255,.38)", fontSize: 13, fontFamily: "Arial,sans-serif", lineHeight: 1.65, marginBottom: 28 }}>
            Ihre vertrauenswürdige Autowerkstatt und Händler seit 2010. Professionelle Reparaturen und hochwertige Gebrauchtwagen in Wallsbüll.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <SocialBtn href="#">f</SocialBtn>
            <SocialBtn href="#">☆</SocialBtn>
            <SocialBtn href="#">▶</SocialBtn>
            <SocialBtn href="#">💬</SocialBtn>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 22, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 16, height: 2, background: "#E53935" }} /> Navigation
          </div>
          {NAV_LINKS.map(l => <FooterLink key={l}>{l}</FooterLink>)}
        </div>

        {/* Services */}
        <div>
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 22, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 16, height: 2, background: "#E53935" }} /> Werkstatt
          </div>
          {SERVICE_LINKS.map(l => <FooterLink key={l}>{l}</FooterLink>)}
        </div>

        {/* Contact */}
        <div>
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 22, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 16, height: 2, background: "#E53935" }} /> Kontakt
          </div>
          {CONTACT.map(c => (
            <div key={c.label} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 3, background: "rgba(229,57,53,.1)", border: "1px solid rgba(229,57,53,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0, marginTop: 1 }}>
                {c.icon}
              </div>
              <div>
                <div style={{ color: "rgba(255,255,255,.3)", fontSize: 9, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 2 }}>{c.label}</div>
                <div style={{ color: "rgba(255,255,255,.75)", fontSize: 13, fontWeight: 700, letterSpacing: ".02em", textTransform: "uppercase", lineHeight: 1.5 }}>
                  {c.val.split("\n").map((line, i, arr) => (
                    <span key={i}>
                      {c.href && i === 0 ? <a href={c.href} style={{ color: "inherit", textDecoration: "none" }}>{line}</a> : (
                        c.redLast && i === arr.length - 1 ? <span style={{ color: "rgba(229,57,53,.75)" }}>{line}</span> : line
                      )}
                      {i < arr.length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div style={{ background: "#07090b", padding: "18px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ color: "rgba(255,255,255,.25)", fontSize: 11, fontFamily: "Arial,sans-serif" }}>
          © 2026 <span style={{ color: "rgba(229,57,53,.7)" }}>Norden Auto &amp; Services</span>. Alle Rechte vorbehalten.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(229,57,53,.08)", border: "1px solid rgba(229,57,53,.2)", borderRadius: 3, padding: "5px 12px", color: "rgba(255,255,255,.4)", fontSize: 9, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#E53935" }} />
          N.A.S — Wallsbüll
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["Impressum", "Datenschutz", "AGB"].map(l => (
            <a key={l} href="#" style={{ color: "rgba(255,255,255,.25)", fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
