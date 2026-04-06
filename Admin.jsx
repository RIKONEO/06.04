import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import {
  Car, Wrench, MessageSquare, LogOut, Plus,
  Home, TrendingUp, Calendar, ChevronRight,
  LayoutDashboard, Settings, Bell, Search,
} from 'lucide-react';

import AdminCars       from '@/components/admin/AdminCars';
import AdminServices   from '@/components/admin/AdminServices';
import AdminInquiries  from '@/components/admin/AdminInquiries';
import AdminBookings   from '@/components/admin/AdminBookings';

const F = "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif";

// ── SHARED STYLES ─────────────────────────────────────────
const card = {
  background: "#131720",
  border: "1px solid rgba(255,255,255,.07)",
  borderRadius: 6,
};

const statColors = {
  red:    { bg: "rgba(229,57,53,.12)",  border: "rgba(229,57,53,.3)",  text: "#E53935" },
  teal:   { bg: "rgba(20,184,166,.1)",  border: "rgba(20,184,166,.3)", text: "#14b8a6" },
  blue:   { bg: "rgba(59,130,246,.1)",  border: "rgba(59,130,246,.3)", text: "#3b82f6" },
  amber:  { bg: "rgba(245,158,11,.1)",  border: "rgba(245,158,11,.3)", text: "#f59e0b" },
};

// ── NAV ITEMS ─────────────────────────────────────────────
const NAV = [
  { id: "dashboard",  label: "Dashboard",        icon: LayoutDashboard },
  { id: "cars",       label: "Fahrzeuge",         icon: Car             },
  { id: "services",   label: "Services",          icon: Wrench          },
  { id: "inquiries",  label: "Anfragen",          icon: MessageSquare   },
  { id: "bookings",   label: "Buchungsanfragen",  icon: Calendar        },
];

