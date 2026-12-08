import { formatBrand, modelGroup } from "@/lib/vehicles/format"
import type { CSSProperties } from "react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import Navbar from "../components/Navbar"
import type { FuelType, TransmissionType } from "@/lib/supabase/types"
import { visibleBadge } from "@/lib/listings/badge"
import ListingFilters, { type FilterOption } from "./ListingFilters"
import { createClient } from "@/lib/supabase/server"
import { calculateShowcaseRate, calculateRateWithDownPayment } from "@/lib/leasing/calculator"

type CategoryKey = "osobowe_dostawcze" | "ciezki_transport" | "maszyna" | "maszyna_przemyslowa"
type IconName = "car" | "truck" | "excavator" | "cog" | "building"

interface PageProps {
  searchParams: Promise<{
    marka?: string
    model?: string
    q?: string
    kategoria?: string
    rata_max?: string
    wplata?: string
    sort?: string
    paliwo?: string
    skrzynia?: string
    rok_od?: string
    rok_do?: string
    typ?: string
    stan?: string
  }>
}

interface CategoryInfo {
  key: CategoryKey
  name: string
  desc: string
  metaDesc: string
  isMachine: boolean
  icon: IconName
  image: string
  banner?: string
  bannerShade?: "strong"
}

interface ListingCard {
  id: string
  slug: string
  title: string
  brand: string | null
  model: string | null
  year: number | null
  mileage_km: number | null
  fuel: string | null
  power_hp: number | null
  engine_cc: number | null
  transmission: string | null
  rate: number | null
  badge: string | null
  vehicle_type: string | null
  condition: string | null
  cover_url: string | null
  is_marza: boolean
}

interface RawListingRow {
  id: string
  slug: string
  title: string
  brand: string | null
  model: string | null
  year: number | null
  mileage_km: number | null
  fuel: string | null
  power_hp: number | null
  engine_cc: number | null
  transmission: string | null
  price_pln: number | null
  vat_type: string | null
  badge: string | null
  created_at: string
  vehicle_type: string | null
  transport_kind: string | null
  vehicle_condition: string | null
  listing_images: { url: string; is_cover: boolean }[] | null
}

const CATEGORIES: CategoryInfo[] = [
  {
    key: "osobowe_dostawcze",
    name: "Osobowe i dostawcze do 3,5 t",
    desc: "Samochody osobowe, SUV-y, vany i busy dostawcze do 3,5 t.",
    metaDesc: "Samochody osobowe i dostawcze do 3,5 t dost\u0119pne w leasingu i finansowaniu na Fidens.pl.",
    isMachine: false,
    icon: "car",
    image: "/kategorie/osobowe.jpg",
    banner: "/kategorie/banner-osobowe.jpg",
  },
  {
    key: "ciezki_transport",
    name: "Transport ci\u0119\u017cki",
    desc: "Ci\u0105gniki siod\u0142owe, samochody ci\u0119\u017carowe powy\u017cej 3,5 t i naczepy.",
    metaDesc: "Ci\u0105gniki siod\u0142owe, samochody ci\u0119\u017carowe i naczepy w leasingu i finansowaniu na Fidens.pl.",
    isMachine: false,
    icon: "truck",
    image: "/kategorie/transport-ciezki.jpg",
    banner: "/kategorie/banner-transport-ciezki.jpg",
  },
  {
    key: "maszyna",
    name: "Maszyny budowlane",
    desc: "Koparki, \u0142adowarki i inne maszyny budowlane.",
    metaDesc: "Koparki, \u0142adowarki i inne maszyny budowlane w leasingu i finansowaniu na Fidens.pl.",
    isMachine: true,
    icon: "excavator",
    image: "/kategorie/maszyny-budowlane.jpg",
    banner: "/kategorie/banner-maszyny-budowlane.jpg",
  },
  {
    key: "maszyna_przemyslowa",
    name: "Maszyny przemys\u0142owe",
    desc: "Nowe obrabiarki CNC, strugarki i maszyny do obr\u00f3bki drewna.",
    metaDesc: "Nowe obrabiarki CNC, strugarki i maszyny do obr\u00f3bki drewna w leasingu i finansowaniu na Fidens.pl.",
    isMachine: true,
    icon: "cog",
    image: "/kategorie/maszyny-przemyslowe.jpg",
    banner: "/kategorie/banner-maszyny-przemyslowe.jpg",
    bannerShade: "strong",
  },
]

const PAVILION_DESC = "Pawilony modu\u0142owe z finansowaniem leasingowym."

// Klasy ukladu kafelkow (lg: 3 + 2 wysrodkowane w drugim rzedzie)
const TILE_LAYOUT = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2 lg:col-start-2",
  "sm:col-span-2 lg:col-span-2",
]

