import { useState, useEffect } from "react";
import { Proposal, ProposalItem } from "@/api/entities";

const PRODUCTS = [
  { id: "webapp", name: "Web-/SaaS-Anwendung", basePrice: 8000, desc: "Individuelle Web-App oder SaaS-Lösung" },
  { id: "mobile", name: "Mobile App (iOS/Android)", basePrice: 12000, desc: "Native oder Cross-Platform App" },
  { id: "cloud", name: "Cloud-Architektur & DevOps", basePrice: 5000, desc: "AWS/Azure/GCP Setup, CI/CD, Containerisierung" },
  { id: "beratung", name: "IT-Beratung / Audit", basePrice: 3500, desc: "Architektur-Review, Technologie-Audit" },
  { id: "schulung", name: "IT-Schulung / Workshop", basePrice: 2500, desc: "Praxisnaher Workshop (1–2 Tage)" },
  { id: "marketing", name: "Digitales Marketing", basePrice: 2000, desc: "SEO, SEM, Lead-Generierung, Funnels" },
  { id: "transformation", name: "Digitale Transformation", basePrice: 6000, desc: "Prozessoptimierung und Automatisierung" },
];

const PACKAGES = [
  { id: "Starter", mult: 1, label: "Starter", desc: "Grundfunktionen, schnelle Umsetzung" },
  { id: "Professional", mult: 1.8, label: "Professional", desc: "Erweitert, inklusive Support & Iterationen" },
  { id: "Enterprise", mult: 3.2, label: "Enterprise", desc: "Full-Service, Skalierung, Premium-Support" },
  { id: "Custom", mult: 0, label: "Custom", desc: "Individuelles Angebot nach Scope" },
];

const STATUSES = ["Erstellt","Gesendet","Geöffnet","Angenommen","Abgelehnt"];
const statusColors = { Erstellt: "#64748b", Gesendet: "#3b82f6", Geöffnet: "#f59e0b", Angenommen: "#22c55e", Abgelehnt: "#ef4444" };
const statusLabels = { Erstellt: "Erstellt", Gesendet: "Wysłane", Geöffnet: "Otwarte", Angenommen: "Zaakceptowane", Abgelehnt: "Odrzucone" };

function formatEUR(v) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v || 0);
}

