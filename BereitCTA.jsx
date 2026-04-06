export default function BereitCTA() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: 480,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#111",
        fontFamily: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap"
      />

      {/* Background photo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=1800&q=90&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          filter: "brightness(0.32)",
        }}
      />

      {/* Red diagonal overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(229,57,53,0.55) 0%, rgba(0,0,0,0) 60%)",
        }}
      />

      {/* Top red line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background:
            "linear-gradient(to right, #E53935 0%, rgba(229,57,53,0.3) 60%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          textAlign: "center",
          padding: "80px 40px 100px",
          maxWidth: 860,
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "rgba(255,255,255,0.55)",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#E53935",
            }}
          />
          Norden Auto &amp; Services — Flensburg
        </div>

        {/* Title */}
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(56px, 7vw, 100px)",
            fontWeight: 800,
            lineHeight: 0.94,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            margin: "0 0 26px",
          }}
        >
          Bereit für{" "}
          <span style={{ color: "#E53935" }}>Ihren Termin?</span>
        </h2>

        {/* Subtitle */}
        <p
          style={{
            color: "rgba(255,255,255,0.52)",
            fontSize: 16,
            fontWeight: 400,
            fontFamily: "Arial, sans-serif",
            maxWidth: 460,
            margin: "0 auto 44px",
            lineHeight: 1.65,
            letterSpacing: 0,
          }}
        >
          Werkstattermin oder Probefahrt — wir sind für Sie da.
          Jetzt kontaktieren.
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <a
            href="/termin"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "#E53935",
              color: "#fff",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "18px 38px",
              borderRadius: 4,
              textDecoration: "none",
            }}
          >
            🔧 Werkstatt-Termin
          </a>
          <a
            href="/fahrzeuge"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "transparent",
              color: "#fff",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "17px 38px",
              borderRadius: 4,
              textDecoration: "none",
              border: "1.5px solid rgba(255,255,255,0.35)",
            }}
          >
            Fahrzeuge entdecken →
          </a>
        </div>
      </div>

      {/* Phone strip bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "rgba(0,0,0,0.5)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          padding: "13px",
          color: "rgba(255,255,255,0.48)",
          fontSize: 13,
          fontFamily: "Arial, sans-serif",
        }}
      >
        Telefonisch erreichbar Mo–Fr 8–18 Uhr &nbsp;·&nbsp;{" "}
        <strong style={{ color: "rgba(255,255,255,0.82)", fontWeight: 600 }}>
          📞 04639 783 0025
        </strong>
      </div>
    </section>
  );
}