function findCategory(value?: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.key === value)
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams
  const { marka, model, q } = params
  const kategoria = findCategory(params.kategoria)

  let title = "Og\u0142oszenia \u2014 wybierz kategori\u0119 \u2014 Fidens"
  let description = "Samochody osobowe i dostawcze, transport ci\u0119\u017cki, maszyny budowlane i przemys\u0142owe oraz pawilony modu\u0142owe \u2014 oferty leasingu i finansowania na Fidens.pl."
  let url = "https://fidens.pl/ogloszenia"
  let canonical: string | undefined = "https://fidens.pl/ogloszenia"

  if (marka && model) {
    title = `Oferty: ${formatBrand(marka)} ${modelGroup(marka, model)} \u2014 Fidens`
    description = `Sprawd\u017a dost\u0119pne oferty ${formatBrand(marka)} ${modelGroup(marka, model)} w leasingu i finansowaniu na Fidens.pl.`
    canonical = undefined
  } else if (marka) {
    title = `Oferty: ${formatBrand(marka)} \u2014 Fidens`
    description = `Sprawd\u017a dost\u0119pne oferty ${formatBrand(marka)} w leasingu i finansowaniu na Fidens.pl.`
    canonical = undefined
  } else if (q) {
    title = `Wyniki wyszukiwania: "${q}" \u2014 Fidens`
    description = `Wyniki wyszukiwania dla "${q}" w\u015br\u00f3d ofert leasingu i finansowania na Fidens.pl.`
    canonical = undefined
  } else if (kategoria) {
    title = `${kategoria.name} \u2014 oferty leasingu \u2014 Fidens`
    description = kategoria.metaDesc
    url = `https://fidens.pl/ogloszenia?kategoria=${kategoria.key}`
    canonical = url
  }

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: "Fidens",
      locale: "pl_PL",
      type: "website",
      images: [{ url: "https://fidens.pl/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://fidens.pl/og-image.png"],
    },
  }
}

const LISTING_SELECT =
  "id, slug, title, brand, model, year, mileage_km, fuel, engine_cc, power_hp, transmission, price_pln, vat_type, badge, created_at, vehicle_type, transport_kind, vehicle_condition, listing_images(url, is_cover)"

