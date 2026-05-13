"use client"

import { useState } from "react"
import { IconMessageChatbot, IconSearch, IconDots, IconTrash, IconCheck, IconX, IconSettings, IconPlus, IconTag } from "@tabler/icons-react"

const CONVERSATIONS = [
  { id: "C-001", client: "juanperez", server: "StreamMX Premium", lastMsg: "Gracias, ya quedó funcionando", time: "2 min", unread: 0, status: "activa" },
  { id: "C-002", client: "maria_garcia", server: "Canal4K MX", lastMsg: "¿Aceptas Binance?", time: "15 min", unread: 2, status: "activa" },
  { id: "C-003", client: "carlos.lopez", server: "StreamMX Premium", lastMsg: "El canal 45 no me abre", time: "1 hora", unread: 1, status: "pendiente" },
  { id: "C-004", client: "ana.rodriguez", server: "Canal4K MX", lastMsg: "Me interesa el plan de 12 meses", time: "3 horas", unread: 0, status: "activa" },
  { id: "C-005", client: "user_demo_01", server: "IPTV Guadalajara", lastMsg: "Solicito prueba gratis", time: "ayer", unread: 0, status: "trial" },
  { id: "C-006", client: "pedro.mendoza", server: "StreamMX Premium", lastMsg: "Ya hice el pago", time: "ayer", unread: 3, status: "pendiente" },
]

const MESSAGES: Record<string, { role: "client" | "agent" | "system"; text: string; time: string }[]> = {
  "C-001": [
    { role: "client", text: "Buenas, ya instalé la app pero no me carga", time: "10:30" },
    { role: "agent", text: "¿Probaste reiniciar el dispositivo? A veces el caché queda guardado.", time: "10:31" },
    { role: "client", text: "Si, ya lo hice y ahora sí funciona. Gracias!", time: "10:35" },
    { role: "agent", text: "Gracias, ya quedó funcionando", time: "10:36" },
  ],
  "C-002": [
    { role: "client", text: "Hola, quiero contratar el plan", time: "09:15" },
    { role: "agent", text: "Claro, ¿qué plan te interesa?", time: "09:15" },
    { role: "client", text: "¿Aceptas Binance?", time: "09:16" },
  ],
  "C-003": [
    { role: "client", text: "El canal 45 no me abre, me sale pantalla negra", time: "08:00" },
    { role: "agent", text: "Déjame revisar. ¿Qué dispositivo usas?", time: "08:01" },
    { role: "client", text: "TiviMate en Firestick", time: "08:02" },
  ],
}

type Label = { id: string; nombre: string; color: string }

const DEFAULT_LABELS: Label[] = [
  { id: "activa",    nombre: "activa",    color: "#97C459" },
  { id: "pendiente", nombre: "pendiente", color: "#EF9F27" },
  { id: "trial",     nombre: "trial",     color: "#4a9ede" },
]

const PRESET_COLORS = ["#97C459","#EF9F27","#4a9ede","#f09595","#b195f0","#ffb400","#95c8f0","#f0d895","#aaaaaa"]

const DEFAULT_LABEL_IDS = ["activa", "pendiente", "trial"]
const SIN_ETIQUETA: Label = { id: "sin-etiqueta", nombre: "sin etiqueta", color: "#666666" }

