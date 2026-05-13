"use client"

import { useState } from "react"
import { IconInfoCircle, IconCurrencyDollar, IconCreditCard, IconDeviceFloppy, IconSend, IconX } from "@tabler/icons-react"

const SERVER_INFO = {
  name: "StreamMX Premium",
  logo: null,
  desc: "Servidor IPTV con más de 15,000 canales en HD y 4K, VOD actualizado semanalmente. Soporte 24/7.",
  stats: { canales: 15230, peliculas: 8500, series: 1200 },
}

const COPY_DATA: Record<string, string> = {
  "PayPal": "pagar@streammx.com",
  "Binance": "123456789",
  "Transferencia bancaria": "012345678910111213",
}

const CATEGORIES_DATA: Record<string, { name: string; color: string; icon: string; subs: { id: string; name: string }[] }> = {
  android: { name: "Android", color: "#a855f7", icon: "📱", subs: [
    { id: "android_tv", name: "Android TV" }, { id: "google_tv", name: "Google TV" },
    { id: "tv_box", name: "TV BOX" }, { id: "firestick", name: "Amazon Firestick" },
    { id: "mi_box", name: "Mi Box / Mi Stick" }, { id: "celular", name: "Celular / Tablet" },
  ]},
  roku: { name: "Roku", color: "#9ca3af", icon: "📺", subs: [
    { id: "roku_tv", name: "Roku TV" }, { id: "roku_express", name: "Roku Express" },
  ]},
  smarttv: { name: "Smart TV", color: "#f97316", icon: "🖥️", subs: [
    { id: "webos", name: "webOS (LG)" }, { id: "tizen", name: "Tizen (Samsung)" },
    { id: "vidaa", name: "Vidaa (Hisense)" }, { id: "otros_tv", name: "Otros" },
  ]},
  xbox: { name: "XBOX", color: "#22c55e", icon: "🎮", subs: [] },
  apple: { name: "Apple", color: "#ef4444", icon: "🍎", subs: [] },
  pc: { name: "PC", color: "#ffffff", icon: "💻", subs: [
    { id: "windows", name: "Windows" }, { id: "macos", name: "Mac OS" },
  ]},
}

const PLANS = [
  { name: "1 Mes", price: "$10 USD", conn: "1 conexión" },
  { name: "3 Meses", price: "$25 USD", conn: "1 conexión" },
  { name: "6 Meses", price: "$45 USD", conn: "2 conexiones" },
  { name: "12 Meses", price: "$75 USD", conn: "3 conexiones" },
]

type ModalType = "info" | "prices" | "payment" | "installation" | null

const INITIAL_MSGS = [
  { role: "agent", text: "¡Hola! Soy el asistente virtual de StreamMX Premium. ¿En qué puedo ayudarte hoy?" },
]

