"use client"

import { IconSearch, IconShield, IconTrash } from "@tabler/icons-react"

const MOCK_RESELLERS = [
  { id: 1, email: "reseller1@email.com", marca: "StreamMX", servidores: 2, lineas: 128, plan: "Business", estado: "activo", fecha: "15/01/2026" },
  { id: 2, email: "reseller2@email.com", marca: "Canal4K", servidores: 1, lineas: 64, plan: "Pro", estado: "activo", fecha: "03/03/2026" },
  { id: 3, email: "reseller3@email.com", marca: "IPTV GDL", servidores: 1, lineas: 0, plan: "Básico", estado: "inactivo", fecha: "20/04/2026" },
]

export default function AdminResellersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Resellers</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{MOCK_RESELLERS.length} resellers registrados</div>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
        <table className="tbl" style={{minWidth:600}}>
          <thead><tr><th style={{paddingLeft:14}}>Email</th><th>Marca</th><th>Servidores</th><th>Líneas</th><th>Plan</th><th>Estado</th><th style={{paddingRight:14,textAlign:"right"}}>Acción</th></tr></thead>
          <tbody>
            {MOCK_RESELLERS.map(r => (
              <tr key={r.id}>
                <td style={{paddingLeft:14}}>{r.email}</td>
                <td style={{fontWeight:600}}>{r.marca}</td>
                <td style={{fontFamily:"var(--font-mono)"}}>{r.servidores}</td>
                <td style={{fontFamily:"var(--font-mono)"}}>{r.lineas}</td>
                <td><span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{background:"rgba(255,180,0,0.09)",color:"#ffb400",border:"0.5px solid rgba(255,180,0,0.2)"}}>{r.plan}</span></td>
                <td><span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{background:r.estado==="activo"?"rgba(99,153,34,0.12)":"rgba(226,75,74,0.12)",color:r.estado==="activo"?"#97C459":"#f09595",border:`0.5px solid ${r.estado==="activo"?"rgba(99,153,34,0.2)":"rgba(226,75,74,0.2)"}`}}>{r.estado}</span></td>
                <td style={{paddingRight:14,textAlign:"right"}}>
                  <button className="p-1 rounded" style={{color:"var(--fg-dim)"}} title="Impersonar"><IconShield size={13} /></button>
                  <button className="p-1 rounded" style={{color:"var(--fg-dim)"}} title="Eliminar"><IconTrash size={13} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