function generateToken() {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

export default function Angebote() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("list"); // list, create, preview
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    client_name: "", client_company: "", client_email: "",
    product: "webapp", package: "Starter",
    scope_text: "", timeline_weeks: 4, notes: "",
    custom_price: ""
  });

  useEffect(() => { loadProposals(); }, []);

  async function loadProposals() {
    setLoading(true);
    const p = await Proposal.list();
    setProposals(p.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)));
    setLoading(false);
  }

  const product = PRODUCTS.find(p => p.id === form.product);
  const pkg = PACKAGES.find(p => p.id === form.package);
  const calculatedPrice = pkg?.id === "Custom"
    ? (parseFloat(form.custom_price) || 0)
    : Math.round((product?.basePrice || 0) * (pkg?.mult || 1));

  async function handleCreate() {
    if (!form.client_name || !form.client_company) return;
    setSaving(true);
    const now = new Date().toISOString();
    const token = generateToken();
    const scope = form.scope_text || generateScope(product, pkg);
    const created = await Proposal.create({
      client_name: form.client_name,
      client_company: form.client_company,
      client_email: form.client_email,
      product: product.name,
      package: form.package,
      total_eur: calculatedPrice,
      status: "Erstellt",
      scope_text: scope,
      timeline_weeks: form.timeline_weeks,
      share_token: token,
      notes: form.notes
    });
    setSelectedProposal(created);
    setView("preview");
    setForm({ client_name: "", client_company: "", client_email: "", product: "webapp", package: "Starter", scope_text: "", timeline_weeks: 4, notes: "", custom_price: "" });
    await loadProposals();
    setSaving(false);
  }

  function generateScope(prod, pkg) {
    const scopes = {
      webapp: "Konzeption, UI/UX-Design, Frontend- und Backend-Entwicklung, Datenbank-Design, Testing, Deployment und Go-Live-Support.",
      mobile: "Cross-Platform-Entwicklung (iOS & Android), UI/UX-Design, Backend-Anbindung, Push-Notifications, App Store Deployment.",
      cloud: "Infrastruktur-Analyse, Cloud-Migration, CI/CD Pipeline Setup, Containerisierung (Docker/Kubernetes), Monitoring.",
      beratung: "Architektur-Review, Technologie-Audit, Sicherheitsbewertung, Empfehlungsbericht mit Maßnahmenplan.",
      schulung: "Praxisnaher Workshop mit individuellen Use Cases, Schulungsmaterialien, Follow-up-Session nach 2 Wochen.",
      marketing: "SEO-Analyse, Keyword-Strategie, Content-Plan, Lead-Funnel Setup, Kampagnen-Tracking.",
      transformation: "Prozessanalyse, Automatisierungs-Roadmap, Tool-Auswahl und Implementierung, Change-Management-Begleitung.",
    };
    let base = scopes[prod?.id] || "Individueller Leistungsumfang nach Abstimmung.";
    if (pkg?.id === "Professional") base += " Inklusive 3 Monate Support nach Go-Live.";
    if (pkg?.id === "Enterprise") base += " Inklusive 12 Monate Premium-Support, Skalierungsoptimierung und dedizierter Ansprechpartner.";
    return base;
  }

  async function updateStatus(id, status) {
    const now = new Date().toISOString();
    const updates = { status };
    if (status === "Gesendet") updates.sent_at = now;
    if (status === "Angenommen") updates.accepted_at = now;
    await Proposal.update(id, updates);
    await loadProposals();
    if (selectedProposal?.id === id) {
      setSelectedProposal({ ...selectedProposal, ...updates });
    }
  }

  const stats = {
    total: proposals.length,
    open: proposals.filter(p => ["Erstellt","Gesendet","Geöffnet"].includes(p.status)).length,
    won: proposals.filter(p => p.status === "Angenommen").length,
    pipeline: proposals.filter(p => ["Erstellt","Gesendet","Geöffnet"].includes(p.status)).reduce((s,p) => s + (p.total_eur||0), 0),
    wonRevenue: proposals.filter(p => p.status === "Angenommen").reduce((s,p) => s + (p.total_eur||0), 0),
  };

  if (loading) return (
    <div style={{ background: "#fff", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#16a34a", fontSize: 16 }}>Ładowanie ofert...</div>
    </div>
  );

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif", color: "#1e293b" }}>
      {/* Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #16a34a, #15803d)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, color: "#fff" }}>A</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#0f172a" }}>AiDLER Angebots-Generator</div>
            <div style={{ fontSize: 11, color: "#94a3b8" }}>Oferty · Tracking · Pipeline</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {view !== "list" && <button onClick={() => { setView("list"); setSelectedProposal(null); }} style={{ background: "#f1f5f9", color: "#475569", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, cursor: "pointer" }}>← Lista</button>}
          <button onClick={() => setView("create")} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>+ Nowa oferta</button>
        </div>
      </div>

      <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>

        {/* LIST VIEW */}
        {view === "list" && (
          <div>
            {/* KPI */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 24 }}>
              {[
                { label: "Łącznie ofert", value: stats.total, color: "#3b82f6" },
                { label: "Otwarte", value: stats.open, color: "#f59e0b" },
                { label: "Wygrane", value: stats.won, color: "#22c55e" },
                { label: "Pipeline EUR", value: formatEUR(stats.pipeline), color: "#8b5cf6" },
                { label: "Wygrane EUR", value: formatEUR(stats.wonRevenue), color: "#22c55e" },
              ].map((k, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 18, border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{k.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: k.color }}>{k.value}</div>
                </div>
              ))}
            </div>

            {proposals.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 0", color: "#94a3b8" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
                <div style={{ fontSize: 16, marginBottom: 8 }}>Brak ofert</div>
                <div style={{ fontSize: 13 }}>Kliknij "+ Nowa oferta" żeby wygenerować pierwszą</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {proposals.map(p => (
                  <div key={p.id} onClick={() => { setSelectedProposal(p); setView("preview"); }} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 16, cursor: "pointer", transition: "border 0.15s", ":hover": { borderColor: "#16a34a" } }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 15, color: "#0f172a" }}>{p.client_company}</div>
                      <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{p.client_name} · {p.product} · {p.package}</div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 18, color: "#0f172a" }}>{formatEUR(p.total_eur)}</div>
                    <div style={{ background: statusColors[p.status] + "18", color: statusColors[p.status], fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 20 }}>{p.status}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", width: 75, textAlign: "right" }}>{new Date(p.created_date).toLocaleDateString("de-DE")}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CREATE VIEW */}
        {view === "create" && (
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: "1px solid #e2e8f0", marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 18, color: "#0f172a", marginBottom: 24 }}>Neue Angebot erstellen</div>

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>Kundendaten</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Ansprechpartner *</label>
                    <input value={form.client_name} onChange={e => setForm({...form, client_name: e.target.value})} placeholder="Max Mustermann" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Firma *</label>
                    <input value={form.client_company} onChange={e => setForm({...form, client_company: e.target.value})} placeholder="Firma GmbH" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>E-Mail</label>
                  <input type="email" value={form.client_email} onChange={e => setForm({...form, client_email: e.target.value})} placeholder="max@firma.de" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", fontSize: 14, boxSizing: "border-box" }} />
                </div>

                <div style={{ height: 1, background: "#e2e8f0", margin: "8px 0" }} />
                <div style={{ fontWeight: 600, fontSize: 13, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>Produkt</div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {PRODUCTS.map(p => (
                    <div key={p.id} onClick={() => setForm({...form, product: p.id})} style={{ border: form.product === p.id ? "2px solid #16a34a" : "1px solid #e2e8f0", borderRadius: 10, padding: "12px 14px", cursor: "pointer", background: form.product === p.id ? "#f0fdf4" : "#fff", transition: "all 0.15s" }}>
                      <div style={{ fontWeight: 600, fontSize: 13, color: "#0f172a" }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>ab {formatEUR(p.basePrice)}</div>
                    </div>
                  ))}
                </div>

                <div style={{ height: 1, background: "#e2e8f0", margin: "8px 0" }} />
                <div style={{ fontWeight: 600, fontSize: 13, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>Paket</div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                  {PACKAGES.map(p => (
                    <div key={p.id} onClick={() => setForm({...form, package: p.id})} style={{ border: form.package === p.id ? "2px solid #16a34a" : "1px solid #e2e8f0", borderRadius: 10, padding: 12, cursor: "pointer", background: form.package === p.id ? "#f0fdf4" : "#fff", textAlign: "center" }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>{p.label}</div>
                      <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>{p.desc}</div>
                    </div>
                  ))}
                </div>

                {form.package === "Custom" && (
                  <div>
                    <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Cena Custom (EUR) *</label>
                    <input type="number" value={form.custom_price} onChange={e => setForm({...form, custom_price: e.target.value})} placeholder="np. 15000" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Timeline (tygodnie)</label>
                    <input type="number" value={form.timeline_weeks} onChange={e => setForm({...form, timeline_weeks: parseInt(e.target.value)})} style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", padding: "0 0 10px" }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: "#16a34a" }}>{formatEUR(calculatedPrice)}</div>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>Zakres (opcjonalnie — generowany automatycznie)</label>
                  <textarea rows={3} value={form.scope_text} onChange={e => setForm({...form, scope_text: e.target.value})} placeholder="Zostaw puste → auto-generowanie..." style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "10px 14px", fontSize: 14, boxSizing: "border-box", resize: "vertical" }} />
                </div>
              </div>

              <button onClick={handleCreate} disabled={saving || !form.client_name || !form.client_company} style={{ marginTop: 24, width: "100%", background: (!form.client_name || !form.client_company) ? "#94a3b8" : "#16a34a", color: "#fff", border: "none", borderRadius: 10, padding: "14px", fontSize: 15, fontWeight: 700, cursor: (!form.client_name || !form.client_company) ? "not-allowed" : "pointer" }}>{saving ? "Generowanie..." : "Angebot generieren →"}</button>
            </div>
          </div>
        )}

        {/* PREVIEW VIEW */}
        {view === "preview" && selectedProposal && (
          <div>
            {/* Action bar */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
              {STATUSES.filter(s => s !== selectedProposal.status).map(s => (
                <button key={s} onClick={() => updateStatus(selectedProposal.id, s)} style={{ background: statusColors[s] + "18", color: statusColors[s], border: `1px solid ${statusColors[s]}44`, borderRadius: 8, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>→ {s}</button>
              ))}
            </div>

            {/* Proposal Document */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "40px 48px", border: "1px solid #e2e8f0", maxWidth: 800, margin: "0 auto", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              {/* Document Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 28, color: "#0f172a", letterSpacing: -1 }}>AiDLER</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>Rikardo Adler · Germany · DACH + Europe</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>rikardoxbusiness@gmail.com</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 }}>Angebot</div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#0f172a", marginTop: 4 }}>#{selectedProposal.id?.substring(0,8)}</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{new Date(selectedProposal.created_date).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })}</div>
                </div>
              </div>

              <div style={{ height: 2, background: "#16a34a", marginBottom: 32 }} />

              {/* Client */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Empfänger</div>
                <div style={{ fontWeight: 600, fontSize: 16, color: "#0f172a" }}>{selectedProposal.client_name}</div>
                <div style={{ fontSize: 14, color: "#475569" }}>{selectedProposal.client_company}</div>
                {selectedProposal.client_email && <div style={{ fontSize: 13, color: "#64748b" }}>{selectedProposal.client_email}</div>}
              </div>

              {/* Intro */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Betreff</div>
                <div style={{ fontSize: 16, color: "#0f172a", fontWeight: 600 }}>Angebot: {selectedProposal.product} — Paket {selectedProposal.package}</div>
              </div>

              <div style={{ marginBottom: 28, fontSize: 14, color: "#334155", lineHeight: 1.7 }}>
                <p>Sehr geehrte/r {selectedProposal.client_name},</p>
                <p style={{ marginTop: 12 }}>vielen Dank für Ihr Interesse an unseren Leistungen. Nachfolgend finden Sie unser individuelles Angebot für Ihr Projekt.</p>
              </div>

              {/* Scope */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Leistungsumfang</div>
                <div style={{ background: "#f8fafc", borderRadius: 10, padding: 20, border: "1px solid #e2e8f0", fontSize: 14, color: "#334155", lineHeight: 1.7 }}>
                  {selectedProposal.scope_text}
                </div>
              </div>

              {/* Timeline */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Zeitrahmen</div>
                <div style={{ fontSize: 15, color: "#0f172a", fontWeight: 600 }}>{selectedProposal.timeline_weeks} Wochen</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>Ab Projektstart / Auftragserteilung</div>
              </div>

              {/* Price */}
              <div style={{ background: "#f0fdf4", borderRadius: 12, padding: 24, border: "1px solid #bbf7d0", marginBottom: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 11, color: "#15803d", textTransform: "uppercase", letterSpacing: 1 }}>Gesamtbetrag (netto)</div>
                    <div style={{ fontSize: 13, color: "#475569", marginTop: 4 }}>{selectedProposal.product} · {selectedProposal.package}</div>
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: "#16a34a" }}>{formatEUR(selectedProposal.total_eur)}</div>
                </div>
              </div>

              {/* Bedingungen */}
              <div style={{ marginBottom: 28, fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Bedingungen</div>
                <p>• Dieses Angebot ist 30 Tage gültig ab Ausstellungsdatum.</p>
                <p>• Zahlungsbedingungen: 50% bei Auftragserteilung, 50% bei Lieferung.</p>
                <p>• Alle Preise verstehen sich netto zzgl. gesetzlicher MwSt.</p>
              </div>

              {/* Signature */}
              <div style={{ height: 1, background: "#e2e8f0", margin: "32px 0" }} />
              <div style={{ fontSize: 14, color: "#334155", lineHeight: 1.7 }}>
                <p>Mit freundlichen Grüßen,</p>
                <p style={{ fontWeight: 600, marginTop: 12 }}>Rikardo Adler</p>
                <p style={{ color: "#64748b" }}>AiDLER · Software · Cloud · Growth</p>
                <p style={{ color: "#64748b" }}>rikardoxbusiness@gmail.com · +49 157 375 70395</p>
              </div>

              {/* Status badge */}
              <div style={{ marginTop: 32, display: "flex", justifyContent: "center" }}>
                <div style={{ background: statusColors[selectedProposal.status] + "18", color: statusColors[selectedProposal.status], fontSize: 13, fontWeight: 700, padding: "8px 20px", borderRadius: 20, border: `1px solid ${statusColors[selectedProposal.status]}44` }}>
                  Status: {selectedProposal.status}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
