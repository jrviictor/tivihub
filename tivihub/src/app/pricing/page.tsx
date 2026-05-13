"use client"

import { useRouter } from "next/navigation"

export default function PricingPage() {
  const router = useRouter()
  return (
    <div className="min-h-screen flex items-center justify-center" style={{background:"var(--bg)"}}>
      <div className="text-center">
        <div className="text-2xl font-bold mb-2">Planes de suscripción</div>
        <p className="text-sm mb-4" style={{color:"var(--fg-muted)"}}>La gestión de planes se realiza desde el panel de administración.</p>
        <button onClick={() => router.push("/admin/plans")}
          className="px-4 py-2 rounded-lg text-sm font-semibold" style={{background:"#ffb400",color:"#000"}}>
          Ir a Administración
        </button>
      </div>
    </div>
  )
}
