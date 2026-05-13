"use client"

import { IconCoin, IconUsers, IconDeviceTv, IconTrendingUp } from "@tabler/icons-react"

const METRICS = [
  { label: "Créditos disponibles", value: "485", sub: "≈ $242.50 USD", icon: IconCoin, color: "#ffb400" },
  { label: "Líneas activas directas", value: "128", sub: "+3 esta semana", icon: IconUsers, color: "#22c55e" },
  { label: "Conexiones en vivo", value: "47", sub: "36.7% de líneas activas", icon: IconDeviceTv, color: "#3b82f6" },
  { label: "Vencimientos 48h", value: "12", sub: "6 requieren acción", icon: IconTrendingUp, color: "#ef4444" },
]

const RECENT_LINES = [
  { user: "juanperez", plan: "6 Meses", exp: "2026-11-15", status: "activa", conn: 2 },
  { user: "maria_garcia", plan: "1 Mes", exp: "2026-06-01", status: "activa", conn: 1 },
  { user: "carlos.lopez", plan: "3 Meses", exp: "2026-05-28", status: "por_vencer", conn: 1 },
  { user: "ana.rodriguez", plan: "12 Meses", exp: "2027-05-10", status: "activa", conn: 3 },
  { user: "user_demo_01", plan: "Trial 24h", exp: "2026-05-12", status: "trial", conn: 1 },
]

function StatusPill({ status }: { status: string }) {
  const styles: Record<string, { bg: string; fg: string; border: string }> = {
    activa: { bg: "rgba(99,153,34,0.12)", fg: "#97C459", border: "rgba(99,153,34,0.2)" },
    por_vencer: { bg: "rgba(239,159,39,0.12)", fg: "#EF9F27", border: "rgba(239,159,39,0.2)" },
    trial: { bg: "rgba(24,95,165,0.13)", fg: "#4a9ede", border: "rgba(24,95,165,0.28)" },
  }
  const s = styles[status] || styles.activa
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.fg, border: `0.5px solid ${s.border}` }}>
      <span style={{ width: 4, height: 4, borderRadius: "50%", background: s.fg }} />
      {status === "activa" ? "Activa" : status === "por_vencer" ? "Por vencer" : "Trial"}
    </span>
  )
}

export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-lg font-bold" style={{ letterSpacing: "-0.3px" }}>Dashboard</h1>
          <p className="text-xs mt-0.5" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>Resumen general de tu operación</p>
        </div>
        <button className="text-sm font-semibold px-3 py-1.5 rounded-lg transition-opacity" style={{ background: "#ffb400", color: "#000" }}>+ Nueva línea</button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {METRICS.map(m => {
          const Icon = m.icon
          return (
            <div key={m.label} className="rounded-xl p-3.5 relative overflow-hidden cursor-pointer transition-all hover:opacity-90"
              style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
              <div style={{ position: "absolute", top: 0, left: 16, right: 16, height: 1, background: `linear-gradient(90deg, transparent, ${m.color}66, transparent)` }} />
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide" style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.8px" }}>{m.label}</span>
                <Icon size={16} style={{ color: m.color, opacity: 0.7 }} />
              </div>
              <div className="text-xl font-bold" style={{ fontFamily: "var(--font-mono)", letterSpacing: "-0.5px" }}>{m.value}</div>
              <div className="text-xs mt-1" style={{ fontFamily: "var(--font-mono)", color: "var(--fg-muted)" }}>{m.sub}</div>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent Lines */}
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          <div className="px-3.5 py-2.5 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
            <span className="text-xs font-semibold" style={{ color: "var(--fg-muted)" }}>ÚLTIMAS LÍNEAS</span>
            <a href="/lines" className="text-xs hover:underline" style={{ color: "#ffb400" }}>Ver todas</a>
          </div>
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {RECENT_LINES.map(line => (
              <div key={line.user} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
                <div className="flex flex-col min-w-0">
                  <span className="font-medium truncate">{line.user}</span>
                  <span className="text-xs" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>{line.plan} · {line.conn} {line.conn > 1 ? "conexiones" : "conexión"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs" style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{line.exp}</span>
                  <StatusPill status={line.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="rounded-xl p-3.5" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          <div className="text-xs font-semibold mb-3" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.8px" }}>ACTIVIDAD RECIENTE</div>
          {[
            { action: "Nueva línea creada", detail: "juanperez · 6 Meses", time: "Hace 2 min" },
            { action: "Pago confirmado", detail: "maria_garcia · $25 USD", time: "Hace 15 min" },
            { action: "Trial solicitado", detail: "user_demo_01 · 24h", time: "Hace 1 hora" },
            { action: "Notificación enviada", detail: "3 líneas por vencer", time: "Hace 2 horas" },
          ].map((a, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "var(--border)" }}>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium">{a.action}</span>
                <span className="text-xs" style={{ color: "var(--fg-muted)" }}>{a.detail}</span>
              </div>
              <span className="text-xs flex-shrink-0 ml-3" style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
