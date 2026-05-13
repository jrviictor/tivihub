"use client"

import { useState } from "react"
import { IconServer, IconPlus, IconPlug, IconPlugOff, IconEdit, IconTrash, IconDots } from "@tabler/icons-react"

const MOCK_SERVERS = [
  { id: 1, name: "StreamMX Premium", type: "xtream_masters", host: "streammx.com", port: 8080, color: "#97C459", status: "conectado", lines: 128, credits: 485 },
  { id: 2, name: "Canal4K MX", type: "xui_one", host: "c4k.tv", port: 25461, color: "#4a9ede", status: "conectado", lines: 64, credits: 230 },
  { id: 3, name: "IPTV Guadalajara", type: "xtream_ui", host: "gdl.iptv.com", port: 80, color: "#f09595", status: "desconectado", lines: 0, credits: 0 },
]

const TYPE_LABELS: Record<string, string> = {
  mock: "Mock",
  xtream_masters: "Xtream Masters",
  xui_one: "XUI.ONE",
  xtream_ui: "Xtream UI",
}

export default function ConnectPage() {
  const [showModal, setShowModal] = useState(false)
  const [servers, setServers] = useState(MOCK_SERVERS)
  const [panelType, setPanelType] = useState("xtream_masters")

  const PANEL_CONFIG: Record<string, { label: string; fields: string[]; urlExample: string }> = {
    xtream_masters: {
      label: "Xtream Masters",
      fields: ["dns", "port", "access_code", "api_key"],
      urlExample: "http://{dns}:{port}/{access_code}/reseller/index.php?api_key=KEY&action=",
    },
    xui_one: {
      label: "XUI.ONE",
      fields: ["dns", "port", "access_code", "api_key"],
      urlExample: "http://{dns}:{port}/{access_code}/?api_key=KEY&action=",
    },
    xtream_ui: {
      label: "Xtream UI",
      fields: ["dns", "port", "api_key"],
      urlExample: "http://{dns}:{port}/api.php?api_key=KEY&action=",
    },
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Servidores</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Conecta tus paneles IPTV para gestionar líneas y clientes</div>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-primary btn-sm">
          <IconPlus size={14} /> Agregar servidor
        </button>
      </div>

      {/* Grid de servidores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {servers.map(s => (
          <div key={s.id} className="rounded-xl overflow-hidden transition-all hover:opacity-90"
            style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            {/* Barra de color superior */}
            <div style={{height:3,background:s.color}} />

            <div className="p-3.5">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <div style={{width:8,height:8,borderRadius:"50%",background:s.color,flexShrink:0,
                    boxShadow: s.status === "conectado" ? `0 0 6px ${s.color}` : "none"}} />
                  <span className="text-sm font-semibold truncate">{s.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  {s.status === "conectado"
                    ? <span className="text-xs flex items-center gap-1 px-2 py-0.5 rounded-full" style={{background:"rgba(99,153,34,0.12)",color:"#97C459",border:"0.5px solid rgba(99,153,34,0.2)",fontFamily:"var(--font-mono)"}}>
                        <span style={{width:4,height:4,borderRadius:"50%",background:"#97C459"}} /> Conectado
                      </span>
                    : <span className="text-xs flex items-center gap-1 px-2 py-0.5 rounded-full" style={{background:"rgba(226,75,74,0.12)",color:"#f09595",border:"0.5px solid rgba(226,75,74,0.2)",fontFamily:"var(--font-mono)"}}>
                        <span style={{width:4,height:4,borderRadius:"50%",background:"#f09595"}} /> Desconectado
                      </span>
                  }
                  <button className="p-1 rounded" style={{color:"var(--fg-dim)"}}><IconDots size={14} /></button>
                </div>
              </div>

              {/* Info */}
              <div className="text-xs space-y-1.5 mb-3" style={{color:"var(--fg-muted)"}}>
                <div className="flex justify-between">
                  <span style={{fontFamily:"var(--font-mono)"}}>Tipo</span>
                  <span>{TYPE_LABELS[s.type] || s.type}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{fontFamily:"var(--font-mono)"}}>Host</span>
                  <span>{s.host}:{s.port}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{fontFamily:"var(--font-mono)"}}>Líneas</span>
                  <span style={{fontWeight:600,color:"var(--fg)"}}>{s.lines}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{fontFamily:"var(--font-mono)"}}>Créditos</span>
                  <span style={{fontWeight:600,color:"var(--fg)"}}>{s.credits}</span>
                </div>
              </div>

              {/* Acciones */}
              <div className="flex gap-2 pt-2" style={{borderTop:"0.5px solid var(--border)"}}>
                {s.status === "desconectado" ? (
                  <button className="flex-1 text-xs flex items-center justify-center gap-1 py-1.5 rounded-lg font-semibold transition-all"
                    style={{background:"rgba(99,153,34,0.12)",color:"#97C459",border:"0.5px solid rgba(99,153,34,0.2)"}}>
                    <IconPlug size={12} /> Reconectar
                  </button>
                ) : (
                  <button className="flex-1 text-xs flex items-center justify-center gap-1 py-1.5 rounded-lg font-semibold transition-all"
                    style={{background:"rgba(226,75,74,0.12)",color:"#f09595",border:"0.5px solid rgba(226,75,74,0.2)"}}>
                    <IconPlugOff size={12} /> Desconectar
                  </button>
                )}
                <button className="px-2 py-1.5 rounded-lg" style={{color:"var(--fg-muted)",border:"0.5px solid var(--border-med)"}}>
                  <IconEdit size={12} />
                </button>
                <button className="px-2 py-1.5 rounded-lg" style={{color:"var(--red)",border:"0.5px solid rgba(226,75,74,0.3)"}}>
                  <IconTrash size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal agregar servidor */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}>
          <div className="w-full max-w-md rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="px-4 py-3 border-b flex items-center justify-between" style={{borderColor:"var(--border)"}}>
              <h3 className="text-sm font-semibold flex items-center gap-2"><IconPlus size={14} />Agregar servidor</h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded" style={{color:"var(--fg-muted)"}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div className="fld"><label>Nombre del servidor</label><input placeholder="Ej: StreamMX Premium" /></div>
              <div className="fld"><label>Tipo de panel</label>
                <select value={panelType} onChange={e => setPanelType(e.target.value)}>
                  <option value="mock">Mock (desarrollo)</option>
                  <option value="xtream_masters">Xtream Masters</option>
                  <option value="xui_one">XUI.ONE</option>
                  <option value="xtream_ui">Xtream UI</option>
                </select>
              </div>

              {panelType !== "mock" && (
                <>
                  <div className="fld"><label>Server DNS</label><input placeholder="midominio.com" /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="fld"><label>Puerto</label><input type="number" placeholder={panelType === "xui_one" ? "8000" : "8080"} /></div>
                    {panelType !== "xtream_ui" && (
                      <div className="fld"><label>Access Code</label><input placeholder="código único del panel" /></div>
                    )}
                  </div>
                  <div className="fld"><label>API Key</label><input type="password" placeholder="••••••••" /></div>

                  <div className="text-xs p-2.5 rounded-lg" style={{background:"var(--bg)",color:"var(--fg-dim)",fontFamily:"var(--font-mono)",border:"0.5px solid var(--border)",lineHeight:1.6,wordBreak:"break-all"}}>
                    {panelType === "xtream_masters" && "http://{dns}:{port}/{access}/reseller/index.php?api_key=KEY&action="}
                    {panelType === "xui_one" && "http://{dns}:{port}/{access}/?api_key=KEY&action="}
                    {panelType === "xtream_ui" && "http://{dns}:{port}/api.php?api_key=KEY&action="}
                  </div>
                </>
              )}

              <div className="fld"><label>Color identificador</label>
                <div className="flex gap-2">
                  {["#a855f7","#9ca3af","#f97316","#22c55e","#ef4444","#3b82f6","#97C459","#ffb400"].map(c => (
                    <button key={c} style={{width:22,height:22,borderRadius:"50%",background:c,border:"2px solid transparent",cursor:"pointer"}} />
                  ))}
                </div>
              </div>
            </div>
            <div className="px-4 py-3 border-t flex justify-end gap-2" style={{borderColor:"var(--border)"}}>
              <button onClick={() => setShowModal(false)} className="btn btn-ghost btn-sm">Cancelar</button>
              <button className="btn btn-primary btn-sm"><IconPlug size={13} /> Verificar y conectar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
