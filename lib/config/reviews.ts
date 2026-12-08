// Opinie klientow pokazywane na stronie glownej.
// Dodawaj WYLACZNIE prawdziwe opinie, za zgoda klienta na publikacje (zob. lista kontrolna w PROJEKT.md).
// Pusta lista = sekcja "Opinie" jest ukryta.
export type Review = {
  author: string // np. "Jan K., firma budowlana" - tak, jak klient zgodzil sie podpisac
  text: string
  rating?: number // 1-5, opcjonalnie
  source?: string // np. "Google"
}

export const REVIEWS: Review[] = []
