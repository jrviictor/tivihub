# TiviHub — Plan de Desarrollo por Fases

> Stack: Next.js 16 + Supabase + Tailwind CSS 4 + TypeScript
> Ubicación: `C:\Users\Victor\Documents\Proyectos\tivihub`

---

## ✅ Completado

### ⚙️ Configuración Inicial
Proyecto Next.js, dependencias, .env, estructura, fuentes, tema, layout.

### 🗄️ Base de Datos (27 migraciones SQL)
001-024 (core CRM) + 025 (admin_settings) + 026 (seo_settings) + 027 (resellers campos extra).

### 🧩 Capa de Adaptadores
Interfaz IPTVPanelAdapter, MockAdapter, factory con IPTV_ADAPTER.

### 🔐 Autenticación
Login/Register con diseño OLED Puro + botón demo.

### 📊 Dashboard del Reseller
Sidebar flotante boxed, topbar flotante con scroll collapse, campana con hover fill.
Páginas completadas: Dashboard, Servidores (multi-panel dinámico), Líneas (CRUD con modales),
Finanzas (4 tabs con gráficos y períodos), Conversaciones (con toma de control),
Notificaciones, Blacklist, Settings (con avatar y marca), Entrenamiento IA (wizard tutoriales).

### 💬 Chat Público /c/[slug]
Layout sidebar 56px, modales Info/Precios/Pago/Instalación funcionales.

### 🛡️ Super Admin Panel (15 rutas)
Dashboard, Resellers, Planes (CRUD), Prompt base, Categorías, Perfil,
SEO global (metadatos, OG, GA, robots), Notificaciones, Audit Log.
Completadas: Keywords (CRUD con categorías y toggles), Ventas (tabla con KPIs y filtros),
Métodos de pago SA (CRUD con modal), Tickets (expandibles con toma de control),
Chat con resellers (UI completa con lista + mensajes).
Placeholder pendiente: Landing builder.

### Página Landing /landing ✅ COMPLETA
- Hero 2 columnas: texto centrado izq + mini-dashboard con tilt 3D, border dorado spinning, float animation
- Ticker pausable, Features grid, Chat demo, Pricing, Testimonials (era "Docs"), Stats bar, Footer
- Scroll reveal via IntersectionObserver, dot-grid fondo, pulseGlow glow hero
- Hero title: color:#fff plano. "centraliza" con gold gradient span pre-seeded en heroHTML
- Wave underline (hw): inserción DOM directa (`range.surroundContents`), hereda color/gradiente del texto
- Nav links con scrollTo() a secciones por ID (features, agent, pricing, testimonials)
- Footer links con scrollTo(). Nav responsive con white-space:nowrap + breakpoint 1150px
- `src/app/landing/layout.tsx` — server component con `export const metadata` para SEO estático
- **Site Builder Super Admin** (activo con clic en "Modo Super Admin"):
  - Walk DOM recursivo: todos los textos de la página son editables (contenteditable dinámico)
  - Tab SEO: siteTitle, description, keywords, ogTitle, ogDescription, ogImage, gaId, gtmId,
    texto del logo, imagen URL del logo — synced a `document.title` + meta tags via useEffect
  - Tab Colores: 6 CSS vars en tiempo real via `document.documentElement.style.setProperty`
  - `logoData` state `{ text, imgUrl }`: nav y footer renderizan img si hay URL, si no texto
    con últimos 3 chars en dorado (patrón: `text.slice(0,-3)` + `<span gold>text.slice(-3)</span>`)
  - Editor de Planes: overlay modal con tabs por plan, edición de nombre, precios mensual/anual,
    badge+color, icono Bootstrap+color, descripción, botón+estilo, características con toggle ✓/✗,
    tags ciclo (ninguno→DEMO→chip→ninguno), agregar/eliminar características, eliminar plan
  - Grid de planes dinámico `repeat(N,1fr)` — se reagrupa al agregar/borrar planes

---

## ⏳ Pendiente

| Sección | Detalle |
|---------|---------|
| **Chat público** | Integrar IA real (DeepSeek/Claude) + anti-abuso + HITL |
| **Entrenamiento IA** | Conectar con Supabase |
| **Responsive** | Ajustes finales en todas las pantallas |
| **Despliegue** | Cloudflare, VPS, Dokploy, Supabase cloud, Telegram |
| **Adaptadores reales** | XtreamMastersAdapter, XtreamUIAdapter, XuiOneAdapter |
