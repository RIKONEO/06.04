import { useState } from "react";

const SAMPLE_ITEMS = [
  { id: 1, name: "Labskaus", desc: "Gepökeltes Fleisch mit Rote Bete, Spiegelei und Matjeshering", price: "14,50", cat: "Hauptgericht", allergens: ["G","Ei","Fi","D"] },
  { id: 2, name: "Flensburger Fischsuppe", desc: "Klassische Förde-Fischsuppe mit saisonalem Fisch und Sahne", price: "8,90", cat: "Vorspeise", allergens: ["Fi","D","Se"] },
  { id: 3, name: "Rumpsteak vom Grill", desc: "200g Rumpsteak, Pommes frites, Kräuterbutter, Salat", price: "24,90", cat: "Hauptgericht", allergens: ["D","Se"] },
  { id: 4, name: "Cheesecake", desc: "Hausgemachter New York Cheesecake mit Beerensoße", price: "6,50", cat: "Dessert", allergens: ["G","D","Ei"] },
  { id: 5, name: "Karotten-Ingwer-Suppe", desc: "Vegane Cremesuppe mit frischem Ingwer und Kokosmilch", price: "7,90", cat: "Vorspeise", allergens: [] },
];

const ALLERGEN_MAP = { G: "🌾 Gluten", D: "🥛 Milch", Ei: "🥚 Eier", Fi: "🐟 Fisch", Se: "🌿 Sellerie", N: "🌰 Nüsse", S: "🫘 Soja" };
const CAT_COLORS = { Vorspeise: "#3b82f6", Hauptgericht: "#f97316", Dessert: "#ec4899", Getränke: "#8b5cf6" };

