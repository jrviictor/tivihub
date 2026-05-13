"use client"

import { useState } from "react"
import { IconTrendingUp, IconCoins, IconUsers, IconArrowUpRight } from "@tabler/icons-react"

const SALES = [
  { id: 1, reseller: "StreamMX Pro", email: "reseller@streammx.com", plan: "Business", periodo: "mensual", monto: 80, moneda: "USD", fecha: "12/05/2026 09:14", estado: "pagado", metodo: "PayPal" },
  { id: 2, reseller: "Canal 4K", email: "canal4k@email.com", plan: "Pro", periodo: "anual", monto: 450, moneda: "USD", fecha: "11/05/2026 17:32", estado: "pagado", metodo: "Transferencia" },
  { id: 3, reseller: "IPTV Latina", email: "iptvlatina@mail.com", plan: "Básico", periodo: "mensual", monto: 25, moneda: "USD", fecha: "10/05/2026 14:55", estado: "pagado", metodo: "Binance Pay" },
  { id: 4, reseller: "TvOnline", email: "tvonline@test.com", plan: "Pro", periodo: "mensual", monto: 45, moneda: "USD", fecha: "09/05/2026 11:20", estado: "pendiente", metodo: "Efectivo" },
  { id: 5, reseller: "MaxStream", email: "maxstream@demo.com", plan: "Business", periodo: "anual", monto: 800, moneda: "USD", fecha: "08/05/2026 10:00", estado: "pagado", metodo: "PayPal" },
  { id: 6, reseller: "Streamify", email: "streamify@mail.com", plan: "Básico", periodo: "anual", monto: 150, moneda: "USD", fecha: "07/05/2026 16:10", estado: "pagado", metodo: "Transferencia" },
  { id: 7, reseller: "FutbolTV", email: "futbol@tv.com", plan: "Pro", periodo: "mensual", monto: 45, moneda: "USD", fecha: "06/05/2026 08:45", estado: "cancelado", metodo: "PayPal" },
]

const ESTADO_STYLE: Record<string, { bg: string; color: string }> = {
  pagado: { bg: "rgba(99,153,34,0.12)", color: "#97C459" },
  pendiente: { bg: "rgba(255,180,0,0.12)", color: "#ffb400" },
  cancelado: { bg: "rgba(226,75,74,0.12)", color: "#f09595" },
}

const PERIODOS = ["todos", "mensual", "anual"]
const ESTADOS = ["todos", "pagado", "pendiente", "cancelado"]

export default function AdminSalesPage() {
  const [periodo, setPeriodo] = useState("todos")
  const [estado, setEstado] = useState("todos")

  const filtered = SALES.filter(s => {
    const matchPeriodo = periodo === "todos" || s.periodo === periodo
    const matchEstado = estado === "todos" || s.estado === estado
    return matchPeriodo && matchEstado
  })

  const totalIngresos = filtered.filter(s => s.estado === "pagado").reduce((a, b) => a + b.monto, 0)
  const totalVentas = filtered.filter(s => s.estado === "pagado").length
  const totalPendiente = filtered.filter(s => s.estado === "pendiente").reduce((a, b) => a + b.monto, 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{ letterSpacing: "-0.3px" }}>Ventas</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>
            Historial de ventas de planes y reportes de ingresos
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Ingresos cobrados", value: `$${totalIngresos.toLocaleString()}`, sub: "USD", icon: <IconTrendingUp size={16} />, color: "#97C459" },
          { label: "Ventas cerradas", value: String(totalVentas), sub: "transacciones", icon: <IconCoins size={16} />, color: "#ffb400" },
          { label: "Por cobrar", value: `$${totalPendiente.toLocaleString()}`, sub: "USD pendiente", icon: <IconUsers size={16} />, color: "#95c8f0" },
        ].map(kpi => (
          <div key={kpi.label} className="rounded-xl p-3.5" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
            <div className="flex items-center gap-2 mb-2" style={{ color: kpi.color }}>
              {kpi.icon}
              <span className="text-xs font-semibold" style={{ color: "var(--fg-dim)" }}>{kpi.label}</span>
            </div>
            <div className="text-xl font-bold" style={{ fontFamily: "var(--font-mono)" }}>{kpi.value}</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--fg-dim)" }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-3 flex-wrap">
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          {PERIODOS.map(p => (
            <button key={p} onClick={() => setPeriodo(p)}
              className="px-3 py-1 rounded text-xs font-medium transition-all"
              style={{
                background: periodo === p ? "rgba(255,180,0,0.15)" : "transparent",
                color: periodo === p ? "#ffb400" : "var(--fg-dim)",
                border: periodo === p ? "0.5px solid rgba(255,180,0,0.3)" : "0.5px solid transparent",
              }}>
              {p}
            </button>
          ))}
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          {ESTADOS.map(e => (
            <button key={e} onClick={() => setEstado(e)}
              className="px-3 py-1 rounded text-xs font-medium transition-all"
              style={{
                background: estado === e ? "rgba(255,180,0,0.15)" : "transparent",
                color: estado === e ? "#ffb400" : "var(--fg-dim)",
                border: estado === e ? "0.5px solid rgba(255,180,0,0.3)" : "0.5px solid transparent",
              }}>
              {e}
            </button>
          ))}
        </div>
      </div>

      {/* Tabla */}
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
        <table className="tbl" style={{ minWidth: 700 }}>
          <thead>
            <tr>
              <th style={{ paddingLeft: 14 }}>Reseller</th>
              <th>Plan</th>
              <th>Período</th>
              <th>Método</th>
              <th>Monto</th>
              <th>Fecha</th>
              <th style={{ paddingRight: 14 }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(sale => (
              <tr key={sale.id}>
                <td style={{ paddingLeft: 14 }}>
                  <div className="text-xs font-semibold">{sale.reseller}</div>
                  <div style={{ fontSize: 10, color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{sale.email}</div>
                </td>
                <td className="text-xs font-semibold">{sale.plan}</td>
                <td>
                  <span className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: sale.periodo === "anual" ? "rgba(149,200,240,0.12)" : "rgba(255,180,0,0.08)",
                      color: sale.periodo === "anual" ? "#95c8f0" : "#ffb400",
                      border: `0.5px solid ${sale.periodo === "anual" ? "rgba(149,200,240,0.2)" : "rgba(255,180,0,0.2)"}`,
                    }}>
                    {sale.periodo}
                  </span>
                </td>
                <td className="text-xs" style={{ color: "var(--fg-dim)" }}>{sale.metodo}</td>
                <td>
                  <span className="text-sm font-bold flex items-center gap-0.5" style={{ fontFamily: "var(--font-mono)", color: "#97C459" }}>
                    <IconArrowUpRight size={11} />${sale.monto}
                  </span>
                </td>
                <td style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--fg-muted)" }}>{sale.fecha}</td>
                <td style={{ paddingRight: 14 }}>
                  <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      background: ESTADO_STYLE[sale.estado]?.bg ?? "transparent",
                      color: ESTADO_STYLE[sale.estado]?.color ?? "var(--fg)",
                      border: `0.5px solid ${ESTADO_STYLE[sale.estado]?.color ?? "var(--border)"}33`,
                    }}>
                    {sale.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