export default async function OgloszeniaPage({ searchParams }: PageProps) {
  const params = await searchParams
  const marka = params.marka
  const model = params.model
  const q = params.q
  const kategoria = findCategory(params.kategoria)
  const rataMax = Number(params.rata_max) > 0 ? Number(params.rata_max) : null
  const wplata = Number(params.wplata) > 0 ? Number(params.wplata) : null
  const paliwo = params.paliwo && FUEL_LABELS[params.paliwo] ? params.paliwo : undefined
  const skrzynia = params.skrzynia && TRANSMISSION_LABELS[params.skrzynia] ? params.skrzynia : undefined
  const rokOd = Number(params.rok_od) > 1900 ? Number(params.rok_od) : null
  const rokDo = Number(params.rok_do) > 1900 ? Number(params.rok_do) : null
  const typ = kategoria?.key === "ciezki_transport" && params.typ && TRANSPORT_TYPES.some((t) => t.key === params.typ) ? params.typ : undefined
  const stan = kategoria?.key !== "maszyna_przemyslowa" && (params.stan === "nowy" || params.stan === "uzywany") ? params.stan : undefined
  const sort = params.sort && SORTS.includes(params.sort) ? params.sort : ""

  const isLanding = !marka && !model && !q && !kategoria

  if (isLanding) {
    return <KategorieEkran />
  }

  const supabase = await createClient()

  let query = supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("status", "active")
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })

  if (kategoria) {
    query = query.eq("vehicle_type", kategoria.key)
  }
  if (marka) {
    query = query.ilike("brand", marka)
  }
  if (paliwo) {
    query = query.eq("fuel", paliwo as FuelType)
  }
  if (skrzynia) {
    query = query.eq("transmission", skrzynia as TransmissionType)
  }
  if (stan) {
    query = query.eq("vehicle_condition", stan)
  }
  if (rokOd) {
    query = query.gte("year", rokOd)
  }
  if (rokDo) {
    query = query.lte("year", rokDo)
  }
  if (q) {
    query = query.textSearch("search_vector", q, { type: "websearch", config: "simple" })
  }

  const { data, error } = await query

  if (error) {
    console.error("B\u0142\u0105d pobierania og\u0142osze\u0144:", error)
  }

  // Model to grupa (np. "Seria 3" obejmuje 320d, 330i...), wiec filtrujemy po grupie, nie po surowej nazwie
  const rows = ((data as RawListingRow[] | null) || []).filter(
    (row) => !model || modelGroup(row.brand, row.model).toLowerCase() === modelGroup(marka || row.brand, model).toLowerCase()
  ).filter((row) => !typ || (typ === "naczepy") === isTrailer(row.brand, row.model, row.title, row.transport_kind))

  const toCard = (row: RawListingRow): ListingCard => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    brand: row.brand,
    model: row.model,
    year: row.year,
    mileage_km: row.mileage_km,
    fuel: row.fuel,
    power_hp: row.power_hp,
    engine_cc: row.engine_cc,
    transmission: row.transmission,
    rate: row.price_pln
      ? wplata
        ? calculateRateWithDownPayment(row.price_pln, row.vat_type === "marza", wplata)
        : calculateShowcaseRate(row.price_pln, row.vat_type === "marza")
      : null,
    badge: visibleBadge(row.badge, row.created_at),
    vehicle_type: row.vehicle_type,
    condition: row.vehicle_condition,
    cover_url: extractCoverUrl(row.listing_images),
    is_marza: row.vat_type === "marza",
  })
  const allListings: ListingCard[] = rows.map(toCard)
  const filteredListings = rataMax ? allListings.filter((l) => l.rate !== null && l.rate <= rataMax) : allListings
  const listingsArr = sortListings(filteredListings, sort)

  // Opcje filtrow: z aktualnie dostepnych ofert w kategorii (bez zawezania marka/paliwem itd.), z liczba ofert
  let scopeQuery = supabase.from("listings").select("brand, model, title, transport_kind, vehicle_condition, fuel, transmission, year").eq("status", "active")
  if (kategoria) scopeQuery = scopeQuery.eq("vehicle_type", kategoria.key)
  const { data: scopeData } = await scopeQuery
  const scopeRows =
    (scopeData as { brand: string | null; model: string | null; title: string | null; transport_kind: string | null; vehicle_condition: string | null; fuel: string | null; transmission: string | null; year: number | null }[] | null) || []
  const trailerCount = scopeRows.filter((r) => isTrailer(r.brand, r.model, r.title, r.transport_kind)).length
  const typeCounts: Record<string, number> = { "": scopeRows.length, naczepy: trailerCount, ciagniki: scopeRows.length - trailerCount }
  const typHref = (key: string) => {
    const p = new URLSearchParams()
    for (const [k, v] of Object.entries(params)) {
      if (typeof v === "string" && v && k !== "typ" && k !== "model" && k !== "marka") p.set(k, v)
    }
    if (key) p.set("typ", key)
    return "/ogloszenia?" + p.toString()
  }
  const brandCount = new Map<string, { value: string; count: number }>()
  const modelCount = new Map<string, Map<string, number>>()
  for (const r of scopeRows) {
    if (!r.brand) continue
    const key = r.brand.toLowerCase()
    const entry = brandCount.get(key)
    if (entry) entry.count += 1
    else brandCount.set(key, { value: r.brand, count: 1 })
    if (r.model) {
      const group = modelGroup(r.brand, r.model)
      const m = modelCount.get(key) || new Map<string, number>()
      m.set(group, (m.get(group) || 0) + 1)
      modelCount.set(key, m)
    }
  }
  const byLabel = (a: FilterOption, b: FilterOption) => a.label.localeCompare(b.label, "pl", { numeric: true })
  const brandOptions: FilterOption[] = Array.from(brandCount.values())
    .map((b) => ({ value: b.value, label: formatBrand(b.value), count: b.count }))
    .sort(byLabel)
  const modelsByBrand: Record<string, FilterOption[]> = {}
  for (const [key, m] of modelCount) {
    modelsByBrand[key] = Array.from(m.entries())
      .map(([name, count]) => ({ value: name, label: name, count }))
      .sort(byLabel)
  }
  const fuelOptions: FilterOption[] = Object.keys(FUEL_LABELS)
    .map((k) => ({ value: k, label: FUEL_LABELS[k], count: scopeRows.filter((r) => r.fuel === k).length }))
    .filter((o) => o.count > 0)
  const transmissionOptions: FilterOption[] = Object.keys(TRANSMISSION_LABELS)
    .map((k) => ({ value: k, label: TRANSMISSION_LABELS[k], count: scopeRows.filter((r) => r.transmission === k).length }))
    .filter((o) => o.count > 0)
  const conditionOptions: FilterOption[] = [
    { value: "nowy", label: "Nowy" },
    { value: "uzywany", label: "U\u017cywany" },
  ]
    .map((o) => ({ ...o, count: scopeRows.filter((r) => r.vehicle_condition === o.value).length }))
    .filter((o) => o.count > 0)
  const yearList = scopeRows.map((r) => r.year).filter((y): y is number => typeof y === "number")
  const filterYears: number[] = []
  if (yearList.length > 0) {
    const maxY = Math.max(...yearList)
    const minY = Math.max(Math.min(...yearList), maxY - 40)
    for (let y = maxY; y >= minY; y--) filterYears.push(y)
  }
  // Chipy aktywnych filtrow (kazdy z linkiem usuwajacym dany filtr)
  const hrefWithout = (...keys: string[]) => {
    const p = new URLSearchParams()
    for (const [k, v] of Object.entries(params)) {
      if (typeof v === "string" && v && !keys.includes(k)) p.set(k, v)
    }
    return "/ogloszenia?" + p.toString()
  }
  const chips: { label: string; href: string }[] = []
  if (marka) chips.push({ label: formatBrand(marka), href: hrefWithout("marka", "model") })
  if (marka && model) chips.push({ label: modelGroup(marka, model), href: hrefWithout("model") })
  if (paliwo) chips.push({ label: FUEL_LABELS[paliwo], href: hrefWithout("paliwo") })
  if (skrzynia) chips.push({ label: TRANSMISSION_LABELS[skrzynia], href: hrefWithout("skrzynia") })
  if (rataMax) chips.push({ label: "do " + formatNumber(rataMax) + "\u00a0z\u0142/msc", href: hrefWithout("rata_max") })
  if (stan) chips.push({ label: stan === "nowy" ? "Nowy" : "U\u017cywany", href: hrefWithout("stan") })
  if (rokOd) chips.push({ label: "od " + rokOd, href: hrefWithout("rok_od") })
  if (rokDo) chips.push({ label: "do " + rokDo, href: hrefWithout("rok_do") })
  const hasFilters = Boolean(stan || paliwo || skrzynia || rokOd || rokDo || rataMax)

  let title = kategoria ? kategoria.name : "Og\u0142oszenia"
  let filterText = ""
  if (marka && model) {
    filterText = formatBrand(marka) + " " + modelGroup(marka, model)
    title = "Oferty: " + filterText
  } else if (marka) {
    filterText = formatBrand(marka)
    title = "Oferty: " + filterText
  } else if (q) {
    filterText = q
    title = "Wyniki wyszukiwania: \"" + q + "\""
  }

  const hasSearch = Boolean(marka || model || q)
  const noResults = listingsArr.length === 0

  // Gdy nic nie pasuje: pokazujemy inne oferty (najpierw ta sama marka, potem ta sama kategoria, potem reszta)
  let otherListings: ListingCard[] = []
  if (noResults) {
    const { data: otherData } = await supabase
      .from("listings")
      .select(LISTING_SELECT)
      .eq("status", "active")
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(30)
    const markaKey = (marka || "").toLowerCase()
    const rank = (l: ListingCard) =>
      markaKey && (l.brand || "").toLowerCase() === markaKey ? 0 : kategoria && l.vehicle_type === kategoria.key ? 1 : 2
    otherListings = ((otherData as RawListingRow[] | null) || [])
      .map(toCard)
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 6)
  }
  const showBanner = Boolean(kategoria) && !q
  const muted = "rgba(255,255,255,0.75)"

  return (
    <main className="min-h-screen flex flex-col" style={{ backgroundColor: "#f8f9fb", backgroundImage: "linear-gradient(180deg, #e9eef6 0px, #f8f9fb 520px)" }}>
      <Navbar />

      <section
        className={"relative overflow-hidden px-4 sm:px-6 " + (showBanner ? "py-12 sm:py-16 lg:py-20" : "py-10 sm:py-12")}
        style={{ backgroundColor: "#1B2A4A", borderBottom: "1px solid #e8eaed" }}
      >
        {!showBanner && (
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <Image src={(kategoria ?? CATEGORIES[0]).banner ?? (kategoria ?? CATEGORIES[0]).image} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: "80% 40%" }} />
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(27,42,74,0.4)" }} />
          </div>
        )}
        {showBanner && kategoria && kategoria.banner && (
          <>
            {/* Zdjecie na calej szerokosci naglowka, rowno (bez gradientu) lekko przyciemnione. */}
            <div className="absolute inset-0" aria-hidden="true">
              <Image
                src={kategoria.banner}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: "80% 40%" }}
              />
              <div className="absolute inset-0 lg:hidden" style={{ backgroundColor: "rgba(27,42,74,0.5)" }} />
              <div className="absolute inset-0 hidden lg:block" style={{ backgroundColor: "rgba(27,42,74,0.35)" }} />
            </div>
          </>
        )}
        {showBanner && kategoria && !kategoria.banner && (
          <>
            {/* Telefon: zdjecie na calym tle. Komputer: rozmyta kopia zdjecia na cala szerokosc + ostre zdjecie w calosci po prawej. */}
            <div className="absolute inset-0 hidden lg:block overflow-hidden" aria-hidden="true">
              <Image src={kategoria.image} alt="" fill sizes="100vw" className="object-cover scale-125 blur-2xl" />
              <div className="absolute inset-0" style={{ backgroundColor: "rgba(27,42,74,0.55)" }} />
            </div>
            <div
              className="absolute inset-0 lg:left-auto lg:[aspect-ratio:var(--ar)]"
              style={{ "--ar": kategoria.key === "osobowe_dostawcze" ? "3 / 2" : "16 / 9" } as CSSProperties}
              aria-hidden="true"
            >
              <Image src={kategoria.image} alt="" fill priority sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
              <div
                className="absolute inset-0 lg:hidden"
                style={{ background: "linear-gradient(to right, rgba(27,42,74,0.75), rgba(27,42,74,0.4))" }}
              />
              <div
                className="absolute inset-0 hidden lg:block"
                style={{ background: "linear-gradient(to right, rgba(27,42,74,0.8) 0%, rgba(27,42,74,0.25) 18%, rgba(27,42,74,0) 42%)" }}
              />
            </div>
          </>
        )}
        <div className="relative max-w-[1100px] mx-auto">
          <div className="mb-4">
          <Link
            href="/ogloszenia"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors bg-white/15 text-white border border-white/50 hover:bg-white hover:text-[#1B2A4A]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
              <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
              <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
              <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
            </svg>
            Wszystkie kategorie
          </Link>
          </div>
          <span className="block w-14 h-1 rounded-full mb-4" style={{ backgroundColor: "#F0A500" }} aria-hidden="true" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3" style={{ color: "#ffffff", textShadow: "0 2px 18px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)" }}>
            {title}
          </h1>
          {showBanner && kategoria && (
            <p className="text-base sm:text-lg max-w-[620px] mb-4" style={{ color: "rgba(255,255,255,0.92)", textShadow: "0 1px 10px rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.4)" }}>
              {kategoria.desc}
            </p>
          )}
          {hasSearch && kategoria && !showBanner && (
            <p className="text-sm mb-1" style={{ color: muted }}>
              {"Kategoria: " + kategoria.name}
            </p>
          )}
          {rataMax && (
            <p className="text-sm mb-1" style={{ color: muted }}>
              Maksymalna rata: {formatNumber(rataMax)} z&#322;/msc
            </p>
          )}
          {wplata && (
            <p className="text-sm mb-1" style={{ color: muted }}>
              Wp&#322;ata w&#322;asna: {formatNumber(wplata)} z&#322;
            </p>
          )}          {!noResults && (
            <p className="text-sm" style={{ color: muted }}>
              Znaleziono <strong>{listingsArr.length}</strong> {pluralizeOferty(listingsArr.length)}
            </p>
          )}
          <div className="mt-5">
            <CategoryPills active={kategoria?.key} marka={marka} model={model} q={q} onDark />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-10 sm:py-12 flex-1">
        <div className="max-w-[1100px] mx-auto">
          {kategoria?.key === "ciezki_transport" && scopeRows.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Typ pojazdu">
              {[{ key: "", label: "Wszystkie" }, ...TRANSPORT_TYPES].map((t) => {
                const active = (typ || "") === t.key
                return (
                  <Link
                    key={t.key || "all"}
                    href={typHref(t.key)}
                    scroll={false}
                    aria-current={active ? "true" : undefined}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors"
                    style={active ? { backgroundColor: "#1B2A4A", color: "#ffffff", border: "1px solid #1B2A4A" } : { backgroundColor: "#ffffff", color: "#1B2A4A", border: "1px solid #dfe4ec" }}
                  >
                    {t.label}
                    <span className="text-[12px] font-medium" style={{ color: active ? "#F0A500" : "#888" }}>{typeCounts[t.key] ?? 0}</span>
                  </Link>
                )
              })}
            </div>
          )}
          {scopeRows.length > 0 && (
            <ListingFilters brands={brandOptions} modelsByBrand={modelsByBrand} conditions={kategoria?.key === "maszyna_przemyslowa" ? [] : conditionOptions} fuels={fuelOptions} transmissions={transmissionOptions} years={filterYears} total={listingsArr.length} />
          )}
          {scopeRows.length > 0 && (
            <ul className="mb-6 -mt-2 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[13px] list-none p-0" style={{ color: "#5b6475" }}>
              {[
                "Bezp\u0142atna kalkulacja leasingu",
                "Leasing dla firmy",
                "Zajmujemy si\u0119 ca\u0142ym procesem",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          )}
          {chips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2" aria-label="Aktywne filtry">
              {chips.map((c) => (
                <Link
                  key={c.label}
                  href={c.href}
                  scroll={false}
                  className="card-in inline-flex items-center gap-2 rounded-full pl-3.5 pr-2.5 py-1.5 text-[13px] font-semibold transition-colors hover:bg-[#F0A500]"
                  style={{ backgroundColor: "#1B2A4A", color: "#ffffff" }}
                  title={"Usu\u0144 filtr: " + c.label}
                >
                  {c.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </Link>
              ))}
            </div>
          )}
          {noResults && hasFilters && !q ? (
            <div className="rounded-xl px-6 py-10 text-center" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
              <h2 className="text-xl font-bold mb-2" style={{ color: "#1B2A4A" }}>Brak ofert dla wybranych filtr&oacute;w</h2>
              <p className="text-[15px] mb-5" style={{ color: "#666" }}>
                Spr&oacute;buj poluzowa&#263; kryteria albo{" "}
                <Link href="/kontakt" className="underline font-medium" style={{ color: "#1B2A4A" }}>napisz, czego szukasz</Link>
                {" "}&ndash; sprowadzimy i sfinansujemy.
              </p>
            </div>
          ) : noResults ? (
            <BrakOfert filterText={filterText} marka={marka} model={model} kategoria={kategoria} />
          ) : (
            <ListingCards items={listingsArr} wplata={wplata} />
          )}
          {noResults && otherListings.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl sm:text-2xl font-bold mb-5" style={{ color: "#1B2A4A" }}>
                Zobacz inne dostępne oferty
              </h2>
              <ListingCards items={otherListings} wplata={wplata} />
            </div>
          )}
          {!noResults && <ZamowienieBand />}
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

function ListingCards({ items, wplata }: { items: ListingCard[]; wplata: number | null }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((auto, idx) => {
        const spec = specLine(auto.fuel, auto.engine_cc, auto.power_hp, auto.transmission)
        return (
        <Link
          key={auto.id}
          href={"/ogloszenia/" + auto.slug}
          className="card-in group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
          style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed", animationDelay: Math.min(idx, 8) * 60 + "ms" }}
        >
          <div className="relative h-44 sm:h-48 flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#e8eaed" }}>
            {auto.cover_url ? (
              <Image src={auto.cover_url} alt={auto.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
            ) : (
              <span className="text-sm" style={{ color: "#aaa" }}>{"Brak zdj\u0119cia"}</span>
            )}
            {auto.condition === "nowy" && (
              <div className="absolute top-2.5 right-2.5 z-10 text-[11px] font-semibold py-0.5 px-2 rounded-md shadow-sm" style={{ backgroundColor: "#1B2A4A", color: "#ffffff" }}>
                Nowy
              </div>
            )}
            {auto.badge && (
              <div className="absolute top-2.5 left-2.5 z-10 text-[11px] font-semibold py-0.5 px-2 rounded-md shadow-sm"
                style={{
                  backgroundColor: auto.badge === "Promocja" ? "#fff3e0" : "#e8f4e8",
                  color: auto.badge === "Promocja" ? "#b34700" : "#2a7a2a"
                }}>
                {auto.badge}
              </div>
            )}
          </div>
          <div className="p-4 flex flex-col flex-1">
            <div className="text-base font-bold mb-1 line-clamp-2 min-h-[3rem] [overflow-wrap:anywhere]" style={{ color: "#1B2A4A" }} title={auto.title}>{auto.title}</div>
            <div className="flex items-center gap-3 text-[13px] mb-3" style={{ color: "#5f6b7a" }}>
              {auto.year && (
                <span className="flex items-center gap-1">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                    <path d="M16 2v4M8 2v4M3 10h18"></path>
                  </svg>
                  {auto.year}
                </span>
              )}
              {auto.mileage_km ? (
                <span className="flex items-center gap-1">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 18a8 8 0 1 1 16 0"></path>
                    <path d="M12 18l4-6"></path>
                  </svg>
                  {formatNumber(auto.mileage_km)} km
                </span>
              ) : null}
            </div>
            {spec ? <div className="text-[13px] mb-3" style={{ color: "#555" }}>{spec}</div> : null}
            <div className="mt-auto pt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-2" style={{ borderTop: "1px solid #eef0f3" }}>
              <div className="min-w-0">
                {auto.rate ? (
                  <>
                  <div className="text-[12px] leading-none mb-1.5" style={{ color: "#5f6b7a" }}>Rata od</div>
                  <div className="text-[30px] font-bold leading-none" style={{ color: "#1B2A4A" }}>
                    {formatNumber(Math.round(auto.rate))} {"z\u0142"} <span className="text-[12px] font-normal" style={{ color: "#5f6b7a" }}>/msc{!auto.is_marza && " netto"}</span>
                {wplata && (
                  <span className="block text-[11px] font-normal" style={{ color: "#5f6b7a" }}>przy wp&#322;acie {formatNumber(wplata)} z&#322;</span>
                )}
                  </div>
                  </>
                ) : (
                  <div className="text-[13px]" style={{ color: "#5f6b7a" }}>Cena na zapytanie</div>
                )}
              </div>
              <span className="shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 group-hover:bg-[#1B2A4A] group-hover:text-white" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>Zobacz ofert&#281;</span>
            </div>
          </div>
        </Link>
        )
      })}
    </div>
  )
}

