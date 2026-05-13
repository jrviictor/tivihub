"use client"

import { useState } from "react"

// ── Datos ──
const TUT_DATA: Record<string, { name: string; color: string; subs: { id: string; name: string }[] }> = {
  android: { name: "Android", color: "#a855f7", subs: [
    { id: "android_tv", name: "Android TV" }, { id: "google_tv", name: "Google TV" },
    { id: "tv_box", name: "TV BOX" }, { id: "firestick", name: "Amazon Firestick" },
    { id: "mi_box", name: "Mi Box / Mi Stick" }, { id: "celular", name: "Celular / Tablet" },
  ]},
  roku: { name: "Roku", color: "#9ca3af", subs: [
    { id: "roku_tv", name: "Roku TV" }, { id: "roku_express", name: "Roku Express" },
  ]},
  smarttv: { name: "Smart TV", color: "#f97316", subs: [
    { id: "webos", name: "webOS (LG)" }, { id: "tizen", name: "Tizen (Samsung)" },
    { id: "vidaa", name: "Vidaa (Hisense)" }, { id: "otros_tv", name: "Otros" },
  ]},
  xbox: { name: "XBOX One/Series", color: "#22c55e", subs: [] },
  apple: { name: "Dispositivos Apple", color: "#ef4444", subs: [] },
  pc: { name: "PC", color: "#ffffff", subs: [
    { id: "windows", name: "Windows" }, { id: "macos", name: "Mac OS" },
  ]},
}

const CAT_CARDS = [
  { id: "android", name: "Android", color: "#a855f7", subs: 6, pills: ["Android TV","Google TV","TV BOX","Firestick","Mi Box/Stick","Celular/Tablet"] },
  { id: "roku", name: "Roku", color: "#9ca3af", subs: 2, pills: ["Roku TV","Roku Express"] },
  { id: "smarttv", name: "Smart TV", color: "#f97316", subs: 4, pills: ["webOS (LG)","Tizen (Samsung)","Vidaa (Hisense)","Otros"] },
  { id: "xbox", name: "XBOX One/Series", color: "#22c55e", subs: 0, pills: [] },
  { id: "apple", name: "Dispositivos Apple", color: "#ef4444", subs: 0, pills: [] },
  { id: "pc", name: "PC", color: "#ffffff", subs: 2, pills: ["Windows","Mac OS"] },
]

const FAQS = [
  { q: "¿Cómo configuro TiviMate?", a: "Descarga TiviMate desde Google Play. Ve a \"Añadir playlist\" → \"Xstream Codes\" e ingresa tu usuario y contraseña." },
  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos PayPal, Binance y transferencia bancaria. Contacta a tu revendedor para más detalles." },
  { q: "¿El plan se activa al instante?", a: "Una vez confirmado el pago, recibirás tus datos de acceso en menos de 5 minutos." },
]

const TUTORIAL_LIST = [
  { title: "IPTV Smarters Pro en Firestick", app: "IPTV Smarters Pro", pred: true, generic: true },
  { title: "TiviMate en Amazon Firestick", app: "TiviMate", pred: false, generic: false },
]

