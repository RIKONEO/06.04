import React, { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal, X, Car, Fuel, Gauge, Calendar, ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SEOHead from '@/components/SEOHead';

const F = "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif";

const inputStyle = {
  background: "rgba(255,255,255,.06)",
  border: "1px solid rgba(255,255,255,.12)",
  borderRadius: 4, padding: "13px 18px",
  color: "#fff", fontSize: 14,
  fontFamily: F, fontWeight: 600,
  outline: "none", width: "100%",
};

const selectStyle = {
  ...inputStyle,
  cursor: "pointer",
  appearance: "none",
  WebkitAppearance: "none",
};

export default function Cars() {
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch]           = useState('');
  const [filters, setFilters]         = useState({
    make:         '',
    fuel_type:    '',
    transmission: '',
    priceMax:     100000,
    yearMin:      2010,
  });
  const [hoveredId, setHoveredId] = useState(null);

  const { data: cars = [], isLoading } = useQuery({
    queryKey: ['cars'],
    queryFn: () => base44.entities.Car.filter({ is_sold: false }, '-created_date'),
  });

  const makes        = useMemo(() => [...new Set(cars.map(c => c.make).filter(Boolean))].sort(), [cars]);
  const fuelTypes    = ['Benzin', 'Diesel', 'Elektro', 'Hybrid', 'LPG'];
  const transmissions = ['Automatik', 'Schaltgetriebe'];

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      if (search) {
        const s = search.toLowerCase();
        if (
          !car.make?.toLowerCase().includes(s) &&
          !car.model?.toLowerCase().includes(s) &&
          !car.description?.toLowerCase().includes(s)
        ) return false;
      }
      if (filters.make         && car.make         !== filters.make)         return false;
      if (filters.fuel_type    && car.fuel_type    !== filters.fuel_type)    return false;
      if (filters.transmission && car.transmission !== filters.transmission) return false;
      if (car.price > filters.priceMax) return false;
      if (car.year  < filters.yearMin)  return false;
      return true;
    });
  }, [cars, search, filters]);

  const resetFilters = () => {
    setSearch('');
    setFilters({ make: '', fuel_type: '', transmission: '', priceMax: 100000, yearMin: 2010 });
  };

  const hasActiveFilters =
    search || filters.make || filters.fuel_type || filters.transmission ||
    filters.priceMax < 100000 || filters.yearMin > 2010;

  return (
    <>
      <SEOHead
        title="Gebrauchtwagen kaufen – Norden Auto & Services"
        description="Entdecken Sie unsere geprüften Gebrauchtwagen mit Garantie. BMW, Mercedes, VW, Audi und mehr."
      />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap" />

      {/* ── HERO ── */}
      <section style={{ position: "relative", paddingTop: 140, paddingBottom: 100, background: "#0a0d10", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center 40%", filter: "brightness(0.2)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(229,57,53,.42) 0%, transparent 55%)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(to right, #E53935 0%, rgba(229,57,53,.3) 50%, transparent 100%)" }} />

        <div style={{ position: "relative", zIndex: 10, padding: "0 56px" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 18, fontFamily: F }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />
              Fahrzeugmarkt
            </div>
            <h1 style={{ color: "#fff", fontSize: "clamp(56px,7vw,100px)", fontWeight: 800, lineHeight: .9, textTransform: "uppercase", letterSpacing: "-.02em", margin: "0 0 28px", fontFamily: F }}>
              Unsere<br /><span style={{ color: "#E53935" }}>Fahrzeuge</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,.48)", fontSize: 16, fontFamily: "Arial,sans-serif", maxWidth: 480, lineHeight: 1.65, marginBottom: 40 }}>
              Geprüfte Gebrauchtwagen mit Garantie — alle Marken, faire Preise, persönliche Beratung.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[["✅", "TÜV geprüft"], ["🛡", "12 Mon. Garantie"], ["📋", "Fahrzeughistorie"]].map(([icon, label]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 4, padding: "10px 18px" }}>
                  <span style={{ fontSize: 15 }}>{icon}</span>
                  <span style={{ color: "rgba(255,255,255,.78)", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", fontFamily: F }}>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STICKY SEARCH + FILTER BAR ── */}
      <div style={{ background: "#0f1318", borderBottom: "1px solid rgba(255,255,255,.07)", position: "sticky", top: 0, zIndex: 40 }}>
        <div style={{ padding: "0 56px" }}>

          {/* Main bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 0" }}>

            {/* Search */}
            <div style={{ position: "relative", flex: 1 }}>
              <Search size={15} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,.3)" }} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Marke, Modell oder Stichwort..."
                style={{ ...inputStyle, paddingLeft: 44 }}
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(f => !f)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: showFilters ? "rgba(229,57,53,.15)" : "rgba(255,255,255,.05)",
                border: `1px solid ${showFilters ? "rgba(229,57,53,.5)" : "rgba(255,255,255,.12)"}`,
                borderRadius: 4, padding: "13px 20px", cursor: "pointer",
                color: showFilters ? "#fff" : "rgba(255,255,255,.55)",
                fontSize: 12, fontWeight: 800, letterSpacing: ".1em",
                textTransform: "uppercase", fontFamily: F,
                transition: "all .2s", whiteSpace: "nowrap",
              }}
            >
              <SlidersHorizontal size={14} />
              Filter
              {hasActiveFilters && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />}
              <ChevronDown size={13} style={{ transform: showFilters ? "rotate(180deg)" : "rotate(0)", transition: "transform .25s" }} />
            </button>

            {/* Reset */}
            {hasActiveFilters && (
              <button onClick={resetFilters} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "1px solid rgba(229,57,53,.3)", borderRadius: 4, padding: "12px 16px", cursor: "pointer", color: "rgba(229,57,53,.8)", fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", fontFamily: F }}>
                <X size={12} /> Zurücksetzen
              </button>
            )}

            {/* Count */}
            <div style={{ color: "rgba(255,255,255,.3)", fontSize: 13, fontWeight: 700, fontFamily: F, whiteSpace: "nowrap" }}>
              <span style={{ color: "#fff" }}>{filteredCars.length}</span> Fahrzeuge
            </div>
          </div>

          {/* Expanded filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: .25 }}
                style={{ overflow: "hidden" }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, paddingBottom: 20 }}>

                  {/* Marke */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <label style={{ color: "rgba(255,255,255,.35)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", fontFamily: F }}>Marke</label>
                    <div style={{ position: "relative" }}>
                      <select value={filters.make} onChange={e => setFilters(f => ({ ...f, make: e.target.value }))} style={{ ...selectStyle }}>
                        <option value="">Alle Marken</option>
                        {makes.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                      <ChevronDown size={13} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,.3)", pointerEvents: "none" }} />
                    </div>
                  </div>

                  {/* Kraftstoff */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <label style={{ color: "rgba(255,255,255,.35)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", fontFamily: F }}>Kraftstoff</label>
                    <div style={{ position: "relative" }}>
                      <select value={filters.fuel_type} onChange={e => setFilters(f => ({ ...f, fuel_type: e.target.value }))} style={selectStyle}>
                        <option value="">Alle</option>
                        {fuelTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <ChevronDown size={13} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,.3)", pointerEvents: "none" }} />
                    </div>
                  </div>

                  {/* Getriebe */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <label style={{ color: "rgba(255,255,255,.35)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", fontFamily: F }}>Getriebe</label>
                    <div style={{ position: "relative" }}>
                      <select value={filters.transmission} onChange={e => setFilters(f => ({ ...f, transmission: e.target.value }))} style={selectStyle}>
                        <option value="">Alle</option>
                        {transmissions.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <ChevronDown size={13} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,.3)", pointerEvents: "none" }} />
                    </div>
                  </div>

                  {/* Preis max */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <label style={{ color: "rgba(255,255,255,.35)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", fontFamily: F }}>
                      Max. Preis — {filters.priceMax.toLocaleString("de-DE")} €
                    </label>
                    <input
                      type="range" min={5000} max={100000} step={1000}
                      value={filters.priceMax}
                      onChange={e => setFilters(f => ({ ...f, priceMax: Number(e.target.value) }))}
                      style={{ width: "100%", accentColor: "#E53935", marginTop: 8 }}
                    />
                    <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,.25)", fontSize: 10, fontFamily: F }}>
                      <span>5.000 €</span><span>100.000 €</span>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── CAR GRID — full width, 4 columns, big photo tiles ── */}
      <section style={{ background: "#0f1318", minHeight: "60vh" }}>
        {isLoading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} style={{
                aspectRatio: "3/4",
                background: i % 2 === 0 ? "rgba(255,255,255,.025)" : "rgba(255,255,255,.04)",
                borderRight: i % 4 < 3 ? "1px solid rgba(255,255,255,.06)" : "none",
                borderBottom: "1px solid rgba(255,255,255,.06)",
              }} />
            ))}
          </div>
        ) : filteredCars.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
            {filteredCars.map((car, i) => {
              const col  = i % 4;
              const row  = Math.floor(i / 4);
              const rows = Math.ceil(filteredCars.length / 4);
              return (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <CarTile
                    car={car}
                    col={col} row={row} totalRows={rows}
                    hovered={hoveredId === car.id}
                    onHover={() => setHoveredId(car.id)}
                    onLeave={() => setHoveredId(null)}
                  />
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: "120px 56px", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 20 }}>🚗</div>
            <div style={{ color: "#fff", fontSize: "clamp(28px,3vw,44px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", marginBottom: 12, fontFamily: F }}>
              Keine Fahrzeuge gefunden
            </div>
            <p style={{ color: "rgba(255,255,255,.35)", fontSize: 14, fontFamily: "Arial,sans-serif", marginBottom: 28 }}>
              Passen Sie Ihre Suchkriterien an oder setzen Sie die Filter zurück.
            </p>
            <button onClick={resetFilters} style={{ background: "#E53935", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "14px 28px", borderRadius: 4, border: "none", cursor: "pointer", fontFamily: F }}>
              Filter zurücksetzen
            </button>
          </div>
        )}
      </section>
    </>
  );
}