function specLine(fuel: string | null, cc: number | null, power: number | null, transmission: string | null): string {
  return [
    fuel ? fuel.charAt(0).toUpperCase() + fuel.slice(1) : null,
    cc ? (cc / 1000).toFixed(1).replace(".", ",") + " l" : null,
    power ? power + " KM" : null,
    transmission ? transmission.charAt(0).toUpperCase() + transmission.slice(1) : null,
  ].filter(Boolean).join(" \u00B7 ")
}

function KategorieEkran() {
  const tiles = [
    ...CATEGORIES.map((c) => ({
      href: "/ogloszenia?kategoria=" + c.key,
      name: c.name,
      desc: c.desc,
      icon: c.icon,
      image: c.image,
      cta: "Zobacz oferty",
    })),
    {
      href: "/pawilony",
      name: "Domy modu\u0142owe i pawilony",
      desc: PAVILION_DESC,
      icon: "building" as IconName,
      image: "/pawilony/pawilon-biurowy-24m2-8x3m/1.jpg",
      cta: "Zobacz pawilony",
    },
  ]

  return (
    <main className="min-h-screen flex flex-col" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />

      <section className="px-4 sm:px-6 py-10 sm:py-14" style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e8eaed" }}>
        <div className="max-w-[1100px] mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: "#1B2A4A" }}>
            {"Wybierz kategori\u0119"}
          </h1>
          <p className="text-[15px]" style={{ color: "#666" }}>
            {"Znajd\u017a sprz\u0119t, kt\u00f3ry sfinansujemy w leasingu."}
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-10 sm:py-12 flex-1">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {tiles.map((tile, idx) => (
              <Link
                key={tile.href}
                href={tile.href}
                className={"group rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#F0A500] " + TILE_LAYOUT[idx]}
                style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}
              >
                <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: "#1B2A4A" }}>
                  <Image
                    src={tile.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/3"
                    style={{ background: "linear-gradient(to top, rgba(27,42,74,0.55), transparent)" }}
                    aria-hidden="true"
                  />
                </div>
                <div
                  className="relative -mt-7 ml-6 w-14 h-14 rounded-full flex items-center justify-center border-4 border-white transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: "#1B2A4A" }}
                >
                  <CategoryIcon name={tile.icon} />
                </div>
                <div className="flex flex-col flex-1 px-6 pb-6 pt-4 sm:px-7 sm:pb-7">
                  <div className="text-lg font-bold mb-2" style={{ color: "#1B2A4A" }}>{tile.name}</div>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#666" }}>{tile.desc}</p>
                  <span className="mt-auto text-sm font-bold" style={{ color: "#1B2A4A" }}>
                    {tile.cta}{" "}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1" style={{ color: "#F0A500" }}>&rarr;</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <p className="text-center text-sm mt-10" style={{ color: "#666" }}>
            {"Nie widzisz tego, czego szukasz? Sprowadzimy sprz\u0119t na zam\u00f3wienie. "}
            <Link href="/kontakt" className="font-bold underline" style={{ color: "#1B2A4A" }}>
              {"Napisz do nas"}
            </Link>
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

function CategoryIcon({ name }: { name: IconName }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#F0A500",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  }

  if (name === "car") {
    return (
      <svg {...common}>
        <path d="M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4h-3M3 13v4h3M3 13h18" />
        <circle cx="7.5" cy="17" r="1.8" />
        <circle cx="16.5" cy="17" r="1.8" />
      </svg>
    )
  }
  if (name === "truck") {
    return (
      <svg {...common}>
        <path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" />
        <circle cx="6" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </svg>
    )
  }
  if (name === "excavator") {
    return (
      <svg {...common}>
        <rect x="3" y="16" width="13" height="4" rx="2" />
        <path d="M5 16v-4h7v4M8 12V8l6-5 3 3M17 6l3 7h-4" />
      </svg>
    )
  }
  if (name === "cog") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
    </svg>
  )
}

