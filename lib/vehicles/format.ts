// Ladne nazwy marek i modeli do WYSWIETLANIA (wartosci w bazie i w adresach URL zostaja bez zmian).
// Nazwy wpisane recznie z wielkimi literami (np. "Mercedes-Benz", "ID.3") zostawiamy jak sa.
// Nazwy "slugowe" (np. "audi", "a6-allroad") zamieniamy na czytelne ("Audi", "A6 Allroad").

const BRAND_EXCEPTIONS: Record<string, string> = {
  bmw: "BMW",
  mg: "MG",
  ds: "DS",
  man: "MAN",
  daf: "DAF",
  jcb: "JCB",
  byd: "BYD",
  gmc: "GMC",
  ktm: "KTM",
  cat: "CAT",
  mini: "Mini",
  "mercedes-benz": "Mercedes-Benz",
  "rolls-royce": "Rolls-Royce",
  "alfa-romeo": "Alfa Romeo",
  "land-rover": "Land Rover",
  "aston-martin": "Aston Martin",
}

const MODEL_EXCEPTIONS: Record<string, string> = {
  "t-roc": "T-Roc",
  "t-cross": "T-Cross",
  "c-hr": "C-HR",
  "e-tron": "e-tron",
  "mach-e": "Mach-E",
  "mustang-mach-e": "Mustang Mach-E",
  "id.3": "ID.3",
  "id.4": "ID.4",
  "id.5": "ID.5",
  "id-3": "ID.3",
  "id-4": "ID.4",
  "id-5": "ID.5",
}

// Skroty, ktore piszemy wielkimi literami
const UPPER_TOKENS = new Set([
  "cla", "cls", "gla", "glb", "glc", "gle", "gls", "eqa", "eqb", "eqc", "eqe", "eqs",
  "slk", "slc", "amg", "gti", "gtd", "gt", "suv", "rs", "ev", "vw", "cx", "mx", "hr", "xl", "xc", "tdi", "tsi",
])

function hasUpper(s: string): boolean {
  return s !== s.toLowerCase()
}

function titleCase(token: string): string {
  return token.charAt(0).toUpperCase() + token.slice(1)
}

export function formatBrand(raw: string | null | undefined): string {
  const s = (raw ?? "").trim()
  if (!s) return ""
  if (hasUpper(s)) return s
  const key = s.toLowerCase().replace(/\s+/g, "-")
  if (BRAND_EXCEPTIONS[key]) return BRAND_EXCEPTIONS[key]
  return s
    .split(/(\s+|-)/)
    .map((part) => (part === "-" || /^\s+$/.test(part) ? part : BRAND_EXCEPTIONS[part] ?? titleCase(part)))
    .join("")
}

export function formatModel(raw: string | null | undefined): string {
  const s = (raw ?? "").trim()
  if (!s) return ""
  if (hasUpper(s)) return s
  const key = s.toLowerCase().replace(/\s+/g, "-")
  if (MODEL_EXCEPTIONS[key]) return MODEL_EXCEPTIONS[key]

  const tokens = key.split("-").filter(Boolean)
  const out: string[] = []
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i]
    const next = tokens[i + 1]
    let word: string
    if (/\d/.test(t) && /[a-z]/.test(t) && t.length <= 5) {
      word = t.toUpperCase() // a6, x5, q3, xc60, rav4
    } else if (UPPER_TOKENS.has(t)) {
      word = t.toUpperCase()
    } else if (MODEL_EXCEPTIONS[t]) {
      word = MODEL_EXCEPTIONS[t]
    } else {
      word = titleCase(t)
    }
    out.push(word)
    if (next !== undefined) {
      // laczniki zostaja tylko w ukladach typu "CX-5" (skrot + cyfra) lub "T-Roc" (1 litera + slowo)
      const keepHyphen = (t.length <= 2 && /^[a-z]+$/.test(t) && /^\d{1,2}$/.test(next)) || (t.length === 1 && /^[a-z]+$/.test(t))
      out.push(keepHyphen ? "-" : " ")
    }
  }
  return out.join("")
}
