"use client"

import { useState } from "react"
import { IconTicket, IconSearch, IconMessage, IconPlayerPlay, IconGift, IconX } from "@tabler/icons-react"

type Ticket = {
  id: number
  reseller: string
  email: string
  cliente: string
  contacto: string
  motivo: string
  estado: "abierto" | "en_proceso" | "resuelto" | "escalado"
  prioridad: "baja" | "normal" | "alta" | "urgente"
  fecha: string
  cortesiaUsada?: boolean
}

// En producción estos datos se cargan desde las APIs de cada servidor IPTV
type MockServer = { id: string; label: string; packages: { id: string; label: string }[] }
const MOCK_SERVERS_RESELLER: MockServer[] = [
  { id: "srv_1", label: "StreamMX Premium",  packages: [{ id: "1m", label: "1 mes" }, { id: "3m", label: "3 meses" }, { id: "6m", label: "6 meses" }] },
  { id: "srv_2", label: "Canal4K MX",        packages: [{ id: "1m", label: "1 mes" }, { id: "12m", label: "12 meses" }] },
  { id: "srv_3", label: "TV Guadalajara",    packages: [{ id: "1m", label: "1 mes" }, { id: "3m", label: "3 meses" }] },
]
const MOCK_SERVERS_SA: MockServer[] = [
  { id: "sa_1", label: "TiviHub Main",       packages: [{ id: "1m", label: "1 mes" }, { id: "3m", label: "3 meses" }, { id: "6m", label: "6 meses" }, { id: "12m", label: "12 meses" }] },
  { id: "sa_2", label: "TiviHub Backup",     packages: [{ id: "1m", label: "1 mes" }, { id: "6m", label: "6 meses" }] },
]

const TICKETS: Ticket[] = [
  { id: 1, reseller: "StreamMX Pro", email: "reseller@streammx.com", cliente: "Juan Pérez", contacto: "+52 55 1234-5678", motivo: "Línea no reproduce canales HD", estado: "abierto", prioridad: "alta", fecha: "12/05/2026 10:14" },
  { id: 2, reseller: "Canal 4K", email: "canal4k@email.com", cliente: "María López", contacto: "@mlopez_tg", motivo: "Error al renovar suscripción", estado: "en_proceso", prioridad: "urgente", fecha: "12/05/2026 09:02" },
  { id: 3, reseller: "IPTV Latina", email: "iptvlatina@mail.com", cliente: "Carlos Torres", contacto: "ctorres@mail.com", motivo: "No conecta con servidor principal", estado: "escalado", prioridad: "alta", fecha: "11/05/2026 22:40" },
  { id: 4, reseller: "StreamMX Pro", email: "reseller@streammx.com", cliente: "Ana García", contacto: "+52 33 9876-5432", motivo: "Solicita activación de cortesía 3 días", estado: "abierto", prioridad: "normal", fecha: "11/05/2026 15:30" },
  { id: 5, reseller: "TvOnline", email: "tvonline@test.com", cliente: "Roberto Silva", contacto: "@rsilva", motivo: "Línea bloqueada por error del sistema", estado: "resuelto", prioridad: "baja", fecha: "10/05/2026 11:00" },
  { id: 6, reseller: "MaxStream", email: "maxstream@demo.com", cliente: "Patricia Ruiz", contacto: "pruiz@test.com", motivo: "Cambio de contraseña en panel", estado: "resuelto", prioridad: "baja", fecha: "09/05/2026 14:20" },
]

const ESTADO_STYLE: Record<string, { bg: string; color: string; label: string }> = {
  abierto: { bg: "rgba(255,180,0,0.12)", color: "#ffb400", label: "Abierto" },
  en_proceso: { bg: "rgba(149,200,240,0.12)", color: "#95c8f0", label: "En proceso" },
  escalado: { bg: "rgba(226,75,74,0.12)", color: "#f09595", label: "Escalado" },
  resuelto: { bg: "rgba(99,153,34,0.12)", color: "#97C459", label: "Resuelto" },
}

const PRIORIDAD_STYLE: Record<string, { color: string }> = {
  baja: { color: "var(--fg-dim)" },
  normal: { color: "#95c8f0" },
  alta: { color: "#ffb400" },
  urgente: { color: "#f09595" },
}

const ESTADOS_FILTER = ["todos", "abierto", "en_proceso", "escalado", "resuelto"]