function CategoryPills({
  active,
  marka,
  model,
  q,
  onDark = false,
}: {
  active?: CategoryKey
  marka?: string
  model?: string
  q?: string
  onDark?: boolean
}) {
  const base = "inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors"

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
      {CATEGORIES.map((c) => {
        const isActive = c.key === active
        return (
          <Link
            key={c.key}
            href={buildCategoryHref(c.key, marka, model, q)}
            className={base + (isActive ? "" : " hover:border-[#F0A500]")}
            style={{
              backgroundColor: isActive ? (onDark ? "#F0A500" : "#1B2A4A") : "#ffffff",
              color: isActive ? (onDark ? "#1B2A4A" : "#ffffff") : "#1B2A4A",
              border: "1px solid " + (isActive ? (onDark ? "#F0A500" : "#1B2A4A") : "#e8eaed"),
            }}
          >
            {c.name}
          </Link>
        )
      })}
      <Link
        href="/pawilony"
        className={base + " hover:border-[#F0A500]"}
        style={{ backgroundColor: "#ffffff", color: "#1B2A4A", border: "1px solid #e8eaed" }}
      >
        Pawilony
      </Link>
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="px-4 sm:px-6 py-8 sm:py-10" style={{ backgroundColor: "#1B2A4A" }}>
      <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
          <a href="/o-nas" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Poznaj Fidens</a>
          <a href="/leasing" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Leasing</a>
          <a href="/pomoc" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Pomoc</a>
          <a href="/kontakt" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Kontakt</a>
          <a href="/regulamin" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Regulamin</a>
          <a href="/polityka" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>{"Polityka prywatno\u015bci"}</a>
        </div>
        <div className="text-xs text-center" style={{ color: "rgba(255,255,255,0.65)" }}>
          {"(c) 2026 Fidens. Wszelkie prawa zastrze\u017cone."}
        </div>
      </div>
    </footer>
  )
}

