import { useState } from "react";

const cars = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=90&auto=format&fit=crop",
    href: "/fahrzeuge/1",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&q=90&auto=format&fit=crop",
    href: "/fahrzeuge/2",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&q=90&auto=format&fit=crop",
    href: "/fahrzeuge/3",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=90&auto=format&fit=crop",
    href: "/fahrzeuge/4",
  },
];

export default function AktuelleAngebote() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      style={{
        background: "#0f1318",
        width: "100%",
        paddingTop: 56,
        fontFamily: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&display=swap"
      />

      {/* Tylko tytuł */}
      <div style={{ padding: "0 0 28px 40px" }}>
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(40px, 4vw, 64px)",
            fontWeight: 800,
            lineHeight: 1,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          Aktuelle Angebote
        </h2>
      </div>

      {/* Grid — 4 pełne kwadraty edge-to-edge */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 0,
          width: "100%",
        }}
      >
        {cars.map((car) => (
          <a
            key={car.id}
            href={car.href}
            onMouseEnter={() => setHoveredId(car.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              position: "relative",
              aspectRatio: "1 / 1",
              overflow: "hidden",
              cursor: "pointer",
              display: "block",
              textDecoration: "none",
              outline: hoveredId === car.id
                ? "3px solid #E53935"
                : "2px solid #0f1318",
              outlineOffset: -2,
              transition: "outline-color 0.25s ease",
              zIndex: hoveredId === car.id ? 2 : 1,
            }}
          >
            {/* Photo — fills entire square */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${car.img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                transform: hoveredId === car.id ? "scale(1.08)" : "scale(1)",
                transition: "transform 0.7s ease",
              }}
            />

            {/* Subtle vignette on hover */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: hoveredId === car.id
                  ? "rgba(0,0,0,0)"
                  : "rgba(0,0,0,0.15)",
                transition: "background 0.4s ease",
              }}
            />
          </a>
        ))}
      </div>
    </section>
  );
}
