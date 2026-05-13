"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  IconLayoutDashboard, IconServer, IconList,
  IconChartLine, IconCoin, IconReceipt, IconTrendingUp,
  IconMessageChatbot, IconBrain, IconDeviceMobile, IconBell,
  IconUsers, IconBan, IconSettings,
  IconChevronLeft, IconChevronRight, IconX,
} from "@tabler/icons-react"

const SECTIONS = [
  {
    label: "Gestión",
    items: [
      { icon: IconLayoutDashboard, label: "Dashboard",  href: "/dashboard" },
      { icon: IconServer,          label: "Servidores", href: "/connect"   },
      { icon: IconList,            label: "Mis líneas", href: "/lines"     },
    ],
  },
  {
    label: "Finanzas",
    items: [
      { icon: IconChartLine,  label: "Resumen",       href: "/finances"     },
      { icon: IconCoin,       label: "Créditos",      href: "/finances/credits"     },
      { icon: IconReceipt,    label: "Transacciones", href: "/finances/transactions" },
      { icon: IconTrendingUp, label: "Proyecciones",  href: "/finances/projection"  },
    ],
  },
  {
    label: "IA & Soporte",
    items: [
      { icon: IconMessageChatbot, label: "Conversaciones", href: "/conversations", badge: 3 },
      { icon: IconBrain,          label: "Entrenamiento",  href: "/ai-training"              },
      { icon: IconDeviceMobile,   label: "Instalación",    href: "/installation-methods"     },
      { icon: IconBell,           label: "Notificaciones", href: "/notifications"            },
      { icon: IconUsers,          label: "Referidos",      href: "/referrals"                },
      { icon: IconBan,            label: "Blacklist",      href: "/blacklist"                },
      { icon: IconSettings,       label: "Configuración",  href: "/settings"                 },
    ],
  },
]

const SERVERS = [
  { name: "StreamMX Premium", color: "#97C459" },
  { name: "Canal4K MX",       color: "#4a9ede" },
  { name: "IPTV Guadalajara", color: "#f09595" },
]

interface Props {
  mobileOpen: boolean
  onMobileClose: () => void
}

export default function Sidebar({ mobileOpen, onMobileClose }: Props) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("sidebar-collapsed")
    if (saved === "true") setCollapsed(true)
  }, [])

  function toggleCollapse() {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem("sidebar-collapsed", String(next))
  }

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard"
    if (href === "/finances") return pathname === "/finances"
    return pathname.startsWith(href)
  }

  const sidebarContent = (
    <div className="flex flex-col h-full" style={{ background: "var(--sidebar-bg)" }}>
      <div className="flex items-center justify-between px-4" style={{ borderBottom: "0.5px solid var(--border)", height: 52, minHeight: 52 }}>
        {!collapsed && (
          <div className="flex items-center gap-2">
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#ffb400", boxShadow: "0 0 6px rgba(255,180,0,0.5)", flexShrink: 0 }} />
            <span className="text-sm font-bold tracking-tight" style={{ color: "var(--fg)", letterSpacing: "-0.3px" }}>TiviHub</span>
          </div>
        )}
        <button onClick={toggleCollapse} className="p-1.5 rounded-lg transition-colors ml-auto" style={{ color: "var(--fg-muted)" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--fg)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--fg-muted)")}>
          {collapsed ? <IconChevronRight size={15} /> : <IconChevronLeft size={15} />}
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto py-2 px-2" style={{ scrollbarWidth: "none" }}>
        {SECTIONS.map(section => (
          <div key={section.label}>
            {!collapsed && (
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.24)", fontFamily: "var(--font-mono, monospace)", textTransform: "uppercase", letterSpacing: "1px", padding: "14px 8px 4px" }}>{section.label}</div>
            )}
            {collapsed && <div style={{ height: 10 }} />}
            {section.items.map(item => {
              const active = isActive(item.href)
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all"
                  style={{ fontSize: 12, fontWeight: 500, color: active ? "var(--nav-active-fg)" : "rgba(255,255,255,0.5)", background: active ? "var(--nav-active-bg)" : "transparent", border: active ? "0.5px solid rgba(255,180,0,0.18)" : "0.5px solid transparent", marginBottom: 1 }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "var(--fg)" } }}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.5)" } }}
                  title={collapsed ? item.label : undefined}>
                  <Icon size={15} strokeWidth={1.5} style={{ flexShrink: 0, opacity: active ? 1 : 0.75 }} />
                  {!collapsed && (
                    <><span className="flex-1 truncate">{item.label}</span>
                      {"badge" in item && item.badge ? (
                        <span style={{ fontSize: 9, padding: "1px 5px", borderRadius: 3, background: "rgba(226,75,74,0.12)", color: "#f09595", border: "0.5px solid rgba(226,75,74,0.2)", fontFamily: "var(--font-mono, monospace)" }}>{item.badge}</span>
                      ) : null}
                    </>
                  )}
                </Link>
              )
            })}
          </div>
        ))}
        {!collapsed && (
          <div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.24)", fontFamily: "var(--font-mono, monospace)", textTransform: "uppercase", letterSpacing: "1px", padding: "14px 8px 4px" }}>Servidores</div>
            {SERVERS.map(s => (
              <div key={s.name} className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer"
                style={{ fontSize: 11, color: "rgba(255,255,255,0.24)", marginBottom: 1 }}
                onMouseEnter={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)" }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.24)"; e.currentTarget.style.background = "transparent" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
                <span className="truncate">{s.name}</span>
              </div>
            ))}
          </div>
        )}
      </nav>
    </div>
  )

  return (
    <>
      <aside className="hidden lg:flex flex-col flex-shrink-0 sticky top-3 transition-all duration-200"
        style={{ zIndex:30, width: collapsed ? 56 : 196, height:"calc(100vh - 24px)", marginLeft:12, borderRadius:12, border:"0.5px solid var(--border)", overflow:"hidden", boxShadow:"0 0 30px rgba(0,0,0,0.3)" }}>
        {sidebarContent}
      </aside>
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/60" onClick={onMobileClose} />
          <aside className="relative z-10 flex flex-col h-full w-52" style={{ background: "var(--sidebar-bg)" }}>
            <div className="flex items-center justify-between px-4" style={{ borderBottom: "0.5px solid var(--border)", height: 52 }}>
              <div className="flex items-center gap-2">
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#ffb400", boxShadow: "0 0 6px rgba(255,180,0,0.5)" }} />
                <span className="text-sm font-bold" style={{ color: "var(--fg)" }}>TiviHub</span>
              </div>
              <button onClick={onMobileClose} style={{ color: "var(--fg-muted)" }}><IconX size={16} /></button>
            </div>
            <nav className="flex-1 overflow-y-auto py-2 px-2">
              {SECTIONS.map(section => (
                <div key={section.label}>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.24)", fontFamily: "var(--font-mono, monospace)", textTransform: "uppercase", letterSpacing: "1px", padding: "12px 8px 4px" }}>{section.label}</div>
                  {section.items.map(item => {
                    const active = isActive(item.href)
                    const Icon = item.icon
                    return (
                      <Link key={item.href} href={item.href} onClick={onMobileClose}
                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg"
                        style={{ fontSize: 12, fontWeight: 500, color: active ? "var(--nav-active-fg)" : "rgba(255,255,255,0.5)", background: active ? "var(--nav-active-bg)" : "transparent", marginBottom: 1 }}>
                        <Icon size={15} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  )
}