function ZamowienieBand() {
  return (
    <div
      className="mt-10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
      style={{ backgroundColor: "#1B2A4A" }}
    >
      <div className="text-center sm:text-left">
        <div className="text-lg font-bold text-white mb-1">{"Nie widzisz tego, czego szukasz?"}</div>
        <p className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
          {"Sprowadzimy sprz\u0119t na zam\u00f3wienie. Napisz, czego potrzebujesz, a wr\u00f3cimy z propozycj\u0105 finansowania."}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/kontakt"
          className="rounded-lg px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}
        >
          Napisz do nas
        </Link>
        <Link
          href="/pomoc"
          className="rounded-lg px-6 py-3 text-sm font-bold transition-colors hover:bg-white/10"
          style={{ color: "#ffffff", border: "1px solid rgba(255,255,255,0.4)" }}
        >
          {"Najcz\u0119stsze pytania"}
        </Link>
      </div>
    </div>
  )
}

function BrakOfert({
  filterText,
  marka,
  model,
  kategoria,
}: {
  filterText: string
  marka?: string
  model?: string
  kategoria?: CategoryInfo
}) {
  const kontaktParams = new URLSearchParams()
  if (marka) kontaktParams.set("marka", formatBrand(marka))
  if (model) kontaktParams.set("model", modelGroup(marka, model))
  const kontaktUrl = "/kontakt" + (kontaktParams.toString() ? "?" + kontaktParams.toString() : "")

  const isMachine = Boolean(kategoria?.isMachine)
  const line1 = isMachine
    ? "Nie mamy teraz tego sprz\u0119tu w ofercie, ale mo\u017cemy go sprowadzi\u0107 \u2014"
    : "Nie mamy aktualnie tego pojazdu w ofercie, ale mo\u017cesz o niego zapyta\u0107 \u2014"
  const line2 = isMachine
    ? "specjalnie dla Ciebie, na zam\u00f3wienie."
    : "sprowadzimy go specjalnie dla Ciebie."
  const ctaLabel = isMachine ? "Zapytaj o ofert\u0119" : "Zapytaj o ten pojazd"

  return (
    <div className="rounded-xl p-8 sm:p-16 text-center max-w-[600px] mx-auto"
      style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
      <div className="text-5xl mb-4">&#128269;</div>
      <h2 className="text-xl sm:text-2xl font-bold mb-3" style={{ color: "#1B2A4A" }}>
        Brak ofert{filterText ? " dla" : " w tej kategorii"} {filterText && <span style={{ color: "#F0A500" }}>{filterText}</span>}
      </h2>
      <p className="text-[15px] leading-relaxed mb-6" style={{ color: "#666" }}>
        {line1}
        <br />{line2}
      </p>
      <Link
        href={kontaktUrl}
        className="font-bold rounded-lg py-3.5 px-8 text-[15px] inline-block hover:opacity-90 transition-opacity"
        style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}
      >
        {ctaLabel} &rarr;
      </Link>
      <div className="mt-6">
        <Link href="/ogloszenia" className="text-[13px] underline" style={{ color: "#5f6b7a" }}>
          {"Wr\u00f3\u0107 do kategorii"}
        </Link>
      </div>
      <div className="mt-8 pt-6" style={{ borderTop: "1px solid #e8eaed" }}>
        <div className="text-[13px] mb-3" style={{ color: "#5f6b7a" }}>Zobacz inne kategorie</div>
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.filter((c) => c.key !== kategoria?.key).map((c) => (
            <Link
              key={c.key}
              href={"/ogloszenia?kategoria=" + c.key}
              className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:border-[#F0A500]"
              style={{ backgroundColor: "#ffffff", color: "#1B2A4A", border: "1px solid #e8eaed" }}
            >
              {c.name}
            </Link>
          ))}
          <Link
            href="/pawilony"
            className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:border-[#F0A500]"
            style={{ backgroundColor: "#ffffff", color: "#1B2A4A", border: "1px solid #e8eaed" }}
          >
            {"Domy modu\u0142owe i pawilony"}
          </Link>
        </div>
        <div className="mt-4">
          <Link href="/pomoc" className="text-[13px] underline" style={{ color: "#5f6b7a" }}>
            {"Najcz\u0119stsze pytania o finansowanie"}
          </Link>
        </div>
      </div>
    </div>
  )
}

