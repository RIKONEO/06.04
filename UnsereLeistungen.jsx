import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    id: 1,
    icon: "🔧",
    name: "Inspektion & Wartung",
    desc: "Komplette Fahrzeuginspektion nach Herstellervorgaben mit Ölwechsel und Filterwechsel.",
    price: "ab 149 €",
  },
  {
    id: 2,
    icon: "⚙️",
    name: "Große Inspektion",
    desc: "Nach Herstellerplan, umfassende Prüfung aller Fahrzeugsysteme und Sicherheitscheck.",
    price: "ab 250 €",
  },
  {
    id: 3,
    icon: "🔴",
    name: "Bremsenservice",
    desc: "Professionelle Bremsenprüfung, Bremsbelag- und Bremsscheibenwechsel aller Hersteller.",
    price: "ab 199 €",
  },
  {
    id: 4,
    icon: "🔌",
    name: "Motordiagnose",
    desc: "Computergestützte Fehlerdiagnose für alle Fahrzeugmarken — schnell und präzise.",
    price: "ab 89 €",
  },
  {
    id: 5,
    icon: "⭕",
    name: "Reifenservice",
    desc: "Reifenwechsel, Einlagerung, Auswuchten und Reifenverkauf — alle Marken und Größen.",
    price: "ab 59 €",
  },
  {
    id: 6,
    icon: "✨",
    name: "Karosserie & Lack",
    desc: "Unfallreparatur, Dellen entfernen, Lackierung und Smart Repair in Profiqualität.",
    price: "auf Anfrage",
  },
];

export default function UnsereLeistungen() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      style={{
        background: "#0f1318",
        width: "100%",
        fontFamily: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap"
      />

      {/* Header */}
      <div
        style={{
          padding: "64px 48px 52px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "#E53935",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />
            Werkstatt-Services
          </div>
          <h2
            style={{
              color: "#fff",
              fontSize: "clamp(52px, 6vw, 88px)",
              fontWeight: 800,
              lineHeight: 0.93,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Unsere<br />
            <span style={{ color: "#E53935" }}>Leistungen</span>
          </h2>
        </div>

        <div style={{ textAlign: "right", maxWidth: 320 }}>
          <p
            style={{
              color: "rgba(255,255,255,0.38)",
              fontSize: 14,
              fontFamily: "Arial, sans-serif",
              lineHeight: 1.6,
              marginBottom: 20,
              letterSpacing: 0,
            }}
          >
            Von der Inspektion bis zur Karosseriearbeit — wir bieten das volle Spektrum an KFZ-Services.
          </p>
          <a
            href="/werkstatt"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: "rgba(255,255,255,0.65)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "12px 24px",
              borderRadius: 3,
              border: "1.5px solid rgba(255,255,255,0.18)",
              textDecoration: "none",
            }}
          >
            Alle Services →
          </a>
        </div>
      </div>

      {/* Grid 3x2 — edge to edge */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
        }}
      >
        {services.map((s, idx) => {
          const isHovered = hoveredId === s.id;
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const totalRows = Math.ceil(services.length / 3);

          return (
            <div
              key={s.id}
              onMouseEnter={() => setHoveredId(s.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                position: "relative",
                minHeight: 280,
                padding: "44px 40px",
                borderRight: col < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
                borderBottom: row < totalRows - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                cursor: "pointer",
                background: isHovered ? "rgba(229,57,53,0.04)" : "transparent",
                transition: "background 0.25s ease",
                overflow: "hidden",
              }}
            >
              {/* Left red bar */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 3,
                  height: "100%",
                  background: "#E53935",
                  transform: isHovered ? "scaleY(1)" : "scaleY(0)",
                  transformOrigin: "top",
                  transition: "transform 0.3s ease",
                }}
              />

              {/* Icon */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 6,
                  background: isHovered ? "#E53935" : "rgba(229,57,53,0.14)",
                  border: `1px solid ${isHovered ? "#E53935" : "rgba(229,57,53,0.3)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  marginBottom: 22,
                  transition: "background 0.25s, border-color 0.25s",
                }}
              >
                {s.icon}
              </div>

              {/* Name */}
              <div
                style={{
                  color: "#fff",
                  fontSize: "clamp(22px, 2.5vw, 30px)",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                  lineHeight: 1,
                  marginBottom: 12,
                }}
              >
                {s.name}
              </div>

              {/* Desc */}
              <p
                style={{
                  color: "rgba(255,255,255,0.42)",
                  fontSize: 13,
                  fontFamily: "Arial, sans-serif",
                  fontWeight: 400,
                  lineHeight: 1.55,
                  marginBottom: 24,
                  letterSpacing: 0,
                }}
              >
                {s.desc}
              </p>

              {/* Price */}
              <div
                style={{
                  color: "#E53935",
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.02em",
                }}
              >
                {s.price}
              </div>

              {/* Arrow */}
              <div
                style={{
                  position: "absolute",
                  bottom: 28,
                  right: 28,
                  color: isHovered ? "#E53935" : "rgba(255,255,255,0.15)",
                  transform: isHovered ? "translate(3px, -3px)" : "translate(0,0)",
                  transition: "color 0.2s, transform 0.2s",
                }}
              >
                <ArrowUpRight size={22} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
