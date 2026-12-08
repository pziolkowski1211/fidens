import { formatBrand, splitModelVariant } from "@/lib/vehicles/format"

export interface NameRow {
  id: string
  title: string
  brand: string | null
  model: string | null
  variant: string | null
}

export interface NameChange {
  id: string
  title: string
  from: { brand: string | null; model: string | null; variant: string | null }
  to: { brand: string | null; model: string | null; variant: string | null }
}

// Liczy znormalizowana marke / model / wariant (te same reguly co formularz dodawania ogloszenia)
export function computeChange(row: NameRow): NameChange | null {
  if (!row.brand && !row.model) return null
  const brand = row.brand ? formatBrand(row.brand.trim()) : row.brand
  const split = splitModelVariant(row.brand, row.model, row.variant)
  const to = {
    brand: brand || null,
    model: row.model ? split.model || null : null,
    variant: split.variant,
  }
  const from = { brand: row.brand, model: row.model, variant: row.variant || null }
  if (to.brand === from.brand && to.model === from.model && to.variant === from.variant) return null
  return { id: row.id, title: row.title, from, to }
}
