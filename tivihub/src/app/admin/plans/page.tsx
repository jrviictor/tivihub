"use client"

import { useState, useEffect } from "react"
import { IconPlus, IconTrash, IconDeviceFloppy, IconChevronDown, IconChevronUp, IconWorld } from "@tabler/icons-react"
import { LandingPlan, LangCode, Currency, getPlans, savePlans, DEFAULT_PLANS } from "@/lib/plans"

const CURRENCIES: Currency[] = ['USD', 'MXN', 'EUR', 'BRL']
const LANGS: { code: LangCode; label: string }[] = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' },
]

export default function AdminPlansPage() {
  const [plans, setPlans] = useState<LandingPlan[]>(DEFAULT_PLANS)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editLang, setEditLang] = useState<LangCode>('es')
  const [saved, setSaved] = useState(false)

  useEffect(() => { setPlans(getPlans()) }, [])

  function update(id: string, key: keyof LandingPlan, val: unknown) {
    setPlans(ps => ps.map(p => p.id === id ? { ...p, [key]: val } : p))
  }
  function updateML(id: string, key: 'desc' | 'btn' | 'badge', lang: LangCode, val: string) {
    setPlans(ps => ps.map(p => p.id === id ? { ...p, [key]: { ...p[key], [lang]: val } } : p))
  }
  function updateFeat(id: string, fi: number, key: string, val: unknown) {
    setPlans(ps => ps.map(p => {
      if (p.id !== id) return p
      return { ...p, features: p.features.map((f, i) => i === fi ? { ...f, [key]: val } : f) }
    }))
  }
  function updateFeatML(id: string, fi: number, lang: LangCode, val: string) {
    setPlans(ps => ps.map(p => {
      if (p.id !== id) return p
      return { ...p, features: p.features.map((f, i) => i === fi ? { ...f, t: { ...f.t, [lang]: val } } : f) }
    }))
  }
  function addFeat(id: string) {
    setPlans(ps => ps.map(p => p.id !== id ? p : {
      ...p, features: [...p.features, { t: { es: 'Nueva característica', en: 'New feature', pt: 'Novo recurso' }, ok: true, tag: '', tagStyle: '' as const }]
    }))
  }
  function removeFeat(id: string, fi: number) {
    setPlans(ps => ps.map(p => p.id !== id ? p : { ...p, features: p.features.filter((_, i) => i !== fi) }))
  }
  function addPlan() {
    const np: LandingPlan = {
      id: 'plan_' + Date.now(), name: 'NUEVO',
      monthlyPrice: 0, annualPrice: 0, currency: 'USD', langVisibility: ['es', 'en', 'pt'],
      icon: 'bi-star', iconCls: 'free', badge: { es: '', en: '', pt: '' }, badgeCls: '',
      desc: { es: 'Descripción', en: 'Description', pt: 'Descrição' },
      btn: { es: 'Comenzar', en: 'Get started', pt: 'Começar' },
      btnCls: 'pb-free', features: [],
      lines: 10, servers: 1, chatAI: false, telegram: false, apiAuto: false,
    }
    setPlans(ps => [...ps, np])
    setExpandedId(np.id)
  }
  function handleSave() {
    savePlans(plans)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{ letterSpacing: "-0.3px" }}>Planes de suscripción</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>
            Vinculados al landing — los cambios guardados se reflejan en /landing
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex gap-1 items-center px-2 py-1 rounded-lg" style={{ background: "var(--bg)", border: "0.5px solid var(--border)" }}>
            <IconWorld size={12} style={{ color: "var(--fg-muted)" }} />
            {LANGS.map(l => (
              <button key={l.code} onClick={() => setEditLang(l.code)}
                className="text-xs px-2 py-0.5 rounded font-mono font-semibold"
                style={{ background: editLang === l.code ? "var(--accent)" : "transparent", color: editLang === l.code ? "#000" : "var(--fg-muted)", border: "none", cursor: "pointer" }}>
                {l.code.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={addPlan}><IconPlus size={13} /> Nuevo plan</button>
          <button className="btn btn-sm" onClick={handleSave}
            style={{ background: saved ? "rgba(99,153,34,0.15)" : "var(--accent)", color: saved ? "#97C459" : "#000", border: saved ? "0.5px solid rgba(99,153,34,0.3)" : "none" }}>
            <IconDeviceFloppy size={13} /> {saved ? "¡Guardado!" : "Guardar y publicar"}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {plans.map(plan => {
          const open = expandedId === plan.id
          return (
            <div key={plan.id} className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)" }}>
              <div className="px-4 py-3 flex items-center justify-between cursor-pointer select-none"
                style={{ borderBottom: open ? "0.5px solid var(--border)" : "none" }}
                onClick={() => setExpandedId(open ? null : plan.id)}>
                <div className="flex items-center gap-3">
                  <i className={plan.icon + " text-sm"} style={{ color: plan.iconCls === 'gold' ? "var(--accent)" : plan.iconCls === 'green' ? "#97C459" : "var(--fg-muted)" }} />
                  <span className="text-sm font-bold">{plan.name}</span>
                  <span className="text-xs font-mono" style={{ color: "var(--fg-muted)" }}>{plan.currency} {plan.monthlyPrice}/mo</span>
                  {plan.langVisibility.map(l => (
                    <span key={l} className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ background: "rgba(255,180,0,.1)", color: "var(--accent)", border: "0.5px solid rgba(255,180,0,.2)" }}>{l.toUpperCase()}</span>
                  ))}
                </div>
                <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                  <button className="btn btn-danger btn-sm" onClick={() => { if (plans.length > 1) setPlans(ps => ps.filter(p => p.id !== plan.id)) }}><IconTrash size={12} /></button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setExpandedId(open ? null : plan.id)}>
                    {open ? <IconChevronUp size={14} /> : <IconChevronDown size={14} />}
                  </button>
                </div>
              </div>

              {open && (
                <div className="p-4 space-y-5">
                  {/* General */}
                  <Section label="General">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <F label="Nombre"><input className="fi" value={plan.name} onChange={e => update(plan.id, 'name', e.target.value)} /></F>
                      <F label="ID único"><input className="fi" value={plan.id} onChange={e => update(plan.id, 'id', e.target.value)} style={{ fontFamily: "var(--font-mono)", fontSize: 11 }} /></F>
                      <F label="Moneda">
                        <select className="fi" value={plan.currency} onChange={e => update(plan.id, 'currency', e.target.value as Currency)}>
                          {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </F>
                      <F label="Estilo botón">
                        <select className="fi" value={plan.btnCls} onChange={e => update(plan.id, 'btnCls', e.target.value)}>
                          <option value="pb-free">Gris (free)</option>
                          <option value="pb-pro">Dorado pro</option>
                          <option value="pb-biz">Dorado biz</option>
                          <option value="pb-ent">Verde enterprise</option>
                        </select>
                      </F>
                    </div>
                  </Section>

                  {/* Precios */}
                  <Section label="Precios">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <F label={`Mensual (${plan.currency})`}><input type="number" className="fi" value={plan.monthlyPrice} onChange={e => update(plan.id, 'monthlyPrice', parseFloat(e.target.value) || 0)} style={{ fontFamily: "var(--font-mono)" }} /></F>
                      <F label={`Anual (${plan.currency})`}><input type="number" className="fi" value={plan.annualPrice} onChange={e => update(plan.id, 'annualPrice', parseFloat(e.target.value) || 0)} style={{ fontFamily: "var(--font-mono)" }} /></F>
                    </div>
                  </Section>

                  {/* Visibilidad por idioma */}
                  <Section label="Visibilidad por idioma">
                    <div className="flex gap-2 flex-wrap">
                      {LANGS.map(l => {
                        const active = plan.langVisibility.includes(l.code)
                        return (
                          <button key={l.code} onClick={() => {
                            const next = active ? plan.langVisibility.filter(x => x !== l.code) : [...plan.langVisibility, l.code]
                            if (next.length > 0) update(plan.id, 'langVisibility', next)
                          }}
                            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold"
                            style={{ background: active ? "rgba(255,180,0,.12)" : "var(--bg)", color: active ? "var(--accent)" : "var(--fg-muted)", border: `0.5px solid ${active ? "rgba(255,180,0,.3)" : "var(--border)"}`, cursor: "pointer" }}>
                            <IconWorld size={11} /> {l.label}
                          </button>
                        )
                      })}
                    </div>
                    <div className="text-xs mt-1" style={{ color: "var(--fg-muted)", fontFamily: "var(--font-mono)" }}>
                      Este plan aparece en el landing solo en los idiomas marcados
                    </div>
                  </Section>

                  {/* Textos por idioma */}
                  <Section label={`Textos — editando ${editLang.toUpperCase()}`} langPicker={editLang} onLangChange={setEditLang}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <F label={`Descripción (${editLang})`}>
                        <textarea className="fi" rows={2} value={plan.desc[editLang]} onChange={e => updateML(plan.id, 'desc', editLang, e.target.value)} style={{ resize: "vertical" }} />
                      </F>
                      <div className="grid grid-cols-2 gap-3">
                        <F label={`Botón (${editLang})`}><input className="fi" value={plan.btn[editLang]} onChange={e => updateML(plan.id, 'btn', editLang, e.target.value)} /></F>
                        <F label={`Badge (${editLang})`}><input className="fi" value={plan.badge[editLang]} onChange={e => updateML(plan.id, 'badge', editLang, e.target.value)} placeholder="ej: Más popular" /></F>
                      </div>
                    </div>
                  </Section>

                  {/* Límites */}
                  <Section label="Límites funcionales">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      <F label="Líneas (999=∞)"><input type="number" className="fi" value={plan.lines} onChange={e => update(plan.id, 'lines', parseInt(e.target.value) || 0)} style={{ fontFamily: "var(--font-mono)" }} /></F>
                      <F label="Servidores (999=∞)"><input type="number" className="fi" value={plan.servers} onChange={e => update(plan.id, 'servers', parseInt(e.target.value) || 0)} style={{ fontFamily: "var(--font-mono)" }} /></F>
                      {([['chatAI', 'Chat IA'], ['telegram', 'Telegram'], ['apiAuto', 'API auto']] as const).map(([k, lbl]) => (
                        <F key={k} label={lbl}>
                          <button onClick={() => update(plan.id, k, !plan[k])}
                            className="text-xs px-2 py-1.5 rounded-lg font-semibold w-full"
                            style={{ background: plan[k] ? "rgba(99,153,34,0.12)" : "rgba(226,75,74,0.1)", color: plan[k] ? "#97C459" : "#f09595", border: `0.5px solid ${plan[k] ? "rgba(99,153,34,0.25)" : "rgba(226,75,74,0.2)"}`, cursor: "pointer" }}>
                            {plan[k] ? "✓" : "✗"} {lbl}
                          </button>
                        </F>
                      ))}
                    </div>
                  </Section>

                  {/* Características */}
                  <Section label={`Características — ${editLang.toUpperCase()}`} langPicker={editLang} onLangChange={setEditLang}
                    action={<button className="btn btn-ghost btn-sm" onClick={() => addFeat(plan.id)}><IconPlus size={11} /> Agregar</button>}>
                    <div className="space-y-1.5">
                      {plan.features.map((ft, fi) => (
                        <div key={fi} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "var(--bg)", border: "0.5px solid var(--border)" }}>
                          <button onClick={() => updateFeat(plan.id, fi, 'ok', !ft.ok)}
                            className="w-5 h-5 rounded text-xs font-bold flex-shrink-0 flex items-center justify-center"
                            style={{ background: ft.ok ? "rgba(99,153,34,.15)" : "rgba(226,75,74,.1)", color: ft.ok ? "#97C459" : "#f09595", border: `0.5px solid ${ft.ok ? "rgba(99,153,34,.3)" : "rgba(226,75,74,.2)"}`, cursor: "pointer" }}>
                            {ft.ok ? "✓" : "✗"}
                          </button>
                          <input className="fi flex-1" value={ft.t[editLang]} onChange={e => updateFeatML(plan.id, fi, editLang, e.target.value)} style={{ fontFamily: "var(--font-mono)", fontSize: 11 }} />
                          <select className="fi" value={ft.tagStyle}
                            onChange={e => {
                              const ts = e.target.value as 'demo' | 'chip' | ''
                              updateFeat(plan.id, fi, 'tagStyle', ts)
                              updateFeat(plan.id, fi, 'tag', ts === 'demo' ? 'DEMO' : ts === 'chip' ? 'real' : '')
                            }}
                            style={{ width: 66, fontFamily: "var(--font-mono)", fontSize: 10 }}>
                            <option value="">sin tag</option>
                            <option value="demo">demo</option>
                            <option value="chip">chip</option>
                          </select>
                          <button className="btn btn-danger btn-sm" onClick={() => removeFeat(plan.id, fi)}><IconTrash size={11} /></button>
                        </div>
                      ))}
                    </div>
                  </Section>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex justify-end">
        <button className="btn btn-sm" onClick={handleSave}
          style={{ background: saved ? "rgba(99,153,34,0.15)" : "var(--accent)", color: saved ? "#97C459" : "#000", border: saved ? "0.5px solid rgba(99,153,34,0.3)" : "none" }}>
          <IconDeviceFloppy size={13} /> {saved ? "¡Guardado y publicado!" : "Guardar y publicar en landing"}
        </button>
      </div>

      <style>{`
        .fi{background:var(--bg);border:0.5px solid var(--border);border-radius:6px;padding:5px 8px;font-size:12px;color:var(--fg);outline:none;width:100%;transition:border-color .15s}
        .fi:focus{border-color:var(--accent)}
        select.fi,textarea.fi{cursor:pointer}
        textarea.fi{min-height:52px;resize:vertical;line-height:1.5}
      `}</style>
    </div>
  )
}

function Section({ label, children, langPicker, onLangChange, action }: {
  label: string; children: React.ReactNode
  langPicker?: LangCode; onLangChange?: (l: LangCode) => void
  action?: React.ReactNode
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <div className="text-xs font-semibold" style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
        {langPicker && onLangChange && (['es', 'en', 'pt'] as LangCode[]).map(l => (
          <button key={l} onClick={() => onLangChange(l)}
            className="text-xs px-1.5 py-0.5 rounded font-mono"
            style={{ background: langPicker === l ? "var(--accent)" : "var(--bg)", color: langPicker === l ? "#000" : "var(--fg-muted)", border: `0.5px solid ${langPicker === l ? "transparent" : "var(--border)"}`, cursor: "pointer" }}>
            {l.toUpperCase()}
          </button>
        ))}
        {action}
      </div>
      {children}
    </div>
  )
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs" style={{ color: "var(--fg-dim)", fontFamily: "var(--font-mono)" }}>{label}</span>
      {children}
    </div>
  )
}