function buildCategoryHref(key: CategoryKey, marka?: string, model?: string, q?: string): string {
  const p = new URLSearchParams()
  if (marka) p.set("marka", marka)
  if (model) p.set("model", model)
  if (q) p.set("q", q)
  p.set("kategoria", key)
  return "/ogloszenia?" + p.toString()
}

const FUEL_LABELS: Record<string, string> = {
  benzyna: "Benzyna",
  diesel: "Diesel",
  elektryczny: "Elektryczny",
  hybryda: "Hybryda",
  lpg: "LPG",
  inny: "Inny",
}

const TRANSMISSION_LABELS: Record<string, string> = {
  manualna: "Manualna",
  automatyczna: "Automatyczna",
  inne: "Inna",
}

const TRAILER_BRANDS = ["wielton", "krone", "schmitz cargobull", "k\u00f6gel", "kogel", "k\u00e4ssbohrer", "kassbohrer", "schwarzm\u00fcller", "schwarzmuller", "fruehauf", "zas\u0142aw", "zaslaw", "feber", "langendorf", "meusburger", "tirsan", "narko", "benalu", "lecitrailer", "lamberet"]
function isTrailer(brand: string | null, model: string | null, title: string | null, kind?: string | null): boolean {
  if (kind === "naczepa") return true
  if (kind === "ciagnik") return false
  if (/naczep|przyczep|trailer/i.test((model || "") + " " + (title || ""))) return true
  return TRAILER_BRANDS.includes((brand || "").trim().toLowerCase())
}
const TRANSPORT_TYPES = [
  { key: "ciagniki", label: "Ci\u0119\u017car\u00f3wki i ci\u0105gniki siod\u0142owe" },
  { key: "naczepy", label: "Naczepy" },
]
const SORTS = ["rata_asc", "rata_desc", "rok_desc", "przebieg_asc"]

