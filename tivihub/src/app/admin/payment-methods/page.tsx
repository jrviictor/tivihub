"use client"

import { useState } from "react"
import { IconPlus, IconTrash, IconEdit, IconDeviceFloppy, IconX } from "@tabler/icons-react"

type PayMethod = {
  id: number
  tipo: string
  nombre: string
  detalle: string
  pais: string
  activo: boolean
}

const TIPOS = ["Crypto", "PayPal", "Transferencia", "Efectivo", "Binance Pay", "Zelle", "Otro"]

const INITIAL: PayMethod[] = [
  { id: 1, tipo: "Crypto", nombre: "USDT TRC20", detalle: "TRXxxxxxxxxxxxxxxxxxxxxxxxxxx", pais: "Global", activo: true },
  { id: 2, tipo: "PayPal", nombre: "PayPal Admin", detalle: "pagos@tivihub.com", pais: "Global", activo: true },
  { id: 3, tipo: "Transferencia", nombre: "Cuenta BBVA MX", detalle: "CLABE: 012345678901234567", pais: "México", activo: true },
  { id: 4, tipo: "Binance Pay", nombre: "Binance Pay ID", detalle: "ID: 123456789", pais: "Global", activo: true },
  { id: 5, tipo: "Zelle", nombre: "Zelle US", detalle: "pagos@tivihub.com", pais: "USA", activo: false },
]

const TIPO_COLORS: Record<string, string> = {
  Crypto: "#f0b895",
  PayPal: "#95c8f0",
  Transferencia: "#b195f0",
  Efectivo: "#97C459",
  "Binance Pay": "#f0d895",
  Zelle: "#95f0c8",
  Otro: "#aaa",
}

const BLANK: Omit<PayMethod, "id"> = { tipo: "Crypto", nombre: "", detalle: "", pais: "Global", activo: true }

export default function AdminPaymentMethodsPage() {
  const [methods, setMethods] = useState(INITIAL)
  const [editing, setEditing] = useState<PayMethod | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [nextId, setNextId] = useState(6)

  function openNew() {
    setEditing({ ...BLANK, id: nextId })
    setIsNew(true)
  }

  function openEdit(m: PayMethod) {
    setEditing({ ...m })
    setIsNew(false)
  }

  function save() {
    if (!editing) return
    if (isNew) {
      setMethods(prev => [...prev, editing])
      setNextId(n => n + 1)
    } else {
      setMethods(prev => prev.map(m => m.id === editing.id ? editing : m))
    }
    setEditing(null)
  }

  function del(id: number) {
    setMethods(prev => prev.filter(m => m.id !== id))
  }

  function toggle(id: number) {
    setMethods(prev => prev.map(m => m.id === id ? { ...m, activo: !m.activo } : m))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{ letterSpacing: "-0.3px" }}>Métodos de pago</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>
            Métodos que ven los resellers al pagar su plan
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openNew}><IconPlus size={13} /> Nuevo método</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {methods.map(m => (
          <div key={m.id} className="rounded-xl p-3.5" style={{
            background: "var(--bg-card)",
            border: "0.5px solid var(--border)",
            opacity: m.activo ? 1 : 0.5,
          }}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{
                    background: `${TIPO_COLORS[m.tipo] ?? "#aaa"}18`,
                    color: TIPO_COLORS[m.tipo] ?? "#aaa",
                    border: `0.5px solid ${TIPO_COLORS[m.tipo] ?? "#aaa"}40`,
                    fontFamily: "var(--font-mono)",
                  }}>
                  {m.tipo}
                </span>
                {!m.activo && (
                  <span className="text-xs" style={{ color: "var(--fg-dim)" }}>inactivo</span>
                )}
              </div>
              <div className="flex gap-1">
                <button onClick={() => toggle(m.id)} className="btn btn-ghost btn-sm" style={{ fontSize: 10 }}>
                  {m.activo ? "Desactivar" : "Activar"}
                </button>
                <button onClick={() => openEdit(m)} className="btn btn-ghost btn-sm"><IconEdit size={11} /></button>
                <button onClick={() => del(m.id)} className="btn btn-danger btn-sm"><IconTrash size={11} /></button>
              </div>
            </div>
            <div className="text-sm font-semibold mb-1">{m.nombre}</div>
            <div className="text-xs font-mono mb-1" style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{m.detalle}</div>
            <div className="text-xs" style={{ color: "var(--fg-dim)" }}>Disponible en: {m.pais}</div>
          </div>
        ))}
      </div>

      {/* Modal editar / crear */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.75)" }}>
          <div className="rounded-2xl p-5 w-96" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm font-bold">{isNew ? "Nuevo método de pago" : "Editar método"}</div>
              <button onClick={() => setEditing(null)} style={{ color: "var(--fg-dim)" }}><IconX size={14} /></button>
            </div>
            <div className="space-y-3">
              <Field label="Tipo">
                <select value={editing.tipo} onChange={e => setEditing({ ...editing, tipo: e.target.value })}
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)" }}>
                  {TIPOS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Nombre">
                <input value={editing.nombre} onChange={e => setEditing({ ...editing, nombre: e.target.value })}
                  placeholder="ej: USDT TRC20"
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)" }} />
              </Field>
              <Field label="Detalle / Instrucción">
                <textarea value={editing.detalle} onChange={e => setEditing({ ...editing, detalle: e.target.value })}
                  placeholder="Dirección, CLABE, usuario, etc."
                  rows={2}
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none resize-none"
                  style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)", fontFamily: "var(--font-mono)" }} />
              </Field>
              <Field label="País / Región">
                <input value={editing.pais} onChange={e => setEditing({ ...editing, pais: e.target.value })}
                  placeholder="ej: Global, México, USA"
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)" }} />
              </Field>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="btn btn-primary btn-sm flex-1" onClick={save}>
                <IconDeviceFloppy size={12} /> Guardar
              </button>
              <button className="btn btn-ghost btn-sm flex-1" onClick={() => setEditing(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs mb-1 block" style={{ color: "var(--fg-dim)" }}>{label}</label>
      {children}
    </div>
  )
}

