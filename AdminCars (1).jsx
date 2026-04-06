import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, X, Check, Upload, ChevronDown } from 'lucide-react';

const F = "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif";

const inputStyle = {
  background: "rgba(255,255,255,.05)",
  border: "1px solid rgba(255,255,255,.1)",
  borderRadius: 4, padding: "12px 16px",
  color: "#fff", fontSize: 14,
  fontFamily: F, fontWeight: 600,
  outline: "none", width: "100%",
};

const labelStyle = {
  color: "rgba(255,255,255,.35)", fontSize: 10,
  fontWeight: 700, letterSpacing: ".12em",
  textTransform: "uppercase", marginBottom: 5, display: "block",
};

const EMPTY = {
  make: "", model: "", year: "", price: "", mileage: "",
  fuel_type: "", transmission: "", power: "",
  description: "", is_featured: false, is_sold: false,
  photos: [],
};

export default function AdminCars() {
  const qc = useQueryClient();
  const [modal, setModal]     = useState(null); // null | 'create' | 'edit'
  const [editing, setEditing] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const { data: cars = [], isLoading } = useQuery({
    queryKey: ["admin-cars"],
    queryFn: () => base44.entities.Car.list("-created_date"),
  });

  const createMut = useMutation({
    mutationFn: data => base44.entities.Car.create(data),
    onSuccess: () => { qc.invalidateQueries(["admin-cars"]); closeModal(); },
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Car.update(id, data),
    onSuccess: () => { qc.invalidateQueries(["admin-cars"]); closeModal(); },
  });

  const deleteMut = useMutation({
    mutationFn: id => base44.entities.Car.delete(id),
    onSuccess: () => { qc.invalidateQueries(["admin-cars"]); setConfirmDelete(null); },
  });

  const openCreate = () => { setForm(EMPTY); setEditing(null); setModal("create"); };
  const openEdit   = car  => { setForm({ ...EMPTY, ...car }); setEditing(car.id); setModal("edit"); };
  const closeModal = ()  => { setModal(null); setEditing(null); setForm(EMPTY); };

  const handleSave = () => {
    const payload = { ...form, year: Number(form.year) || null, price: Number(form.price) || null, mileage: Number(form.mileage) || null, power: Number(form.power) || null };
    if (modal === "edit") updateMut.mutate({ id: editing, data: payload });
    else createMut.mutate(payload);
  };

  const F_SET = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const mainPhoto = car => car.photos?.[0] || car.image_url || car.photo_url || null;
  const FALLBACK  = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=70&auto=format&fit=crop";

  if (isLoading) return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
      {[1,2,3,4,5,6,7,8].map(i => (
        <div key={i} style={{ aspectRatio: "3/4", background: "rgba(255,255,255,.03)", borderRight: i % 4 < 3 ? "1px solid rgba(255,255,255,.06)" : "none", borderBottom: "1px solid rgba(255,255,255,.06)" }} />
      ))}
    </div>
  );

  return (
    <div style={{ fontFamily: F }}>

      {/* ── HEADER BAR ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 0, padding: "0 0 24px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 8 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53935" }} />
            Fahrzeugverwaltung
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(32px,4vw,52px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.02em", lineHeight: .93, margin: 0 }}>
            {cars.length} <span style={{ color: "#E53935" }}>Fahrzeuge</span>
          </h2>
        </div>
        <button onClick={openCreate} style={{ display: "flex", alignItems: "center", gap: 10, background: "#E53935", color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "16px 28px", borderRadius: 4, border: "none", cursor: "pointer" }}>
          <Plus size={16} /> Fahrzeug hinzufügen
        </button>
      </div>

      {/* ── GRID — full width, 4 col, 3:4 aspect ── */}
      {cars.length === 0 ? (
        <div style={{ padding: "100px 0", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🚗</div>
          <div style={{ color: "#fff", fontSize: 28, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", marginBottom: 10 }}>Noch keine Fahrzeuge</div>
          <p style={{ color: "rgba(255,255,255,.35)", fontSize: 14, fontFamily: "Arial,sans-serif", marginBottom: 24 }}>Fügen Sie Ihr erstes Fahrzeug hinzu.</p>
          <button onClick={openCreate} style={{ background: "#E53935", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "14px 28px", borderRadius: 4, border: "none", cursor: "pointer" }}>
            + Fahrzeug hinzufügen
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", margin: "0 -36px" }}>
          {cars.map((car, i) => {
            const col  = i % 4;
            const row  = Math.floor(i / 4);
            const rows = Math.ceil(cars.length / 4);
            const photo = mainPhoto(car);
            return (
              <CarAdminTile
                key={car.id}
                car={car} photo={photo} fallback={FALLBACK}
                col={col} row={row} totalRows={rows}
                onEdit={() => openEdit(car)}
                onDelete={() => setConfirmDelete(car)}
              />
            );
          })}
        </div>
      )}

      {/* ── DELETE CONFIRM ── */}
      {confirmDelete && (
        <Overlay onClose={() => setConfirmDelete(null)}>
          <div style={{ background: "#131720", border: "1px solid rgba(255,255,255,.1)", borderRadius: 6, padding: "40px", maxWidth: 420, width: "100%", textAlign: "center" }}>
            <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(229,57,53,.12)", border: "1px solid rgba(229,57,53,.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <Trash2 size={24} color="#E53935" />
            </div>
            <h3 style={{ color: "#fff", fontSize: 22, fontWeight: 800, textTransform: "uppercase", marginBottom: 10 }}>Fahrzeug löschen?</h3>
            <p style={{ color: "rgba(255,255,255,.42)", fontSize: 14, fontFamily: "Arial,sans-serif", marginBottom: 28, lineHeight: 1.5 }}>
              <strong style={{ color: "#fff" }}>{confirmDelete.make} {confirmDelete.model}</strong> wird dauerhaft gelöscht.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setConfirmDelete(null)} style={{ flex: 1, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.6)", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", padding: "13px", borderRadius: 4, cursor: "pointer", fontFamily: F }}>
                Abbrechen
              </button>
              <button onClick={() => deleteMut.mutate(confirmDelete.id)} disabled={deleteMut.isPending} style={{ flex: 1, background: "#E53935", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "13px", borderRadius: 4, border: "none", cursor: "pointer", fontFamily: F }}>
                {deleteMut.isPending ? "Löschen..." : "Ja, löschen"}
              </button>
            </div>
          </div>
        </Overlay>
      )}

      {/* ── CREATE / EDIT MODAL ── */}
      {modal && (
        <Overlay onClose={closeModal}>
          <div style={{ background: "#0f1318", border: "1px solid rgba(255,255,255,.1)", borderRadius: 6, width: "min(760px,96vw)", maxHeight: "92vh", overflowY: "auto", position: "relative" }}>

            {/* Modal header */}
            <div style={{ padding: "28px 36px 22px", borderBottom: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "#0a0d10", zIndex: 5 }}>
              <div>
                <div style={{ color: "#E53935", fontSize: 10, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", marginBottom: 6 }}>
                  {modal === "edit" ? "Fahrzeug bearbeiten" : "Neues Fahrzeug"}
                </div>
                <h3 style={{ color: "#fff", fontSize: 26, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", margin: 0 }}>
                  {modal === "edit" ? `${form.make} ${form.model}` : "Fahrzeug anlegen"}
                </h3>
              </div>
              <button onClick={closeModal} style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <X size={16} color="rgba(255,255,255,.55)" />
              </button>
            </div>

            {/* Form body */}
            <div style={{ padding: "32px 36px 36px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                {[
                  { key: "make",         label: "Marke *",          ph: "z.B. BMW"          },
                  { key: "model",        label: "Modell *",          ph: "z.B. 320d xDrive"  },
                  { key: "year",         label: "Baujahr",           ph: "z.B. 2021"          },
                  { key: "price",        label: "Preis (€) *",       ph: "z.B. 34990"         },
                  { key: "mileage",      label: "Kilometerstand",    ph: "z.B. 45000"         },
                  { key: "power",        label: "Leistung (PS)",     ph: "z.B. 190"           },
                ].map(f => (
                  <div key={f.key}>
                    <label style={labelStyle}>{f.label}</label>
                    <input value={form[f.key] ?? ""} onChange={e => F_SET(f.key, e.target.value)} placeholder={f.ph} style={inputStyle} />
                  </div>
                ))}

                {/* Selects */}
                {[
                  { key: "fuel_type",    label: "Kraftstoff",  opts: ["Benzin","Diesel","Elektro","Hybrid","LPG"] },
                  { key: "transmission", label: "Getriebe",    opts: ["Automatik","Schaltgetriebe"] },
                ].map(f => (
                  <div key={f.key} style={{ position: "relative" }}>
                    <label style={labelStyle}>{f.label}</label>
                    <select value={form[f.key] ?? ""} onChange={e => F_SET(f.key, e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none", cursor: "pointer" }}>
                      <option value="">— wählen —</option>
                      {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                    <ChevronDown size={13} style={{ position: "absolute", right: 14, bottom: 14, color: "rgba(255,255,255,.3)", pointerEvents: "none" }} />
                  </div>
                ))}
              </div>

              {/* Description */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Beschreibung</label>
                <textarea value={form.description ?? ""} onChange={e => F_SET("description", e.target.value)} placeholder="Fahrzeugbeschreibung..." rows={3} style={{ ...inputStyle, resize: "none" }} />
              </div>

              {/* Photo URL */}
              <div style={{ marginBottom: 20 }}>
                <label style={labelStyle}>Foto-URL (Hauptbild)</label>
                <input value={form.photos?.[0] ?? form.image_url ?? ""} onChange={e => F_SET("photos", [e.target.value])} placeholder="https://..." style={inputStyle} />
                {(form.photos?.[0] || form.image_url) && (
                  <div style={{ marginTop: 10, width: "100%", height: 140, borderRadius: 4, overflow: "hidden", border: "1px solid rgba(255,255,255,.08)" }}>
                    <img src={form.photos?.[0] || form.image_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />
                  </div>
                )}
              </div>

              {/* Toggles */}
              <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
                {[
                  { key: "is_featured", label: "Featured" },
                  { key: "is_sold",     label: "Verkauft"  },
                ].map(t => (
                  <button key={t.key} onClick={() => F_SET(t.key, !form[t.key])} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "10px 18px", borderRadius: 4, cursor: "pointer", fontFamily: F,
                    background: form[t.key] ? "rgba(229,57,53,.15)" : "rgba(255,255,255,.04)",
                    border: `1px solid ${form[t.key] ? "rgba(229,57,53,.5)" : "rgba(255,255,255,.1)"}`,
                    color: form[t.key] ? "#fff" : "rgba(255,255,255,.4)",
                    fontSize: 12, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase",
                  }}>
                    <div style={{ width: 16, height: 16, borderRadius: 3, background: form[t.key] ? "#E53935" : "rgba(255,255,255,.1)", border: `1px solid ${form[t.key] ? "#E53935" : "rgba(255,255,255,.2)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {form[t.key] && <Check size={10} color="#fff" />}
                    </div>
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Save */}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={closeModal} style={{ flex: 1, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.1)", color: "rgba(255,255,255,.55)", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", padding: "15px", borderRadius: 4, cursor: "pointer", fontFamily: F }}>
                  Abbrechen
                </button>
                <button onClick={handleSave} disabled={createMut.isPending || updateMut.isPending || !form.make || !form.model} style={{ flex: 2, background: form.make && form.model ? "#E53935" : "rgba(229,57,53,.25)", color: "#fff", fontSize: 13, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "15px", borderRadius: 4, border: "none", cursor: form.make && form.model ? "pointer" : "not-allowed", fontFamily: F }}>
                  {(createMut.isPending || updateMut.isPending) ? "Speichern..." : modal === "edit" ? "Änderungen speichern" : "Fahrzeug hinzufügen"}
                </button>
              </div>
            </div>
          </div>
        </Overlay>
      )}
    </div>
  );
}

// ─── CAR ADMIN TILE ───────────────────────────────────────

function CarAdminTile({ car, photo, fallback, col, row, totalRows, onEdit, onDelete }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        aspectRatio: "3 / 4",
        overflow: "hidden",
        background: "#1a1e24",
        borderRight:  col < 3            ? "1px solid rgba(255,255,255,.07)" : "none",
        borderBottom: row < totalRows - 1 ? "1px solid rgba(255,255,255,.07)" : "none",
        outline: hovered ? "2px solid #E53935" : "2px solid transparent",
        outlineOffset: -2,
        transition: "outline-color .25s",
        zIndex: hovered ? 2 : 1,
      }}
    >
      {/* Photo */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${photo || fallback})`,
        backgroundSize: "cover", backgroundPosition: "center",
        transform: hovered ? "scale(1.05)" : "scale(1)",
        transition: "transform .6s ease",
      }} />

      {/* Gradient */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,.97) 0%, rgba(0,0,0,.5) 45%, rgba(0,0,0,.08) 100%)" }} />

      {/* Status badges top */}
      <div style={{ position: "absolute", top: 14, left: 14, zIndex: 5, display: "flex", gap: 6 }}>
        {car.is_featured && (
          <span style={{ background: "#E53935", color: "#fff", fontSize: 8, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", padding: "3px 8px", borderRadius: 2, fontFamily: F }}>Featured</span>
        )}
        {car.is_sold && (
          <span style={{ background: "rgba(0,0,0,.7)", border: "1px solid rgba(255,255,255,.2)", color: "rgba(255,255,255,.6)", fontSize: 8, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "3px 8px", borderRadius: 2, fontFamily: F }}>Verkauft</span>
        )}
      </div>

      {/* Action buttons top-right — show on hover */}
      <div style={{ position: "absolute", top: 14, right: 14, zIndex: 5, display: "flex", gap: 6, opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(-8px)", transition: "opacity .2s, transform .2s" }}>
        <button onClick={e => { e.stopPropagation(); onEdit(); }} style={{ width: 36, height: 36, borderRadius: 4, background: "rgba(15,19,24,.85)", border: "1px solid rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Pencil size={14} color="#fff" />
        </button>
        <button onClick={e => { e.stopPropagation(); onDelete(); }} style={{ width: 36, height: 36, borderRadius: 4, background: "rgba(229,57,53,.15)", border: "1px solid rgba(229,57,53,.4)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Trash2 size={14} color="#E53935" />
        </button>
      </div>

      {/* Content bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 22px 18px", zIndex: 5 }}>
        <div style={{ color: "rgba(255,255,255,.42)", fontSize: 10, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 3, fontFamily: F }}>
          {car.make}
        </div>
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
        <div style={{ display: "flex", gap: 10, borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 10, marginBottom: 10, flexWrap: "wrap" }}>
          {car.year     && <span style={{ color: "rgba(255,255,255,.5)", fontSize: 11 }}>📅 {car.year}</span>}
          {car.mileage  && <span style={{ color: "rgba(255,255,255,.5)", fontSize: 11 }}>📍 {Number(car.mileage).toLocaleString("de-DE")} km</span>}
          {car.fuel_type && <span style={{ color: "rgba(255,255,255,.5)", fontSize: 11 }}>⛽ {car.fuel_type}</span>}
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {car.transmission && <span style={{ color: "rgba(255,255,255,.4)", fontSize: 9, fontWeight: 700, background: "rgba(255,255,255,.07)", padding: "3px 7px", borderRadius: 2, textTransform: "uppercase", letterSpacing: ".06em", fontFamily: F }}>{car.transmission}</span>}
          {car.power        && <span style={{ color: "rgba(255,255,255,.4)", fontSize: 9, fontWeight: 700, background: "rgba(255,255,255,.07)", padding: "3px 7px", borderRadius: 2, textTransform: "uppercase", letterSpacing: ".06em", fontFamily: F }}>{car.power} PS</span>}
        </div>
      </div>
    </div>
  );
}

// ─── OVERLAY ──────────────────────────────────────────────

function Overlay({ children, onClose }) {
  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.8)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
    >
      {children}
    </div>
  );
}
