"use client"

const LOGS = [
  { id: 1, admin: "super@tivihub.com", accion: "Impersonó a reseller@streammx.com", fecha: "11/05/2026 14:32", ip: "201.175.xxx.1" },
  { id: 2, admin: "super@tivihub.com", accion: "Modificó prompt base del sistema", fecha: "10/05/2026 09:15", ip: "201.175.xxx.1" },
  { id: 3, admin: "super@tivihub.com", accion: "Creó plan Business", fecha: "09/05/2026 16:40", ip: "201.175.xxx.1" },
  { id: 4, admin: "super@tivihub.com", accion: "Eliminó reseller test@email.com", fecha: "08/05/2026 11:20", ip: "189.234.xxx.78" },
  { id: 5, admin: "super@tivihub.com", accion: "Activó cuenta reseller canal4k@email.com", fecha: "07/05/2026 10:00", ip: "201.175.xxx.1" },
]

export default function AdminAuditPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Audit Log</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Registro de acciones del Super Admin</div>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
        <table className="tbl" style={{minWidth:600}}>
          <thead><tr><th style={{paddingLeft:14}}>Admin</th><th>Acción</th><th>Fecha</th><th style={{paddingRight:14}}>IP</th></tr></thead>
          <tbody>
            {LOGS.map(log => (
              <tr key={log.id}>
                <td style={{paddingLeft:14,fontFamily:"var(--font-mono)",fontSize:11}}>{log.admin}</td>
                <td>{log.accion}</td>
                <td style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-muted)"}}>{log.fecha}</td>
                <td style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-dim)"}}>{log.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
