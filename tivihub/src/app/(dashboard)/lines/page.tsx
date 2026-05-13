"use client"

import { useState } from "react"
import { IconSearch, IconPlus, IconTrash, IconEdit, IconRefresh } from "@tabler/icons-react"

const MOCK_LINES = [
  { id: 4521, username: "juanperez", password: "abc123", server: "StreamMX Premium", serverColor: "#97C459", plan: "6 Meses", exp: "2026-11-15", status: "activa", conn: 2, maxConn: 2, bouquet: "Premium", ip: "201.175.xxx.1" },
  { id: 4522, username: "maria_garcia", password: "def456", server: "Canal4K MX", serverColor: "#4a9ede", plan: "1 Mes", exp: "2026-06-01", status: "activa", conn: 1, maxConn: 1, bouquet: "Básico", ip: "187.190.xxx.45" },
  { id: 4523, username: "carlos.lopez", password: "ghi789", server: "StreamMX Premium", serverColor: "#97C459", plan: "3 Meses", exp: "2026-05-28", status: "por_vencer", conn: 0, maxConn: 1, bouquet: "Estándar", ip: "189.234.xxx.78" },
  { id: 4524, username: "ana.rodriguez", password: "jkl012", server: "Canal4K MX", serverColor: "#4a9ede", plan: "12 Meses", exp: "2027-05-10", status: "activa", conn: 3, maxConn: 3, bouquet: "Premium", ip: "200.123.xxx.33" },
  { id: 4525, username: "user_demo_01", password: "mno345", server: "IPTV Guadalajara", serverColor: "#f09595", plan: "Trial 24h", exp: "2026-05-12", status: "trial", conn: 1, maxConn: 1, bouquet: "Trial", ip: "2806:...::1" },
  { id: 4526, username: "pedro.mendoza", password: "pqr678", server: "StreamMX Premium", serverColor: "#97C459", plan: "6 Meses", exp: "2026-09-20", status: "activa", conn: 0, maxConn: 2, bouquet: "Premium", ip: "201.175.xxx.90" },
]

const STATUS_FILTERS = [
  { key: "all", label: "Todas", color: "#ffb400" },
  { key: "activa", label: "Activas", color: "#97C459" },
  { key: "trial", label: "Trial", color: "#EF9F27" },
  { key: "por_vencer", label: "Por vencer", color: "#f09595" },
]

