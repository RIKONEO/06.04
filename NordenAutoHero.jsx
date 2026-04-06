import { useState } from "react";
import { motion } from "framer-motion";
import { Wrench, Car, ArrowRight, Phone } from "lucide-react";

const WERKSTATT_BG =
  "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920&q=90&auto=format&fit=crop";
const AUTOS_BG =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=90&auto=format&fit=crop";

export default function NordenAutoHero() {
  const [hovered, setHovered] = useState(null);

  const panels = [
    {
      id: "werkstatt",
      label: "Werkstatt",
      sublabel: "Inspektion · Reparatur · TÜV",
      icon: Wrench,
      cta: "Termin buchen",
      bg: WERKSTATT_BG,
      accent: "#E53935",
      tag: "Professioneller Service",
      href: "/werkstatt",
    },
    {
      id: "autos",
      label: "Fahrzeuge",
      sublabel: "Neu · Gebraucht · Ankauf",
      icon: Car,
      cta: "Fahrzeuge ansehen",
      bg: AUTOS_BG,
      accent: "#E53935",
      tag: "Geprüfte Qualität",
      href: "/fahrzeuge",
    },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: 560,
        display: "flex",
        flexDirection: "row",
        overflow: "hidden",
        fontFamily: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&display=swap"
      />

      {/* NAV */}
      <nav
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 2.5rem",
          height: 68,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "#E53935",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Car size={18} color="#fff" />
          </div>
          <div>
            <div
              style={{
                color: "#fff",
                fontSize: 17,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "0.02em",
              }}
            >
              Norden Auto
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              &amp; Services
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {["Startseite", "Werkstatt", "Fahrzeuge", "Über uns", "Kontakt"].map(
            (item) => (
              <a
                key={item}
                href="#"
                style={{
                  color: "rgba(255,255,255,0.82)",
                  fontSize: 14,
                  fontWeight: 500,
                  textDecoration: "none",
                  letterSpacing: "0.03em",
                }}
              >
                {item}
              </a>
            )
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a
            href="tel:046397830025"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: "rgba(255,255,255,0.82)",
              fontSize: 13,
              textDecoration: "none",
            }}
          >
            <Phone size={14} />
            04639 783 0025
          </a>
          <a
            href="/termin"
            style={{
              background: "#E53935",
              color: "#fff",
              padding: "8px 20px",
              borderRadius: 4,
              fontSize: 13,
              fontWeight: 700,
              textDecoration: "none",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Termin buchen
          </a>
        </div>
      </nav>

      {/* SPLIT PANELS */}
      {panels.map((panel, idx) => {
        const isHovered = hovered === panel.id;
        const otherHovered = hovered !== null && hovered !== panel.id;

        return (
          <motion.a
            key={panel.id}
            href={panel.href}
            onMouseEnter={() => setHovered(panel.id)}
            onMouseLeave={() => setHovered(null)}
            animate={{
              flex: otherHovered ? 0.38 : isHovered ? 0.62 : 0.5,
            }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              textDecoration: "none",
              display: "block",
            }}
          >
            {/* Photo background */}
            <motion.div
              animate={{ scale: isHovered ? 1.07 : 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${panel.bg})`,
                backgroundSize: "cover",
                backgroundPosition: idx === 0 ? "center right" : "center left",
              }}
            />

            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isHovered
                  ? "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.12) 100%)"
                  : "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.22) 100%)",
                transition: "background 0.4s ease",
              }}
            />

            {/* Vertical divider on right of left panel */}
            {idx === 0 && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 2,
                  height: "100%",
                  background:
                    "linear-gradient(to bottom, transparent 0%, rgba(229,57,53,0.7) 35%, rgba(229,57,53,0.7) 65%, transparent 100%)",
                  zIndex: 10,
                }}
              />
            )}

            {/* Tag top */}
            <div
              style={{
                position: "absolute",
                top: 90,
                left: idx === 0 ? 36 : "auto",
                right: idx === 1 ? 36 : "auto",
                zIndex: 5,
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(0,0,0,0.45)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 3,
                padding: "5px 12px",
                backdropFilter: "blur(6px)",
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: panel.accent,
                }}
              />
              <span
                style={{
                  color: "rgba(255,255,255,0.75)",
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                {panel.tag}
              </span>
            </div>

            {/* Bottom content */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "3rem 3.5rem",
                zIndex: 5,
              }}
            >
              <motion.div
                animate={{ y: isHovered ? -6 : 0 }}
                transition={{ duration: 0.35 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 52,
                  height: 52,
                  borderRadius: 4,
                  background: panel.accent,
                  marginBottom: 16,
                }}
              >
                <panel.icon size={24} color="#fff" />
              </motion.div>

              <div
                style={{
                  color: "#fff",
                  fontSize: "clamp(52px, 6vw, 84px)",
                  fontWeight: 800,
                  lineHeight: 0.92,
                  letterSpacing: "-0.01em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                  fontFamily:
                    "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
                }}
              >
                {panel.label}
              </div>

              <div
                style={{
                  color: "rgba(255,255,255,0.62)",
                  fontSize: 14,
                  fontWeight: 400,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 28,
                }}
              >
                {panel.sublabel}
              </div>

              <motion.div
                animate={{
                  x: isHovered ? 0 : -6,
                  opacity: isHovered ? 1 : 0.72,
                }}
                transition={{ duration: 0.3 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: isHovered
                    ? panel.accent
                    : "rgba(255,255,255,0.1)",
                  border: `1.5px solid ${
                    isHovered ? panel.accent : "rgba(255,255,255,0.3)"
                  }`,
                  color: "#fff",
                  padding: "12px 24px",
                  borderRadius: 4,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  backdropFilter: "blur(4px)",
                  transition: "background 0.3s ease, border-color 0.3s ease",
                }}
              >
                {panel.cta}
                <ArrowRight size={15} />
              </motion.div>
            </div>
          </motion.a>
        );
      })}

      {/* Center divider circle */}
      <div
        style={{
          position: "absolute",
          bottom: 44,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 20,
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: "#E53935",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 0 6px rgba(229,57,53,0.18)",
        }}
      >
        <div
          style={{
            width: 2,
            height: 16,
            background: "rgba(255,255,255,0.9)",
            borderRadius: 2,
          }}
        />
      </div>
    </div>
  );
}
