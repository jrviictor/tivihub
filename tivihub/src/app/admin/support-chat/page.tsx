"use client"

import { useState, useRef, useEffect } from "react"
import { IconSearch, IconSend, IconPaperclip, IconDotsVertical, IconCircleDot, IconUserCheck, IconMessage } from "@tabler/icons-react"

type ResMsg = { role: "admin" | "reseller" | "system"; text: string; time: string }

const RESELLERS = [
  { id: "R-001", nombre: "StreamMX Pro", email: "reseller@streammx.com", plan: "Business", estado: "online", unread: 2, lastMsg: "Necesito ayuda con la API", lastTime: "3 min" },
  { id: "R-002", nombre: "Canal 4K", email: "canal4k@email.com", plan: "Pro", estado: "online", unread: 0, lastMsg: "Muchas gracias!", lastTime: "1 hora" },
  { id: "R-003", nombre: "IPTV Latina", email: "iptvlatina@mail.com", plan: "Básico", estado: "offline", unread: 1, lastMsg: "¿Cuándo renuevan los créditos?", lastTime: "ayer" },
  { id: "R-004", nombre: "TvOnline", email: "tvonline@test.com", plan: "Pro", estado: "offline", unread: 0, lastMsg: "Ok, lo revisaré", lastTime: "ayer" },
  { id: "R-005", nombre: "MaxStream", email: "maxstream@demo.com", plan: "Business", estado: "online", unread: 0, lastMsg: "Todo funciona bien", lastTime: "2 días" },
]

const MESSAGES: Record<string, ResMsg[]> = {
  "R-001": [
    { role: "reseller", text: "Hola, buen día. Estoy tratando de conectar la API con mi sistema", time: "09:10" },
    { role: "admin", text: "Buen día! ¿Qué sistema estás usando?", time: "09:12" },
    { role: "reseller", text: "Un sistema propio en PHP. El endpoint me da 401 siempre", time: "09:13" },
    { role: "admin", text: "¿Estás enviando el JWT en el header Authorization: Bearer?", time: "09:14" },
    { role: "reseller", text: "Ah, lo estaba mandando como query param. Ahora lo corrijo", time: "09:15" },
    { role: "reseller", text: "Necesito ayuda con la API", time: "09:20" },
  ],
  "R-002": [
    { role: "reseller", text: "Hola, ya verifiqué el servidor y está todo OK", time: "08:30" },
    { role: "admin", text: "Perfecto, cualquier duda aquí estamos", time: "08:32" },
    { role: "reseller", text: "Muchas gracias!", time: "08:33" },
  ],
  "R-003": [
    { role: "reseller", text: "Buenos días, una consulta", time: "ayer 15:00" },
    { role: "reseller", text: "¿Cuándo renuevan los créditos?", time: "ayer 15:01" },
  ],
  "R-004": [
    { role: "admin", text: "Hola, te pasamos la actualización del sistema. Revisa el changelog.", time: "ayer 10:00" },
    { role: "reseller", text: "Ok, lo revisaré", time: "ayer 10:05" },
  ],
  "R-005": [
    { role: "reseller", text: "Todo funciona bien, sin problemas este mes", time: "hace 2 días" },
    { role: "admin", text: "Excelente, gracias por el reporte!", time: "hace 2 días" },
  ],
}

const PLAN_COLORS: Record<string, string> = {
  Básico: "#95c8f0",
  Pro: "#ffb400",
  Business: "#97C459",
}

