"use client"

import { IconCategory, IconPlus, IconTrash, IconEdit } from "@tabler/icons-react"

const CATS = [
  { name: "Android", color: "#a855f7", subs: 6, icon: "📱" },
  { name: "Roku", color: "#9ca3af", subs: 2, icon: "📺" },
  { name: "Smart TV", color: "#f97316", subs: 4, icon: "🖥️" },
  { name: "XBOX", color: "#22c55e", subs: 0, icon: "🎮" },
  { name: "Apple", color: "#ef4444", subs: 0, icon: "🍎" },
  { name: "PC", color: "#ffffff", subs: 2, icon: "💻" },
]

export default function AdminCategoriesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Categorías de instalación</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Gestiona las categorías de dispositivos para tutoriales</div>
        </div>
        <button className="btn btn-primary btn-sm"><IconPlus size={13} /> Nueva categoría</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {CATS.map(cat => (
          <div key={cat.name} className="rounded-xl p-3.5" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span style={{fontSize:20}}>{cat.icon}</span>
                <span className="text-sm font-semibold">{cat.name}</span>
              </div>
              <span style={{width:10,height:10,borderRadius:"50%",background:cat.color,flexShrink:0}} />
            </div>
            <div className="text-xs mb-3" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>{cat.subs} subcategorías</div>
            <div className="flex gap-1">
              <button className="btn btn-ghost btn-sm"><IconEdit size={11} /> Editar</button>
              <button className="btn btn-danger btn-sm"><IconTrash size={11} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