export default function ChatPage() {
  const [modal, setModal] = useState<ModalType>(null)
  const [msgs, setMsgs] = useState(INITIAL_MSGS)
  const [input, setInput] = useState("")
  const [instStep, setInstStep] = useState<"categories" | "subs" | "tutorial">("categories")
  const [instCat, setInstCat] = useState<string | null>(null)
  const [instSub, setInstSub] = useState<string | null>(null)
  const [priceTab, setPriceTab] = useState<"plans" | "credits">("plans")

  function sendMsg() {
    if (!input.trim()) return
    setMsgs(prev => [...prev, { role: "client", text: input }])
    setInput("")
    setTimeout(() => {
      setMsgs(prev => [...prev, { role: "agent", text: "Gracias por tu mensaje. Un asesor te atenderá en breve." }])
    }, 1000)
  }

  function closeModal() { setModal(null) }

  const Modal = ({ children, title }: { children: React.ReactNode; title: string }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}
      onClick={closeModal}>
      <div className="w-full max-w-md rounded-xl overflow-hidden animate-modal"
        style={{background:"var(--bg-card)",border:"0.5px solid var(--border)",transform:"translateY(0) scale(1)"}}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-3 border-b" style={{borderColor:"var(--border)"}}>
          <h3 className="text-sm font-semibold">{title}</h3>
          <button onClick={closeModal} className="p-1 rounded" style={{color:"var(--fg-muted)"}}><IconX size={16} /></button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen" style={{background:"var(--bg)"}}>
      {/* ─── Sidebar (56px) — siempre visible ─── */}
      <div className="chat-sidebar" style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"12px 0",gap:12,width:56,flexShrink:0,background:"var(--sidebar-bg)",borderRight:"0.5px solid var(--border)"}}>
        {/* Logo */}
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold mb-2" style={{background:"rgba(255,180,0,0.12)",color:"#ffb400"}}>SX</div>
        {/* Botones */}
        <SidebarBtn icon={<IconInfoCircle size={18} />} label="Info" color="rgba(255,180,0,0.2)" active={modal==="info"} onClick={() => setModal("info")} />
        <SidebarBtn icon={<IconCurrencyDollar size={18} />} label="Precios" color="rgba(24,95,165,0.25)" active={modal==="prices"} onClick={() => { setPriceTab("plans"); setModal("prices") }} />
        <SidebarBtn icon={<IconCreditCard size={18} />} label="Pago" color="rgba(99,153,34,0.22)" active={modal==="payment"} onClick={() => setModal("payment")} />
        <SidebarBtn icon={<IconDeviceFloppy size={18} />} label="Instalación" color="rgba(168,85,247,0.22)" active={modal==="installation"} onClick={() => { setInstStep("categories"); setInstCat(null); setInstSub(null); setModal("installation") }} />
        <div className="mt-auto" />
        <span className="text-xs" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",writingMode:"vertical-lr",fontSize:8,opacity:0.5}}>#ID-4521</span>
      </div>

      {/* ─── Chat Area ─── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Mensajes */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{scrollbarWidth:"none"}}>
          {msgs.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === "client" ? "justify-end" : ""}`}>
              <div className={`max-w-xs lg:max-w-md rounded-xl px-3.5 py-2.5 text-sm ${
                msg.role === "client"
                  ? "" : ""
              }`} style={{
                background: msg.role === "client" ? "rgba(255,180,0,0.12)" : "var(--bg-card)",
                color: "var(--fg)",
                border: "0.5px solid var(--border)",
              }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 border-t" style={{borderColor:"var(--border)",background:"var(--bg-card)"}}>
          <div className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMsg()}
              placeholder="Escribe tu mensaje..."
              style={{flex:1,padding:"10px 14px",fontSize:13,background:"var(--bg)",border:"0.5px solid var(--border)",borderRadius:10,color:"var(--fg)",outline:"none"}}
              onFocus={e => (e.target.style.borderColor = "rgba(255,180,0,0.35)")}
              onBlur={e => (e.target.style.borderColor = "var(--border)")} />
            <button onClick={sendMsg}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-opacity"
              style={{background:"#ffb400",color:"#000"}}>
              <IconSend size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ─── Modales ─── */}
      {modal === "info" && (
        <Modal title="Información del servicio">
          <div className="flex flex-col items-center mb-4">
            <div className="w-20 h-14 rounded-lg flex items-center justify-center mb-2" style={{background:"rgba(255,180,0,0.08)",border:"0.5px solid var(--border)"}}>
              <span className="text-lg font-bold" style={{color:"#ffb400"}}>SX</span>
            </div>
            <h3 className="text-base font-bold">{SERVER_INFO.name}</h3>
            <p className="text-xs mt-1 text-center" style={{color:"var(--fg-muted)"}}>{SERVER_INFO.desc}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {Object.entries(SERVER_INFO.stats).map(([k, v]) => (
              <div key={k} className="rounded-lg p-2" style={{background:"var(--bg)",border:"0.5px solid var(--border)"}}>
                <div className="text-sm font-bold" style={{fontFamily:"var(--font-mono)"}}>{v.toLocaleString()}</div>
                <div className="text-xs" style={{color:"var(--fg-dim)"}}>{k === "canales" ? "Canales" : k === "peliculas" ? "Películas" : "Series"}</div>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {modal === "prices" && (
        <Modal title="Planes y créditos">
          <div className="flex gap-1 mb-3 p-0.5 rounded-lg" style={{background:"var(--bg)"}}>
            <button onClick={() => setPriceTab("plans")}
              className="flex-1 py-1.5 rounded text-xs font-semibold transition-all"
              style={{background: priceTab==="plans" ? "#ffb400" : "transparent", color: priceTab==="plans" ? "#000" : "var(--fg-dim)"}}>Planes</button>
            <button onClick={() => setPriceTab("credits")}
              className="flex-1 py-1.5 rounded text-xs font-semibold transition-all"
              style={{background: priceTab==="credits" ? "#185FA5" : "transparent", color: priceTab==="credits" ? "#fff" : "var(--fg-dim)"}}>Créditos</button>
          </div>
          {priceTab === "plans" && (
            <div className="space-y-2">
              {PLANS.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg" style={{background:"var(--bg)",border:"0.5px solid var(--border)"}}>
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="text-xs" style={{color:"var(--fg-dim)"}}>{p.conn}</div>
                  </div>
                  <span className="text-sm font-bold" style={{color:"#ffb400"}}>{p.price}</span>
                </div>
              ))}
            </div>
          )}
          {priceTab === "credits" && (
            <div className="space-y-2">
              {[
                { name: "Básico", creds: 50, price: "$20 USD" },
                { name: "Estándar", creds: 100, price: "$35 USD" },
                { name: "Premium", creds: 200, price: "$60 USD" },
              ].map((p, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg" style={{background:"var(--bg)",border:"0.5px solid var(--border)"}}>
                  <div>
                    <div className="text-sm font-semibold">{p.name}</div>
                    <div className="text-xs" style={{color:"var(--fg-dim)"}}>{p.creds} créditos</div>
                  </div>
                  <span className="text-sm font-bold" style={{color:"#185FA5"}}>{p.price}</span>
                </div>
              ))}
              <div className="text-xs p-2 rounded-lg" style={{background:"rgba(24,95,165,0.08)",color:"var(--fg-dim)"}}>
                Precio por crédito unitario: $0.50 USD · Los créditos se usan para activar líneas y renovaciones.
              </div>
            </div>
          )}
        </Modal>
      )}

      {modal === "payment" && (
        <Modal title="Formas de pago">
          <div className="space-y-2">
            {[
              { method: "PayPal", detail: "pagar@streammx.com", note: "Enviar comprobante por este chat" },
              { method: "Binance", detail: "ID: 123456789", note: "Transferencia USDT (BEP20)" },
              { method: "Transferencia bancaria", detail: "CLABE: 0123 4567 8910 1112 13", note: "BBVA México" },
            ].map((p, i) => (
              <div key={i} className="p-3 rounded-lg" style={{background:"var(--bg)",border:"0.5px solid var(--border)"}}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold">{p.method}</span>
                  <CopyBtn text={COPY_DATA[p.method]} />
                </div>
                <div className="text-xs" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{p.detail}</div>
                <div className="text-xs mt-1" style={{color:"var(--fg-dim)"}}>{p.note}</div>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {modal === "installation" && (
        <Modal title={instStep === "categories" ? "Métodos de instalación" : instStep === "subs" ? CATEGORIES_DATA[instCat!]?.name : "Tutorial"}>
          {instStep === "categories" && (
            <>
              <p className="text-xs mb-3" style={{color:"var(--fg-muted)"}}>Selecciona tu dispositivo</p>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(CATEGORIES_DATA).map(([id, cat]) => (
                  <button key={id} onClick={() => {
                    setInstCat(id)
                    if (cat.subs.length === 0) { setInstSub(id); setInstStep("tutorial") }
                    else setInstStep("subs")
                  }}
                    className="flex items-center gap-2 p-3 rounded-lg transition-all hover:opacity-80"
                    style={{background:"var(--bg)",border:"0.5px solid var(--border)"}}>
                    <span style={{fontSize:20}}>{cat.icon}</span>
                    <div className="text-left">
                      <div className="text-sm font-medium">{cat.name}</div>
                      <div className="text-xs" style={{color:"var(--fg-dim)"}}>{cat.subs.length ? `${cat.subs.length} dispositivos` : "Ver tutorial"}</div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
          {instStep === "subs" && instCat && (
            <>
              <div className="flex items-center gap-2 mb-3">
                <button onClick={() => setInstStep("categories")} className="text-xs px-2 py-1 rounded" style={{color:"var(--fg-muted)",border:"0.5px solid var(--border)"}}>← Volver</button>
                <span className="text-xs" style={{color:"var(--fg-dim)"}}>{CATEGORIES_DATA[instCat]?.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES_DATA[instCat]?.subs.map(sub => (
                  <button key={sub.id} onClick={() => { setInstSub(sub.id); setInstStep("tutorial") }}
                    className="p-3 rounded-lg text-left transition-all hover:opacity-80"
                    style={{background:"var(--bg)",border:"0.5px solid var(--border)"}}>
                    <div className="text-sm font-medium">{sub.name}</div>
                    <div className="text-xs mt-1" style={{color:"var(--fg-dim)"}}>Ver tutorial</div>
                  </button>
                ))}
              </div>
            </>
          )}
          {instStep === "tutorial" && (
            <>
              <div className="flex items-center gap-2 mb-3">
                <button onClick={() => setInstStep(instCat && CATEGORIES_DATA[instCat]?.subs.length ? "subs" : "categories")} className="text-xs px-2 py-1 rounded" style={{color:"var(--fg-muted)",border:"0.5px solid var(--border)"}}>← Volver</button>
                <span className="text-xs" style={{color:"var(--fg-dim)"}}>{instCat ? CATEGORIES_DATA[instCat]?.name : ""} / {instSub && instCat ? CATEGORIES_DATA[instCat]?.subs.find(s => s.id === instSub)?.name || CATEGORIES_DATA[instCat]?.name : ""}</span>
              </div>
              <div className="rounded-lg p-4 text-sm" style={{background:"var(--bg)",border:"0.5px solid var(--border)",lineHeight:1.8}}>
                <p className="mb-2 font-semibold">Tutorial de instalación</p>
                <p style={{color:"var(--fg-muted)"}}>1. Abre la app en tu dispositivo.<br />2. Ve a configuración y selecciona "Nueva lista".<br />3. Ingresa tu usuario y contraseña.<br />4. ¡Listo! Disfruta del servicio.</p>
              </div>
              <button onClick={() => setInstStep("categories")} className="w-full mt-3 py-2 rounded-lg text-sm font-semibold" style={{color:"var(--fg-muted)",border:"0.5px dashed var(--border)",background:"transparent"}}>
                ¿No funcionó? Ver otro método
              </button>
            </>
          )}
        </Modal>
      )}
    </div>
  )
}

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button onClick={() => {
      const ta = document.createElement("textarea")
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }}
      className="text-xs px-2 py-0.5 rounded font-semibold transition-all"
      style={{color: copied ? "#97C459" : "#ffb400", border: copied ? "0.5px solid rgba(99,153,34,0.3)" : "0.5px solid rgba(255,180,0,0.25)"}}>
      {copied ? "✓ Copiado" : "Copiar"}
    </button>
  )
}

function SidebarBtn({ icon, label, color, active, onClick }: { icon: React.ReactNode; label: string; color: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className="sidebar-btn relative w-9 h-9 rounded-xl flex items-center justify-center transition-all group"
      style={{
        background: active ? `${color}` : "transparent",
        color: active ? "#fff" : "var(--fg-muted)",
        boxShadow: active ? `0 0 12px ${color}` : "none",
      }}>
      {icon}
      <span className="absolute left-full ml-2 px-2 py-0.5 rounded text-xs whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
        style={{background:"var(--bg-card)",border:"0.5px solid var(--border)",color:"var(--fg)",zIndex:10}}>
        {label}
      </span>
    </button>
  )
}