// ─── CAR TILE ─────────────────────────────────────────────

function CarTile({ car, col, row, totalRows, hovered, onHover, onLeave }) {
  const mainPhoto = car.photos?.[0] || car.image_url || car.photo_url || null;
  const fallback  = `https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80&auto=format&fit=crop`;

  return (
    <a
      href={`/cars/${car.id}`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        position: "relative",
        display: "block",
        textDecoration: "none",
        overflow: "hidden",
        aspectRatio: "3 / 4",
        borderRight:  col < 3            ? "1px solid rgba(255,255,255,.07)" : "none",
        borderBottom: row < totalRows - 1 ? "1px solid rgba(255,255,255,.07)" : "none",
        background: "#1a1e24",
        cursor: "pointer",
        outline: hovered ? "2px solid #E53935" : "2px solid transparent",
        outlineOffset: -2,
        transition: "outline-color .25s",
        zIndex: hovered ? 2 : 1,
      }}
    >
      {/* Photo */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${mainPhoto || fallback})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transform: hovered ? "scale(1.06)" : "scale(1)",
        transition: "transform .6s ease",
      }} />

      {/* Bottom gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,.95) 0%, rgba(0,0,0,.5) 40%, rgba(0,0,0,.05) 100%)",
      }} />

      {/* Top-left badge */}
      <div style={{
        position: "absolute", top: 14, left: 14, zIndex: 5,
        background: "#E53935", color: "#fff",
        fontSize: 8, fontWeight: 800,
        letterSpacing: ".12em", textTransform: "uppercase",
        padding: "3px 8px", borderRadius: 2, fontFamily: F,
      }}>
        Top-Angebot
      </div>

      {/* Year badge top-right */}
      {car.year && (
        <div style={{
          position: "absolute", top: 14, right: 14, zIndex: 5,
          background: "rgba(0,0,0,.55)", border: "1px solid rgba(255,255,255,.12)",
          borderRadius: 2, padding: "3px 8px",
          color: "rgba(255,255,255,.65)", fontSize: 9, fontWeight: 700,
          letterSpacing: ".1em", textTransform: "uppercase", fontFamily: F,
        }}>
          {car.year}
        </div>
      )}

      {/* Content bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "18px 20px 16px", zIndex: 5 }}>

        {/* Brand */}
        <div style={{ color: "rgba(255,255,255,.5)", fontSize: 10, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 3, fontFamily: F }}>
          {car.make}
        </div>

        {/* Model + Price */}
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 6, marginBottom: 12 }}>
          <div style={{ color: "#fff", fontSize: "clamp(16px,1.8vw,22px)", fontWeight: 800, lineHeight: 1, textTransform: "uppercase", letterSpacing: "-.01em", flex: 1, fontFamily: F }}>
            {car.model}
          </div>
          {car.price && (
            <div style={{ color: "#fff", fontSize: "clamp(16px,1.8vw,22px)", fontWeight: 800, lineHeight: 1, whiteSpace: "nowrap", fontFamily: F }}>
              {Number(car.price).toLocaleString("de-DE")} €
            </div>
          )}
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 12, borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 10, marginBottom: 10 }}>
          {car.mileage && (
            <div style={{ display: "flex", alignItems: "center", gap: 4, color: "rgba(255,255,255,.55)", fontSize: 11, fontWeight: 500 }}>
              <Gauge size={11} style={{ color: "rgba(255,255,255,.3)" }} />
              {Number(car.mileage).toLocaleString("de-DE")} km
            </div>
          )}
          {car.fuel_type && (
            <div style={{ display: "flex", alignItems: "center", gap: 4, color: "rgba(255,255,255,.55)", fontSize: 11, fontWeight: 500 }}>
              <Fuel size={11} style={{ color: "rgba(255,255,255,.3)" }} />
              {car.fuel_type}
            </div>
          )}
          {car.year && (
            <div style={{ display: "flex", alignItems: "center", gap: 4, color: "rgba(255,255,255,.55)", fontSize: 11, fontWeight: 500 }}>
              <Calendar size={11} style={{ color: "rgba(255,255,255,.3)" }} />
              {car.year}
            </div>
          )}
        </div>

        {/* Bottom row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 6 }}>
            {car.transmission && (
              <span style={{ color: "rgba(255,255,255,.45)", fontSize: 10, fontWeight: 600, background: "rgba(255,255,255,.07)", padding: "3px 7px", borderRadius: 2, fontFamily: F }}>
                {car.transmission}
              </span>
            )}
            {car.power && (
              <span style={{ color: "rgba(255,255,255,.45)", fontSize: 10, fontWeight: 600, background: "rgba(255,255,255,.07)", padding: "3px 7px", borderRadius: 2, fontFamily: F }}>
                {car.power} PS
              </span>
            )}
          </div>
          <div style={{ color: hovered ? "#E53935" : "rgba(255,255,255,.3)", fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 3, transition: "color .2s", fontFamily: F }}>
            Details <ArrowUpRight size={12} />
          </div>
        </div>
      </div>
    </a>
  );
}
