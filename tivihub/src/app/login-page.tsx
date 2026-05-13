"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [tab, setTab] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [nombre, setNombre] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError("Correo o contraseña incorrectos"); setLoading(false); return }
    router.push("/dashboard")
    router.refresh()
  }

  function goToDashboard() {
    router.push("/dashboard")
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { nombre } },
    })
    if (error) { setError(error.message); setLoading(false); return }
    setSuccess("Revisa tu correo para verificar tu cuenta.")
    setLoading(false)
  }

  return (
    <>
      <div className="stars-bg"><div id="stars" /><div id="stars2" /><div id="stars3" /></div>
      <div className="min-h-screen flex items-center justify-center relative z-10 px-4 py-10">
        <div className="w-full" style={{ maxWidth: 680 }}>
          <div className="rainbow-card">
            <div className="card-bg card-bg-blur" />
            <div className="card-bg" />
            <div className="relative rounded-2xl flex overflow-hidden" style={{ background: "#0e0e0e", minHeight: 480 }}>
              {/* Panel izquierdo */}
              <div className="flex flex-col justify-center px-8 py-10" style={{ width: 220, minWidth: 220, borderRight: "0.5px solid rgba(255,255,255,0.07)" }}>
                <div className="mb-8">
                  <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#fff" }}>Tivi<span style={{ color: "#ffb400" }}>Hub</span></h1>
                  <p className="text-xs font-semibold tracking-widest mt-1" style={{ color: "#666" }}>RESELLER PANEL</p>
                </div>
                <ul className="flex flex-col gap-3">
                  {["CRM multi-servidor","Agente IA autónomo","Módulo financiero","Notificaciones Telegram","3 temas visuales"].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "#ccc" }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#ffb400" }} />{f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Panel derecho */}
              <div className="flex-1 flex flex-col justify-center px-8 py-10">
                <div className="flex gap-1 mb-8 p-1 rounded-lg self-start" style={{ background: "#1a1a1a" }}>
                  {(["login","register"] as const).map(t => (
                    <button key={t} onClick={() => { setTab(t); setError(""); setSuccess("") }}
                      className="px-4 py-1.5 rounded-md text-sm font-semibold transition-all"
                      style={{ background: tab === t ? "#ffb400" : "transparent", color: tab === t ? "#000" : "#888" }}>
                      {t === "login" ? "Iniciar sesión" : "Registrarse"}
                    </button>
                  ))}
                </div>

                {tab === "login" && (
                  <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <div><h2 className="text-xl font-bold" style={{ color: "#fff" }}>Bienvenido</h2><p className="text-xs mt-0.5" style={{ color: "#666" }}>Ingresa tus credenciales para continuar</p></div>
                    <Input label="CORREO ELECTRÓNICO" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="reseller@ejemplo.com" required />
                    <div className="flex flex-col gap-1">
                      <Input label="CONTRASEÑA" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
                      <div className="text-right"><a href="/forgot-password" className="text-xs hover:underline" style={{ color: "#ffb400" }}>¿Olvidaste tu contraseña?</a></div>
                    </div>
                    {error && <p className="text-xs text-center" style={{ color: "#ef4444" }}>{error}</p>}
                    <SubmitBtn loading={loading} text="Iniciar sesión" loadingText="Iniciando sesión..." />
                    <button type="button" onClick={goToDashboard}
                      className="w-full py-2 rounded-lg text-xs font-semibold transition-opacity"
                      style={{ background: "transparent", color: "#666", border: "0.5px dashed #333" }}>
                      🏠 Acceder como demo (sin login)
                    </button>
                    <Divider />
                    <OAuthBtn />
                    <p className="text-center text-xs" style={{ color: "#666" }}>¿No tienes cuenta? <button type="button" onClick={() => setTab("register")} className="hover:underline font-semibold" style={{ color: "#ffb400" }}>Regístrate gratis</button></p>
                  </form>
                )}

                {tab === "register" && (
                  <form onSubmit={handleRegister} className="flex flex-col gap-4">
                    <div><h2 className="text-xl font-bold" style={{ color: "#fff" }}>Crear cuenta</h2><p className="text-xs mt-0.5" style={{ color: "#666" }}>Completa tus datos para registrarte</p></div>
                    <Input label="NOMBRE" type="text" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Tu nombre" required />
                    <Input label="CORREO ELECTRÓNICO" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="reseller@ejemplo.com" required />
                    <Input label="CONTRASEÑA" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 8 caracteres" required />
                    {error && <p className="text-xs text-center" style={{ color: "#ef4444" }}>{error}</p>}
                    {success && <p className="text-xs text-center" style={{ color: "#22c55e" }}>{success}</p>}
                    <SubmitBtn loading={loading} text="Crear cuenta gratis" loadingText="Creando cuenta..." />
                    <Divider />
                    <OAuthBtn />
                    <p className="text-center text-xs" style={{ color: "#666" }}>¿Ya tienes cuenta? <button type="button" onClick={() => setTab("login")} className="hover:underline font-semibold" style={{ color: "#ffb400" }}>Iniciar sesión</button></p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold tracking-wider" style={{ color: "#888" }}>{label}</label>
      <input {...props} className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-colors"
        style={{ background: "#1a1a1a", color: "#fff", border: "0.5px solid #2a2a2a" }}
        onFocus={e => (e.target.style.borderColor = "#ffb400")}
        onBlur={e => (e.target.style.borderColor = "#2a2a2a")} />
    </div>
  )
}

function SubmitBtn({ loading, text, loadingText }: { loading: boolean; text: string; loadingText: string }) {
  return (
    <button type="submit" disabled={loading}
      className="w-full py-3 rounded-lg text-sm font-bold transition-opacity"
      style={{ background: "#ffb400", color: "#000", opacity: loading ? 0.7 : 1 }}>
      {loading ? loadingText : text}
    </button>
  )
}

function Divider() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px" style={{ background: "#2a2a2a" }} />
      <span className="text-xs" style={{ color: "#555" }}>o continúa con</span>
      <div className="flex-1 h-px" style={{ background: "#2a2a2a" }} />
    </div>
  )
}

function OAuthBtn() {
  return (
    <button type="button"
      className="w-full py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
      style={{ background: "#1a1a1a", color: "#fff", border: "0.5px solid #2a2a2a" }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = "#444")}
      onMouseLeave={e => (e.currentTarget.style.borderColor = "#2a2a2a")}>
      <svg viewBox="0 0 24 24" width="16" height="16"><path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
      Continuar con Google
    </button>
  )
}
