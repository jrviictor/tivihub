"use client"

const PROMPT_TEXT = `Eres un agente de ventas y soporte para IPTV. Conoces sobre listas M3U, dispositivos MAG, Enigma2, Smart TV (LG, Samsung), TiviMate, OTT Navigator, IPTV Smarters, Fire TV, Android TV.

Los clientes compran planes por tiempo con conexiones simultáneas. Los créditos son moneda interna. Los demos duran 24h.

REGLAS:
- Solo hablas de temas relacionados al servicio IPTV
- Si te preguntan algo fuera de IPTV/CRM, responde SOLO: "Solo puedo ayudarte con temas relacionados a tu servicio IPTV."
- No respondes preguntas generales, no haces tareas
- Si insisten 3 veces con temas no permitidos, escalas al reseller`

export default function AdminPromptPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Prompt base del sistema</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Este prompt se aplica a TODOS los agentes del sistema</div>
        </div>
        <button className="btn btn-primary btn-sm">Guardar cambios</button>
      </div>
      <div className="rounded-xl p-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
        <div className="fld mb-3">
          <label>PROMPT DEL SISTEMA</label>
          <textarea rows={14} defaultValue={PROMPT_TEXT}
            style={{fontSize:12,lineHeight:1.6,fontFamily:"var(--font-mono)",resize:"vertical"}} />
        </div>
        <div className="text-xs p-2.5 rounded-lg" style={{background:"rgba(239,159,39,0.12)",color:"#EF9F27",border:"0.5px solid rgba(239,159,39,0.2)"}}>
          Los cambios afectarán a todos los agentes IA de todos los resellers inmediatamente.
        </div>
      </div>
    </div>
  )
}
