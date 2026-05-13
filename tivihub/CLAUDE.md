# TiviHub — CLAUDE.md v3.6

> Proyecto: CRM SaaS para resellers IPTV
> Stack: Next.js 16 + Supabase + Tailwind CSS 4 + TypeScript

## Stack técnico
Next.js 16 App Router, Supabase (PostgreSQL + Auth), Tailwind CSS 4, TypeScript, Tabler Icons, Bootstrap Icons.

## Diseño UI
Tema OLED Puro (fondo #000, acento #ffb400). Bordes 0.5px. Sidebar y topbar flotantes boxed con scroll collapse.

## Rutas del sistema (~30 rutas)
- `/` Login | `/dashboard` Dashboard reseller | `/connect` Servidores | `/lines` Líneas
- `/finances` Finanzas 4 tabs | `/conversations` Chat clientes | `/notifications` Notificaciones
- `/blacklist` | `/settings` | `/ai-training` | `/c/[slug]` Chat público
- `/admin/*` 15 rutas de administración | `/landing` Página pública

## Reglas críticas
- Border 0.5px siempre
- Sin hardcodear secrets
- JWT validado en cada API Route
- Tutoriales cargar UNO a la vez
- Pre-filter de IA antes del LLM
- Human-in-the-loop para ventas sin API
- Patrón Adaptador para paneles IPTV

## Variables de entorno
NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, TELEGRAM_BOT_TOKEN, AI_BASE_URL, IPTV_ADAPTER=mock

## Landing page — arquitectura clave
- `src/app/landing/layout.tsx` — server component, `export const metadata` SEO estático
- `src/app/landing/page.tsx` — `"use client"`, todo en un componente (~1700 líneas)
- `seoData` state: siteTitle, description, keywords, ogTitle, ogDescription, ogImage, gaId, gtmId
- `logoData` state: `{ text: string, imgUrl: string }` — logo en nav y footer
  - Render: si imgUrl → `<img>`; si no → `text.slice(0,-3)` + `<span gold>text.slice(-3)</span>`
- `heroHTML` state: `Record<LangCode, string>` — hero title editable por idioma
- Wave underline `.hw`: inserción con `range.surroundContents(hwSpan)`, hereda color del texto padre
- Nav/footer scroll: `scrollTo(id)` → `document.getElementById(id)?.scrollIntoView({behavior:'smooth'})`

---

## Biblioteca compartida: src/lib/plans.ts
Tipos y helpers para los planes SaaS de la landing. Usada por `/admin/plans` y `/landing`.

```ts
type LangCode = 'es' | 'en' | 'pt'
type Currency = 'USD' | 'MXN' | 'EUR' | 'BRL'
type ML = Record<LangCode, string>                          // campo multilenguaje
type PlanFeature = { t: ML; ok: boolean; tag: string; tagStyle: 'demo'|'chip'|'' }
type LandingPlan = {
  id: string; name: string; monthlyPrice: number; annualPrice: number
  currency: Currency; langVisibility: LangCode[]
  icon: string; iconCls: 'free'|'gold'|'green'; badge: ML; badgeCls: string
  desc: ML; btn: ML; btnCls: string; features: PlanFeature[]
  lines: number; servers: number; chatAI: boolean; telegram: boolean; apiAuto: boolean
}
const STORAGE_KEY = 'tivihub_landing_plans'
getPlans(): LandingPlan[]   // localStorage → DEFAULT_PLANS fallback
savePlans(plans): void
CURRENCY_SYMBOLS: Record<Currency, string>
```

---

## Base de Datos — Migraciones existentes (027)

| # | Tabla | Descripción |
|---|-------|-------------|
| 001 | `resellers` | Usuarios del CRM (resellers + super_admin) |
| 002 | `plans` | Planes IPTV **por reseller** (duración, precio, conexiones) — NO son los planes SaaS de la landing |
| 003 | `plan_periods` | Períodos de facturación por plan |
| 004 | `servers` | Servidores IPTV vinculados al reseller |
| 005 | `plan_payment_requests` | Solicitudes de pago de planes |
| 006 | `credit_purchases` | Compras de créditos |
| 007 | `tickets` | Tickets de soporte (estado, prioridad, servidor, cliente) — falta campo cortesía |
| 008 | `transactions` | Transacciones financieras |
| 009 | `extended_line_data` | Datos extra de líneas IPTV |
| 010 | `line_history` | Historial de cambios de líneas |
| 011 | `chat_sessions` | Sesiones del chat público /c/[slug] |
| 012 | `chat_messages` | Mensajes del chat público |
| 013 | `blacklist` | Lista negra de IPs / fingerprints |
| 014 | `chat_abuse_logs` | Logs de abuso en el chat |
| 015 | `notifications` | Notificaciones del sistema |
| 016 | `audit_logs` | Auditoría de acciones SA |
| 017 | `audit_log_deletions` | Log de eliminaciones en auditoría |
| 018 | `referrals` | Sistema de referidos |
| 019 | `landing_config` | Configuración genérica de la landing (clave-valor) |
| 020 | `payment_methods` | Métodos de pago configurados por SA |
| 021 | `spam_keywords` | Keywords de spam para filtro IA |
| 022 | `installation_categories` | Categorías de tutoriales de instalación |
| 023 | `installation_subcategories` | Subcategorías de tutoriales |
| 024 | `installation_tutorials` | Tutoriales individuales |
| 025 | `admin_settings` | Configuración global de administración |
| 026 | `seo_settings` | Configuración SEO global |
| 027 | `resellers` (campos extra) | Campos adicionales: avatar, slug, telegram_id, etc. |

---

## Migraciones PENDIENTES (028+)

### 028_landing_plans.sql — Planes SaaS de la landing
Almacena los planes que se muestran en `/landing`. Actualmente en `localStorage` (`tivihub_landing_plans`). Cuando se implemente persistencia en DB, usar esta tabla.

```sql
CREATE TABLE landing_plans (
  id text PRIMARY KEY,                        -- 'free' | 'pro' | 'biz' | 'ent' | custom
  name text NOT NULL,
  monthly_price decimal(10,2) DEFAULT 0,
  annual_price decimal(10,2) DEFAULT 0,
  currency text DEFAULT 'USD',               -- USD | MXN | EUR | BRL
  lang_visibility text[] DEFAULT '{es,en,pt}',
  icon text DEFAULT 'bi-star',
  icon_cls text DEFAULT 'free',
  badge_es text DEFAULT '',
  badge_en text DEFAULT '',
  badge_pt text DEFAULT '',
  badge_cls text DEFAULT '',
  desc_es text NOT NULL,
  desc_en text NOT NULL,
  desc_pt text NOT NULL,
  btn_es text NOT NULL,
  btn_en text NOT NULL,
  btn_pt text NOT NULL,
  btn_cls text DEFAULT 'pb-free',
  features jsonb DEFAULT '[]',               -- [{t:{es,en,pt}, ok, tag, tagStyle}]
  lines integer DEFAULT 0,
  servers integer DEFAULT 0,
  chat_ai boolean DEFAULT false,
  telegram boolean DEFAULT false,
  api_auto boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  activo boolean DEFAULT true,
  updated_at timestamp DEFAULT now()
);
-- Solo SA puede escribir; lectura pública
ALTER TABLE landing_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sa_write" ON landing_plans FOR ALL USING (
  EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin')
);
CREATE POLICY "public_read" ON landing_plans FOR SELECT USING (activo = true);
```

### 029_tickets_cortesia.sql — Campos de cortesía en tickets
El sistema de tickets tiene 3 modos de cortesía (none / auto / manual). Los campos se agregan a la tabla `tickets` existente.

```sql
ALTER TABLE tickets
  ADD COLUMN IF NOT EXISTS cortesia_modo text DEFAULT 'none',  -- 'none' | 'auto' | 'manual'
  ADD COLUMN IF NOT EXISTS cortesia_paquete text,
  ADD COLUMN IF NOT EXISTS cortesia_server_id uuid REFERENCES servers(id),
  ADD COLUMN IF NOT EXISTS cortesia_notas text,
  ADD COLUMN IF NOT EXISTS cortesia_at timestamp;
```

### 030_conversation_labels.sql — Etiquetas de conversaciones
El módulo de conversaciones permite etiquetar chats. Las etiquetas por defecto (Nuevo, VIP, Interesado, Sin respuesta, Cerrado) son protegidas (is_default = true).

```sql
CREATE TABLE conversation_labels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  name text NOT NULL,
  color text DEFAULT '#ffb400',              -- color hex
  is_default boolean DEFAULT false,          -- protegidas de eliminación
  sort_order integer DEFAULT 0,
  created_at timestamp DEFAULT now()
);
ALTER TABLE conversation_labels ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON conversation_labels FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON conversation_labels FOR ALL USING (
  EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin')
);

-- Agregar label a chat_sessions
ALTER TABLE chat_sessions
  ADD COLUMN IF NOT EXISTS label_id uuid REFERENCES conversation_labels(id) ON DELETE SET NULL;
```

