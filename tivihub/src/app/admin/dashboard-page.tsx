"use client"

import { IconUsers, IconCurrencyDollar, IconShoppingCart, IconHeadset } from "@tabler/icons-react"

export default function AdminDashboard() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Dashboard Admin</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Resumen global del sistema</div>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {[
          { label: "Resellers activos", value: "3", sub: "2 en línea", icon: IconUsers, color: "#97C459" },
          { label: "Ingresos totales", value: "$1,245 USD", sub: "Este mes", icon: IconCurrencyDollar, color: "#ffb400" },
          { label: "Planes activos", value: "12", sub: "3 Business, 5 Pro, 4 Básico", icon: IconShoppingCart, color: "#4a9ede" },
          { label: "Tickets abiertos", value: "2", sub: "1 sin respuesta", icon: IconHeadset, color: "#EF9F27" },
        ].map(m => {
          const Icon = m.icon
          return (
            <div key={m.label} className="rounded-xl p-3.5 relative overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
              <div style={{position:"absolute",top:0,left:16,right:16,height:1,background:`linear-gradient(90deg,transparent,${m.color}66,transparent)`}} />
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wide" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>{m.label}</span>
                <Icon size={14} style={{color:m.color,opacity:0.7}} />
              </div>
              <div className="text-xl font-bold" style={{fontFamily:"var(--font-mono)"}}>{m.value}</div>
              <div className="text-xs mt-1" style={{fontFamily:"var(--font-mono)",color:"var(--fg-muted)"}}>{m.sub}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
