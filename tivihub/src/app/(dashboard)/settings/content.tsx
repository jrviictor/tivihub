"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { IconSettings, IconUser, IconBell, IconPalette, IconDeviceFloppy, IconKey } from "@tabler/icons-react"

type SettingTab = "perfil" | "tema" | "notificaciones" | "api"

export default function SettingsContent() {
  const params = useSearchParams()
  const router = useRouter()
  const tab = (params.get("tab") as SettingTab) || "perfil"

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Configuración</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Administra tu cuenta y preferencias</div>
        </div>
        <button className="btn btn-primary btn-sm"><IconDeviceFloppy size={13} /> Guardar cambios</button>
      </div>

      <div className="flex gap-4">
        <div className="w-44 flex-shrink-0 space-y-0.5">
          {[ 
            { id: "perfil" as const, label: "Mi perfil", icon: IconUser },
            { id: "tema" as const, label: "Tema visual", icon: IconPalette },
            { id: "notificaciones" as const, label: "Notificaciones", icon: IconBell },
            { id: "api" as const, label: "API & Credenciales", icon: IconKey },
          ].map(t => {
            const Icon = t.icon
            return (
              <button key={t.id} onClick={() => router.push(`/settings?tab=${t.id}`)}
                className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: tab === t.id ? "rgba(255,180,0,0.09)" : "transparent",
                  color: tab === t.id ? "#ffb400" : "var(--fg-muted)",
                  border: tab === t.id ? "0.5px solid rgba(255,180,0,0.18)" : "0.5px solid transparent",
                }}>
                <Icon size={15} strokeWidth={1.5} />
                {t.label}
              </button>
            )
          })}
        </div>

        <div className="flex-1">
          {tab === "perfil" && (
            <div className="rounded-xl p-4 space-y-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
              <h3 className="text-sm font-semibold flex items-center gap-1.5"><IconUser size={14} /> Mi perfil</h3>
              <div>
                <label className="text-xs font-semibold mb-2 block" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Foto de perfil</label>
                <div className="flex gap-2 flex-wrap">
                  {[0,1,2,3,4,5,6,7,8].map(i => {
                    const selected = i === 0
                    return (
                      <button key={i}
                        className="rounded-full transition-all"
                        style={{
                          width:44,height:44,
                          border: selected ? "2px solid #ffb400" : "2px solid transparent",
                          opacity: selected ? 1 : 0.5,
                          overflow:"hidden",
                          background: i === 0 ? "var(--accent)" : "transparent",
                        }}>
                        {i === 0 ? (
                          <span className="flex items-center justify-center w-full h-full text-sm font-bold" style={{color:"#000"}}>U</span>
                        ) : (
                          <img src={`/avatars/avatar-${i}.svg`} alt={`avatar-${i}`} className="w-full h-full object-cover" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="fld"><label>Nombre</label><input defaultValue="Mi Empresa IPTV" /></div>
                <div className="fld"><label>Email</label><input defaultValue="reseller@ejemplo.com" /></div>
                <div className="fld"><label>Teléfono</label><input defaultValue="+52 555 123 4567" /></div>
                <div className="fld"><label>Nombre de marca</label><input defaultValue="StreamMX" onChange={e => localStorage.setItem("tivihub-brand", e.target.value)} /></div>
              </div>
              <div className="fld"><label>Zona horaria financiera</label>
                <select><option>America/Mexico_City (UTC-6)</option><option>America/Argentina/Buenos_Aires (UTC-3)</option><option>America/Bogota (UTC-5)</option><option>America/Santiago (UTC-4)</option><option>Europe/Madrid (UTC+1)</option></select>
              </div>
            </div>
          )}

          {tab === "tema" && (
            <div className="rounded-xl p-4 space-y-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
              <h3 className="text-sm font-semibold flex items-center gap-1.5"><IconPalette size={14} /> Tema visual</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "camino_b", name: "OLED Puro", desc: "Default · Oscuro con acentos dorados", colors: "#000 #ffb400" },
                  { id: "camino_c", name: "Oscuro Pro", desc: "Azul nocturno con acentos azules", colors: "#0a0e1a #185FA5" },
                  { id: "claro", name: "Claro", desc: "Fondo claro, ideal para día", colors: "#f5f5f5 #185FA5" },
                ].map(t => (
                  <button key={t.id}
                    className="rounded-xl p-3.5 text-left transition-all"
                    style={{background: "var(--bg)",border: "0.5px solid var(--border)"}}>
                    <div className="flex gap-1 mb-2">
                      {t.colors.split(" ").map((c, i) => (
                        <div key={i} style={{width:20,height:20,borderRadius:4,background:c,border:"0.5px solid rgba(255,255,255,0.1)"}} />
                      ))}
                    </div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs mt-0.5" style={{color:"var(--fg-dim)"}}>{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === "notificaciones" && (
            <div className="rounded-xl p-4 space-y-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
              <h3 className="text-sm font-semibold flex items-center gap-1.5"><IconBell size={14} /> Notificaciones</h3>
              <div className="space-y-3">
                {[
                  { label: "Nuevos pagos", desc: "Cuando un cliente confirma un pago", def: true },
                  { label: "Trials solicitados", desc: "Cuando alguien solicita una prueba", def: true },
                  { label: "Líneas por vencer", desc: "Recordatorio de vencimientos próximos", def: true },
                  { label: "Servidor desconectado", desc: "Cuando un servidor deja de responder", def: true },
                  { label: "Créditos bajos", desc: "Cuando quedan menos de 50 créditos", def: false },
                  { label: "Alertas de blacklist", desc: "Detección de caza-demos o insultos", def: true },
                ].map((n, i) => (
                  <label key={i} className="flex items-center justify-between py-2 border-b" style={{borderColor:"var(--border)"}}>
                    <div><div className="text-sm font-medium">{n.label}</div><div className="text-xs" style={{color:"var(--fg-muted)"}}>{n.desc}</div></div>
                    <input type="checkbox" defaultChecked={n.def} style={{accentColor:"#ffb400"}} />
                  </label>
                ))}
              </div>
            </div>
          )}

          {tab === "api" && (
            <div className="rounded-xl p-4 space-y-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
              <h3 className="text-sm font-semibold flex items-center gap-1.5"><IconKey size={14} /> API & Credenciales</h3>
              <div className="fld"><label>Telegram Bot Token</label>
                <div className="flex gap-2"><input type="password" defaultValue="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11" className="flex-1" /><button className="btn btn-ghost btn-sm">Mostrar</button></div>
              </div>
              <div className="fld"><label>Webhook URL</label><input defaultValue="https://tivihub.com/api/telegram/webhook/xxx..." readOnly style={{opacity:0.5}} /></div>
              <div className="fld"><label>Webhook Secret Token</label><input type="password" defaultValue="a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6" /></div>
              <div className="text-xs p-2.5 rounded-lg" style={{background:"rgba(24,95,165,0.13)",border:"0.5px solid rgba(24,95,165,0.28)",color:"#4a9ede"}}>
                Las credenciales de API se configuran en la sección <strong>Servidores</strong>. Los tokens se almacenan en Supabase Vault.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
