import { Suspense } from "react"
import SettingsContent from "./content"

export default function SettingsPage() {
  return (
    <Suspense fallback={null}>
      <SettingsContent />
    </Suspense>
  )
}
