export type LangCode = 'es' | 'en' | 'pt'
export type Currency = 'USD' | 'MXN' | 'EUR' | 'BRL'
export type ML = Record<LangCode, string>

export type PlanFeature = {
  t: ML
  ok: boolean
  tag: string
  tagStyle: 'demo' | 'chip' | ''
}

export type LandingPlan = {
  id: string
  name: string
  monthlyPrice: number
  annualPrice: number
  currency: Currency
  langVisibility: LangCode[]
  icon: string
  iconCls: 'free' | 'gold' | 'green'
  badge: ML
  badgeCls: string
  desc: ML
  btn: ML
  btnCls: string
  features: PlanFeature[]
  // Functional limits
  lines: number   // 999 = unlimited
  servers: number // 999 = unlimited
  chatAI: boolean
  telegram: boolean
  apiAuto: boolean
}

const STORAGE_KEY = 'tivihub_landing_plans'

export const DEFAULT_PLANS: LandingPlan[] = [
  {
    id: 'free', name: 'FREE',
    monthlyPrice: 0, annualPrice: 0, currency: 'USD',
    langVisibility: ['es', 'en', 'pt'],
    icon: 'bi-star', iconCls: 'free',
    badge: { es: '', en: '', pt: '' }, badgeCls: '',
    desc: {
      es: 'Explora el CRM completo con demo interactivo del agente IA incluido.',
      en: 'Explore the full CRM with an interactive AI agent demo included.',
      pt: 'Explore o CRM completo com demo interativo do agente de IA incluído.',
    },
    btn: { es: 'Comenzar gratis', en: 'Start free', pt: 'Começar grátis' },
    btnCls: 'pb-free',
    features: [
      { t: { es: 'CRM completo', en: 'Full CRM', pt: 'CRM completo' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Gestión de líneas', en: 'Line management', pt: 'Gestão de linhas' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'VOD y series', en: 'VOD & series', pt: 'VOD e séries' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Demo del agente IA', en: 'AI agent demo', pt: 'Demo do agente IA' }, ok: true, tag: 'DEMO', tagStyle: 'demo' },
      { t: { es: 'Chat IA real', en: 'Real AI chat', pt: 'Chat IA real' }, ok: false, tag: '', tagStyle: '' },
      { t: { es: 'Notificaciones Telegram', en: 'Telegram notifications', pt: 'Notificações Telegram' }, ok: false, tag: '', tagStyle: '' },
    ],
    lines: 10, servers: 1, chatAI: false, telegram: false, apiAuto: false,
  },
  {
    id: 'pro', name: 'PRO',
    monthlyPrice: 9.99, annualPrice: 7.99, currency: 'USD',
    langVisibility: ['es', 'en', 'pt'],
    icon: 'bi-rocket', iconCls: 'gold',
    badge: { es: 'Más popular', en: 'Most popular', pt: 'Mais popular' }, badgeCls: 'gold',
    desc: {
      es: 'Para resellers que quieren automatizar sus ventas con IA real.',
      en: 'For resellers who want to automate their sales with real AI.',
      pt: 'Para revendedores que querem automatizar suas vendas com IA real.',
    },
    btn: { es: 'Empezar con Pro', en: 'Start with Pro', pt: 'Começar com Pro' },
    btnCls: 'pb-pro',
    features: [
      { t: { es: 'Todo lo de Free', en: 'Everything in Free', pt: 'Tudo do Free' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: '2M tokens IA/mes', en: '2M AI tokens/mo', pt: '2M tokens IA/mês' }, ok: true, tag: 'real', tagStyle: 'chip' },
      { t: { es: '100 msgs Telegram/mes', en: '100 Telegram msgs/mo', pt: '100 msgs Telegram/mês' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Slug personalizable', en: 'Custom slug', pt: 'Slug personalizável' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Nombre del agente custom', en: 'Custom agent name', pt: 'Nome do agente personalizado' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Agente IA activo 24/7', en: 'AI agent active 24/7', pt: 'Agente IA ativo 24/7' }, ok: true, tag: '', tagStyle: '' },
    ],
    lines: 999, servers: 999, chatAI: true, telegram: true, apiAuto: false,
  },
  {
    id: 'biz', name: 'BUSINESS',
    monthlyPrice: 24.99, annualPrice: 19.99, currency: 'USD',
    langVisibility: ['es', 'en', 'pt'],
    icon: 'bi-building', iconCls: 'gold',
    badge: { es: 'Recomendado', en: 'Recommended', pt: 'Recomendado' }, badgeCls: 'gold',
    desc: {
      es: 'Para operaciones más grandes con mayor volumen de clientes.',
      en: 'For larger operations with higher client volume.',
      pt: 'Para operações maiores com maior volume de clientes.',
    },
    btn: { es: 'Empezar con Business', en: 'Start with Business', pt: 'Começar com Business' },
    btnCls: 'pb-biz',
    features: [
      { t: { es: 'Todo lo de Pro', en: 'Everything in Pro', pt: 'Tudo do Pro' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: '10M tokens IA/mes', en: '10M AI tokens/mo', pt: '10M tokens IA/mês' }, ok: true, tag: 'real', tagStyle: 'chip' },
      { t: { es: '500 msgs Telegram/mes', en: '500 Telegram msgs/mo', pt: '500 msgs Telegram/mês' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Multi-servidor ilimitado', en: 'Unlimited multi-server', pt: 'Multi-servidor ilimitado' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Finanzas avanzadas', en: 'Advanced finances', pt: 'Finanças avançadas' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Soporte prioritario', en: 'Priority support', pt: 'Suporte prioritário' }, ok: true, tag: '', tagStyle: '' },
    ],
    lines: 999, servers: 999, chatAI: true, telegram: true, apiAuto: false,
  },
  {
    id: 'ent', name: 'ENTERPRISE',
    monthlyPrice: 49.99, annualPrice: 39.99, currency: 'USD',
    langVisibility: ['es', 'en', 'pt'],
    icon: 'bi-crown', iconCls: 'green',
    badge: { es: 'Máxima escala', en: 'Maximum scale', pt: 'Escala máxima' }, badgeCls: 'green',
    desc: {
      es: 'Escala máxima con tokens configurables y SLA garantizado.',
      en: 'Maximum scale with configurable tokens and guaranteed SLA.',
      pt: 'Escala máxima com tokens configuráveis e SLA garantido.',
    },
    btn: { es: 'Contactar ventas', en: 'Contact sales', pt: 'Contatar vendas' },
    btnCls: 'pb-ent',
    features: [
      { t: { es: 'Todo lo de Business', en: 'Everything in Business', pt: 'Tudo do Business' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: '2,000 msgs Telegram/mes', en: '2,000 Telegram msgs/mo', pt: '2.000 msgs Telegram/mês' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Tokens configurables', en: 'Configurable tokens', pt: 'Tokens configuráveis' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Top-up independiente', en: 'Independent top-up', pt: 'Top-up independente' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'SLA garantizado', en: 'Guaranteed SLA', pt: 'SLA garantido' }, ok: true, tag: '', tagStyle: '' },
      { t: { es: 'Onboarding personalizado', en: 'Personalized onboarding', pt: 'Onboarding personalizado' }, ok: true, tag: '', tagStyle: '' },
    ],
    lines: 999, servers: 999, chatAI: true, telegram: true, apiAuto: true,
  },
]

export function getPlans(): LandingPlan[] {
  if (typeof window === 'undefined') return DEFAULT_PLANS
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (!s) return DEFAULT_PLANS
    const parsed = JSON.parse(s)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PLANS
  } catch { return DEFAULT_PLANS }
}

export function savePlans(plans: LandingPlan[]): void {
  if (typeof window === 'undefined') return
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(plans)) } catch { /* ignore */ }
}

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$', MXN: '$', EUR: '€', BRL: 'R$',
}
