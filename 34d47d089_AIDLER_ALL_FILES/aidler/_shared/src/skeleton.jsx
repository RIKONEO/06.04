// ============================================================
// AIDLER SHARED — Skeleton Screens & Loading States
// ============================================================
import { useEffect, useState } from "react";

export function Skeleton({ width = "100%", height = 16, borderRadius = 8, style = {} }) {
  return (
    <div style={{
      width, height: typeof height === "number" ? height : height,
      borderRadius, background: "linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%)",
      backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite", ...style
    }} />
  );
}

export function CardSkeleton() {
  return (
    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: 22 }}>
      <Skeleton height={40} width={40} borderRadius={12} style={{ marginBottom: 14 }} />
      <Skeleton height={18} width="60%" style={{ marginBottom: 10 }} />
      <Skeleton height={13} style={{ marginBottom: 6 }} />
      <Skeleton height={13} width="80%" />
    </div>
  );
}

export function TableRowSkeleton({ cols = 5 }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={{ padding: "14px 16px" }}>
          <Skeleton height={14} width={i === 0 ? "60%" : "80%"} />
        </td>
      ))}
    </tr>
  );
}

export function useLoading(delay = 800) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return loading;
}

export function LoadingSpinner({ size = 24, color = "#6366f1" }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{
        width: size, height: size, border: `2px solid ${color}33`,
        borderTop: `2px solid ${color}`, borderRadius: "50%",
        animation: "spin 0.7s linear infinite"
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </div>
  );
}
