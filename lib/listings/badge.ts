// Znaczek "Nowe" jest widoczny tylko przez 5 dni od dodania ogloszenia (potem znika sam).
// Pozostale znaczki (np. "Promocja") nie wygasaja.
export const NEW_BADGE_DAYS = 5

export function visibleBadge(badge: string | null, createdAt: string | null | undefined, now: number = Date.now()): string | null {
  if (!badge) return null
  if (badge !== "Nowe") return badge
  if (!createdAt) return badge
  const ageDays = (now - new Date(createdAt).getTime()) / 86400000
  return ageDays <= NEW_BADGE_DAYS ? badge : null
}