export default function ConversationsPage() {
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState("C-001")
  const [filter, setFilter] = useState("all")
  const [takeover, setTakeover] = useState(false)
  const [labels, setLabels] = useState<Label[]>(DEFAULT_LABELS)
  const [mgmtOpen, setMgmtOpen] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [editName, setEditName] = useState("")
  const [editColor, setEditColor] = useState("")
  const [newName, setNewName] = useState("")
  const [newColor, setNewColor] = useState(PRESET_COLORS[0])
  const [convLabels, setConvLabels] = useState<Record<string, string>>(
    () => Object.fromEntries(CONVERSATIONS.map(c => [c.id, c.status]))
  )
  const [labelPickerId, setLabelPickerId] = useState<string | null>(null)
  const [deletePending, setDeletePending] = useState<{ id: string; nombre: string; count: number } | null>(null)
  const [moveToId, setMoveToId] = useState("")

  const labelMap = Object.fromEntries([...labels, SIN_ETIQUETA].map(l => [l.id, l]))

  const filtered = CONVERSATIONS.filter(c => {
    const effectiveStatus = convLabels[c.id] ?? c.status
    if (filter !== "all" && effectiveStatus !== filter) return false
    if (search && !c.client.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const currentConv = CONVERSATIONS.find(c => c.id === selected)
  const currentMsgs = selected ? MESSAGES[selected] || [] : []

  return (
    <>
    {labelPickerId && <div className="fixed inset-0 z-10" onClick={() => setLabelPickerId(null)} />}
    <div className="flex" style={{height:"calc(100vh - 90px)",borderRadius:12,overflow:"hidden",border:"0.5px solid var(--border)",boxShadow:"0 0 30px rgba(0,0,0,0.2)"}}>  
      {/* Sidebar de conversaciones */}
      <div className="flex flex-col w-72 border-r flex-shrink-0" style={{borderColor:"var(--border)",background:"var(--bg-card)"}}>
        <div className="p-3 border-b" style={{borderColor:"var(--border)"}}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-bold">Conversaciones</div>
            <button onClick={() => setMgmtOpen(true)} title="Gestionar etiquetas" style={{color:"var(--fg-dim)"}}>
              <IconSettings size={13} />
            </button>
          </div>
          <div className="relative">
            <IconSearch size={13} style={{position:"absolute",left:8,top:"50%",transform:"translateY(-50%)",color:"var(--fg-dim)",pointerEvents:"none"}} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..."
              style={{width:"100%",padding:"6px 28px",fontSize:11,background:"var(--bg)",border:"0.5px solid var(--border)",borderRadius:6,color:"var(--fg)",outline:"none"}} />
          </div>
          <div className="flex gap-1 mt-2 flex-wrap">
            <button onClick={() => setFilter("all")}
              className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{
                background: filter === "all" ? "rgba(255,180,0,0.09)" : "transparent",
                color: filter === "all" ? "#ffb400" : "var(--fg-dim)",
                border: filter === "all" ? "0.5px solid rgba(255,180,0,0.3)" : "0.5px solid transparent",
                fontSize:9,
              }}>Todas</button>
            {[...labels, ...(Object.values(convLabels).some(v => v === "sin-etiqueta") ? [SIN_ETIQUETA] : [])].map(l => (
              <button key={l.id} onClick={() => setFilter(l.id)}
                className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{
                  background: filter === l.id ? `${l.color}20` : "transparent",
                  color: filter === l.id ? l.color : "var(--fg-dim)",
                  border: filter === l.id ? `0.5px solid ${l.color}66` : "0.5px solid transparent",
                  fontSize:9,
                }}>{l.nombre}</button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto" style={{scrollbarWidth:"none"}}>
          {filtered.map(c => {
            const lbl = labelMap[convLabels[c.id] ?? c.status]
            const ss = lbl ? { bg: `${lbl.color}20`, fg: lbl.color } : { bg: "rgba(120,120,120,0.12)", fg: "var(--fg-dim)" }
            return (
              <div key={c.id} onClick={() => setSelected(c.id)}
                className="px-3 py-2.5 cursor-pointer border-b transition-all"
                style={{borderColor:"var(--border)",background:selected===c.id?"rgba(255,180,0,0.06)":"transparent"}}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold">{c.client}</span>
                  <div className="flex items-center gap-1">
                    {c.unread > 0 && <span className="text-xs px-1.5 py-0.5 rounded-full font-bold" style={{background:"#ffb400",color:"#000",fontSize:9,fontFamily:"var(--font-mono)",lineHeight:1}}>{c.unread}</span>}
                    <span style={{fontSize:9,color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>{c.time}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs truncate" style={{color:"var(--fg-muted)",maxWidth:160}}>{c.lastMsg}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded-full" style={{background:ss.bg,color:ss.fg,fontSize:8}}>{lbl?.nombre ?? (convLabels[c.id] ?? c.status)}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Panel de chat */}
      <div className="flex-1 flex flex-col" style={{background:"var(--bg)"}}>
        {currentConv ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{borderColor:"var(--border)",background:"var(--bg-card)"}}>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{background:"var(--accent-s)",color:"var(--accent)"}}>
                  {currentConv.client[0].toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-semibold">{currentConv.client}</div>
                  <div className="text-xs" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>{currentConv.server}</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {(() => {
                  const lblId = convLabels[currentConv.id] ?? currentConv.status
                  const lbl = labelMap[lblId]
                  const bg = lbl ? `${lbl.color}20` : "rgba(120,120,120,0.12)"
                  const fg = lbl ? lbl.color : "var(--fg-dim)"
                  return (
                    <div className="relative">
                      <button onClick={() => setLabelPickerId(labelPickerId === currentConv.id ? null : currentConv.id)}
                        className="flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold"
                        style={{background:bg,color:fg,border:`0.5px solid ${lbl?.color ?? "var(--border)"}44`}}>
                        <IconTag size={10} />
                        {lbl?.nombre ?? lblId}
                      </button>
                      {labelPickerId === currentConv.id && (
                        <div className="absolute right-0 top-full mt-1 rounded-xl py-1 z-20 min-w-36"
                          style={{background:"var(--bg-card)",border:"0.5px solid var(--border)",boxShadow:"0 4px 20px rgba(0,0,0,0.4)"}}>
                          {labels.map(l => (
                            <button key={l.id}
                              onClick={() => { setConvLabels(prev => ({...prev, [currentConv.id]: l.id})); setLabelPickerId(null) }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-white/5 transition-colors"
                              style={{color: convLabels[currentConv.id] === l.id ? l.color : "var(--fg-dim)"}}>
                              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{background:l.color}} />
                              {l.nombre}
                              {convLabels[currentConv.id] === l.id && <IconCheck size={10} className="ml-auto" style={{color:l.color}} />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })()}
                <button onClick={() => setTakeover(!takeover)} className="px-2 py-1 rounded text-xs font-semibold"
                  style={{background:takeover?"rgba(226,75,74,0.12)":"rgba(99,153,34,0.12)",color:takeover?"#f09595":"#97C459",border:"0.5px solid rgba(99,153,34,0.2)"}}>
                  {takeover ? "Tomado" : "Autónomo"}
                </button>
                <button className="p-1.5 rounded" style={{color:"var(--fg-muted)"}}><IconTrash size={13} /></button>
                <button className="p-1.5 rounded" style={{color:"var(--fg-muted)"}}><IconDots size={13} /></button>
              </div>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{scrollbarWidth:"none"}}>
              {currentMsgs.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "client" ? "" : "justify-end"}`}>
                  <div className={`max-w-xs lg:max-w-md rounded-xl px-3.5 py-2 text-sm ${msg.role === "system" ? "opacity-60 text-center w-full max-w-full text-xs italic" : ""}`}
                    style={msg.role === "system" ? {color:"var(--fg-dim)"} : {
                      background: msg.role === "client" ? "var(--bg-card)" : "rgba(255,180,0,0.12)",
                      color: "var(--fg)",
                      border: "0.5px solid var(--border)",
                    }}>
                    {msg.text}
                    <div className="text-right mt-0.5" style={{fontSize:8,color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>{msg.time}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t" style={{borderColor:"var(--border)",background:"var(--bg-card)"}}>
              <div className="flex gap-2">
                <input placeholder={takeover ? "Escribe como agente..." : "El agente IA está respondiendo automáticamente..."}
                  disabled={!takeover}
                  style={{flex:1,padding:"8px 12px",fontSize:12,background:"var(--bg)",border:"0.5px solid var(--border)",borderRadius:8,color:"var(--fg)",outline:"none",opacity:takeover?1:0.5}} />
                <button className="px-3 py-1.5 rounded-lg text-sm font-semibold" style={{background:takeover?"var(--accent)":"var(--bg-card)",color:takeover?"#000":"var(--fg-dim)",border:"0.5px solid var(--border)"}}>
                  {takeover ? <IconCheck size={14} /> : <IconX size={14} />}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-sm" style={{color:"var(--fg-dim)"}}>
            Selecciona una conversación
          </div>
        )}
      </div>
    </div>

    {mgmtOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center" style={{background:"rgba(0,0,0,0.75)"}}
        onClick={() => setMgmtOpen(false)}>
        <div className="rounded-2xl p-5 w-80" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}
          onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <IconSettings size={14} style={{color:"#ffb400"}} />
              <span className="text-sm font-bold">Etiquetas</span>
            </div>
            <button onClick={() => setMgmtOpen(false)} style={{color:"var(--fg-dim)"}}><IconX size={14} /></button>
          </div>
          <div className="space-y-1 mb-4">
            {labels.map(l => (
              <div key={l.id}>
                {editId === l.id ? (
                  <div className="flex items-center gap-2 p-2 rounded-lg" style={{background:"var(--bg)",border:"0.5px solid var(--border)"}}>
                    <div className="flex gap-1 flex-wrap">
                      {PRESET_COLORS.map(c => (
                        <button key={c} onClick={() => setEditColor(c)}
                          className="w-4 h-4 rounded-full flex-shrink-0"
                          style={{background:c,outline:editColor===c?"2px solid white":"none",outlineOffset:1}} />
                      ))}
                    </div>
                    <input value={editName} onChange={e => setEditName(e.target.value)}
                      className="flex-1 outline-none text-xs rounded px-2 py-1 min-w-0"
                      style={{background:"var(--bg-card)",border:"0.5px solid var(--border)",color:"var(--fg)"}} />
                    <button onClick={() => {
                      setLabels(prev => prev.map(x => x.id === l.id ? {...x, nombre: editName.trim() || x.nombre, color: editColor} : x))
                      setEditId(null)
                    }} style={{color:"#97C459"}}><IconCheck size={13} /></button>
                    <button onClick={() => setEditId(null)} style={{color:"var(--fg-dim)"}}><IconX size={13} /></button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg group hover:bg-white/5">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{background:l.color}} />
                    <span className="text-xs flex-1" style={{color:"var(--fg)"}}>{l.nombre}</span>
                    {!DEFAULT_LABEL_IDS.includes(l.id) && (
                      <button onClick={() => {setEditId(l.id);setEditName(l.nombre);setEditColor(l.color)}}
                        className="opacity-0 group-hover:opacity-100 text-xs transition-opacity"
                        style={{color:"var(--fg-dim)"}}>editar</button>
                    )}
                    {DEFAULT_LABEL_IDS.includes(l.id) ? (
                      <span className="opacity-0 group-hover:opacity-100 text-xs transition-opacity px-1"
                        style={{color:"var(--fg-muted)",fontSize:8}}>fija</span>
                    ) : (
                      <button onClick={() => {
                        const count = Object.values(convLabels).filter(v => v === l.id).length
                        if (count > 0) {
                          setDeletePending({ id: l.id, nombre: l.nombre, count })
                          setMoveToId("")
                        } else {
                          setLabels(prev => prev.filter(x => x.id !== l.id))
                        }
                      }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{color:"var(--fg-dim)"}}><IconTrash size={11} /></button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="pt-3 border-t" style={{borderColor:"var(--border)"}}>
            <div className="text-xs mb-2" style={{color:"var(--fg-dim)"}}>Nueva etiqueta</div>
            <div className="flex gap-1 mb-2 flex-wrap">
              {PRESET_COLORS.map(c => (
                <button key={c} onClick={() => setNewColor(c)}
                  className="w-4 h-4 rounded-full flex-shrink-0"
                  style={{background:c,outline:newColor===c?"2px solid white":"none",outlineOffset:1}} />
              ))}
            </div>
            <div className="flex gap-2">
              <input value={newName} onChange={e => setNewName(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && newName.trim()) {
                    setLabels(prev => [...prev, {id: newName.trim().toLowerCase().replace(/\s+/g,"-"), nombre: newName.trim(), color: newColor}])
                    setNewName("")
                  }
                }}
                placeholder="nombre..." className="flex-1 outline-none text-xs rounded-lg px-2 py-1.5"
                style={{background:"var(--bg)",border:"0.5px solid var(--border)",color:"var(--fg)"}} />
              <button
                onClick={() => {
                  if (!newName.trim()) return
                  setLabels(prev => [...prev, {id: newName.trim().toLowerCase().replace(/\s+/g,"-"), nombre: newName.trim(), color: newColor}])
                  setNewName("")
                }}
                className="px-2 py-1 rounded-lg"
                style={{background:"var(--accent)",color:"#000",border:"0.5px solid var(--accent)"}}>
                <IconPlus size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Modal confirmar borrado de etiqueta */}
    {deletePending && (
      <div className="fixed inset-0 z-50 flex items-center justify-center" style={{background:"rgba(0,0,0,0.8)"}}
        onClick={() => setDeletePending(null)}>
        <div className="rounded-2xl p-5 w-96" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}
          onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <IconTrash size={14} style={{color:"#f09595"}} />
              <span className="text-sm font-bold">Borrar etiqueta</span>
            </div>
            <button onClick={() => setDeletePending(null)} style={{color:"var(--fg-dim)"}}><IconX size={14} /></button>
          </div>

          <div className="text-xs rounded-lg px-3 py-2.5 mb-4 leading-relaxed"
            style={{background:"rgba(240,149,149,0.08)",border:"0.5px solid rgba(240,149,149,0.25)",color:"var(--fg-dim)"}}>
            Tienes <strong style={{color:"var(--fg)"}}>{deletePending.count} conversacion{deletePending.count !== 1 ? "es" : ""}</strong> con la etiqueta{" "}
            <strong style={{color:"var(--fg)"}}>&ldquo;{deletePending.nombre}&rdquo;</strong>.
            {" "}¿Estás seguro de borrarla, o prefieres moverlas primero a otra etiqueta?
          </div>

          <div className="mb-4">
            <label className="text-xs mb-1.5 block" style={{color:"var(--fg-dim)"}}>
              Mover conversaciones a:
            </label>
            <select value={moveToId} onChange={e => setMoveToId(e.target.value)}
              className="w-full rounded-lg px-3 py-2 text-xs outline-none"
              style={{background:"var(--bg)",border:"0.5px solid var(--border)",color:"var(--fg)"}}>
              <option value="">— Dejar sin etiqueta —</option>
              {labels.filter(l => l.id !== deletePending.id).map(l => (
                <option key={l.id} value={l.id}>{l.nombre}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              className="btn btn-sm flex-1 font-semibold"
              style={{background:"#f09595",color:"#000",border:"0.5px solid #f09595"}}
              onClick={() => {
                const target = moveToId || "sin-etiqueta"
                setConvLabels(prev => {
                  const next = {...prev}
                  Object.keys(next).forEach(cid => { if (next[cid] === deletePending!.id) next[cid] = target })
                  return next
                })
                setLabels(prev => prev.filter(x => x.id !== deletePending!.id))
                if (filter === deletePending!.id) setFilter("all")
                setDeletePending(null)
              }}>
              {moveToId ? `Mover y borrar` : "Borrar (quedan sin etiqueta)"}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setDeletePending(null)}>Cancelar</button>
          </div>
        </div>
      </div>
    )}
    </>
  )
}
