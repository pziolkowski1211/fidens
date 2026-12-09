// Dane firmy wyswietlane w stopce.
// Pole puste ("") = wiersz nie jest pokazywany. Uzupelnij po konsultacji z prawnikiem
// (nazwa i forma prawna, NIP, adres, e-mail). Telefon jest w lib/config/contact.ts.
export const COMPANY = {
  legalName: "CAPITAL LEASE sp. z o.o.", // Fidens jest marka tej spolki
  nip: "5252830790",
  address: "ul. Rumiankowa 11A/2, 05-077 Warszawa", // siedziba spolki
  email: "biuro@fidens.pl", // skrzynka musi istniec przed startem produkcyjnym
  registry: "KRS 0000852868", // sad rejestrowy / numer KRS; REGON 386664407 jest tylko w regulaminie
}

export const hasCompanyData = (): boolean =>
  Boolean(COMPANY.legalName || COMPANY.nip || COMPANY.address || COMPANY.email || COMPANY.registry)