export default function AITrainingPage() {
  const [tab, setTab] = useState<"precios" | "faq" | "tutoriales">("precios")
  const [currency, setCurrency] = useState("usd")
  const [step, setStep] = useState<1|2|3|4>(1)
  const [showCatModal, setShowCatModal] = useState(false)
  const [newCatColor, setNewCatColor] = useState("#a855f7")
  const [cat, setCat] = useState<string | null>(null)
  const [sub, setSub] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)

  const c = cat ? TUT_DATA[cat] : null
  const subName = sub && c ? c.subs.find(s => s.id === sub)?.name || c.name : c?.name || ""

  function pickCat(id: string) {
    setCat(id)
    const d = TUT_DATA[id]
    if (d.subs.length === 0) { setSub(id); setStep(3) }
    else setStep(2)
  }

  function pickSub(id: string) { setSub(id); setStep(3) }
  function openTut() { setEditing(false); setStep(4) }
  function newTut() { setEditing(true); setStep(4) }

  const Nav = ({ step: s }: { step: 1|2|3|4 }) => (
    <div className="flex items-center gap-1.5 mb-3" style={{ minHeight: 22 }}>
      {s === 2 && <>
        <button onClick={()=>setStep(1)} className="home-btn"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></button>
      </>}
      {s >= 3 && <>
        <button onClick={()=>setStep(1)} className="home-btn"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></button>
        <button onClick={()=>setStep(s===3 ? (c?.subs.length ? 2 : 1) : 3)}
          className="back-btn"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5m7-7l-7 7 7 7"/></svg> {s===3 ? subName : "Tutoriales"}</button>
      </>}
    </div>
  )

  // ── Currency configs ──
  const plans = (u: string) => {
    const m: Record<string,{n:string;d:string;p:number;c:number}[]> = {
      usd: [{n:"1 Mes",d:"30 días",p:10,c:1},{n:"3 Meses",d:"90 días",p:25,c:1},{n:"6 Meses",d:"180 días",p:45,c:2},{n:"12 Meses",d:"365 días",p:75,c:3}],
      mxn: [{n:"1 Mes",d:"30 días",p:180,c:1},{n:"3 Meses",d:"90 días",p:450,c:1},{n:"6 Meses",d:"180 días",p:800,c:2},{n:"12 Meses",d:"365 días",p:1350,c:3}],
      eur: [{n:"1 Mes",d:"30 días",p:9,c:1},{n:"3 Meses",d:"90 días",p:22,c:1},{n:"6 Meses",d:"180 días",p:40,c:2},{n:"12 Meses",d:"365 días",p:68,c:3}],
      brl: [{n:"1 Mes",d:"30 días",p:55,c:1},{n:"3 Meses",d:"90 días",p:140,c:1},{n:"6 Meses",d:"180 días",p:250,c:2},{n:"12 Meses",d:"365 días",p:420,c:3}],
    }
    return m[u] || m.usd
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Entrenamiento de IA</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Configura cómo la IA atiende a tus clientes</div>
        </div>
      </div>

      <div className="flex items-start gap-2 p-2.5 rounded-lg mb-3 text-xs" style={{background:"var(--blue-s)",border:"0.5px solid var(--blue-b)",color:"#4a9ede"}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{flexShrink:0,marginTop:1}}><path d="M12 16v-4m0-4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z"/></svg>
        <span>El comportamiento base de la IA está definido por el SuperAdmin. Tú configuras <strong>precios por moneda</strong>, preguntas frecuentes y tutoriales.</span>
      </div>

      {/* ─── TABS ─── */}
      <div className="tab-wrap">
        {(["precios","faq","tutoriales"] as const).map(t => (
          <button key={t} onClick={()=>setTab(t)}
            className={`tab ${tab===t?"active":""}`}>
            {t==="precios"&&<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1v22m-8-18h16"/></svg>}
            {t==="faq"&&<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>}
            {t==="tutoriales"&&<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>}
            {t==="precios"?"Precios":t==="faq"?"Preguntas Frecuentes":"Tutoriales"}
            <span className="count">{t==="faq"?3:6}</span>
          </button>
        ))}
      </div>

      {/* ═══════ PRECIOS ═══════ */}
      {tab==="precios"&&<>
        <div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>Prompt base del sistema</h3><span className="badge badge-super">Solo SuperAdmin</span></div>
        <div className="card-body"><div className="fld disabled"><textarea rows={3} style={{opacity:.35,cursor:"not-allowed"}} disabled value="Eres un agente de ventas y soporte para IPTV. Conoces sobre listas M3U, dispositivos MAG, Enigma2, Smart TV, TiviMate, OTT Navigator, IPTV Smarters, Fire TV, Android TV. Los clientes compran planes por tiempo con conexiones simultáneas. Solo hablas de temas relacionados al servicio IPTV."/></div></div></div>

        <div className="currency-bar">
          <span className="label">Moneda:</span>
          {[{id:"usd",l:"USD",f:"🇺🇸"},{id:"mxn",l:"MXN",f:"🇲🇽"},{id:"eur",l:"EUR",f:"🇪🇺"},{id:"brl",l:"BRL",f:"🇧🇷"}].map(c=>(
            <button key={c.id} onClick={()=>setCurrency(c.id)}
              className={`currency-pill ${currency===c.id?"active":""}`}>
              <span className="flag">{c.f}</span> {c.l}
            </button>
          ))}
          <button className="btn btn-ghost btn-sm" style={{marginLeft:"auto"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg>Agregar moneda</button>
        </div>

        <div className="currency-page">
          <div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>Planes — {currency.toUpperCase()}</h3><span className="badge badge-reseller">Tú editas los números</span></div>
          <div className="card-body">
            <table className="tbl"><thead><tr><th>Paquete</th><th>Duración</th><th>Precio ({currency.toUpperCase()})</th><th>Conexiones</th></tr></thead>
            <tbody>{plans(currency).map((p,i)=>(
              <tr key={i}><td>{p.n}</td><td style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-muted)"}}>{p.d}</td>
              <td><input type="number" step="0.5" defaultValue={p.p} className="num-input"/></td>
              <td><input type="number" defaultValue={p.c} className="num-input" style={{width:60}}/></td></tr>
            ))}</tbody></table>
            <div className="mt-12 flex gap-2"><button className="btn btn-ghost btn-sm"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg>Agregar paquete</button><button className="btn btn-danger btn-sm"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>Eliminar</button></div>
          </div></div>

          <div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>Créditos — {currency.toUpperCase()}</h3><span className="badge badge-reseller">Tú editas los números</span></div>
          <div className="card-body">
            <div className="grid-2" style={{maxWidth:400}}><div className="fld"><label>Precio por crédito unitario</label><input type="number" step="0.01" defaultValue={currency==="usd"?0.5:currency==="mxn"?9:currency==="eur"?0.45:3}/></div>
            <div className="fld"><label>Rango permitido</label><select><option>10 — 100 créditos</option><option>20 — 200 créditos</option><option>50 — 500 créditos</option></select></div></div>
            <div className="hr"></div>
            <table className="tbl"><thead><tr><th>Paquete</th><th>Créditos</th><th>Precio ({currency.toUpperCase()})</th></tr></thead>
            <tbody>{[
              {n:"Básico",c:50,p:currency==="usd"?20:currency==="mxn"?360:currency==="eur"?18:110},
              {n:"Estándar",c:100,p:currency==="usd"?35:currency==="mxn"?650:currency==="eur"?32:200},
              {n:"Premium",c:200,p:currency==="usd"?60:currency==="mxn"?1100:currency==="eur"?55:340},
            ].map((p,i)=>(
              <tr key={i}><td>{p.n}</td><td style={{fontFamily:"var(--font-mono)",color:"var(--fg-muted)",fontSize:11}}>{p.c}</td>
              <td><input type="number" step="0.5" defaultValue={p.p} className="num-input"/></td></tr>
            ))}</tbody></table>
            <div className="mt-12"><button className="btn btn-ghost btn-sm"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg>Agregar paquete de créditos</button></div>
          </div></div>
        </div>
      </>}

      {/* ═══════ FAQ ═══════ */}
      {tab==="faq"&&<>
        <div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>Preguntas Frecuentes</h3><span className="badge badge-ok">Texto libre</span></div>
        <div className="card-body">
          {FAQS.map((f,i)=>(
            <div key={i} className="faq-item">
              <div className="faq-q"><span className="faq-label">Q</span><input defaultValue={f.q} placeholder="Pregunta..."/></div>
              <div className="faq-a"><span className="faq-label a">A</span><textarea rows={2} defaultValue={f.a} placeholder="Respuesta..."/></div>
            </div>
          ))}
          <div className="mt-12"><button className="btn btn-ghost btn-sm"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg>Agregar pregunta</button></div>
        </div></div>
      </>}

      {/* ═══════ TUTORIALES ═══════ */}
      {tab==="tutoriales"&&<>
        <Nav step={step} />

        {step===1&&<div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>Selecciona una categoría de dispositivo</h3><button onClick={()=>setShowCatModal(true)} className="btn btn-ghost btn-sm"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg>Nueva categoría</button></div>
        <div className="card-body"><div className="cat-grid">
          {CAT_CARDS.map(c=><button key={c.id} onClick={()=>pickCat(c.id)} className="cat-card">
            <div className="cat-top"><div className="cat-dot" style={{background:c.color}}/><span className="cat-name">{c.name}</span><span className="cat-sub-count">{c.subs?`${c.subs} subcategorías`:"Sin subcategorías"}</span></div>
            {c.pills.length>0&&<div className="subcat-list">{c.pills.map(p=><span key={p} className="subcat-pill">{p}</span>)}</div>}
          </button>)}
        </div></div></div>}

        {step===2&&c&&<div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg><span style={{width:6,height:6,borderRadius:"50%",background:c.color,flexShrink:0}}/>{c.name} — Subcategorías</h3><button className="btn btn-ghost btn-sm"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg>Nueva subcategoría</button></div>
        <div className="card-body"><div className="cat-grid">
          {c.subs.map(s=><button key={s.id} onClick={()=>pickSub(s.id)} className="cat-card"><div className="cat-top"><div className="cat-dot" style={{background:c.color}}/><span className="cat-name">{s.name}</span></div></button>)}
        </div></div></div>}

        {step===3&&<div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>Tutoriales: {subName}</h3><button className="btn btn-ghost btn-sm" onClick={newTut}><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg>Nuevo tutorial</button></div>
        <div className="card-body">
          {TUTORIAL_LIST.map((t,i)=>(
            <div key={i} onClick={openTut} className="tutorial-row" style={{cursor:"pointer"}}>
              <div className="tutorial-info"><div className="tutorial-title">{t.title}</div>
              <div className="tutorial-meta">{t.pred&&<span style={{color:"#ffb400"}}>★ Predeterminado</span>}{t.pred&&t.generic&&<span style={{margin:"0 6px",color:"var(--fg-dim)"}}>·</span>}{t.generic&&<span style={{color:"var(--green)"}}>Genérico</span>}<span style={{margin:"0 6px",color:"var(--fg-dim)"}}>·</span>App: {t.app}</div></div>
              <button className="btn btn-gold-ghost btn-sm" onClick={(e)=>{e.stopPropagation();openTut()}}>Editar</button>
              <button className="btn btn-danger btn-sm" onClick={(e)=>e.stopPropagation()}><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg></button>
            </div>
          ))}
        </div></div>}

        {step===4&&<div className="card"><div className="card-header"><h3><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>Editar tutorial</h3><div className="flex gap-2"><span className="badge badge-ok">Predeterminado</span><label className="flex items-center gap-1" style={{fontSize:10,color:"var(--fg-muted)",cursor:"pointer"}}><input type="checkbox" defaultChecked/> Genérico</label></div></div>
        <div className="card-body">
          <div className="grid-2 mb-8"><div className="fld"><label>Título</label><input defaultValue={editing?"":"IPTV Smarters Pro en Firestick"} placeholder="Título del tutorial"/></div>
          <div className="fld"><label>App / Método</label><select><option>IPTV Smarters Pro</option><option>TiviMate</option><option>OTT Navigator</option><option>Smart IPTV</option><option>DuplexPlay</option></select></div></div>
          <div className="fld mb-8"><label>Contenido (HTML permitido: b, i, u, color)</label>
          <textarea rows={6} defaultValue={editing?"":"1. Enciende tu Amazon Firestick y ve a la pantalla de inicio.\n2. Busca la lupa (Search) en la parte superior izquierda.\n3. Escribe \"Downloader\" e instala la app.\n4. Abre Downloader y pega la URL del APK.\n5. Descarga e instala.\n6. Abre IPTV Smarters Pro y selecciona \"Login with Xtream Codes\".\n7. Ingresa usuario y contraseña."}/></div>
          <div className="flex items-center gap-2"><input type="checkbox" defaultChecked id="pred"/><label htmlFor="pred" style={{fontSize:11,color:"var(--fg-muted)",cursor:"pointer"}}>Marcar como predeterminado</label></div>
          <div className="flex gap-2 mt-12"><button className="btn btn-ghost" onClick={()=>setStep(3)}><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5m7-7l-7 7 7 7"/></svg>Volver a tutoriales</button></div>
        </div></div>}
      </>}

      {/* Modal nueva categoría */}
      {showCatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(14px)"}}>
          <div className="w-full max-w-sm rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="px-4 py-3 border-b flex items-center justify-between" style={{borderColor:"var(--border)"}}>
              <h3 className="text-sm font-semibold"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14m-7-7h14"/></svg> Nueva categoría</h3>
              <button onClick={()=>setShowCatModal(false)} className="p-1 rounded" style={{color:"var(--fg-muted)"}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div className="fld"><label>Nombre</label><input placeholder="Ej: Android" /></div>
              <div className="fld"><label>Color del indicador</label>
                <div className="flex gap-2 mt-1">
                  {["#a855f7","#9ca3af","#f97316","#22c55e","#ef4444","#3b82f6","#97C459","#ffb400","#ffffff","#ec4899"].map(c => (
                    <button key={c} onClick={()=>setNewCatColor(c)}
                      style={{
                        width:24,height:24,borderRadius:"50%",background:c,
                        border: newCatColor===c ? "2px solid #ffb400" : "2px solid transparent",
                        boxShadow: newCatColor===c ? "0 0 6px rgba(255,180,0,0.4)" : "none",
                        cursor:"pointer",flexShrink:0,
                      }} />
                  ))}
                </div>
              </div>
              <div className="fld">
                <label className="flex items-center gap-2 text-xs" style={{color:"var(--fg-muted)",cursor:"pointer"}}>
                  <input type="checkbox" defaultChecked /> Tiene subcategorías
                </label>
              </div>
            </div>
            <div className="px-4 py-3 border-t flex justify-end gap-2" style={{borderColor:"var(--border)"}}>
              <button onClick={()=>setShowCatModal(false)} className="btn btn-ghost btn-sm">Cancelar</button>
              <button className="btn btn-primary btn-sm"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7"/></svg> Crear categoría</button>
            </div>
          </div>
        </div>
      )}

      {/* ─── SAVE BAR ─── */}
      <div className="save-bar-inner">
        <button className="btn btn-ghost"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>Cancelar</button>
        <button className="btn btn-primary"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>Guardar cambios</button>
      </div>
    </div>
  )
}
