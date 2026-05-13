import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "TiviHub - CRM para resellers IPTV",
  description: "Plataforma SaaS CRM para resellers de servicios IPTV. Gestiona clientes, líneas, finanzas y automatiza con IA.",
  keywords: "IPTV, CRM, reseller IPTV, gestión IPTV, SaaS IPTV",
  openGraph: {
    title: "TiviHub - CRM para resellers IPTV",
    description: "Gestiona tu negocio IPTV con facturación, chat IA y automatización.",
    images: [{ url: "https://tivihub.com/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TiviHub - CRM para resellers IPTV",
    description: "Gestiona tu negocio IPTV con facturación, chat IA y automatización.",
    images: ["https://tivihub.com/og-image.png"],
  },
}

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
