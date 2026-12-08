// Podpowiedzi marek i modeli w panelu admina (lista rozwijana przy polach, mozna tez wpisac wlasne).
import { VEHICLE_CATALOG } from "./catalog"
import { formatBrand, modelGroup } from "./format"

export function brandSuggestions(category: string): string[] {
  const names = new Set<string>()
  for (const s of VEHICLE_CATALOG) {
    if (s.category === category) names.add(formatBrand(s.brand))
  }
  return Array.from(names).sort((a, b) => a.localeCompare(b, "pl"))
}

export function modelSuggestions(category: string, brand: string): string[] {
  const key = brand.trim().toLowerCase()
  if (!key) return []
  const names = new Set<string>()
  for (const s of VEHICLE_CATALOG) {
    if (s.category === category && s.model && s.brand.toLowerCase() === key) {
      names.add(modelGroup(s.brand, s.model))
    }
  }
  return Array.from(names).sort((a, b) => a.localeCompare(b, "pl", { numeric: true }))
}
