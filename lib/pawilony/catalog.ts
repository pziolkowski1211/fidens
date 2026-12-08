// Jedno zrodlo prawdy: ceny brutto i nazwy pawilonow / domow modulowych.
// Uzywane przez strony /pawilony/* oraz przez akcje formularza kontaktowego (cena w mailu).
export interface PawilonInfo {
  nazwa: string
  cena: number // brutto, PLN
}

export const PAWILONY: Record<string, PawilonInfo> = {
  "dom-modulowy-40m2-10x4m": { nazwa: "Dom modulowy 40m2 (10x4m)", cena: 147000 },
  "domek-caloroczny-35m2-z-antresola": { nazwa: "Domek caloroczny 35m2 z antresola", cena: 158000 },
  "domek-modulowy-42m2-elewacja-palisandrowa": { nazwa: "Domek modulowy 42m2 (elewacja palisandrowa)", cena: 173000 },
  "pawilon-biurowy-24m2-8x3m": { nazwa: "Pawilon modulowy 24m2 (8x3m)", cena: 83000 },
  "pawilon-gastronomiczny-18m2-6x3m": { nazwa: "Pawilon gastronomiczny 18m2 (6x3m)", cena: 42000 },
}
