"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { IconMenu2, IconBell, IconBellFilled, IconSettings, IconLogout, IconUser, IconPalette, IconKey } from "@tabler/icons-react"
import { createClient } from "@/lib/supabase/client"

const NOTIF_PREVIEW = [
  { id: 1, text: "Pago confirmado · Maria García $25 USD", time: "15 min", type: "pago" },
  { id: 2, text: "Línea por vencer · carlos.lopez", time: "1 hora", type: "vencimiento" },
  { id: 3, text: "Trial solicitado · user_demo_01", time: "2 horas", type: "trial" },
]

const TYPE_COLORS: Record<string, string> = {
  pago: "#97C459",
  vencimiento: "#EF9F27",
  trial: "#4a9ede",
}

interface Props {
  onMenuClick: () => void
  userEmail?: string
  scrolled: boolean
}

export default function Topbar({ onMenuClick, userEmail, scrolled }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [avatar, setAvatar] = useState<string | null>(null)
  const [brand, setBrand] = useState("Usuario")
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    setAvatar(localStorage.getItem("tivihub-avatar"))
    setBrand(localStorage.getItem("tivihub-brand") || "Usuario")
  }, [])

  function closeAll() { setMenuOpen(false); setNotifOpen(false); setSettingsOpen(false) }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  const initials = userEmail ? userEmail[0].toUpperCase() : "U"

  return (
    <>
      {/* Hamburger mobile */}
      <button className="lg:hidden fixed top-3 left-4 z-50 p-2 rounded-lg" onClick={onMenuClick} style={{ color: "var(--fg-muted)", background:"var(--bg-card)", border:"0.5px solid var(--border)" }}>
        <IconMenu2 size={18} />
      </button>

      {/* Backdrop for dropdowns */}
      {(notifOpen || settingsOpen || menuOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => { setNotifOpen(false); setSettingsOpen(false); setMenuOpen(false) }} />
      )}

      {/* Floating pill */}
      <div className={`fixed top-3 right-4 lg:right-6 z-50 flex items-center gap-1 rounded-xl transition-all duration-300 group`}
        style={{
          background: scrolled ? "#ffb400" : "var(--bg-card)",
          border:"0.5px solid var(--border)",
          boxShadow: scrolled ? "0 4px 12px rgba(0,0,0,0.4)" : "0 0 20px rgba(0,0,0,0.3)",
          padding: scrolled ? "4px" : "6px 8px",
          transform: scrolled ? "scale(0.85)" : "scale(1)",
          transformOrigin: "top right",
        }}>

        {/* Notifications button */}
        <div className="relative">
          <button onClick={() => { closeAll(); setNotifOpen(o => !o) }}
            className="rounded-lg transition-colors flex items-center justify-center"
            style={{
              color: scrolled ? "#000" : "var(--fg-muted)",
              width: scrolled ? 32 : 26,
              height: scrolled ? 32 : 26,
              cursor: "pointer",
            }}>
            <div className="relative flex items-center justify-center">
              <IconBell size={scrolled ? 16 : 14} strokeWidth={1.5} className="group-hover:hidden" />
              <IconBellFilled size={scrolled ? 16 : 14} className="hidden group-hover:block" />
            </div>
            <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full" style={{ background: "#ef4444" }} />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-1 w-64 rounded-xl overflow-hidden z-50 py-1"
              style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", boxShadow:"0 0 20px rgba(0,0,0,0.3)" }}>
              <div className="px-3 py-1.5 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
                <span className="text-xs font-semibold">Notificaciones</span>
                <span className="text-xs px-1.5 py-0.5 rounded-full font-bold" style={{background:"#ef4444",color:"#fff",fontSize:9}}>3</span>
              </div>
              {NOTIF_PREVIEW.map(n => (
                <div key={n.id} className="px-3 py-2 border-b last:border-b-0 transition-colors" style={{borderColor:"var(--border)"}}>
                  <div className="flex items-center gap-1.5">
                    <span style={{width:5,height:5,borderRadius:"50%",background:TYPE_COLORS[n.type]||"var(--fg-dim)",flexShrink:0}} />
                    <p className="text-xs">{n.text}</p>
                  </div>
                  <span className="text-xs mt-0.5 block" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",paddingLeft:7}}>{n.time}</span>
                </div>
              ))}
              <button onClick={() => { closeAll(); router.push("/notifications") }}
                className="w-full text-center py-1.5 text-xs font-semibold transition-colors" style={{color:"#ffb400"}}>
                Ver todas
              </button>
            </div>
          )}
        </div>

        {/* Settings + Avatar - ocultos al scrollear */}
        {!scrolled && <>
          <div className="relative">
          <button onClick={() => { closeAll(); setSettingsOpen(o => !o) }}
            className="p-1.5 rounded-lg transition-colors" style={{ color: "var(--fg-muted)" }}>
            <IconSettings size={16} strokeWidth={1.5} />
          </button>
          {settingsOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setSettingsOpen(false)} />
              <div className="absolute right-0 top-full mt-1 w-44 rounded-xl overflow-hidden z-50 py-1"
                style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", boxShadow:"0 0 20px rgba(0,0,0,0.3)" }}>
                {[
                  { icon: IconUser, label: "Mi perfil", href: "/settings?tab=perfil" },
                  { icon: IconPalette, label: "Tema visual", href: "/settings?tab=tema" },
                  { icon: IconKey, label: "API & Credenciales", href: "/settings?tab=api" },
                ].map((item, i) => {
                  const Icon = item.icon
                  return (
                    <button key={i} onClick={() => { setSettingsOpen(false); router.push(item.href) }}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors" style={{ color: "var(--fg-muted)" }}>
                      <Icon size={14} strokeWidth={1.5} /> {item.label}
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>

        {/* Avatar */}
        <div className="relative">
          <button onClick={() => { closeAll(); setMenuOpen(o => !o) }}
            className="flex items-center gap-1.5 px-1.5 py-1 rounded-lg transition-colors" style={{ color: "var(--fg)" }}>
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold overflow-hidden"
              style={{background: avatar ? "none" : "var(--accent)", color: avatar ? "inherit" : "#000"}}>
              {avatar ? <img src={avatar} alt="avatar" className="w-full h-full object-cover" /> : initials}
            </div>
            <span className="hidden sm:block text-xs font-medium truncate max-w-24">{brand}</span>
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-1 w-44 rounded-xl overflow-hidden z-50 py-1"
                style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", boxShadow:"0 0 20px rgba(0,0,0,0.3)" }}>
                <div className="px-3 py-1.5 border-b" style={{ borderColor: "var(--border)" }}>
                  <p className="text-xs font-medium truncate" style={{ color: "var(--fg)" }}>{brand}</p>
                  <p className="text-xs" style={{ color: "var(--fg-muted)" }}>Reseller</p>
                </div>
                <button onClick={() => { setMenuOpen(false); router.push("/settings") }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors" style={{ color: "var(--fg-muted)" }}>
                  <IconUser size={14} strokeWidth={1.5} /> Mi perfil
                </button>
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors" style={{ color: "#ef4444" }}>
                  <IconLogout size={14} strokeWidth={1.5} /> Cerrar sesión
                </button>
              </div>
            </>
            )}
          </div>
        </>}
      </div>
    </>
  )
}
