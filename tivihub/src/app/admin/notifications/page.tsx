"use client"

import { useState } from "react"
import { IconCheck, IconX, IconTrash } from "@tabler/icons-react"

const NOTIFS = [
  { id: 1, type: "reseller", title: "Nuevo reseller registrado", desc: "canal4k@email.com se registró en el plan Pro", time: "10 min", read: false },
  { id: 2, type: "pago", title: "Pago recibido", desc: "StreamMX pagó $80 USD por plan Business", time: "1 hora", read: false },
  { id: 3, type: "ticket", title: "Ticket abierto", desc: "Reseller StreamMX reporta problema con servidor", time: "3 horas", read: false },
  { id: 4, type: "sistema", title: "Servidor caído", desc: "API de StreamMX no responde desde hace 30 min", time: "5 horas", read: true },
  { id: 5, type: "reseller", title: "Reseller inactivo", desc: "IPTV GDL no ha iniciado sesión en 7 días", time: "ayer", read: true },
]

const TYPE_ICONS: Record<string, string> = {
  reseller: "🆕",
  pago: "💳",
  ticket: "🎫",
  sistema: "⚙️",
}

export default function AdminNotificationsPage() {
  const [notifs, setNotifs] = useState(NOTIFS)
  const [showConfirm, setShowConfirm] = useState(false)

  function toggleRead(id: number) {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n))
  }

  function deleteOne(id: number) {
    setNotifs(prev => prev.filter(n => n.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Notificaciones</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{notifs.filter(n=>!n.read).length} sin leer</div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setNotifs(prev => prev.map(n => ({...n, read: true})))}
            className="btn btn-ghost btn-sm"><IconCheck size={13} /> Marcar todas leídas</button>
          <button onClick={() => setShowConfirm(true)} className="btn btn-danger btn-sm"><IconTrash size={13} /> Limpiar todas</button>
        </div>
      </div>

      <div className="space-y-2">
        {notifs.map(n => (
          <div key={n.id} onClick={() => toggleRead(n.id)}
            className="flex items-start gap-3 rounded-xl p-3.5 cursor-pointer transition-all"
            style={{background: n.read ? "var(--bg-card)" : "rgba(255,180,0,0.04)", border: n.read ? "0.5px solid var(--border)" : "0.5px solid rgba(255,180,0,0.15)", opacity: n.read ? 0.7 : 1}}>
            <span style={{fontSize:16,flexShrink:0,marginTop:1}}>{TYPE_ICONS[n.type] || "🔔"}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{n.title}</span>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {!n.read && <span style={{width:6,height:6,borderRadius:"50%",background:"#ffb400",flexShrink:0}} />}
                  <span style={{fontSize:9,color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>{n.time}</span>
                </div>
              </div>
              <p className="text-xs mt-0.5" style={{color:"var(--fg-muted)"}}>{n.desc}</p>
            </div>
            <button onClick={e => { e.stopPropagation(); deleteOne(n.id) }}
              className="p-1 rounded flex-shrink-0" style={{color:"var(--fg-dim)"}}><IconX size={12} /></button>
          </div>
        ))}
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}>
          <div className="w-full max-w-sm rounded-xl p-5" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <h3 className="text-sm font-bold mb-2">Limpiar todas las notificaciones</h3>
            <p className="text-xs mb-4" style={{color:"var(--fg-muted)"}}>Se borrarán todas las notificaciones sin posibilidad de recuperación.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowConfirm(false)} className="btn btn-ghost btn-sm">Cancelar</button>
              <button onClick={() => { setNotifs([]); setShowConfirm(false) }} className="btn btn-danger btn-sm"><IconTrash size={12} /> Confirmar y limpiar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
