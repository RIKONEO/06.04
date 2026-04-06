export default function IhrPartner() {
  return (
    <section
      style={{
        width: "100%",
        minHeight: 560,
        display: "flex",
        overflow: "hidden",
        fontFamily: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap"
      />

      {/* LEFT — Google Map + info strip */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 560 }}>

        {/* Map */}
        <div style={{ flex: 1, position: "relative", minHeight: 380 }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2297.5!2d9.2621!3d54.9012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zTm9yZGVuIEF1dG8gJiBTZXJ2aWNlcywgV2FsbHNiw7xsbA!5e0!3m2!1sde!2sde!4v1700000000000!5m2!1sde!2sde&q=Norden+Auto+Service+Wallsb%C3%BCll&zoom=15"
            title="N.A.S Norden Auto & Services"
            allowFullScreen
            loading="lazy"
            style={{ width: "100%", height: "100%", border: "none", display: "block", filter: "grayscale(0.25) contrast(1.05)" }}
          />

          {/* Route pill */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              zIndex: 10,
              background: "rgba(15,19,24,0.92)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 4,
              padding: "10px 16px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 4,
                background: "#E53935",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                flexShrink: 0,
              }}
            >
              📍
            </div>
            <div>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                N.A.S Norden Auto &amp; Services
              </div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, fontFamily: "Arial, sans-serif", marginTop: 1 }}>
                Hauptstrasse 1 · Wallsbüll
              </div>
            </div>
          </div>
        </div>

        {/* Info strip */}
        <div
          style={{
            background: "#0f1318",
            padding: "20px 28px",
            display: "flex",
            gap: 28,
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {[
            { label: "Mo–Fr", val: "08:00 – 18:00" },
            { label: "Samstag", val: "09:00 – 13:00" },
            { label: "Telefon", val: "04639 783 0025" },
          ].map(({ label, val }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#E53935", flexShrink: 0 }} />
              <div>
                <div style={{ color: "rgba(255,255,255,0.38)", fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {label}
                </div>
                <div style={{ color: "rgba(255,255,255,0.82)", fontSize: 13, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  {val}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — content */}
      <div
        style={{
          flex: 1,
          background: "#0f1318",
          display: "flex",
          alignItems: "center",
          padding: "64px 64px 64px 72px",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: "linear-gradient(to bottom, transparent, #E53935 30%, #E53935 70%, transparent)" }} />

        <div style={{ width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />
            Über uns
          </div>

          <h2 style={{ color: "#fff", fontSize: "clamp(38px, 4vw, 64px)", fontWeight: 800, lineHeight: 0.95, textTransform: "uppercase", letterSpacing: "-0.02em", margin: "0 0 22px" }}>
            Ihr Partner für<br />Fahrzeuge in<br />
            <span style={{ color: "#E53935" }}>Wallsbüll</span>
          </h2>

          <p style={{ color: "rgba(255,255,255,0.48)", fontSize: 14, fontFamily: "Arial, sans-serif", lineHeight: 1.65, maxWidth: 400, marginBottom: 36, letterSpacing: 0 }}>
            Seit 2010 Ihre vertrauenswürdige Adresse für professionelle KFZ-Reparaturen und hochwertige Gebrauchtwagen. Modernste Ausstattung auf über 800 m² — zertifizierte Meister, erstklassiger Service.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 28px", marginBottom: 36 }}>
            {[
              { icon: "🏆", label: "Meisterwerkstatt" },
              { icon: "👥", label: "Fachpersonal" },
              { icon: "🛡", label: "Garantie" },
              { icon: "⚡", label: "Schneller Service" },
            ].map(({ icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.72)", fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                <div style={{ width: 28, height: 28, borderRadius: 3, background: "rgba(229,57,53,0.14)", border: "1px solid rgba(229,57,53,0.28)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>
                  {icon}
                </div>
                {label}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 28, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 28, marginBottom: 36 }}>
            {[["15+", "Jahre Erfahrung"], ["800m²", "Werkstattfläche"], ["3k+", "Kunden"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ color: "#fff", fontSize: 40, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em" }}>
                  {num.replace(/[^0-9]/g, "")}<span style={{ color: "#E53935" }}>{num.replace(/[0-9]/g, "")}</span>
                </div>
                <div style={{ color: "rgba(255,255,255,0.38)", fontSize: 10, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="/termin" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#E53935", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", padding: "15px 30px", borderRadius: 4, textDecoration: "none" }}>
              🔧 Termin buchen
            </a>
            <a href="https://maps.google.com/?q=Hauptstrasse+1+Wallsbüll" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "14px 28px", borderRadius: 4, textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.2)" }}>
              Route planen →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
