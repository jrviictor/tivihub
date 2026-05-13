"use client"

import { IconUser, IconDeviceFloppy } from "@tabler/icons-react"

export default function AdminProfilePage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>Perfil de administrador</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Configuración de la cuenta de super administrador</div>
        </div>
        <button className="btn btn-primary btn-sm"><IconDeviceFloppy size={13} /> Guardar cambios</button>
      </div>

      <div className="rounded-xl p-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6 pb-4 border-b" style={{borderColor:"var(--border)"}}>
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold" style={{background:"var(--accent)",color:"#000"}}>SA</div>
          <div>
            <div className="text-sm font-semibold">Super Admin</div>
            <div className="text-xs" style={{color:"var(--fg-muted)"}}>admin@tivihub.com</div>
            <button className="text-xs mt-1 font-semibold" style={{color:"#ffb400"}}>Cambiar foto</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="fld"><label>Nombre completo</label><input defaultValue="Super Admin" /></div>
          <div className="fld"><label>Email</label><input defaultValue="admin@tivihub.com" /></div>
          <div className="fld"><label>Nombre de marca (sistema)</label><input defaultValue="TiviHub" /></div>
          <div className="fld"><label>Teléfono</label><input defaultValue="+52 555 000 0000" /></div>
          <div className="fld"><label>Nueva contraseña</label><input type="password" placeholder="Dejar vacío para no cambiar" /></div>
          <div className="fld"><label>Confirmar contraseña</label><input type="password" placeholder="Repetir contraseña" /></div>
        </div>
      </div>
    </div>
  )
}
