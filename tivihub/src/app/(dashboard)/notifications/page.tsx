"use client"

import { useState } from "react"
import { IconBell, IconCheck, IconX, IconTrash } from "@tabler/icons-react"

const NOTIFICATIONS = [
  { id: 1, type: "pago", title: "Pago confirmado", desc: "Maria García pagó $25 USD por plan 3 Meses", time: "Hace 15 min", read: false },
  { id: 2, type: "vencimiento", title: "Línea por vencer", desc: "carlos.lopez vence en 2 días (3 Meses)", time: "Hace 1 hora", read: false },
  { id: 3, type: "trial", title: "Trial solicitado", desc: "user_demo_01 solicitó prueba gratuita", time: "Hace 2 horas", read: false },
  { id: 4, type: "sistema", title: "Servidor desconectado", desc: "IPTV Guadalajara no responde desde hace 30 min", time: "Hace 3 horas", read: true },
  { id: 5, type: "pago", title: "Pago recibido", desc: "Juan Pérez pagó $45 USD por plan 6 Meses", time: "Ayer", read: true },
  { id: 6, type: "sistema", title: "Créditos bajos", desc: "StreamMX Premium tiene menos de 50 créditos", time: "Ayer", read: true },
  { id: 7, type: "vencimiento", title: "Línea vencida", desc: "test_user_01 expiró y fue desactivada", time: "Hace 2 días", read: true },
  { id: 8, type: "trial", title: "Demo convertido", desc: "cliente_demo_02 compró plan 1 Mes después del trial", time: "Hace 3 días", read: true },
]

const TYPE_ICONS: Record<string, string> = {
  pago: "💳",
  vencimiento: "⏰",
  trial: "🎯",
  sistema: "⚙️",
}

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(NOTIFICATIONS)
  const [showConfirm, setShowConfirm] = useState(false)

  function toggleRead(id: number) {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n))
  }

  function deleteOne(id: number) {
    setNotifs(prev => prev.filter(n => n.id !== id))
  }

  function clearAll() {
    setNotifs([])
    setShowConfirm(false)
  }

  const unread = notifs.filter(n => !n.read).length

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Notificaciones</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>
            {unread > 0 ? `${unread} sin leer` : "Todas leídas"}
          </div>
        </div>
        {notifs.length > 0 && (
          <div className="flex gap-2">
            <button onClick={() => setNotifs(prev => prev.map(n => ({...n, read: true})))}
              className="btn btn-ghost btn-sm"><IconCheck size={13} /> Marcar todas leídas</button>
            <button onClick={() => setShowConfirm(true)} className="btn btn-danger btn-sm"><IconTrash size={13} /> Limpiar todas</button>
          </div>
        )}
      </div>

      {notifs.length === 0 ? (
        <div className="rounded-xl p-8 text-center" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <IconBell size={32} style={{color:"var(--fg-dim)",margin:"0 auto 8px",display:"block"}} />
          <p className="text-sm" style={{color:"var(--fg-muted)"}}>No tienes notificaciones</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifs.map(n => (
            <div key={n.id} onClick={() => toggleRead(n.id)}
              className="flex items-start gap-3 rounded-xl p-3.5 cursor-pointer transition-all"
              style={{
                background: n.read ? "var(--bg-card)" : "rgba(255,180,0,0.04)",
                border: n.read ? "0.5px solid var(--border)" : "0.5px solid rgba(255,180,0,0.15)",
                opacity: n.read ? 0.7 : 1,
              }}>
              <span style={{fontSize:18,flexShrink:0}}>{TYPE_ICONS[n.type] || "🔔"}</span>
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
                className="p-1 rounded flex-shrink-0" style={{color:"var(--fg-dim)"}}>
                <IconX size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal confirmación limpiar todas */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}>
          <div className="w-full max-w-sm rounded-xl p-5" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <h3 className="text-sm font-bold mb-2">Limpiar todas las notificaciones</h3>
            <p className="text-xs mb-4" style={{color:"var(--fg-muted)"}}>
              Se borrarán todas las notificaciones existentes y no habrá manera de recuperarlas.
            </p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowConfirm(false)} className="btn btn-ghost btn-sm">Cancelar</button>
              <button onClick={clearAll} className="btn btn-danger btn-sm"><IconTrash size={12} /> Confirmar y limpiar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
