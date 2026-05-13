"use client"

import { useState, useRef, useEffect } from "react"
import Sidebar from "@/components/dashboard/Sidebar"
import Topbar from "@/components/dashboard/Topbar"

interface Props {
  children: React.ReactNode
  userEmail?: string
}

export default function DashboardShell({ children, userEmail }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)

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

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg)" }}>
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuClick={() => setMobileOpen(true)} userEmail={userEmail} scrolled={scrolled} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 pt-14 lg:pt-16">
          <div ref={sentinelRef} style={{ height: 1, marginTop: -1 }} />
          {children}
        </main>
      </div>
    </div>
  )
}