export default function Create() {
  const [step, setStep] = useState(0); // 0=setup, 1=items, 2=preview
  const [restaurant, setRestaurant] = useState({ name: "", tagline: "", color: "#f97316", lang: ["de"] });
  const [items, setItems] = useState(SAMPLE_ITEMS);
  const [newItem, setNewItem] = useState({ name: "", desc: "", price: "", cat: "Hauptgericht", allergens: [] });
  const [inputMode, setInputMode] = useState("manual"); // manual | photo | paste
  const [pasteText, setPasteText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleParseText = () => {
    setLoading(true);
    setTimeout(() => {
      // Simulate AI parsing
      setItems(SAMPLE_ITEMS);
      setLoading(false);
      setStep(1);
    }, 1800);
  };

  const addItem = () => {
    if (!newItem.name || !newItem.price) return;
    setItems([...items, { ...newItem, id: Date.now() }]);
    setNewItem({ name: "", desc: "", price: "", cat: "Hauptgericht", allergens: [] });
  };

  const removeItem = (id) => setItems(items.filter(i => i.id !== id));

  const cats = [...new Set(items.map(i => i.cat))];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#fff", minHeight: "100vh", color: "#111" }}>
      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", borderBottom: "1px solid #f0f0f0", position: "sticky", top: 0, background: "#fff", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#f97316", display: "flex", alignItems: "center", justifyContent: "center" }}>🍽️</div>
          <span style={{ fontWeight: 900, fontSize: 18 }}>MenuAI</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["Restaurant","Gerichte","Vorschau"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: step >= i ? "#f97316" : "#f0f0f0", color: step >= i ? "#fff" : "#999", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, cursor: step < i ? "default" : "pointer" }} onClick={() => step > i && setStep(i)}>{i + 1}</div>
              <span style={{ fontSize: 13, color: step >= i ? "#111" : "#bbb" }}>{s}</span>
              {i < 2 && <span style={{ color: "#ddd", marginLeft: 4 }}>›</span>}
            </div>
          ))}
        </div>
      </nav>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px" }}>

        {/* STEP 0: Setup */}
        {step === 0 && (
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 900, marginBottom: 4 }}>Restaurant einrichten</h2>
            <p style={{ color: "#777", marginBottom: 28 }}>Basisinfos für Ihr digitales Menü</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <input value={restaurant.name} onChange={e => setRestaurant({ ...restaurant, name: e.target.value })}
                placeholder="Restaurantname *"
                style={{ border: "2px solid #f0f0f0", borderRadius: 10, padding: "14px 16px", fontSize: 15, outline: "none" }}
                onFocus={e => e.target.style.borderColor = "#f97316"}
                onBlur={e => e.target.style.borderColor = "#f0f0f0"}
              />
              <input value={restaurant.tagline} onChange={e => setRestaurant({ ...restaurant, tagline: e.target.value })}
                placeholder="Slogan / Beschreibung (optional)"
                style={{ border: "2px solid #f0f0f0", borderRadius: 10, padding: "14px 16px", fontSize: 15, outline: "none" }}
                onFocus={e => e.target.style.borderColor = "#f97316"}
                onBlur={e => e.target.style.borderColor = "#f0f0f0"}
              />
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "#555", display: "block", marginBottom: 8 }}>MENÜ-EINGABE</label>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[["manual","✏️ Manuell eingeben"],["paste","📋 Text einfügen"],["photo","📷 Foto hochladen"]].map(([mode, label]) => (
                    <button key={mode} onClick={() => setInputMode(mode)}
                      style={{ background: inputMode === mode ? "#fff7ed" : "#fafafa", border: `2px solid ${inputMode === mode ? "#f97316" : "#e0e0e0"}`, borderRadius: 10, padding: "10px 16px", fontWeight: 600, cursor: "pointer", fontSize: 14, color: inputMode === mode ? "#f97316" : "#555" }}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {inputMode === "paste" && (
                <div>
                  <textarea value={pasteText} onChange={e => setPasteText(e.target.value)}
                    placeholder={"Fügen Sie Ihre Speisekarte hier ein:\n\nBeispiel:\nLabskaus 14,50€\nFischsuppe 8,90€\n..."}
                    rows={8}
                    style={{ width: "100%", border: "2px solid #f0f0f0", borderRadius: 10, padding: "14px 16px", fontSize: 14, resize: "vertical", boxSizing: "border-box", fontFamily: "monospace" }}
                  />
                  <button onClick={handleParseText} disabled={loading}
                    style={{ marginTop: 10, background: loading ? "#ddd" : "#f97316", color: loading ? "#999" : "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontSize: 15 }}>
                    {loading ? "⏳ AI verarbeitet..." : "🤖 AI-Analyse starten →"}
                  </button>
                </div>
              )}

              {inputMode === "photo" && (
                <div style={{ border: "2px dashed #f0f0f0", borderRadius: 14, padding: 40, textAlign: "center", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#f97316"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#f0f0f0"}
                >
                  <div style={{ fontSize: 40, marginBottom: 12 }}>📷</div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>Foto hierher ziehen</div>
                  <div style={{ color: "#999", fontSize: 13 }}>oder klicken zum Auswählen</div>
                  <button onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setStep(1); }, 2000); }}
                    style={{ marginTop: 16, background: "#f97316", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>
                    Demo-Foto verarbeiten
                  </button>
                </div>
              )}

              {inputMode === "manual" && (
                <button onClick={() => { if (!restaurant.name) { alert("Bitte Restaurantname eingeben"); return; } setStep(1); }}
                  style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 12, padding: "16px", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
                  Weiter: Gerichte hinzufügen →
                </button>
              )}
            </div>
          </div>
        )}

        {/* STEP 1: Items */}
        {step === 1 && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div>
                <h2 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>Gerichte bearbeiten</h2>
                <p style={{ color: "#777", margin: "4px 0 0", fontSize: 14 }}>{items.length} Gerichte · {cats.length} Kategorien</p>
              </div>
              <button onClick={() => setStep(2)} style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 10, padding: "12px 22px", fontWeight: 700, cursor: "pointer" }}>
                Vorschau →
              </button>
            </div>

            {/* ADD ITEM FORM */}
            <div style={{ background: "#fafafa", borderRadius: 14, padding: 20, marginBottom: 24, border: "1px solid #f0f0f0" }}>
              <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 14 }}>+ Gericht hinzufügen</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 100px", gap: 10, marginBottom: 10 }}>
                <input value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="Gerichtname *"
                  style={{ border: "1px solid #e0e0e0", borderRadius: 8, padding: "10px 12px", fontSize: 14 }} />
                <input value={newItem.desc} onChange={e => setNewItem({ ...newItem, desc: e.target.value })}
                  placeholder="Beschreibung"
                  style={{ border: "1px solid #e0e0e0", borderRadius: 8, padding: "10px 12px", fontSize: 14 }} />
                <input value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                  placeholder="Preis €"
                  style={{ border: "1px solid #e0e0e0", borderRadius: 8, padding: "10px 12px", fontSize: 14 }} />
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <select value={newItem.cat} onChange={e => setNewItem({ ...newItem, cat: e.target.value })}
                  style={{ border: "1px solid #e0e0e0", borderRadius: 8, padding: "10px 12px", fontSize: 14 }}>
                  {["Vorspeise","Hauptgericht","Dessert","Getränke","Suppen"].map(c => <option key={c}>{c}</option>)}
                </select>
                <button onClick={addItem} style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>
                  Hinzufügen
                </button>
              </div>
            </div>

            {/* ITEMS LIST */}
            {cats.map(cat => (
              <div key={cat} style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ background: (CAT_COLORS[cat] || "#999") + "22", color: CAT_COLORS[cat] || "#999", borderRadius: 100, padding: "3px 12px", fontSize: 12, fontWeight: 700 }}>{cat}</div>
                </div>
                {items.filter(i => i.cat === cat).map(item => (
                  <div key={item.id} style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 12, padding: "14px 18px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{item.name} — <span style={{ color: "#f97316" }}>€ {item.price}</span></div>
                      <div style={{ color: "#888", fontSize: 13 }}>{item.desc}</div>
                      {item.allergens?.length > 0 && <div style={{ color: "#f97316", fontSize: 11, marginTop: 4 }}>{item.allergens.map(a => ALLERGEN_MAP[a] || a).join(" · ")}</div>}
                    </div>
                    <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", color: "#ddd", cursor: "pointer", fontSize: 18, padding: "4px 8px" }}>×</button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* STEP 2: Preview */}
        {step === 2 && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>✅ Menü fertig!</h2>
                <p style={{ color: "#777", margin: "4px 0 0", fontSize: 14 }}>Jetzt teilen und veröffentlichen</p>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>📤 Veröffentlichen</button>
                <button style={{ background: "#fff", color: "#f97316", border: "1px solid #f97316", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer" }}>📥 PDF</button>
              </div>
            </div>

            {/* QR Placeholder */}
            <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
              <div style={{ background: "#fff7ed", borderRadius: 14, padding: "16px 20px", border: "1px solid #fed7aa", flex: 1 }}>
                <div style={{ fontSize: 12, color: "#f97316", fontWeight: 700, marginBottom: 4 }}>🔗 MENÜ-LINK</div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>menuai.de/{(restaurant.name || "mein-restaurant").toLowerCase().replace(/\s+/g, "-")}</div>
              </div>
              <div style={{ background: "#f0fdf4", borderRadius: 14, padding: "16px 20px", border: "1px solid #86efac", flex: 1 }}>
                <div style={{ fontSize: 12, color: "#16a34a", fontWeight: 700, marginBottom: 4 }}>📊 SPRACHEN</div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>🇩🇪 DE · 🇩🇰 DK · 🇬🇧 EN</div>
              </div>
            </div>

            {/* MENU PREVIEW */}
            <div style={{ border: "2px solid #f0f0f0", borderRadius: 20, overflow: "hidden" }}>
              <div style={{ background: "#f97316", padding: "24px 28px" }}>
                <div style={{ fontWeight: 900, fontSize: 22, color: "#fff" }}>🍽️ {restaurant.name || "Mein Restaurant"}</div>
                {restaurant.tagline && <div style={{ color: "#fed7aa", fontSize: 14 }}>{restaurant.tagline}</div>}
              </div>
              <div style={{ padding: 24 }}>
                {cats.map(cat => (
                  <div key={cat} style={{ marginBottom: 24 }}>
                    <div style={{ fontWeight: 800, fontSize: 16, color: CAT_COLORS[cat] || "#111", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>{cat}</div>
                    {items.filter(i => i.cat === cat).map(item => (
                      <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #f5f5f5" }}>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 15 }}>{item.name}</div>
                          <div style={{ color: "#888", fontSize: 13, marginTop: 2 }}>{item.desc}</div>
                          {item.allergens?.length > 0 && <div style={{ color: "#f97316", fontSize: 11, marginTop: 3 }}>Allergene: {item.allergens.join(", ")}</div>}
                        </div>
                        <div style={{ fontWeight: 800, color: "#f97316", fontSize: 15, whiteSpace: "nowrap", marginLeft: 16 }}>€ {item.price}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 14, padding: 20, marginTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#f97316" }}>🚀 Eigene Domain + Analytics?</div>
                <div style={{ color: "#888", fontSize: 13 }}>19€/Monat — unbegrenzte Menüs, eigene URL, Klick-Statistiken</div>
              </div>
              <button style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>
                Upgraden →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
