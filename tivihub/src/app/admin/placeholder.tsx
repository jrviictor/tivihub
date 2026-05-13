"use client"

export default function Placeholder({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex items-center justify-center" style={{minHeight:"60vh"}}>
      <div className="text-center">
        <div className="text-xl font-bold mb-2" style={{color:"var(--fg-dim)"}}>{title}</div>
        <p className="text-sm" style={{color:"var(--fg-dim)"}}>{desc}</p>
      </div>
    </div>
  )
}
