// Odpowiedzi na pytanie "Skad wiesz o Fidens?" w formularzu kontaktowym (opcjonalne).
export const HEARD_FROM_OPTIONS = [
  { value: "google", label: "Wyszukiwarka Google" },
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "polecenie", label: "Polecenie znajomego lub firmy" },
  { value: "inne", label: "Inne" },
] as const

export function isHeardFrom(v: string): boolean {
  return HEARD_FROM_OPTIONS.some((o) => o.value === v)
}

export function heardFromLabel(v: string | null | undefined): string {
  return HEARD_FROM_OPTIONS.find((o) => o.value === v)?.label ?? ""
}
