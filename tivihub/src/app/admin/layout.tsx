"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  IconLayoutDashboard, IconUsers, IconCurrencyDollar, IconCategory, IconRobot, IconMessage,
  IconClipboardList, IconBan, IconSettings, IconShoppingCart, IconHeadset,
  IconChevronLeft, IconArrowLeft, IconMenu2, IconBell, IconX, IconUser, IconSearch,
} from "@tabler/icons-react"

const ADMIN_LINKS = [
  { section: "Gestión", items: [
    { icon: IconLayoutDashboard, label: "Dashboard", href: "/admin" },
    { icon: IconUsers, label: "Resellers", href: "/admin/resellers" },
    { icon: IconCurrencyDollar, label: "Planes", href: "/admin/plans" },
    { icon: IconShoppingCart, label: "Ventas", href: "/admin/sales" },
  ]},
  { section: "Configuración", items: [
    { icon: IconRobot, label: "Prompt base", href: "/admin/prompt" },
    { icon: IconCategory, label: "Categorías", href: "/admin/categories" },
    { icon: IconSearch, label: "SEO", href: "/admin/seo" },
    { icon: IconBan, label: "Keywords", href: "/admin/keywords" },
    { icon: IconSettings, label: "Métodos de pago", href: "/admin/payment-methods" },
  ]},
  { section: "Soporte", items: [
    { icon: IconHeadset, label: "Tickets", href: "/admin/tickets" },
    { icon: IconMessage, label: "Chat con resellers", href: "/admin/support-chat" },
    { icon: IconUser, label: "Perfil", href: "/admin/profile" },
    { icon: IconBell, label: "Notificaciones", href: "/admin/notifications" },
    { icon: IconClipboardList, label: "Audit Log", href: "/admin/audit" },
  ]},
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem("admin-sidebar-collapsed")
    if (saved === "true") setCollapsed(true)
  }, [])

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  function toggleCollapse() {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem("admin-sidebar-collapsed", String(next))
  }

  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin"
    return pathname.startsWith(href)
  }

  const sidebarContent = (
    <div className="flex flex-col h-full" style={{ background: "var(--sidebar-bg)" }}>
      <div className="flex items-center gap-2 px-4" style={{borderBottom:"0.5px solid var(--border)",height:52,minHeight:52}}>
        <span style={{width:6,height:6,borderRadius:"50%",background:"#ef4444",boxShadow:"0 0 6px rgba(239,68,68,0.5)",flexShrink:0}} />
        {!collapsed && <><span className="text-sm font-bold tracking-tight" style={{color:"var(--fg)"}}>Admin</span>
        <span className="text-xs px-1.5 py-0.5 rounded font-semibold" style={{background:"rgba(226,75,74,0.12)",color:"#f09595",border:"0.5px solid rgba(226,75,74,0.2)",fontFamily:"var(--font-mono)",fontSize:9}}>SA</span></>}
        <button onClick={toggleCollapse} className="p-1 rounded ml-auto hidden lg:block" style={{color:"var(--fg-dim)"}}>
          <IconChevronLeft size={14} style={{transform:collapsed?"rotate(180deg)":"",transition:"transform .2s"}} />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto py-2 px-2" style={{scrollbarWidth:"none"}}>
        {ADMIN_LINKS.map(section => (
          <div key={section.section}>
            {!collapsed && (
              <div style={{fontSize:10,color:"rgba(255,255,255,0.24)",fontFamily:"var(--font-mono)",textTransform:"uppercase",letterSpacing:"1px",padding:"12px 8px 4px"}}>
                {section.section}
              </div>
            )}
            {collapsed && <div style={{height:10}} />}
            {section.items.map(item => {
              const active = isActive(item.href)
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all"
                  style={{
                    fontSize:12,fontWeight:500,
                    color: active ? "var(--nav-active-fg)" : "rgba(255,255,255,0.5)",
                    background: active ? "var(--nav-active-bg)" : "transparent",
                    border: active ? "0.5px solid rgba(255,180,0,0.18)" : "0.5px solid transparent",
                    marginBottom:1,
                  }}
                  title={collapsed ? item.label : undefined}>
                  <Icon size={15} strokeWidth={1.5} style={{flexShrink:0,opacity:active?1:0.75}} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="p-2 border-t hidden lg:block" style={{borderColor:"var(--border)"}}>
        <button onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 w-full px-2.5 py-1.5 rounded-lg text-xs transition-all" style={{color:"var(--fg-dim)"}}>
          <IconArrowLeft size={13} />
          {!collapsed && <span>Volver al panel</span>}
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden" style={{background:"var(--bg)"}}>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col flex-shrink-0 sticky top-3 transition-all duration-200"
        style={{zIndex:30, width: collapsed ? 56 : 196, height:"calc(100vh - 24px)", marginLeft:12, borderRadius:12, border:"0.5px solid var(--border)", overflow:"hidden", boxShadow:"0 0 30px rgba(0,0,0,0.3)"}}>
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 flex flex-col h-full w-56" style={{background:"var(--sidebar-bg)"}}>
            <div className="flex items-center justify-between px-4" style={{borderBottom:"0.5px solid var(--border)",height:52}}>
              <div className="flex items-center gap-2">
                <span style={{width:6,height:6,borderRadius:"50%",background:"#ef4444",boxShadow:"0 0 6px rgba(239,68,68,0.5)"}} />
                <span className="text-sm font-bold">Admin</span>
              </div>
              <button onClick={() => setMobileOpen(false)} style={{color:"var(--fg-dim)"}}><IconX size={16} /></button>
            </div>
            <nav className="flex-1 overflow-y-auto py-2 px-2">
              {ADMIN_LINKS.map(section => (
                <div key={section.section}>
                  <div style={{fontSize:10,color:"rgba(255,255,255,0.24)",fontFamily:"var(--font-mono)",textTransform:"uppercase",letterSpacing:"1px",padding:"12px 8px 4px"}}>{section.section}</div>
                  {section.items.map(item => {
                    const active = isActive(item.href)
                    const Icon = item.icon
                    return (
                      <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg" style={{fontSize:12,fontWeight:500,color:active?"var(--nav-active-fg)":"rgba(255,255,255,0.5)",background:active?"var(--nav-active-bg)":"transparent",marginBottom:1}}>
                        <Icon size={15} strokeWidth={1.5} /><span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              ))}
            </nav>
            <div className="p-2 border-t" style={{borderColor:"var(--border)"}}>
              <button onClick={() => { setMobileOpen(false); router.push("/dashboard") }}
                className="flex items-center gap-2 w-full px-2.5 py-1.5 rounded-lg text-xs" style={{color:"var(--fg-dim)"}}>
                <IconArrowLeft size={13} /> Volver al panel
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Hamburger mobile */}
        <button className="lg:hidden fixed top-3 left-4 z-50 p-2 rounded-lg" onClick={() => setMobileOpen(true)}
          style={{color:"var(--fg-muted)",background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <IconMenu2 size={18} />
        </button>

        {/* Floating topbar (mismo estilo que reseller) */}
        <div className={`fixed top-3 right-4 lg:right-6 z-50 flex items-center gap-1 rounded-xl transition-all duration-300 group`}
          style={{
            background: scrolled ? "#ffb400" : "var(--bg-card)",
            border:"0.5px solid var(--border)",
            boxShadow: scrolled ? "0 4px 12px rgba(0,0,0,0.4)" : "0 0 20px rgba(0,0,0,0.3)",
            padding: scrolled ? "4px" : "6px 8px",
            transform: scrolled ? "scale(0.85)" : "scale(1)",
            transformOrigin: "top right",
          }}>

          {/* Notificaciones (único elemento cuando colapsado) */}
          <div className="relative">
            <button onClick={() => { setSettingsOpen(false); setMenuOpen(false); setNotifOpen(o => !o) }}
              className="rounded-lg flex items-center justify-center group" style={{color:scrolled?"#000":"var(--fg-muted)",width:scrolled?32:26,height:scrolled?32:26,cursor:"pointer"}}>
              <div className="relative flex items-center justify-center">
                <IconBell size={scrolled?16:14} strokeWidth={1.5} className="group-hover:hidden" />
                <svg width={scrolled?16:14} height={scrolled?16:14} viewBox="0 0 24 24" fill="currentColor" className="hidden group-hover:block">
                  <path d="M12 22c-1.1 0-2-.9-2-2h4c0 1.1-.9 2-2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                </svg>
              </div>
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-full mt-1 w-64 rounded-xl overflow-hidden z-50 py-1"
                style={{background:"var(--bg-card)",border:"0.5px solid var(--border)",boxShadow:"0 0 20px rgba(0,0,0,0.3)"}}>
                <div className="px-3 py-1.5 border-b flex items-center justify-between" style={{borderColor:"var(--border)"}}>
                  <span className="text-xs font-semibold">Notificaciones</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full font-bold" style={{background:"#ef4444",color:"#fff",fontSize:9}}>3</span>
                </div>
                {[
                  { text: "Nuevo reseller registrado", sub: "canal4k@email.com · Plan Pro", time: "10 min", color: "#4a9ede" },
                  { text: "Pago recibido", sub: "StreamMX · $80 USD Business", time: "1 hora", color: "#97C459" },
                  { text: "Ticket abierto", sub: "Reseller StreamMX", time: "3 horas", color: "#EF9F27" },
                ].map((n,i) => (
                  <div key={i} className="px-3 py-2 border-b last:border-b-0" style={{borderColor:"var(--border)"}}>
                    <div className="flex items-center gap-1.5">
                      <span style={{width:5,height:5,borderRadius:"50%",background:n.color,flexShrink:0}} />
                      <p className="text-xs">{n.text}</p>
                    </div>
                    <p className="text-xs mt-0.5 pl-[13px]" style={{color:"var(--fg-muted)"}}>{n.sub}</p>
                    <span className="text-xs pl-[13px]" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>{n.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Settings (solo cuando expandido) */}
          {!scrolled && (<>
            <div className="relative">
              <button onClick={() => { setNotifOpen(false); setMenuOpen(false); setSettingsOpen(o => !o) }}
                className="p-1.5 rounded-lg transition-colors" style={{color:"var(--fg-muted)"}}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12.22 2h-.44a2 2 0 00-2 2v.18a2 2 0 01-1 1.73l-.43.25a2 2 0 01-2 0l-.15-.08a2 2 0 00-2.73.73l-.22.38a2 2 0 00.73 2.73l.15.1a2 2 0 011 1.72v.51a2 2 0 01-1 1.74l-.15.09a2 2 0 00-.73 2.73l.22.38a2 2 0 002.73.73l.15-.08a2 2 0 012 0l.43.25a2 2 0 011 1.73V20a2 2 0 002 2h.44a2 2 0 002-2v-.18a2 2 0 011-1.73l.43-.25a2 2 0 012 0l.15.08a2 2 0 002.73-.73l.22-.39a2 2 0 00-.73-2.73l-.15-.08a2 2 0 01-1-1.74v-.5a2 2 0 011-1.74l.15-.09a2 2 0 00.73-2.73l-.22-.38a2 2 0 00-2.73-.73l-.15.08a2 2 0 01-2 0l-.43-.25a2 2 0 01-1-1.73V4a2 2 0 00-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
              {settingsOpen && (
                <div className="absolute right-0 top-full mt-1 w-44 rounded-xl overflow-hidden z-50 py-1"
                  style={{background:"var(--bg-card)",border:"0.5px solid var(--border)",boxShadow:"0 0 20px rgba(0,0,0,0.3)"}}>
                  {[
                    { label: "Prompt base", href: "/admin/prompt" },
                    { label: "Categorías", href: "/admin/categories" },
                    { label: "Métodos de pago", href: "/admin/payment-methods" },
                  ].map((item,i) => (
                    <button key={i} onClick={() => { setSettingsOpen(false); router.push(item.href) }}
                      className="w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors" style={{color:"var(--fg-muted)"}}>
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            </>)}
          

          {/* Avatar (solo cuando expandido) */}
          {!scrolled && (
            <div className="relative">
              <button onClick={() => { setNotifOpen(false); setSettingsOpen(false); setMenuOpen(o => !o) }}
                className="flex items-center gap-1.5 px-1.5 py-1 rounded-lg transition-colors" style={{color:"var(--fg)"}}>
                <span style={{width:24,height:24,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:"bold",background:"var(--accent)",color:"#000",flexShrink:0}}>SA</span>
                <span className="hidden sm:block text-xs font-medium truncate max-w-20">Admin</span>
              </button>
            {menuOpen && (
              <div className="absolute right-0 top-full mt-1 w-44 rounded-xl overflow-hidden z-50 py-1"
                style={{background:"var(--bg-card)",border:"0.5px solid var(--border)",boxShadow:"0 0 20px rgba(0,0,0,0.3)"}}>
                <div className="px-3 py-1.5 border-b" style={{borderColor:"var(--border)"}}>
                  <p className="text-xs font-medium">Super Admin</p>
                  <p className="text-xs" style={{color:"var(--fg-muted)"}}>Administrador</p>
                </div>
                <button onClick={() => { setMenuOpen(false); router.push("/admin/settings") }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors" style={{color:"var(--fg-muted)"}}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Mi perfil
                </button>
                <button onClick={() => { setMenuOpen(false); router.push("/dashboard") }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors" style={{color:"#ef4444"}}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4m7-4l5 5-5 5M21 10v4"/></svg> Ir al panel
                </button>
              </div>
            )}
          </div>
          )}
        </div>

        {/* Backdrop */}
        {(notifOpen || settingsOpen || menuOpen) && (
          <div className="fixed inset-0 z-40" onClick={() => { setNotifOpen(false); setSettingsOpen(false); setMenuOpen(false) }} />
        )}

        <main className="flex-1 overflow-y-auto p-4 lg:p-6 pt-14 lg:pt-16">
          <div ref={sentinelRef} style={{height:1,marginTop:-1}} />
          {children}
        </main>
      </div>
    </div>
  )
}
