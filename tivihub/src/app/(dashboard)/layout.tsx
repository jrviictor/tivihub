import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import DashboardShell from "./DashboardShell"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Skip auth check in demo mode
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("placeholder")) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect("/login")
    return <DashboardShell userEmail={user.email}>{children}</DashboardShell>
  }
  return <DashboardShell userEmail="demo@tivihub.com">{children}</DashboardShell>
}