export default function LinesPage() {
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [showModal, setShowModal] = useState(false)
  const [editingLine, setEditingLine] = useState<typeof MOCK_LINES[0] | null>(null)
  const [lines, setLines] = useState(MOCK_LINES)

  const filtered = lines.filter(l => {
    if (filter !== "all" && l.status !== filter) return false
    if (search && !l.username.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function toggleSel(id: number) {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
  }

  const statusStyles: Record<string, { bg: string; fg: string; border: string }> = {
    activa: { bg: "rgba(99,153,34,0.12)", fg: "#97C459", border: "rgba(99,153,34,0.2)" },
    por_vencer: { bg: "rgba(226,75,74,0.12)", fg: "#f09595", border: "rgba(226,75,74,0.2)" },
    trial: { bg: "rgba(239,159,39,0.12)", fg: "#EF9F27", border: "rgba(239,159,39,0.2)" },
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Mis líneas</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{MOCK_LINES.length} líneas directas</div>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost btn-sm"><IconRefresh size={13} /> Sincronizar</button>
          <button onClick={() => setShowModal(true)} className="btn btn-primary btn-sm"><IconPlus size={14} /> Nueva línea</button>
        </div>
      </div>

      {/* Filtros tipo pill con glow */}
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {STATUS_FILTERS.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            style={{
              color: filter === f.key ? f.color : "var(--fg-muted)",
              background: filter === f.key ? `${f.color}15` : "var(--bg-card)",
              border: filter === f.key ? `0.5px solid ${f.color}40` : "0.5px solid var(--border)",
              boxShadow: filter === f.key ? `0 0 10px ${f.color}30, 0 0 20px ${f.color}10` : "none",
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all">
            <span style={{width:4,height:4,borderRadius:"50%",background:f.color}} />
            {f.label}
            <span className="text-xs px-1.5 py-0.5 rounded-full ml-0.5" style={{background:"rgba(255,255,255,0.07)",color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>
              {f.key === "all" ? lines.length : lines.filter(l => l.status === f.key).length}
            </span>
          </button>
        ))}
      </div>

      {/* Búsqueda */}
      <div className="flex items-center gap-3 mb-3">
        <div className="relative flex-1 max-w-xs">
          <IconSearch size={14} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"var(--fg-dim)",pointerEvents:"none"}} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por usuario..."
            style={{width:"100%",padding:"7px 32px 7px 32px",background:"var(--bg-card)",border:"0.5px solid var(--border)",borderRadius:6,fontSize:12,color:"var(--fg)",outline:"none"}}
            onFocus={e => (e.target.style.borderColor = "rgba(255,180,0,0.35)")}
            onBlur={e => (e.target.style.borderColor = "var(--border)")} />
          <span style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",fontSize:10,padding:"1px 5px",border:"0.5px solid var(--border)",borderRadius:3,color:"var(--fg-dim)",fontFamily:"var(--font-mono)",pointerEvents:"none"}}>/</span>
        </div>
        {selected.size > 0 && (
          <button className="btn btn-danger btn-sm"><IconTrash size={12} /> Eliminar {selected.size}</button>
        )}
      </div>

      {/* Tabla */}
      <div className="rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
        <div style={{overflowX:"auto"}}>
          <table className="tbl" style={{minWidth:700}}>
            <thead>
              <tr>
                <th style={{width:30,paddingLeft:14}}>
                  <input type="checkbox" onChange={e => setSelected(new Set(e.target.checked ? MOCK_LINES.map(l => l.id) : []))}
                    style={{accentColor:"#ffb400"}} />
                </th>
                <th>Servidor</th>
                <th>Usuario</th>
                <th>Plan</th>
                <th>Vencimiento</th>
                <th>Conexiones</th>
                <th>Estado</th>
                <th style={{textAlign:"right",paddingRight:14}}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(line => {
                const ss = statusStyles[line.status] || statusStyles.activa
                const connPct = line.maxConn > 0 ? (line.conn / line.maxConn) * 100 : 0
                const connColor = connPct >= 100 ? "var(--red)" : connPct > 75 ? "var(--red)" : connPct > 50 ? "#EF9F27" : "#97C459"
                return (
                  <tr key={line.id} onClick={() => toggleSel(line.id)} style={{cursor:"pointer"}}>
                    <td style={{paddingLeft:14}} onClick={e => e.stopPropagation()}>
                      <input type="checkbox" checked={selected.has(line.id)} onChange={() => toggleSel(line.id)} style={{accentColor:"#ffb400"}} />
                    </td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <span style={{width:6,height:6,borderRadius:"50%",background:line.serverColor,flexShrink:0}} />
                        <span className="text-xs" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{line.server}</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium" style={{fontSize:12}}>{line.username}</span>
                        <span style={{fontSize:10,fontFamily:"var(--font-mono)",padding:"1px 5px",borderRadius:3,background:"rgba(255,255,255,0.04)",border:"0.5px solid var(--border)",color:"var(--fg-dim)",width:"fit-content"}}>{line.password}</span>
                      </div>
                    </td>
                    <td><span className="text-xs font-semibold">{line.plan}</span></td>
                    <td><span style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-muted)"}}>{line.exp}</span></td>
                    <td>
                      <div className="flex flex-col gap-1" style={{minWidth:80}}>
                        <div className="flex items-center justify-between">
                          <span style={{fontFamily:"var(--font-mono)",fontSize:11,fontWeight:600}}>{line.conn}</span>
                          <span style={{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--fg-dim)"}}>/{line.maxConn}</span>
                        </div>
                        <div style={{height:2,borderRadius:2,background:"rgba(255,255,255,0.06)",overflow:"hidden"}}>
                          <div style={{width:`${connPct}%`,height:"100%",borderRadius:2,background:connColor,
                            boxShadow: connPct >= 100 ? `0 0 4px ${connColor}` : "none",
                            transition:"width 0.5s cubic-bezier(0.34, 1.2, 0.64, 1)"}} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
                        style={{background:ss.bg,color:ss.fg,border:`0.5px solid ${ss.border}`}}>
                        <span style={{width:4,height:4,borderRadius:"50%",background:ss.fg,
                          boxShadow: line.status === "activa" ? `0 0 4px ${ss.fg}` : "none"}} />
                        {line.status === "activa" ? "Activa" : line.status === "por_vencer" ? "Por vencer" : "Trial"}
                      </span>
                    </td>
                    <td style={{textAlign:"right",paddingRight:14}}>
                      <div className="flex justify-end gap-1" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setEditingLine(line)} className="p-1.5 rounded" style={{color:"var(--fg-muted)"}}><IconEdit size={13} /></button>
                        <button onClick={() => { setLines(prev => prev.filter(l => l.id !== line.id)); setSelected(prev => { const n = new Set(prev); n.delete(line.id); return n; }) }} className="p-1.5 rounded" style={{color:"var(--red)"}}><IconTrash size={13} /></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {/* Footer */}
        <div className="flex items-center justify-between px-3.5 py-2" style={{borderTop:"0.5px solid var(--border)"}}>
          <span className="text-xs" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>
            Mostrando {filtered.length} de {lines.length} líneas
          </span>
          <div className="flex gap-3">
            <span className="flex items-center gap-1 text-xs" style={{color:"var(--fg-dim)"}}>
              <span style={{width:4,height:4,borderRadius:"50%",background:"#97C459"}} /> Activa
            </span>
            <span className="flex items-center gap-1 text-xs" style={{color:"var(--fg-dim)"}}>
              <span style={{width:4,height:4,borderRadius:"50%",background:"#EF9F27"}} /> Trial
            </span>
            <span className="flex items-center gap-1 text-xs" style={{color:"var(--fg-dim)"}}>
              <span style={{width:4,height:4,borderRadius:"50%",background:"#f09595"}} /> Por vencer
            </span>
          </div>
        </div>
      </div>

      {/* Modal nueva línea */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}>
          <div className="w-full max-w-md rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="px-4 py-3 border-b flex items-center justify-between" style={{borderColor:"var(--border)"}}>
              <h3 className="text-sm font-semibold flex items-center gap-2"><IconPlus size={14} />Nueva línea</h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded" style={{color:"var(--fg-muted)"}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="fld"><label>Usuario</label><input placeholder="auto-generado" /></div>
                <div className="fld"><label>Contraseña</label><input placeholder="auto-generada" /></div>
              </div>
              <div className="fld"><label>Servidor</label>
                <select>
                  <option>StreamMX Premium</option>
                  <option>Canal4K MX</option>
                  <option>IPTV Guadalajara</option>
                </select>
              </div>
              <div className="fld"><label>Paquete</label>
                <select>
                  <option>1 Mes ($10 USD)</option>
                  <option>3 Meses ($25 USD)</option>
                  <option>6 Meses ($45 USD)</option>
                  <option>12 Meses ($75 USD)</option>
                  <option>Trial 24h (Gratis)</option>
                </select>
              </div>
              <div className="fld"><label>Conexiones máximas</label>
                <select>
                  <option>1</option><option>2</option><option>3</option><option>4</option><option>5</option>
                </select>
              </div>
              <div className="fld"><label>Notas internas</label><textarea rows={2} placeholder="Opcional" style={{resize:"vertical",minHeight:40}} /></div>
            </div>
            <div className="px-4 py-3 border-t flex justify-end gap-2" style={{borderColor:"var(--border)"}}>
              <button onClick={() => setShowModal(false)} className="btn btn-ghost btn-sm">Cancelar</button>
              <button className="btn btn-primary btn-sm"><IconPlus size={13} /> Crear línea</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal editar línea */}
      {editingLine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}>
          <div className="w-full max-w-md rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="px-4 py-3 border-b flex items-center justify-between" style={{borderColor:"var(--border)"}}>
              <h3 className="text-sm font-semibold flex items-center gap-2"><IconEdit size={14} />Editar línea</h3>
              <button onClick={() => setEditingLine(null)} className="p-1 rounded" style={{color:"var(--fg-muted)"}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="fld"><label>Usuario</label><input defaultValue={editingLine.username} /></div>
                <div className="fld"><label>Contraseña</label><input defaultValue={editingLine.password} /></div>
              </div>
              <div className="fld"><label>Servidor</label>
                <select defaultValue={editingLine.server}>
                  <option>StreamMX Premium</option>
                  <option>Canal4K MX</option>
                  <option>IPTV Guadalajara</option>
                </select>
              </div>
              <div className="fld"><label>Paquete</label>
                <select defaultValue={editingLine.plan}>
                  <option>1 Mes</option><option>3 Meses</option><option>6 Meses</option><option>12 Meses</option><option>Trial 24h</option>
                </select>
              </div>
              <div className="fld"><label>Conexiones máximas</label>
                <select defaultValue={editingLine.maxConn}>
                  <option>1</option><option>2</option><option>3</option><option>4</option><option>5</option>
                </select>
              </div>
              <div className="fld"><label>Notas internas</label><textarea rows={2} placeholder="Opcional" style={{resize:"vertical",minHeight:40}} /></div>
              <div className="flex items-center gap-2 p-2 rounded-lg text-xs" style={{background:"rgba(239,159,39,0.12)",color:"#EF9F27",border:"0.5px solid rgba(239,159,39,0.2)"}}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 16v-4m0-4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z"/></svg>
                Vence el {editingLine.exp}
              </div>
            </div>
            <div className="px-4 py-3 border-t flex justify-end gap-2" style={{borderColor:"var(--border)"}}>
              <button onClick={() => setEditingLine(null)} className="btn btn-ghost btn-sm">Cancelar</button>
              <button className="btn btn-primary btn-sm"><IconEdit size={13} /> Guardar cambios</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
