"use client"

import { useState } from "react"
import { IconBan, IconSearch, IconTrash, IconPlus, IconX } from "@tabler/icons-react"

const INITIAL_BLACKLIST = [
  { id: 1, valor: "201.175.xxx.42", tipo: "ip", motivo: "caza_demo", fecha: "10/05/2026", activo: true },
  { id: 2, valor: "189.234.xxx.78", tipo: "ip", motivo: "faltas_respeto", fecha: "08/05/2026", activo: true },
  { id: 3, valor: "a1b2c3d4e5f6", tipo: "fingerprint", motivo: "caza_demo", fecha: "05/05/2026", activo: true },
  { id: 4, valor: "cliente_abusivo_01", tipo: "username", motivo: "manual", fecha: "01/05/2026", activo: false },
  { id: 5, valor: "200.123.xxx.33", tipo: "ip", motivo: "manual", fecha: "28/04/2026", activo: true },
]

const MOTIVO_LABELS: Record<string, string> = {
  caza_demo: "Caza demos",
  faltas_respeto: "Faltas de respeto",
  manual: "Bloqueo manual",
}

const TIPO_LABELS: Record<string, string> = {
  ip: "IP",
  fingerprint: "Fingerprint",
  username: "Usuario",
}

export default function BlacklistPage() {
  const [list, setList] = useState(INITIAL_BLACKLIST)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("all")
  const [showModal, setShowModal] = useState(false)

  const filtered = list.filter(b => {
    if (filter !== "all" && b.motivo !== filter) return false
    if (search && !b.valor.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function toggleActivo(id: number) {
    setList(prev => prev.map(b => b.id === id ? { ...b, activo: !b.activo } : b))
  }

  function deleteOne(id: number) {
    setList(prev => prev.filter(b => b.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Blacklist</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{list.filter(b=>b.activo).length} bloqueos activos</div>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary btn-sm"><IconPlus size={13} /> Agregar</button>
      </div>

      {/* Filtros */}
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {["all","caza_demo","faltas_respeto","manual"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className="text-xs px-3 py-1.5 rounded-full font-semibold transition-all"
            style={{
              background: filter === f ? "rgba(255,180,0,0.09)" : "var(--bg-card)",
              color: filter === f ? "#ffb400" : "var(--fg-muted)",
              border: filter === f ? "0.5px solid rgba(255,180,0,0.3)" : "0.5px solid var(--border)",
            }}>
            {f === "all" ? "Todos" : MOTIVO_LABELS[f] || f}
            <span className="ml-1.5 text-xs px-1.5 py-0.5 rounded-full" style={{background:"rgba(255,255,255,0.07)",color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>
              {f === "all" ? list.length : list.filter(b => b.motivo === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Búsqueda */}
      <div className="relative max-w-xs mb-3">
        <IconSearch size={13} style={{position:"absolute",left:8,top:"50%",transform:"translateY(-50%)",color:"var(--fg-dim)",pointerEvents:"none"}} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar IP, fingerprint o usuario..."
          style={{width:"100%",padding:"6px 28px",fontSize:11,background:"var(--bg-card)",border:"0.5px solid var(--border)",borderRadius:6,color:"var(--fg)",outline:"none"}} />
      </div>

      {/* Tabla */}
      <div className="rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
        <div style={{overflowX:"auto"}}>
          <table className="tbl" style={{minWidth:600}}>
            <thead><tr><th style={{paddingLeft:14}}>Valor</th><th>Tipo</th><th>Motivo</th><th>Fecha</th><th>Estado</th><th style={{paddingRight:14,textAlign:"right"}}>Acción</th></tr></thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td style={{paddingLeft:14,fontFamily:"var(--font-mono)",fontSize:11}}>{b.valor}</td>
                  <td><span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{background:"rgba(24,95,165,0.13)",color:"#4a9ede",border:"0.5px solid rgba(24,95,165,0.28)"}}>{TIPO_LABELS[b.tipo]}</span></td>
                  <td style={{fontSize:11}}>{MOTIVO_LABELS[b.motivo]}</td>
                  <td style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-muted)"}}>{b.fecha}</td>
                  <td>
                    <button onClick={() => toggleActivo(b.id)}
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${b.activo ? "" : ""}`}
                      style={{
                        background: b.activo ? "rgba(226,75,74,0.12)" : "rgba(99,153,34,0.12)",
                        color: b.activo ? "#f09595" : "#97C459",
                        border: b.activo ? "0.5px solid rgba(226,75,74,0.2)" : "0.5px solid rgba(99,153,34,0.2)",
                      }}>
                      {b.activo ? "Bloqueado" : "Inactivo"}
                    </button>
                  </td>
                  <td style={{paddingRight:14,textAlign:"right"}}>
                    <button onClick={() => deleteOne(b.id)} className="p-1 rounded" style={{color:"var(--fg-dim)"}}><IconTrash size={12} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal agregar */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}>
          <div className="w-full max-w-sm rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="px-4 py-3 border-b flex items-center justify-between" style={{borderColor:"var(--border)"}}>
              <h3 className="text-sm font-semibold"><IconBan size={14} /> Agregar a blacklist</h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded" style={{color:"var(--fg-muted)"}}><IconX size={16} /></button>
            </div>
            <div className="p-4 space-y-3">
              <div className="fld"><label>Valor (IP, fingerprint o usuario)</label><input placeholder="Ej: 192.168.1.1" /></div>
              <div className="fld"><label>Tipo</label>
                <select><option value="ip">IP</option><option value="fingerprint">Fingerprint</option><option value="username">Usuario</option></select>
              </div>
              <div className="fld"><label>Motivo</label>
                <select><option value="manual">Bloqueo manual</option><option value="caza_demo">Caza demos</option><option value="faltas_respeto">Faltas de respeto</option></select>
              </div>
            </div>
            <div className="px-4 py-3 border-t flex justify-end gap-2" style={{borderColor:"var(--border)"}}>
              <button onClick={() => setShowModal(false)} className="btn btn-ghost btn-sm">Cancelar</button>
              <button className="btn btn-danger btn-sm"><IconBan size={12} /> Bloquear</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
