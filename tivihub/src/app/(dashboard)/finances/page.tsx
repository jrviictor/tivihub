"use client"

import { useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { IconChartLine, IconCoin, IconReceipt, IconTrendingUp, IconArrowUpRight, IconArrowDownRight } from "@tabler/icons-react"

type FinTab = "summary" | "credits" | "transactions" | "projection"

// Datos de 18 meses (Jul 2024 - Dic 2025) para poder mostrar correctamente
// cualquier período desde Mayo 2025
const ALL_MONTHS = [
  { month: "Jul 2024", ingresos: 210, gastos: 90,  utilidad: 120 },
  { month: "Ago 2024", ingresos: 230, gastos: 95,  utilidad: 135 },
  { month: "Sep 2024", ingresos: 250, gastos: 100, utilidad: 150 },
  { month: "Oct 2024", ingresos: 280, gastos: 110, utilidad: 170 },
  { month: "Nov 2024", ingresos: 290, gastos: 115, utilidad: 175 },
  { month: "Dic 2024", ingresos: 310, gastos: 120, utilidad: 190 },
  { month: "Ene 2025", ingresos: 290, gastos: 130, utilidad: 160 },
  { month: "Feb 2025", ingresos: 350, gastos: 140, utilidad: 210 },
  { month: "Mar 2025", ingresos: 420, gastos: 160, utilidad: 260 },
  { month: "Abr 2025", ingresos: 320, gastos: 120, utilidad: 200 },
  { month: "May 2025", ingresos: 380, gastos: 140, utilidad: 240 },
  { month: "Jun 2025", ingresos: 420, gastos: 160, utilidad: 260 },
  { month: "Jul 2025", ingresos: 470, gastos: 180, utilidad: 290 },
  { month: "Ago 2025", ingresos: 510, gastos: 200, utilidad: 310 },
  { month: "Sep 2025", ingresos: 480, gastos: 190, utilidad: 290 },
  { month: "Oct 2025", ingresos: 520, gastos: 210, utilidad: 310 },
  { month: "Nov 2025", ingresos: 490, gastos: 185, utilidad: 305 },
  { month: "Dic 2025", ingresos: 550, gastos: 220, utilidad: 330 },
]

// Mes actual simulado: Mayo 2025 → índice 10 en el array (0-indexado)
const CURRENT_MONTH_IDX = 10

const RECENT_TXS = [
  { id: "TXN-001", date: "11/05/2026", client: "juanperez", concept: "6 Meses", amount: 45, type: "ingreso", method: "PayPal" },
  { id: "TXN-002", date: "10/05/2026", client: "maria_garcia", concept: "1 Mes", amount: 10, type: "ingreso", method: "Binance" },
  { id: "TXN-003", date: "09/05/2026", client: "---", concept: "Recarga créditos", amount: 50, type: "gasto", method: "Transferencia" },
  { id: "TXN-004", date: "08/05/2026", client: "carlos.lopez", concept: "3 Meses", amount: 25, type: "ingreso", method: "PayPal" },
  { id: "TXN-005", date: "07/05/2026", client: "---", concept: "Pago servidor", amount: 30, type: "gasto", method: "Tarjeta" },
]

export default function FinancesPage() {
  const pathname = usePathname()
  const router = useRouter()
  const tabFromPath: FinTab = pathname.endsWith("/credits") ? "credits" : pathname.endsWith("/transactions") ? "transactions" : pathname.endsWith("/projection") ? "projection" : "summary"
  const tab = tabFromPath
  const [period, setPeriod] = useState<3|6|9|12>(6)

  const MONTHLY_DATA = ALL_MONTHS.slice(Math.max(0, CURRENT_MONTH_IDX - period + 1), CURRENT_MONTH_IDX + 1)
  const totalIngresos = MONTHLY_DATA.reduce((s, m) => s + m.ingresos, 0)
  const totalGastos = MONTHLY_DATA.reduce((s, m) => s + m.gastos, 0)
  const totalUtilidad = MONTHLY_DATA.reduce((s, m) => s + m.utilidad, 0)
  const margen = totalIngresos > 0 ? ((totalUtilidad / totalIngresos) * 100).toFixed(1) : "0"

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Finanzas</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Resumen financiero de tu operación</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-wrap">
        {(["summary","credits","transactions","projection"] as const).map(t => (
          <button key={t} onClick={() => router.push(t === "summary" ? "/finances" : `/finances/${t}`)}
            className={`tab ${tab===t?"active":""}`}>
            {t==="summary"&&<IconChartLine size={13}/>}
            {t==="credits"&&<IconCoin size={13}/>}
            {t==="transactions"&&<IconReceipt size={13}/>}
            {t==="projection"&&<IconTrendingUp size={13}/>}
            {t==="summary"?"Resumen":t==="credits"?"Créditos":t==="transactions"?"Transacciones":"Proyecciones"}
          </button>
        ))}
      </div>

      {/* ═══════ SUMMARY ═══════ */}
      {tab==="summary"&&<>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="rounded-xl p-3.5 relative overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div style={{position:"absolute",top:0,left:16,right:16,height:1,background:"linear-gradient(90deg,transparent,rgba(99,153,34,.6),transparent)"}} />
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold tracking-wide" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Ingresos brutos</span>
              <IconArrowUpRight size={14} style={{color:"#97C459"}} />
            </div>
            <div className="text-xl font-bold" style={{fontFamily:"var(--font-mono)"}}>${totalIngresos} USD</div>
            <div className="text-xs mt-1" style={{fontFamily:"var(--font-mono)",color:"#97C459"}}>+12% vs mes anterior</div>
          </div>
          <div className="rounded-xl p-3.5 relative overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div style={{position:"absolute",top:0,left:16,right:16,height:1,background:"linear-gradient(90deg,transparent,rgba(226,75,74,.6),transparent)"}} />
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold tracking-wide" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Gastos</span>
              <IconArrowDownRight size={14} style={{color:"#f09595"}} />
            </div>
            <div className="text-xl font-bold" style={{fontFamily:"var(--font-mono)"}}>${totalGastos} USD</div>
            <div className="text-xs mt-1" style={{fontFamily:"var(--font-mono)",color:"var(--fg-muted)"}}>{((totalGastos/totalIngresos)*100).toFixed(0)}% de los ingresos</div>
          </div>
          <div className="rounded-xl p-3.5 relative overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div style={{position:"absolute",top:0,left:16,right:16,height:1,background:"linear-gradient(90deg,transparent,rgba(255,180,0,.6),transparent)"}} />
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold tracking-wide" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Utilidad neta</span>
              <IconTrendingUp size={14} style={{color:"#ffb400"}} />
            </div>
            <div className="text-xl font-bold" style={{fontFamily:"var(--font-mono)"}}>${totalUtilidad} USD</div>
            <div className="text-xs mt-1" style={{fontFamily:"var(--font-mono)",color:"#ffb400"}}>Margen: {margen}%</div>
          </div>
        </div>

        {/* Gráfico de barras con selector de período */}
        <div className="rounded-xl p-3.5 mb-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase",letterSpacing:"0.8px"}}>Ingresos vs Gastos</span>
            <div className="flex gap-1">
              {([3,6,9,12] as const).map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className="text-xs px-2 py-1 rounded transition-all"
                  style={{
                    background: period === p ? "rgba(255,180,0,0.09)" : "transparent",
                    color: period === p ? "#ffb400" : "var(--fg-dim)",
                    border: period === p ? "0.5px solid rgba(255,180,0,0.3)" : "0.5px solid transparent",
                    fontFamily:"var(--font-mono)",
                  }}>{p}m</button>
              ))}
            </div>
          </div>

          {/* Leyenda */}
          <div className="flex items-center gap-3 mb-3">
            <span className="flex items-center gap-1 text-xs" style={{color:"var(--fg-muted)"}}>
              <span style={{width:10,height:10,borderRadius:2,background:"linear-gradient(180deg,rgba(255,180,0,0.6),rgba(255,180,0,0.15))",display:"inline-block"}} /> Ingresos
            </span>
            <span className="flex items-center gap-1 text-xs" style={{color:"var(--fg-muted)"}}>
              <span style={{width:10,height:10,borderRadius:2,background:"linear-gradient(180deg,rgba(226,75,74,0.7),rgba(226,75,74,0.25))",display:"inline-block"}} /> Gastos
            </span>
          </div>

          <div className="flex items-end gap-2" style={{height:160}}>
            {MONTHLY_DATA.map(m => {
              const maxVal = Math.max(...MONTHLY_DATA.map(x => x.ingresos))
              const hIng = Math.max((m.ingresos / maxVal) * 140, 20)
              const hGas = Math.max((m.gastos / maxVal) * 140, 4)
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <span style={{fontSize:9,fontFamily:"var(--font-mono)",color:"var(--fg-muted)"}}>${m.ingresos}</span>
                  <div className="w-full relative rounded-t-sm" style={{height:`${hIng}px`,minHeight:20}}>
                    <div className="absolute bottom-0 w-full rounded-t-sm" style={{height:"100%",background:"linear-gradient(180deg,rgba(255,180,0,0.6),rgba(255,180,0,0.15))",borderRadius:"3px 3px 0 0"}} />
                    <div className="absolute bottom-0 w-full rounded-t-sm" style={{height:`${hGas}px`,background:"linear-gradient(180deg,rgba(226,75,74,0.7),rgba(226,75,74,0.25))",borderRadius:"3px 3px 0 0",minHeight:4}} />
                  </div>
                  <div className="flex gap-2" style={{fontSize:8,fontFamily:"var(--font-mono)",color:"var(--fg-dim)"}}>
                    <span>${m.gastos}</span>
                    <span>{m.month}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Transacciones recientes */}
        <div className="rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <div className="px-3.5 py-2.5 border-b" style={{borderColor:"var(--border)"}}>
            <span className="text-xs font-semibold" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Transacciones recientes</span>
          </div>
          <div className="divide-y" style={{borderColor:"var(--border)"}}>
            {RECENT_TXS.map(tx => (
              <div key={tx.id} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <span style={{width:6,height:6,borderRadius:"50%",background:tx.type==="ingreso"?"#97C459":"#f09595",flexShrink:0}} />
                  <div className="flex flex-col min-w-0">
                    <span className="font-medium">{tx.concept}</span>
                    <span className="text-xs" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{tx.id} · {tx.date} · {tx.method}</span>
                  </div>
                </div>
                <span className="font-semibold" style={{fontFamily:"var(--font-mono)",color:tx.type==="ingreso"?"#97C459":"#f09595"}}>
                  {tx.type==="ingreso"?"+":"-"}${tx.amount} USD
                </span>
              </div>
            ))}
          </div>
        </div>
      </>}

      {/* ═══════ CRÉDITOS ═══════ */}
      {tab==="credits"&&<>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl p-3.5" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="text-xs mb-2" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>CRÉDITOS DISPONIBLES</div>
            <div className="text-2xl font-bold" style={{fontFamily:"var(--font-mono)"}}>485</div>
            <div className="text-xs mt-1" style={{color:"var(--fg-muted)"}}>≈ $242.50 USD</div>
          </div>
          <div className="rounded-xl p-3.5" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
            <div className="text-xs mb-2" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>COSTO PROMEDIO PONDERADO</div>
            <div className="text-2xl font-bold" style={{fontFamily:"var(--font-mono)"}}>$0.50</div>
            <div className="text-xs mt-1" style={{color:"var(--fg-muted)"}}>/crédito · Última recarga: 50 créd a $0.48</div>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <div className="px-3.5 py-2.5 border-b" style={{borderColor:"var(--border)"}}>
            <span className="text-xs font-semibold" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Historial de recargas</span>
          </div>
          <div className="divide-y" style={{borderColor:"var(--border)"}}>
            {[
              { date: "05/05/2026", amount: 50, total: 25, unit: 0.50, method: "PayPal" },
              { date: "28/04/2026", amount: 100, total: 48, unit: 0.48, method: "Binance" },
              { date: "15/04/2026", amount: 200, total: 110, unit: 0.55, method: "Transferencia" },
            ].map((r,i) => (
              <div key={i} className="flex items-center justify-between px-3.5 py-2.5 text-sm">
                <div className="flex flex-col">
                  <span className="font-medium">{r.amount} créditos</span>
                  <span className="text-xs" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>{r.date} · {r.method}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold" style={{fontFamily:"var(--font-mono)"}}>${r.total} USD</span>
                  <div className="text-xs" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)"}}>${r.unit}/créd</div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-3.5 py-2" style={{borderTop:"0.5px solid var(--border)"}}>
            <button className="btn btn-ghost btn-sm"><IconCoin size={12} /> Recargar créditos</button>
          </div>
        </div>
      </>}

      {/* ═══════ TRANSACCIONES ═══════ */}
      {tab==="transactions"&&<>
        <div className="rounded-xl overflow-hidden" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <div className="px-3.5 py-2.5 border-b" style={{borderColor:"var(--border)"}}>
            <span className="text-xs font-semibold" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Todas las transacciones</span>
          </div>
          <div className="px-3.5" style={{overflowX:"auto"}}>
            <table className="tbl" style={{minWidth:600}}>
              <thead><tr><th style={{paddingLeft:0}}>ID</th><th>Fecha</th><th>Cliente</th><th>Concepto</th><th>Monto</th><th>Método</th><th style={{paddingRight:0}}>Tipo</th></tr></thead>
              <tbody>
                {[...RECENT_TXS, ...RECENT_TXS.map(t=>({...t,id:t.id+"-dup"}))].slice(0,8).map(tx => (
                  <tr key={tx.id}>
                    <td style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--fg-dim)"}}>{tx.id}</td>
                    <td style={{fontFamily:"var(--font-mono)",fontSize:11}}>{tx.date}</td>
                    <td>{tx.client}</td>
                    <td>{tx.concept}</td>
                    <td style={{fontFamily:"var(--font-mono)",fontWeight:600,color:tx.type==="ingreso"?"#97C459":"#f09595"}}>${tx.amount} USD</td>
                    <td style={{fontSize:11}}>{tx.method}</td>
                    <td><span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{
                      background: tx.type==="ingreso"?"rgba(99,153,34,0.12)":"rgba(226,75,74,0.12)",
                      color: tx.type==="ingreso"?"#97C459":"#f09595",
                      border: `0.5px solid ${tx.type==="ingreso"?"rgba(99,153,34,0.2)":"rgba(226,75,74,0.2)"}`,
                    }}>{tx.type==="ingreso"?"Ingreso":"Gasto"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>}

      {/* ═══════ PROYECCIONES ═══════ */}
      {tab==="projection"&&<>
        <div className="rounded-xl p-3.5 mb-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <div className="text-xs font-semibold mb-3" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Proyección mensual</div>
          <div className="text-2xl font-bold mb-1" style={{fontFamily:"var(--font-mono)"}}>$510 USD</div>
          <div className="text-xs mb-3" style={{color:"var(--fg-muted)"}}>Estimado para Mayo 2026 basado en 128 líneas activas</div>
          <div className="text-xs p-2 rounded-lg" style={{background:"rgba(239,159,39,0.12)",color:"#EF9F27",border:"0.5px solid rgba(239,159,39,0.2)"}}>
            Estimación basada en renovaciones esperadas — puede variar.
          </div>
        </div>
        <div className="rounded-xl p-3.5" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <div className="text-xs font-semibold mb-3" style={{color:"var(--fg-dim)",fontFamily:"var(--font-mono)",textTransform:"uppercase"}}>Próximos vencimientos (7 días)</div>
          {[
            { user: "carlos.lopez", plan: "3 Meses", exp: "28/05/2026", price: 25 },
            { user: "user_demo_01", plan: "Trial 24h", exp: "12/05/2026", price: 0 },
            { user: "pedro.mendoza", plan: "6 Meses", exp: "15/05/2026", price: 45 },
          ].map((v,i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b last:border-b-0" style={{borderColor:"var(--border)"}}>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{v.user}</span>
                <span className="text-xs" style={{color:"var(--fg-muted)"}}>{v.plan} · Vence {v.exp}</span>
              </div>
              <span className="font-semibold" style={{fontFamily:"var(--font-mono)",color:v.price>0?"#97C459":"var(--fg-dim)"}}>
                {v.price > 0 ? `+$${v.price} USD` : "Gratuito"}
              </span>
            </div>
          ))}
        </div>
      </>}
    </div>
  )
}
