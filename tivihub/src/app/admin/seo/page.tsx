"use client"

import { IconSearch, IconDeviceFloppy } from "@tabler/icons-react"

export default function AdminSeoPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-base font-bold" style={{letterSpacing:"-0.3px"}}>SEO</div>
          <div className="text-xs mt-0.5" style={{color:"var(--fg-muted)",fontFamily:"var(--font-mono)"}}>Configuración de posicionamiento y metadatos del sitio</div>
        </div>
        <button className="btn btn-primary btn-sm"><IconDeviceFloppy size={13} /> Guardar cambios</button>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl p-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <h3 className="text-sm font-semibold flex items-center gap-1.5 mb-3"><IconSearch size={14} /> Metadatos globales</h3>
          <div className="space-y-3">
            <div className="fld"><label>Título del sitio</label><input defaultValue="TiviHub - CRM para resellers IPTV" /></div>
            <div className="fld"><label>Descripción</label><textarea rows={2} defaultValue="Plataforma SaaS CRM para resellers de servicios IPTV. Gestiona clientes, líneas, finanzas y automatiza con IA." /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="fld"><label>Palabras clave (keywords)</label><textarea rows={2} defaultValue="IPTV, CRM, reseller IPTV, gestión IPTV, SaaS IPTV" /></div>
              <div className="fld"><label>Autor / Organización</label><input defaultValue="TiviHub" /></div>
            </div>
          </div>
        </div>

        <div className="rounded-xl p-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <h3 className="text-sm font-semibold flex items-center gap-1.5 mb-3"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg> Open Graph / Redes</h3>
          <div className="space-y-3">
            <div className="fld"><label>Título OG (para compartir en redes)</label><input defaultValue="TiviHub - CRM para resellers IPTV" /></div>
            <div className="fld"><label>Descripción OG</label><textarea rows={2} defaultValue="Gestiona tu negocio IPTV con facturación, chat IA y automatización." /></div>
            <div className="fld"><label>URL de imagen OG (1200x630px)</label><input defaultValue="https://tivihub.com/og-image.png" placeholder="https://..." /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="fld"><label>Twitter handle</label><input defaultValue="@tivihub" /></div>
              <div className="fld"><label>Facebook App ID</label><input placeholder="Opcional" /></div>
            </div>
          </div>
        </div>

        <div className="rounded-xl p-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <h3 className="text-sm font-semibold flex items-center gap-1.5 mb-3"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> Indexación y robots</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b" style={{borderColor:"var(--border)"}}>
              <div><div className="text-sm font-medium">Indexar sitio en buscadores</div><div className="text-xs" style={{color:"var(--fg-muted)"}}>Permite que Google y otros buscadores indexen el sitio</div></div>
              <label><input type="checkbox" defaultChecked style={{accentColor:"#ffb400"}} /></label>
            </div>
            <div className="flex items-center justify-between py-2 border-b" style={{borderColor:"var(--border)"}}>
              <div><div className="text-sm font-medium">Seguir enlaces (follow)</div><div className="text-xs" style={{color:"var(--fg-muted)"}}>Permite que los buscadores sigan los enlaces del sitio</div></div>
              <label><input type="checkbox" defaultChecked style={{accentColor:"#ffb400"}} /></label>
            </div>
            <div className="flex items-center justify-between py-2 border-b" style={{borderColor:"var(--border)"}}>
              <div><div className="text-sm font-medium">Noindex en chats públicos (/c/[slug])</div><div className="text-xs" style={{color:"var(--fg-muted)"}}>Ya configurado en next.config.ts y layout</div></div>
              <label><input type="checkbox" defaultChecked disabled style={{accentColor:"#ffb400"}} /></label>
            </div>
            <div className="fld"><label>robots.txt personalizado</label><textarea rows={3} defaultValue={`User-agent: *\nAllow: /\nDisallow: /c/\nDisallow: /admin/\nDisallow: /api/`} /></div>
            <div className="fld"><label>Sitemap URL</label><input defaultValue="https://tivihub.com/sitemap.xml" /></div>
          </div>
        </div>

        <div className="rounded-xl p-4" style={{background:"var(--bg-card)",border:"0.5px solid var(--border)"}}>
          <h3 className="text-sm font-semibold flex items-center gap-1.5 mb-3"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg> Google Analytics / Verificación</h3>
          <div className="space-y-3">
            <div className="fld"><label>Google Analytics ID (G-XXXXXXX)</label><input placeholder="G-XXXXXXXX" /></div>
            <div className="fld"><label>Google Tag Manager ID (GTM-XXXXXXX)</label><input placeholder="GTM-XXXXXXX" /></div>
            <div className="fld"><label>Meta tag de verificación (Google Search Console)</label><input placeholder="&lt;meta name=&quot;google-site-verification&quot; content=&quot;...&quot; /&gt;" /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
