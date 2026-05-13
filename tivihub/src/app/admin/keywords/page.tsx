"use client"

import { useState } from "react"
import { IconPlus, IconTrash, IconSearch, IconFilter } from "@tabler/icons-react"

const CATEGORIAS = ["insultos_es", "insultos_en", "insultos_pt", "off_topic", "spam"]

const INITIAL: { id: number; categoria: string; keyword: string; activo: boolean }[] = [
  { id: 1, categoria: "insultos_es", keyword: "idiota", activo: true },
  { id: 2, categoria: "insultos_es", keyword: "imbécil", activo: true },
  { id: 3, categoria: "insultos_es", keyword: "estúpido", activo: true },
  { id: 4, categoria: "insultos_es", keyword: "pendejo", activo: true },
  { id: 5, categoria: "insultos_es", keyword: "cabrón", activo: true },
  { id: 6, categoria: "insultos_es", keyword: "mentiroso", activo: true },
  { id: 7, categoria: "insultos_es", keyword: "fraude", activo: true },
  { id: 8, categoria: "insultos_es", keyword: "estafa", activo: true },
  { id: 9, categoria: "insultos_es", keyword: "ladrón", activo: true },
  { id: 10, categoria: "insultos_es", keyword: "inútil", activo: true },
  { id: 11, categoria: "insultos_es", keyword: "basura", activo: true },
  { id: 12, categoria: "insultos_es", keyword: "mierda", activo: true },
  { id: 13, categoria: "insultos_en", keyword: "idiot", activo: true },
  { id: 14, categoria: "insultos_en", keyword: "stupid", activo: true },
  { id: 15, categoria: "insultos_en", keyword: "scam", activo: true },
  { id: 16, categoria: "insultos_en", keyword: "fraud", activo: true },
  { id: 17, categoria: "insultos_en", keyword: "liar", activo: true },
  { id: 18, categoria: "insultos_en", keyword: "useless", activo: true },
  { id: 19, categoria: "insultos_pt", keyword: "idiota", activo: true },
  { id: 20, categoria: "insultos_pt", keyword: "estúpido", activo: true },
  { id: 21, categoria: "insultos_pt", keyword: "mentiroso", activo: true },
  { id: 22, categoria: "insultos_pt", keyword: "golpe", activo: true },
  { id: 23, categoria: "insultos_pt", keyword: "ladrão", activo: true },
  { id: 24, categoria: "insultos_pt", keyword: "inútil", activo: true },
]

const CAT_COLORS: Record<string, string> = {
  insultos_es: "#f09595",
  insultos_en: "#f0b895",
  insultos_pt: "#f0d895",
  off_topic: "#95c8f0",
  spam: "#b195f0",
}