export default function AdminSupportChatPage() {
  const [selectedId, setSelectedId] = useState("R-001")
  const [search, setSearch] = useState("")
  const [msgInput, setMsgInput] = useState("")
  const [threads, setThreads] = useState<Record<string, ResMsg[]>>(MESSAGES)
  const [resellers, setResellers] = useState(RESELLERS)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const filtered = resellers.filter(r =>
    !search || r.nombre.toLowerCase().includes(search.toLowerCase()) || r.email.toLowerCase().includes(search.toLowerCase())
  )

  const selected = resellers.find(r => r.id === selectedId)
  const msgs = threads[selectedId] ?? []

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [selectedId, msgs.length])

  function selectReseller(id: string) {
    setSelectedId(id)
    setResellers(prev => prev.map(r => r.id === id ? { ...r, unread: 0 } : r))
  }

  function sendMessage() {
    const text = msgInput.trim()
    if (!text) return
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`
    setThreads(prev => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), { role: "admin", text, time }],
    }))
    setResellers(prev => prev.map(r => r.id === selectedId ? { ...r, lastMsg: text, lastTime: "ahora" } : r))
    setMsgInput("")
  }

  return (
    <div style={{ height: "calc(100vh - 90px)", borderRadius: 12, overflow: "hidden", border: "0.5px solid var(--border)", boxShadow: "0 0 30px rgba(0,0,0,0.2)", display: "flex" }}>
      {/* Lista resellers */}
      <div className="flex flex-col border-r flex-shrink-0" style={{ width: 260, borderColor: "var(--border)", background: "var(--bg-card)" }}>
        <div className="p-3 border-b" style={{ borderColor: "var(--border)" }}>
          <div className="text-sm font-bold mb-2">Chat con resellers</div>
          <div className="relative">
            <IconSearch size={12} style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", color: "var(--fg-dim)", pointerEvents: "none" }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar reseller..."
              className="w-full outline-none text-xs"
              style={{ padding: "6px 8px 6px 26px", background: "var(--bg)", border: "0.5px solid var(--border)", borderRadius: 6, color: "var(--fg)" }} />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
          {filtered.map(r => (
            <div key={r.id} onClick={() => selectReseller(r.id)}
              className="px-3 py-2.5 cursor-pointer border-b transition-all"
              style={{
                borderColor: "var(--border)",
                background: selectedId === r.id ? "rgba(255,180,0,0.05)" : "transparent",
              }}>
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: r.estado === "online" ? "#97C459" : "var(--fg-dim)" }} />
                  <span className="text-xs font-semibold truncate" style={{ maxWidth: 130 }}>{r.nombre}</span>
                </div>
                <div className="flex items-center gap-1">
                  {r.unread > 0 && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                      style={{ background: "#ffb400", color: "#000", fontSize: 9, fontFamily: "var(--font-mono)", lineHeight: 1 }}>
                      {r.unread}
                    </span>
                  )}
                  <span style={{ fontSize: 9, color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{r.lastTime}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs truncate" style={{ color: "var(--fg-muted)", maxWidth: 160 }}>{r.lastMsg}</span>
                <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                  style={{ background: `${PLAN_COLORS[r.plan] ?? "#aaa"}18`, color: PLAN_COLORS[r.plan] ?? "#aaa", fontSize: 8, border: `0.5px solid ${PLAN_COLORS[r.plan] ?? "#aaa"}30` }}>
                  {r.plan}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Panel de chat */}
      <div className="flex-1 flex flex-col min-w-0" style={{ background: "var(--bg)" }}>
        {selected ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b flex-shrink-0" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "rgba(255,180,0,0.12)", color: "#ffb400", border: "0.5px solid rgba(255,180,0,0.25)" }}>
                  {selected.nombre.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{selected.nombre}</span>
                    <span className="flex items-center gap-1 text-xs"
                      style={{ color: selected.estado === "online" ? "#97C459" : "var(--fg-dim)" }}>
                      <IconCircleDot size={9} />
                      {selected.estado}
                    </span>
                  </div>
                  <span className="text-xs" style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{selected.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: `${PLAN_COLORS[selected.plan] ?? "#aaa"}15`, color: PLAN_COLORS[selected.plan] ?? "#aaa", border: `0.5px solid ${PLAN_COLORS[selected.plan] ?? "#aaa"}30` }}>
                  Plan {selected.plan}
                </span>
                <button className="btn btn-ghost btn-sm">
                  <IconUserCheck size={12} /> Ver reseller
                </button>
                <button style={{ color: "var(--fg-dim)" }}>
                  <IconDotsVertical size={15} />
                </button>
              </div>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2" style={{ scrollbarWidth: "thin" }}>
              {msgs.map((msg, i) => {
                if (msg.role === "system") {
                  return (
                    <div key={i} className="text-center">
                      <span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)", color: "var(--fg-dim)" }}>
                        {msg.text}
                      </span>
                    </div>
                  )
                }
                const isAdmin = msg.role === "admin"
                return (
                  <div key={i} className={`flex ${isAdmin ? "justify-end" : "justify-start"}`}>
                    <div className="max-w-xs lg:max-w-sm">
                      <div className="px-3 py-2 rounded-2xl text-xs leading-relaxed"
                        style={{
                          background: isAdmin ? "rgba(255,180,0,0.15)" : "var(--bg-card)",
                          color: "var(--fg)",
                          border: `0.5px solid ${isAdmin ? "rgba(255,180,0,0.3)" : "var(--border)"}`,
                          borderBottomRightRadius: isAdmin ? 4 : undefined,
                          borderBottomLeftRadius: isAdmin ? undefined : 4,
                        }}>
                        {msg.text}
                      </div>
                      <div className={`text-xs mt-0.5 ${isAdmin ? "text-right" : "text-left"}`}
                        style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)", fontSize: 10 }}>
                        {msg.time}
                      </div>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-4 py-3 border-t flex-shrink-0" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
              <button style={{ color: "var(--fg-dim)" }}>
                <IconPaperclip size={16} />
              </button>
              <input
                value={msgInput}
                onChange={e => setMsgInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder={`Mensaje a ${selected.nombre}...`}
                className="flex-1 rounded-lg px-3 py-2 text-xs outline-none"
                style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)" }}
              />
              <button
                onClick={sendMessage}
                disabled={!msgInput.trim()}
                className="p-2 rounded-lg transition-all"
                style={{
                  background: msgInput.trim() ? "rgba(255,180,0,0.15)" : "transparent",
                  color: msgInput.trim() ? "#ffb400" : "var(--fg-dim)",
                  border: `0.5px solid ${msgInput.trim() ? "rgba(255,180,0,0.3)" : "var(--border)"}`,
                }}>
                <IconSend size={14} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center flex-col gap-2">
            <IconMessage size={32} style={{ color: "var(--fg-dim)" }} />
            <span className="text-sm" style={{ color: "var(--fg-dim)" }}>Selecciona un reseller para chatear</span>
          </div>
        )}
      </div>
    </div>
  )
}

