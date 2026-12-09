// Kategorie katalogu: klucz w bazie (vehicle_type) <-> staly adres URL /ogloszenia/{slug}.
export type CategoryKey = "osobowe_dostawcze" | "ciezki_transport" | "maszyna" | "maszyna_przemyslowa"

export const CATEGORY_SLUGS: Record<CategoryKey, string> = {
  osobowe_dostawcze: "osobowe-i-dostawcze",
  ciezki_transport: "transport-ciezki",
  maszyna: "maszyny-budowlane",
  maszyna_przemyslowa: "maszyny-przemyslowe",
}

// Tytuly SEO stron kategorii (przed " | Fidens")
export const CATEGORY_SEO_TITLES: Record<CategoryKey, string> = {
  osobowe_dostawcze: "Samochody osobowe i dostawcze w leasingu – oferty",
  ciezki_transport: "Ciągniki siodłowe, ciężarówki i naczepy w leasingu – oferty",
  maszyna: "Maszyny budowlane w leasingu – koparki, ładowarki – oferty",
  maszyna_przemyslowa: "Maszyny przemysłowe w leasingu – obrabiarki CNC – oferty",
}

export function categoryPath(key: string | null | undefined): string {
  const slug = key ? CATEGORY_SLUGS[key as CategoryKey] : undefined
  return slug ? "/ogloszenia/" + slug : "/ogloszenia"
}