export default function AdminKeywordsPage() {
  const [keywords, setKeywords] = useState(INITIAL)
  const [search, setSearch] = useState("")
  const [catFilter, setCatFilter] = useState("todas")
  const [newKeyword, setNewKeyword] = useState("")
  const [newCat, setNewCat] = useState("insultos_es")
  const [addOpen, setAddOpen] = useState(false)
  const [nextId, setNextId] = useState(25)

  const filtered = keywords.filter(k => {
    const matchSearch = k.keyword.toLowerCase().includes(search.toLowerCase())
    const matchCat = catFilter === "todas" || k.categoria === catFilter
    return matchSearch && matchCat
  })

  function addKeyword() {
    if (!newKeyword.trim()) return
    setKeywords(prev => [...prev, { id: nextId, categoria: newCat, keyword: newKeyword.trim().toLowerCase(), activo: true }])
    setNextId(n => n + 1)
    setNewKeyword("")
    setAddOpen(false)
  }

  function deleteKeyword(id: number) {
    setKeywords(prev => prev.filter(k => k.id !== id))
  }

  function toggleKeyword(id: number) {
    setKeywords(prev => prev.map(k => k.id === id ? { ...k, activo: !k.activo } : k))
  }

  const totalActivos = keywords.filter(k => k.activo).length

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{ letterSpacing: "-0.3px" }}>Keywords de Spam</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>
            {totalActivos} keywords activas · pre-filtro de IA en chat público
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setAddOpen(true)}>
          <IconPlus size={13} /> Nueva keyword
        </button>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          <IconSearch size={13} style={{ color: "var(--fg-dim)" }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar keyword..."
            className="outline-none text-xs bg-transparent"
            style={{ color: "var(--fg)", width: 140 }}
          />
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
          <IconFilter size={13} style={{ color: "var(--fg-dim)" }} />
          <select
            value={catFilter}
            onChange={e => setCatFilter(e.target.value)}
            className="outline-none text-xs bg-transparent"
            style={{ color: "var(--fg)" }}
          >
            <option value="todas">Todas</option>
            {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Grid por categoría */}
      <div className="space-y-4">
        {CATEGORIAS.map(cat => {
          const items = filtered.filter(k => k.categoria === cat)
          if (catFilter !== "todas" && catFilter !== cat) return null
          return (
            <div key={cat} className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
              <div className="px-4 py-2.5 border-b flex items-center gap-2" style={{ borderColor: "var(--border)" }}>
                <span className="w-2 h-2 rounded-full" style={{ background: CAT_COLORS[cat] ?? "#888" }} />
                <span className="text-xs font-semibold" style={{ fontFamily: "var(--font-mono)", color: CAT_COLORS[cat] ?? "var(--fg)" }}>{cat}</span>
                <span className="text-xs ml-auto" style={{ color: "var(--fg-dim)" }}>{items.length} keywords</span>
              </div>
              <div className="p-3 flex flex-wrap gap-2">
                {items.length === 0 && (
                  <span className="text-xs" style={{ color: "var(--fg-dim)" }}>Sin keywords en esta categoría</span>
                )}
                {items.map(kw => (
                  <div key={kw.id} className="flex items-center gap-1 px-2 py-1 rounded-full text-xs"
                    style={{
                      background: kw.activo ? "rgba(255,180,0,0.08)" : "rgba(120,120,120,0.08)",
                      border: `0.5px solid ${kw.activo ? "rgba(255,180,0,0.25)" : "rgba(120,120,120,0.2)"}`,
                      color: kw.activo ? "var(--fg)" : "var(--fg-dim)",
                      opacity: kw.activo ? 1 : 0.5,
                      fontFamily: "var(--font-mono)",
                    }}>
                    <button onClick={() => toggleKeyword(kw.id)} title={kw.activo ? "Desactivar" : "Activar"}
                      style={{ fontSize: 10, cursor: "pointer", color: kw.activo ? "#ffb400" : "var(--fg-dim)" }}>
                      {kw.activo ? "●" : "○"}
                    </button>
                    {kw.keyword}
                    <button onClick={() => deleteKeyword(kw.id)} style={{ marginLeft: 2, cursor: "pointer", color: "var(--fg-dim)" }}>
                      <IconTrash size={10} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Modal agregar */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.7)" }}>
          <div className="rounded-2xl p-5 w-80" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
            <div className="text-sm font-bold mb-4">Nueva keyword de spam</div>
            <div className="space-y-3">
              <div>
                <label className="text-xs mb-1 block" style={{ color: "var(--fg-dim)" }}>Categoría</label>
                <select value={newCat} onChange={e => setNewCat(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)" }}>
                  {CATEGORIAS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs mb-1 block" style={{ color: "var(--fg-dim)" }}>Keyword</label>
                <input
                  value={newKeyword}
                  onChange={e => setNewKeyword(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addKeyword()}
                  placeholder="ej: spam_word"
                  className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                  style={{ background: "var(--bg)", border: "0.5px solid var(--border)", color: "var(--fg)", fontFamily: "var(--font-mono)" }}
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="btn btn-primary btn-sm flex-1" onClick={addKeyword}>Agregar</button>
              <button className="btn btn-ghost btn-sm flex-1" onClick={() => setAddOpen(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