function sortListings(items: ListingCard[], sort: string): ListingCard[] {
  if (!sort) return items
  const nullsLast = (a: number | null, b: number | null, dir: 1 | -1) => {
    if (a === null && b === null) return 0
    if (a === null) return 1
    if (b === null) return -1
    return (a - b) * dir
  }
  const copy = [...items]
  if (sort === "rata_asc") copy.sort((a, b) => nullsLast(a.rate, b.rate, 1))
  if (sort === "rata_desc") copy.sort((a, b) => nullsLast(a.rate, b.rate, -1))
  if (sort === "rok_desc") copy.sort((a, b) => nullsLast(a.year, b.year, -1))
  if (sort === "przebieg_asc") copy.sort((a, b) => nullsLast(a.mileage_km, b.mileage_km, 1))
  return copy
}

function pluralizeOferty(n: number): string {
  if (n === 1) return "ofert\u0119"
  if (n >= 2 && n <= 4) return "oferty"
  return "ofert"
}

function formatNumber(n: number): string {
  return n.toLocaleString("pl-PL").replace(/,/g, " ")
}

function extractCoverUrl(images: { url: string; is_cover: boolean }[] | null | undefined): string | null {
  if (!images || images.length === 0) return null
  const cover = images.find((img) => img.is_cover === true)
  return cover ? cover.url : images[0].url
}