// ── MAIN ──────────────────────────────────────────────────
export default function Admin() {
  const [user, setUser]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    const checkAuth = async () => {
      const isAuthenticated = await base44.auth.isAuthenticated();
      if (!isAuthenticated) { base44.auth.redirectToLogin(window.location.href); return; }
      const currentUser = await base44.auth.me();
      setUser(currentUser);
      setLoading(false);
    };
    checkAuth();
  }, []);

  const { data: cars      = [] } = useQuery({ queryKey: ["admin-cars"],      queryFn: () => base44.entities.Car.list("-created_date"),        enabled: !loading });
  const { data: services  = [] } = useQuery({ queryKey: ["admin-services"],  queryFn: () => base44.entities.Service.list("order"),            enabled: !loading });
  const { data: inquiries = [] } = useQuery({ queryKey: ["admin-inquiries"], queryFn: () => base44.entities.Inquiry.list("-created_date"),    enabled: !loading });
  const { data: bookings  = [] } = useQuery({ queryKey: ["admin-bookings"],  queryFn: () => base44.entities.BookingRequest?.list("-created_date") ?? [], enabled: !loading });

  // ── Loading spinner ───────────────────────────────────
  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0a0d10", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(229,57,53,.3)", borderTopColor: "#E53935", animation: "spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  const hasAccess = user?.role === "admin" || user?.editor_access === true;

  // ── No access ─────────────────────────────────────────
  if (!hasAccess) return (
    <div style={{ minHeight: "100vh", background: "#0a0d10", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap" />
      <div style={{ ...card, padding: "48px 40px", textAlign: "center", maxWidth: 400, width: "100%" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(229,57,53,.12)", border: "1px solid rgba(229,57,53,.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <LogOut size={28} color="#E53935" />
        </div>
        <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", marginBottom: 10 }}>Keine Berechtigung</h2>
        <p style={{ color: "rgba(255,255,255,.42)", fontSize: 14, fontFamily: "Arial,sans-serif", lineHeight: 1.6, marginBottom: 28 }}>
          Sie haben keine Admin-Rechte. Bitte melden Sie sich mit einem Admin-Konto an.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button onClick={() => base44.auth.logout()} style={{ background: "#E53935", color: "#fff", fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "14px 24px", borderRadius: 4, border: "none", cursor: "pointer", fontFamily: F }}>
            Abmelden
          </button>
          <Link to={createPageUrl("Home")} style={{ display: "block", background: "rgba(255,255,255,.05)", color: "rgba(255,255,255,.6)", fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", padding: "13px 24px", borderRadius: 4, border: "1px solid rgba(255,255,255,.1)", textDecoration: "none", textAlign: "center", fontFamily: F }}>
            Zur Website
          </Link>
        </div>
      </div>
    </div>
  );

  const newInquiries = inquiries.filter(i => i.status === "neu").length;
  const newBookings  = bookings.filter(b => b.status === "new").length;

  const STATS = [
    { label: "Fahrzeuge",       value: cars.length,       icon: Car,            color: "blue"  },
    { label: "Services",        value: services.length,   icon: Wrench,         color: "teal"  },
    { label: "Anfragen",        value: inquiries.length,  icon: MessageSquare,  color: "amber" },
    { label: "Buchungen (neu)", value: newBookings,        icon: Calendar,       color: "red"   },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0d10", display: "flex", fontFamily: F }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap" />
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 4px; }
        input, textarea, select { color-scheme: dark; }
      `}</style>

      {/* ── SIDEBAR ── */}
      <aside style={{ width: 240, background: "#0d1117", borderRight: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh", flexShrink: 0 }}>

        {/* Logo */}
        <div style={{ padding: "28px 24px 24px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 6, background: "#E53935", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Car size={18} color="#fff" />
            </div>
            <div>
              <div style={{ color: "#fff", fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".02em", lineHeight: 1 }}>Norden Auto</div>
              <div style={{ color: "rgba(255,255,255,.3)", fontSize: 9, letterSpacing: ".12em", textTransform: "uppercase", marginTop: 2 }}>Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 12px", overflowY: "auto" }}>
          {NAV.map(item => {
            const active = activeTab === item.id;
            const badge = item.id === "inquiries" ? newInquiries : item.id === "bookings" ? newBookings : 0;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10,
                  padding: "11px 14px", borderRadius: 5, border: "none", cursor: "pointer",
                  marginBottom: 3, textAlign: "left", position: "relative",
                  background: active ? "rgba(229,57,53,.12)" : "transparent",
                  color: active ? "#fff" : "rgba(255,255,255,.42)",
                  fontSize: 13, fontWeight: active ? 800 : 600,
                  textTransform: "uppercase", letterSpacing: ".06em", fontFamily: F,
                  transition: "background .2s, color .2s",
                }}
              >
                {active && <div style={{ position: "absolute", left: 0, top: "20%", width: 3, height: "60%", background: "#E53935", borderRadius: "0 2px 2px 0" }} />}
                <item.icon size={15} style={{ flexShrink: 0 }} />
                {item.label}
                {badge > 0 && (
                  <span style={{ marginLeft: "auto", background: "#E53935", color: "#fff", fontSize: 9, fontWeight: 800, padding: "2px 6px", borderRadius: 10, lineHeight: 1.4 }}>
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User + logout */}
        <div style={{ padding: "16px 16px 24px", borderTop: "1px solid rgba(255,255,255,.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(229,57,53,.2)", border: "1px solid rgba(229,57,53,.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#E53935", fontSize: 13, fontWeight: 800, flexShrink: 0 }}>
              {user?.email?.[0]?.toUpperCase() || "A"}
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ color: "rgba(255,255,255,.75)", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {user?.email}
              </div>
              <div style={{ color: "rgba(255,255,255,.28)", fontSize: 9, textTransform: "uppercase", letterSpacing: ".1em", marginTop: 1 }}>Admin</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Link to={createPageUrl("Home")} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 5, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 4, padding: "8px", color: "rgba(255,255,255,.45)", fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", textDecoration: "none", fontFamily: F }}>
              <Home size={12} /> Site
            </Link>
            <button onClick={() => base44.auth.logout()} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 5, background: "rgba(229,57,53,.08)", border: "1px solid rgba(229,57,53,.2)", borderRadius: 4, padding: "8px", color: "rgba(229,57,53,.7)", fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", cursor: "pointer", fontFamily: F }}>
              <LogOut size={12} /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main style={{ flex: 1, overflowY: "auto", minHeight: "100vh" }}>

        {/* Top bar */}
        <div style={{ background: "#0d1117", borderBottom: "1px solid rgba(255,255,255,.06)", padding: "0 36px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 20 }}>
          <div style={{ color: "#fff", fontSize: 18, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em" }}>
            {NAV.find(n => n.id === activeTab)?.label || "Dashboard"}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {newInquiries > 0 && (
              <button onClick={() => setActiveTab("inquiries")} style={{ display: "flex", alignItems: "center", gap: 7, background: "rgba(229,57,53,.1)", border: "1px solid rgba(229,57,53,.25)", borderRadius: 4, padding: "7px 14px", cursor: "pointer", color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", fontFamily: F }}>
                <Bell size={12} />
                {newInquiries} neue Anfragen
              </button>
            )}
          </div>
        </div>

        {/* Page content */}
        <div style={{ padding: "36px" }}>

          {/* ── DASHBOARD ── */}
          {activeTab === "dashboard" && (
            <div>
              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
                {STATS.map((s, i) => {
                  const c = statColors[s.color];
                  return (
                    <div key={i} style={{ ...card, padding: "24px 24px 20px" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                        <div style={{ color: "rgba(255,255,255,.38)", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>
                          {s.label}
                        </div>
                        <div style={{ width: 36, height: 36, borderRadius: 5, background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <s.icon size={16} color={c.text} />
                        </div>
                      </div>
                      <div style={{ color: "#fff", fontSize: 40, fontWeight: 800, lineHeight: 1, letterSpacing: "-.02em" }}>
                        {s.value}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick actions */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 28 }}>
                {[
                  { label: "Fahrzeug hinzufügen", sub: "Neues Fahrzeug anlegen",   icon: Plus,         tab: "cars",      color: "blue"  },
                  { label: "Anfragen bearbeiten", sub: `${newInquiries} neue`,     icon: MessageSquare, tab: "inquiries", color: "amber" },
                  { label: "Services verwalten",  sub: `${services.length} aktiv`, icon: Wrench,        tab: "services",  color: "teal"  },
                ].map((a, i) => {
                  const c = statColors[a.color];
                  return (
                    <button key={i} onClick={() => setActiveTab(a.tab)} style={{ ...card, padding: "22px 24px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer", border: "1px solid rgba(255,255,255,.07)", textAlign: "left", transition: "border-color .2s", fontFamily: F }}>
                      <div style={{ width: 44, height: 44, borderRadius: 6, background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <a.icon size={20} color={c.text} />
                      </div>
                      <div>
                        <div style={{ color: "#fff", fontSize: 15, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-.01em", lineHeight: 1, marginBottom: 4 }}>{a.label}</div>
                        <div style={{ color: "rgba(255,255,255,.35)", fontSize: 11, fontFamily: "Arial,sans-serif" }}>{a.sub}</div>
                      </div>
                      <ChevronRight size={16} color="rgba(255,255,255,.2)" style={{ marginLeft: "auto" }} />
                    </button>
                  );
                })}
              </div>

              {/* Recent inquiries */}
              <div style={{ ...card, padding: "0" }}>
                <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ color: "#fff", fontSize: 14, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".06em" }}>
                    Neueste Anfragen
                  </div>
                  <button onClick={() => setActiveTab("inquiries")} style={{ background: "none", border: "none", color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", cursor: "pointer", fontFamily: F, display: "flex", alignItems: "center", gap: 4 }}>
                    Alle anzeigen <ChevronRight size={12} />
                  </button>
                </div>
                {inquiries.slice(0, 6).length > 0 ? (
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                        {["Name", "Betreff", "Status", ""].map(h => (
                          <th key={h} style={{ padding: "12px 24px", textAlign: "left", color: "rgba(255,255,255,.28)", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.slice(0, 6).map((inq, i) => (
                        <tr key={inq.id} style={{ borderBottom: i < 5 ? "1px solid rgba(255,255,255,.04)" : "none", transition: "background .15s" }}
                          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.02)"}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                          <td style={{ padding: "14px 24px", color: "#fff", fontSize: 13, fontWeight: 700, textTransform: "uppercase" }}>{inq.name}</td>
                          <td style={{ padding: "14px 24px", color: "rgba(255,255,255,.45)", fontSize: 13, fontFamily: "Arial,sans-serif" }}>{inq.subject || inq.type || "—"}</td>
                          <td style={{ padding: "14px 24px" }}>
                            <StatusBadge status={inq.status} />
                          </td>
                          <td style={{ padding: "14px 24px", textAlign: "right" }}>
                            <button onClick={() => setActiveTab("inquiries")} style={{ background: "none", border: "1px solid rgba(255,255,255,.1)", borderRadius: 3, padding: "5px 12px", color: "rgba(255,255,255,.4)", fontSize: 10, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", cursor: "pointer", fontFamily: F }}>
                              Öffnen
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div style={{ padding: "48px 24px", textAlign: "center", color: "rgba(255,255,255,.22)", fontSize: 14, fontFamily: "Arial,sans-serif" }}>
                    Keine Anfragen vorhanden.
                  </div>
                )}
              </div>

              {/* Recent bookings preview */}
              {bookings.length > 0 && (
                <div style={{ ...card, padding: "0", marginTop: 16 }}>
                  <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ color: "#fff", fontSize: 14, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".06em" }}>
                      Buchungsanfragen
                      {newBookings > 0 && <span style={{ marginLeft: 10, background: "#E53935", color: "#fff", fontSize: 9, fontWeight: 800, padding: "2px 7px", borderRadius: 10 }}>{newBookings} NEU</span>}
                    </div>
                    <button onClick={() => setActiveTab("bookings")} style={{ background: "none", border: "none", color: "#E53935", fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", cursor: "pointer", fontFamily: F, display: "flex", alignItems: "center", gap: 4 }}>
                      Alle anzeigen <ChevronRight size={12} />
                    </button>
                  </div>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                        {["REF", "Service", "Name", "Fahrzeug", "Termin", "Status"].map(h => (
                          <th key={h} style={{ padding: "12px 20px", textAlign: "left", color: "rgba(255,255,255,.28)", fontSize: 10, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.slice(0, 5).map((b, i) => (
                        <tr key={b.id} style={{ borderBottom: i < 4 ? "1px solid rgba(255,255,255,.04)" : "none" }}
                          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,.02)"}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                          <td style={{ padding: "13px 20px", color: "#E53935", fontSize: 11, fontWeight: 800, letterSpacing: ".06em", fontFamily: F }}>{b.ref_code}</td>
                          <td style={{ padding: "13px 20px", color: "rgba(255,255,255,.65)", fontSize: 12, fontWeight: 700, textTransform: "uppercase", fontFamily: F }}>{b.service_name}</td>
                          <td style={{ padding: "13px 20px", color: "#fff", fontSize: 13, fontWeight: 700, textTransform: "uppercase", fontFamily: F }}>{b.kontakt_name}</td>
                          <td style={{ padding: "13px 20px", color: "rgba(255,255,255,.45)", fontSize: 12, fontFamily: "Arial,sans-serif" }}>{b.fahrzeug || "—"}</td>
                          <td style={{ padding: "13px 20px", color: "rgba(255,255,255,.45)", fontSize: 12, fontFamily: "Arial,sans-serif" }}>{b.wunschtermin || "—"}</td>
                          <td style={{ padding: "13px 20px" }}><BookingStatusBadge status={b.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ── SUB-PANELS ── */}
          {activeTab === "cars"      && <AdminCars      cars={cars}           />}
          {activeTab === "services"  && <AdminServices  services={services}   />}
          {activeTab === "inquiries" && <AdminInquiries inquiries={inquiries} />}
          {activeTab === "bookings"  && <AdminBookings                        />}
        </div>
      </main>
    </div>
  );
}

// ─── STATUS BADGES ────────────────────────────────────────

function StatusBadge({ status }) {
  const map = {
    neu:            { label: "Neu",           bg: "rgba(245,158,11,.12)", border: "rgba(245,158,11,.3)",  text: "#f59e0b" },
    in_bearbeitung: { label: "In Bearbeitung",bg: "rgba(59,130,246,.12)", border: "rgba(59,130,246,.3)",  text: "#3b82f6" },
    erledigt:       { label: "Erledigt",      bg: "rgba(20,184,166,.1)",  border: "rgba(20,184,166,.3)",  text: "#14b8a6" },
  };
  const s = map[status] || map.neu;
  return (
    <span style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text, fontSize: 9, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 3, fontFamily: F, whiteSpace: "nowrap" }}>
      {s.label}
    </span>
  );
}

function BookingStatusBadge({ status }) {
  const map = {
    new:        { label: "Neu",        bg: "rgba(229,57,53,.12)",  border: "rgba(229,57,53,.3)",  text: "#E53935" },
    bestätigt:  { label: "Bestätigt",  bg: "rgba(59,130,246,.12)", border: "rgba(59,130,246,.3)", text: "#3b82f6" },
    erledigt:   { label: "Erledigt",   bg: "rgba(20,184,166,.1)",  border: "rgba(20,184,166,.3)", text: "#14b8a6" },
  };
  const s = map[status] || map.new;
  return (
    <span style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text, fontSize: 9, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 3, fontFamily: F, whiteSpace: "nowrap" }}>
      {s.label}
    </span>
  );
}
