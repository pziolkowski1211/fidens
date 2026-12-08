// Dane firmy wyswietlane w stopce.
// Pole puste ("") = wiersz nie jest pokazywany. Uzupelnij po konsultacji z prawnikiem
// (nazwa i forma prawna, NIP, adres, e-mail). Telefon jest w lib/config/contact.ts.
export const COMPANY = {
  legalName: "", // np. pelna nazwa firmy / spolki
  nip: "",
  address: "", // adres do publikacji (moze byc adres korespondencyjny)
  email: "", // np. kontakt@fidens.pl - wpisz dopiero gdy skrzynka istnieje
  registry: "", // np. "CEIDG" albo "KRS 0000000000"
}

export const hasCompanyData = (): boolean =>
  Boolean(COMPANY.legalName || COMPANY.nip || COMPANY.address || COMPANY.email || COMPANY.registry)