export default function AdminTicketsPage() {
  const [estadoFilter, setEstadoFilter] = useState("todos")
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<Ticket | null>(null)
  const [confirmId, setConfirmId] = useState<number | null>(null)
  const [cortesiaMode, setCortesiaMode] = useState<"reseller" | "sa" | "manual">("reseller")
  const [selectedServer, setSelectedServer] = useState("")
  const [selectedPackage, setSelectedPackage] = useState("")
  const [manualUsuario, setManualUsuario] = useState("")
  const [manualPassword, setManualPassword] = useState("")
  const [manualVencimiento, setManualVencimiento] = useState("")
  const [manualMensaje, setManualMensaje] = useState("")

  const filtered = TICKETS.filter(t => {
    const matchEstado = estadoFilter === "todos" || t.estado === estadoFilter
    const q = search.toLowerCase()
    const matchSearch = !q || t.reseller.toLowerCase().includes(q) || t.cliente.toLowerCase().includes(q) || t.motivo.toLowerCase().includes(q)
    return matchEstado && matchSearch
  })

  const countsByEstado: Record<string, number> = TICKETS.reduce((acc, t) => {
    acc[t.estado] = (acc[t.estado] ?? 0) + 1
    return acc
  }, {} as Record<string, number>)

  const canConfirm = cortesiaMode !== "manual"
    ? !!(selectedServer && selectedPackage)
    : !!(manualUsuario.trim() && manualPassword.trim() && manualVencimiento.trim())

  return (
    <>
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{ letterSpacing: "-0.3px" }}>Tickets</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>
            Escalaciones de resellers — toma de control y activaciones cortesía
          </div>
        </div>
      </div>

      {/* KPIs rápidos */}
      <div className="flex gap-3 mb-4 flex-wrap">
        {[
          { key: "abierto", label: "Abiertos" },
          { key: "en_proceso", label: "En proceso" },
          { key: "escalado", label: "Escalados" },
          { key: "resuelto", label: "Resueltos" },
        ].map(item => (
          <div key={item.key} className="px-3 py-2 rounded-lg flex items-center gap-2"
            style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
            <span className="w-2 h-2 rounded-full" style={{ background: ESTADO_STYLE[item.key]?.color }} />
            <span className="text-xs" style={{ color: "var(--fg-dim)" }}>{item.label}</span>
            <span className="text-xs font-bold" style={{ fontFamily: "var(--font-mono)", color: ESTADO_STYLE[item.key]?.color }}>
              {countsByEstado[item.key] ?? 0}
            </span>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          <IconSearch size={13} style={{ color: "var(--fg-dim)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..."
            className="outline-none text-xs bg-transparent" style={{ color: "var(--fg)", width: 130 }} />
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          {ESTADOS_FILTER.map(e => (
            <button key={e} onClick={() => setEstadoFilter(e)}
              className="px-2.5 py-1 rounded text-xs font-medium transition-all"
              style={{
                background: estadoFilter === e ? "rgba(255,180,0,0.15)" : "transparent",
                color: estadoFilter === e ? "#ffb400" : "var(--fg-dim)",
                border: estadoFilter === e ? "0.5px solid rgba(255,180,0,0.3)" : "0.5px solid transparent",
              }}>
              {e === "todos" ? "todos" : ESTADO_STYLE[e]?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de tickets */}
      <div className="space-y-2">
        {filtered.map(ticket => (
          <div key={ticket.id} className="rounded-xl p-3.5 cursor-pointer transition-all"
            onClick={() => setSelected(ticket === selected ? null : ticket)}
            style={{
              background: selected?.id === ticket.id ? "rgba(255,180,0,0.04)" : "var(--bg-card)",
              border: `0.5px solid ${selected?.id === ticket.id ? "rgba(255,180,0,0.3)" : "var(--border)"}`,
            }}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <IconTicket size={14} style={{ color: PRIORIDAD_STYLE[ticket.prioridad]?.color, flexShrink: 0 }} />
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{ticket.motivo}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--fg-dim)" }}>
                    <span style={{ color: "var(--fg-dim)" }}>{ticket.reseller}</span>
                    {" · "}
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}>{ticket.email}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs font-bold" style={{ color: PRIORIDAD_STYLE[ticket.prioridad]?.color, fontFamily: "var(--font-mono)" }}>
                  {ticket.prioridad}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{
                    background: ESTADO_STYLE[ticket.estado]?.bg,
                    color: ESTADO_STYLE[ticket.estado]?.color,
                    border: `0.5px solid ${ESTADO_STYLE[ticket.estado]?.color}33`,
                  }}>
                  {ESTADO_STYLE[ticket.estado]?.label}
                </span>
                <span style={{ fontSize: 10, color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{ticket.fecha}</span>
              </div>
            </div>

            {/* Detalle expandido */}
            {selected?.id === ticket.id && (
              <div className="mt-3 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <InfoRow label="Cliente" value={ticket.cliente} />
                  <InfoRow label="Contacto" value={ticket.contacto} mono />
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-primary btn-sm">
                    <IconPlayerPlay size={11} /> Tomar control
                  </button>
                  <button className="btn btn-ghost btn-sm" style={{ color: "#97C459", borderColor: "rgba(99,153,34,0.3)" }}
                    onClick={e => { e.stopPropagation(); setCortesiaMode("reseller"); setSelectedServer(""); setSelectedPackage(""); setManualUsuario(""); setManualPassword(""); setManualVencimiento(""); setManualMensaje(""); setConfirmId(ticket.id) }}>
                    <IconGift size={11} /> Cortesía
                  </button>
                  <button className="btn btn-ghost btn-sm">
                    <IconMessage size={11} /> Responder
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-10 text-sm" style={{ color: "var(--fg-dim)" }}>Sin tickets con estos filtros</div>
        )}
      </div>
    </div>

    {/* Modal cortesía */}
    {confirmId !== null && (() => {
      const t = TICKETS.find(tk => tk.id === confirmId)
      if (!t) return null
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.75)" }}
          onClick={() => setConfirmId(null)}>
          <div className="rounded-2xl p-5" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", width: 440 }}
            onClick={e => e.stopPropagation()}>

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <IconGift size={15} style={{ color: "#97C459" }} />
                <span className="text-sm font-bold">Otorgar cortesía</span>
              </div>
              <button onClick={() => setConfirmId(null)} style={{ color: "var(--fg-dim)" }}><IconX size={14} /></button>
            </div>

            {/* Info ticket */}
            <div className="flex items-center justify-between px-3 py-2 rounded-lg mb-4 text-xs"
              style={{ background: "var(--bg)", border: "0.5px solid var(--border)" }}>
              <div><span style={{ color: "var(--fg-dim)" }}>Cliente: </span><span className="font-semibold">{t.cliente}</span></div>
              <div><span style={{ color: "var(--fg-dim)" }}>Reseller: </span><span style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}>{t.reseller}</span></div>
            </div>

            {/* Selector modo */}
            <div className="flex rounded-lg overflow-hidden mb-4" style={{ border: "0.5px solid var(--border)" }}>
              {([
                { id: "reseller", label: "API del reseller", hint: "descuenta al reseller" },
                { id: "sa",       label: "API del SA",       hint: "lo absorbe el SA" },
                { id: "manual",   label: "Manual",           hint: "sin API" },
              ] as { id: "reseller" | "sa" | "manual"; label: string; hint: string }[]).map((m, i) => (
                <button key={m.id} onClick={() => { setCortesiaMode(m.id); setSelectedServer(""); setSelectedPackage("") }}
                  className="flex-1 py-2 text-xs font-semibold transition-all"
                  style={{
                    background: cortesiaMode === m.id ? "rgba(151,196,89,0.15)" : "transparent",
                    color: cortesiaMode === m.id ? "#97C459" : "var(--fg-dim)",
                    borderRight: i < 2 ? "0.5px solid var(--border)" : "none",
                  }}>
                  {m.label}
                  <div style={{ fontSize: 9, color: cortesiaMode === m.id ? "rgba(151,196,89,0.6)" : "var(--fg-muted)", marginTop: 1 }}>{m.hint}</div>
                </button>
              ))}
            </div>

            {/* Modo API */}
            {(cortesiaMode === "reseller" || cortesiaMode === "sa") && (() => {
              const servers = cortesiaMode === "reseller" ? MOCK_SERVERS_RESELLER : MOCK_SERVERS_SA
              const serverObj = servers.find(s => s.id === selectedServer)
              return (
              <div className="space-y-3">
                <div>
                  <label className="text-xs mb-1.5 block" style={{ color: "var(--fg-dim)" }}>
                    Servidor
                    <span className="ml-1" style={{ fontSize: 9, fontStyle: "italic" }}>
                      {cortesiaMode === "reseller" ? `(servidores de ${t.reseller})` : "(tus servidores)"}
                    </span>
                  </label>
                  <select value={selectedServer} onChange={e => { setSelectedServer(e.target.value); setSelectedPackage("") }}
                    className="w-full rounded-lg px-3 py-2 text-xs outline-none"
                    style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)" }}>
                    <option value="">— Seleccionar servidor —</option>
                    {servers.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs mb-1.5 block" style={{ color: selectedServer ? "var(--fg-dim)" : "var(--fg-muted)" }}>
                    Package
                  </label>
                  <select value={selectedPackage} onChange={e => setSelectedPackage(e.target.value)}
                    disabled={!selectedServer}
                    className="w-full rounded-lg px-3 py-2 text-xs outline-none"
                    style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: selectedServer ? "var(--fg)" : "var(--fg-muted)", opacity: selectedServer ? 1 : 0.5 }}>
                    <option value="">— Seleccionar package —</option>
                    {(serverObj?.packages ?? []).map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                  </select>
                  <div className="mt-1" style={{ color: "var(--fg-muted)", fontSize: 9 }}>En producción los packages se cargan desde la API del servidor seleccionado</div>
                </div>
                <div className="rounded-lg p-3 text-xs" style={{ background: "var(--bg)", border: "0.5px solid rgba(151,196,89,0.2)" }}>
                  <div className="mb-1 font-semibold" style={{ color: "var(--fg-dim)" }}>Mensaje al cliente (fijo, bot sin IA):</div>
                  <div style={{ color: "var(--fg)", fontStyle: "italic", lineHeight: 1.6 }}>
                    &ldquo;Para tus próximas renovaciones contáctame en: [enlace al chat]. El vendedor original no pudo confirmar tu pago. Como administrador de TiviHub te activé un plan de cortesía.&rdquo;
                  </div>
                </div>
                {cortesiaMode === "reseller" && (
                  <div className="text-xs" style={{ color: "#EF9F27" }}>
                    ⚠ Se descontará de los créditos de <strong>{t.reseller}</strong>. Quedará registrado en sus finanzas como <code>origen=cortesia_admin</code>.
                  </div>
                )}
                {cortesiaMode === "sa" && (
                  <div className="text-xs" style={{ color: "#95c8f0" }}>
                    ℹ Se descontará de tus propios créditos (<code>es_cortesia_admin=true</code>). <strong>No</strong> aparece en las finanzas del reseller.
                  </div>
                )}
              </div>
              )
            })()}

            {/* Modo manual */}
            {cortesiaMode === "manual" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs mb-1 block" style={{ color: "var(--fg-dim)" }}>Usuario</label>
                    <input value={manualUsuario} onChange={e => setManualUsuario(e.target.value)}
                      placeholder="ej: juan_perez" className="w-full rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)", fontFamily: "var(--font-mono)" }} />
                  </div>
                  <div>
                    <label className="text-xs mb-1 block" style={{ color: "var(--fg-dim)" }}>Contraseña</label>
                    <input value={manualPassword} onChange={e => setManualPassword(e.target.value)}
                      placeholder="ej: pass1234" className="w-full rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)", fontFamily: "var(--font-mono)" }} />
                  </div>
                </div>
                <div>
                  <label className="text-xs mb-1 block" style={{ color: "var(--fg-dim)" }}>Vencimiento</label>
                  <input value={manualVencimiento} onChange={e => setManualVencimiento(e.target.value)}
                    placeholder="ej: 15/06/2026" className="w-full rounded-lg px-2.5 py-1.5 text-xs outline-none"
                    style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)", fontFamily: "var(--font-mono)" }} />
                </div>
                <div>
                  <label className="text-xs mb-1 block" style={{ color: "var(--fg-dim)" }}>Mensaje al cliente</label>
                  <textarea value={manualMensaje} onChange={e => setManualMensaje(e.target.value)}
                    placeholder="Escribe el mensaje que recibirá el cliente..." rows={3}
                    className="w-full rounded-lg px-3 py-2 text-xs outline-none resize-none"
                    style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)" }} />
                </div>
              </div>
            )}

            {/* Botones */}
            <div className="flex gap-2 mt-4">
              <button
                className="btn btn-sm flex-1 font-semibold"
                style={{ background: "#97C459", color: "#000", border: "0.5px solid #97C459", opacity: canConfirm ? 1 : 0.4 }}
                disabled={!canConfirm}
                onClick={() => setConfirmId(null)}>
                <IconGift size={12} /> Confirmar cortesía
              </button>
              <button className="btn btn-ghost btn-sm flex-1" onClick={() => setConfirmId(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )
    })()}
    </>
  )
}

function InfoRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-xs mb-0.5" style={{ color: "var(--fg-dim)" }}>{label}</div>
      <div className="text-xs font-semibold" style={mono ? { fontFamily: "var(--font-mono)" } : {}}>{value}</div>
    </div>
  )
}

