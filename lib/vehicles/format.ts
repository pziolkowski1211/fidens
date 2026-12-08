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

// Slowa dopiski (nadwozie, naped, skrzynia, silnik), ktore nie sa czescia nazwy modelu
const MODEL_NOISE = new Set([
  "allroad", "avant", "kombi", "combi", "sedan", "limousine", "sportback", "touring", "variant", "estate",
  "cabrio", "cabriolet", "coupe", "hatchback", "liftback", "quattro", "xdrive", "sdrive", "4matic", "4motion",
  "dsg", "s-tronic", "tiptronic", "automat", "tdi", "tsi", "tfsi", "cdi", "crdi", "hdi", "bluehdi", "mhev", "phev",
  "hybrid", "awd", "4x4",
])

// Nazwa bazowa modelu do grupowania w wyszukiwarce: "A6 Allroad", "a6-allroad" i "A6 Avant 3.0 TDI quattro" -> "A6"
export function baseModel(raw: string | null | undefined): string {
  const formatted = formatModel(raw)
  if (!formatted) return ""
  const tokens = formatted.split(/\s+/).filter((t, i) => {
    const l = t.toLowerCase()
    if (i > 0 && /^\d{2,3}[a-z]{1,3}$/.test(l)) return false // kod silnika, np. 220d, 40tdi
    if (MODEL_NOISE.has(l)) return false
    if (/^\d\.\d$/.test(l)) return false // pojemnosc silnika, np. 2.0
    if (/^[xs]drive\d*[a-z]?$/.test(l)) return false // xDrive30d, sDrive20i
    if (/^\d{2,3}(kw|km|ps|hp)$/.test(l)) return false
    return true
  })
  // koncowe 2-4 cyfrowe numery to zwykle wersja/silnik (np. "Sprinter 519", "Q5 40"), a nie nazwa modelu
  while (tokens.length > 1 && /^\d{2,4}$/.test(tokens[tokens.length - 1])) tokens.pop()
  return tokens.length ? tokens.join(" ") : formatted
}

// Grupa modelu jak na Otomoto: "320d" -> "Seria 3", "C 220 d" -> "Klasa C", "A6 Avant" -> "A6".
// Uzywana do grupowania w wyszukiwarce i do filtrowania listy ogloszen.
export function modelGroup(brand: string | null | undefined, raw: string | null | undefined): string {
  const base = baseModel(raw)
  if (!base) return ""
  const b = (brand ?? "").toLowerCase()
  // Do rozpoznawania serii/klas liczy sie caly zapis ("C 220 d", "530i"), tylko bez dopisek typu xDrive/4Matic
  const compact = formatModel(raw)
    .split(/\s+/)
    .filter((t) => !MODEL_NOISE.has(t.toLowerCase()) && !/^[xs]drive\d*[a-z]?$/i.test(t))
    .join("")
    .toLowerCase()
    .replace(/-+/g, "")

  if (b === "bmw") {
    let m = compact.match(/^(?:seria|series|serie)([1-8])$/) || compact.match(/^([1-8])(?:seria|series|serie)$/)
    if (!m) m = compact.match(/^m?([1-8])\d{2}[a-z]{0,4}$/) // 320d, 530i, M340i, 118d
    if (!m) m = compact.match(/^(?:seria|series|serie)([1-8])/) || compact.match(/^([1-8])(?:seria|series|serie)/) // "5 Series 530d"
    if (m) return "Seria " + m[1]
  }

  if (b.startsWith("mercedes")) {
    let m = compact.match(/^(?:klasa|class)([abcesvgx])$/) || compact.match(/^([abcesvgx])(?:klasa|class)$/)
    if (!m) m = compact.match(/^([abcesgvx])\d{2,3}[a-z]{0,4}$/) // A180, C220d, E300, S500
    if (m) return "Klasa " + m[1].toUpperCase()
    if (compact.startsWith("amggt")) return "AMG GT"
    const suv = compact.match(/^(cla|cls|gla|glb|glc|gle|gls|glk|slk|slc|sl|ml|eqa|eqb|eqc|eqe|eqs|eqv)/)
    if (suv) return suv[1].toUpperCase()
  }

  return base
}

// Rozbija wpisany model na grupe i wariant: "A6 Allroad" -> model "A6", wariant "Allroad";
// "320d xDrive" (BMW) -> model "Seria 3", wariant "320d xDrive". Wpisany wczesniej wariant ma pierwszenstwo.
export function splitModelVariant(
  brand: string | null | undefined,
  rawModel: string | null | undefined,
  rawVariant: string | null | undefined
): { model: string; variant: string | null } {
  const raw = (rawModel ?? "").trim()
  const formatted = formatModel(raw)
  const group = modelGroup(brand, raw) || formatted
  let variant = (rawVariant ?? "").trim()
  // "3 Series", "Klasa C" itp. to tylko inny zapis grupy - nie ma czego dopisywac do wariantu
  const restatesGroup = /^(?:[1-8][\s-]?(?:series|seria|serie)|(?:series|seria|serie)[\s-]?[1-8]|(?:klasa|class)[\s-]?[a-z]|[a-z][\s-]?(?:klasa|class))$/i.test(formatted)
  if (!variant && formatted && !restatesGroup && group.toLowerCase() !== formatted.toLowerCase()) {
    if (formatted.toLowerCase().startsWith(group.toLowerCase())) {
      variant = formatted.slice(group.length).trim()
    } else {
      // "5 Series 530d xDrive" -> bez poczatkowego "5 Series" zostaje "530d xDrive"
      const rest = formatted.replace(/^(?:[1-8][\s-]?(?:series|seria|serie)|(?:series|seria|serie)[\s-]?[1-8]|(?:klasa|class)[\s-]?[a-z]|[a-z][\s-]?(?:klasa|class))(?=\s|$)\s*/i, "").trim()
      variant = rest && rest.toLowerCase() !== formatted.toLowerCase() ? rest : raw
    }
  }
  return { model: group, variant: variant || null }
}
