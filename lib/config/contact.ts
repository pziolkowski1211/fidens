// Dane kontaktowe wyswietlane na stronie.
// Telefon: wpisz numer (np. "+48 600 000 000") dopiero gdy bedzie prawdziwy.
// Dopoki jest pusty, przyciski "Zadzwon" nie sa pokazywane.
// TYMCZASOWY numer-zaslepka (do zmiany przed startem produkcyjnym).
export const CONTACT_PHONE: string = "+48 000 000 000"

export function phoneHref(): string {
  return "tel:" + CONTACT_PHONE.replace(/[^+\d]/g, "")
}