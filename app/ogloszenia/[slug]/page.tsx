import { notFound } from "next/navigation"
import Link from "next/link"
import { cache } from "react"
import { categoryPath } from "@/lib/config/categories"
import type { ReactNode } from "react"
import type { Metadata } from "next"
import Navbar from "../../components/Navbar"
import Carousel from "../../components/Carousel"
import LeasingCalculator from "../../components/LeasingCalculator"
import BackLink from "../../components/BackLink"
import { CONTACT_PHONE, phoneHref } from "@/lib/config/contact"
import { createClient } from "@/lib/supabase/server"
import ContactLine from "../../components/ContactLine"

function parseInlineBold(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={`${keyPrefix}-b-${i}`}>{part.slice(2, -2)}</strong>
    }
    return <span key={`${keyPrefix}-t-${i}`}>{part}</span>
  })
}

function renderDescription(text: string): ReactNode {
  const lines = text.split("\n")
  const blocks: ReactNode[] = []
  let currentList: string[] = []
  let blockIndex = 0

  function flushList() {
    if (currentList.length > 0) {
      const listIndex = blockIndex++
      blocks.push(
        <ul key={`ul-${listIndex}`} className="list-disc pl-5 space-y-1 my-2">
          {currentList.map((item, i) => (
            <li key={`li-${listIndex}-${i}`}>{parseInlineBold(item, `li-${listIndex}-${i}`)}</li>
          ))}
        </ul>
      )
      currentList = []
    }
  }

  for (const line of lines) {
    const trimmed = line.trim()
    const boldHeadingMatch = trimmed.match(/^\*\*(.+):\*\*$/)
    const hashHeadingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/)
    const isHr = trimmed === "---" || trimmed === "***"
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      currentList.push(trimmed.slice(2))
    } else if (isHr) {
      flushList()
      blocks.push(<hr key={`hr-${blockIndex++}`} className="my-4" style={{ borderColor: "#e8eaed" }} />)
    } else if (hashHeadingMatch) {
      flushList()
      const level = hashHeadingMatch[1].length
      const headingIndex = blockIndex++
      const sizeClass = level === 1 ? "text-xl" : level === 2 ? "text-lg" : "text-base"
      blocks.push(
        <h3 key={`h-${headingIndex}`} className={`${sizeClass} font-bold mt-4 mb-2`} style={{ color: "#1B2A4A" }}>
          {parseInlineBold(hashHeadingMatch[2], `h-${headingIndex}`)}
        </h3>
      )
    } else if (boldHeadingMatch) {
      flushList()
      const headingIndex = blockIndex++
      blocks.push(
        <h3 key={`h-${headingIndex}`} className="text-lg font-bold mt-4 mb-2" style={{ color: "#1B2A4A" }}>
          {boldHeadingMatch[1]}:
        </h3>
      )
    } else {
      flushList()
      if (trimmed.length === 0) {
        blocks.push(<br key={`br-${blockIndex++}`} />)
      } else {
        const pIndex = blockIndex++
        blocks.push(
          <p key={`p-${pIndex}`} className="mb-2">
            {parseInlineBold(trimmed, `p-${pIndex}`)}
          </p>
        )
      }
    }
  }
  flushList()

  return <div className="text-[15px] leading-relaxed" style={{ color: "#555" }}>{blocks}</div>
}

const FINANCING_LINKS: Record<string, { href: string; label: string }[]> = {
  osobowe_dostawcze: [
    { href: "/leasing/samochody-osobowe", label: "Leasing samochodów osobowych" },
    { href: "/leasing/samochody-dostawcze", label: "Leasing samochodów dostawczych" },
  ],
  ciezki_transport: [{ href: "/leasing/samochody-ciezarowe", label: "Leasing samochodów ciężarowych i naczep" }],
  maszyna: [{ href: "/leasing/maszyny-budowlane", label: "Leasing maszyn budowlanych" }],
  maszyna_przemyslowa: [{ href: "/leasing/maszyny-przemyslowe", label: "Leasing maszyn przemysłowych" }],
}

// Unikalny blok o finansowaniu: tresc zalezy od danych oferty (VAT-marza, stan), nie z importu
function FinancingBlock({ listing, isMachine, isMarza }: { listing: Listing; isMachine: boolean; isMarza: boolean }) {
  const noun = isMachine ? "tej maszyny" : "tego pojazdu"
  const links = (listing.vehicle_type && FINANCING_LINKS[listing.vehicle_type]) || []
  return (
    <div className="rounded-2xl p-6 shadow-sm" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
      <h2 className="text-xl font-bold mb-3" style={{ color: "#1B2A4A" }}>Finansowanie {noun}</h2>
      <div className="text-[15px] leading-relaxed flex flex-col gap-3" style={{ color: "#555" }}>
        {isMarza ? (
          <p>
            Ta oferta jest rozliczana w procedurze VAT-marża, dlatego finansowanie ma zwykle formę pożyczki leasingowej, a nie klasycznego
            leasingu operacyjnego. Szczegółowe zasady, w tym kwestie własności, wynikają z umowy.
          </p>
        ) : (
          <p>
            Dla {isMachine ? "tej maszyny" : "tego pojazdu"} możesz rozważyć leasing operacyjny z możliwością wykupu na koniec umowy. Rata zależy od
            wartości przedmiotu, wpłaty własnej, okresu i wykupu – ustawisz je w kalkulatorze obok.
          </p>
        )}
        {listing.vehicle_condition === "uzywany" && (
          <p>
            Przy przedmiocie używanym instytucja finansująca bierze pod uwagę m.in. jego wiek, stan i wartość, dlatego warunki oceniane są indywidualnie.
          </p>
        )}
        <p>Ostateczne warunki zależą od indywidualnej oceny instytucji finansującej. Wyślij zapytanie, a sprawdzimy możliwości dla Twojej firmy.</p>
      </div>
      {links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:border-[#F0A500]"
              style={{ backgroundColor: "#ffffff", color: "#1B2A4A", border: "1px solid #e8eaed" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

interface PageProps {
  params: Promise<{ slug: string }>
}

interface Listing {
  id: string
  slug: string
  title: string
  brand: string | null
  model: string | null
  year: number | null
  mileage_km: number | null
  mileage_hours: number | null
  vehicle_type: string | null
  fuel: string | null
  transmission: string | null
  power_hp: number | null
  engine_cc: number | null
  color: string | null
  country_origin: string | null
  price_pln: number | null
  leasing_rate_pln: number | null
  badge: string | null
  description: string | null
  vat_type: string | null
  vehicle_condition: string | null
}

interface ListingImage {
  url: string
  position: number
  is_cover?: boolean
}

const getListing = cache(async (slug: string) => {
  const supabase = await createClient()

  const { data, error } = await supabase.from("listings").select("*").eq("slug", slug).eq("status", "active").single()

  if (error || !data) {
    return null
  }

  const listing = data as Listing

  const { data: imagesData } = await supabase.from("listing_images").select("url, position, is_cover").eq("listing_id", listing.id).order("position", { ascending: true })

  const images: ListingImage[] = imagesData || []

  return { listing, images }
})

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const result = await getListing(slug)

  if (!result) {
    return {
      title: "Ogłoszenie nie znalezione — Fidens",
    }
  }

  const { listing, images } = result
  const cover = images.find((i) => i.is_cover)?.url || images[0]?.url

  const priceText = listing.price_pln ? `${listing.price_pln.toLocaleString("pl-PL")} zł` : ""
  // Opis meta budujemy z danych oferty (nie z opisu importowanego, ktory moze powtarzac inne serwisy)
  const metaFacts = [
    listing.vehicle_condition === "nowy" ? "nowy" : listing.vehicle_condition ? "używany" : null,
    listing.year ? `rok ${listing.year}` : null,
    listing.mileage_km ? `${listing.mileage_km.toLocaleString("pl-PL")} km` : null,
    listing.mileage_hours ? `${listing.mileage_hours.toLocaleString("pl-PL")} mth` : null,
    priceText || null,
  ].filter(Boolean)
  const description = `${listing.title}${metaFacts.length ? " – " + metaFacts.join(", ") : ""}. Sprawdź ratę leasingu i zapytaj o finansowanie.`

  return {
    title: `${listing.title} – na sprzedaż i w leasingu | Fidens`,
    description,
    alternates: { canonical: `https://fidens.pl/ogloszenia/${listing.slug}` },
    openGraph: {
      title: listing.title,
      description,
      url: `https://fidens.pl/ogloszenia/${listing.slug}`,
      siteName: "Fidens",
      locale: "pl_PL",
      type: "website",
      images: [{ url: cover || "https://fidens.pl/og-image.png", width: 1200, height: 630, alt: listing.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: listing.title,
      description,
      images: [cover || "https://fidens.pl/og-image.png"],
    },
  }
}

export default async function OgloszenieDetailPage({ params }: PageProps) {
  const { slug } = await params
  const result = await getListing(slug)

  if (!result) {
    notFound()
  }

  const { listing, images } = result

  const formatNumber = (n: number | null | undefined): string => {
    if (n === null || n === undefined) return ""
    return n.toLocaleString("pl-PL").replace(/,/g, " ")
  }

  const params_list: Array<{ label: string; value: string }> = []

  if (listing.vehicle_condition) params_list.push({ label: "Stan", value: listing.vehicle_condition === "nowy" ? "Nowy" : "U\u017cywany" })
  if (listing.year) params_list.push({ label: "Rok produkcji", value: String(listing.year) })
  if (listing.mileage_km) params_list.push({ label: "Przebieg", value: formatNumber(listing.mileage_km) + " km" })
  if (listing.mileage_hours) params_list.push({ label: "Motogodziny", value: formatNumber(listing.mileage_hours) + " mth" })
  if (listing.fuel) params_list.push({ label: "Paliwo", value: capitalizeFirst(listing.fuel) })
  if (listing.transmission) params_list.push({ label: "Skrzynia biegów", value: capitalizeFirst(listing.transmission) })
  if (listing.power_hp) params_list.push({ label: "Moc", value: listing.power_hp + " KM" })
  if (listing.engine_cc) params_list.push({ label: "Pojemność silnika", value: formatNumber(listing.engine_cc) + " cm3" })
  if (listing.color) params_list.push({ label: "Kolor", value: listing.color })
  if (listing.country_origin) params_list.push({ label: "Pochodzenie", value: listing.country_origin })

  const quickSpecs: Array<{ icon: string; text: string }> = []
  if (listing.vehicle_condition) quickSpecs.push({ icon: "stan", text: listing.vehicle_condition === "nowy" ? "Nowy" : "U\u017cywany" })
  if (listing.year) quickSpecs.push({ icon: "year", text: String(listing.year) })
  if (listing.mileage_km) quickSpecs.push({ icon: "km", text: formatNumber(listing.mileage_km) + " km" })
  if (listing.mileage_hours) quickSpecs.push({ icon: "hours", text: formatNumber(listing.mileage_hours) + " mth" })
  if (listing.fuel) quickSpecs.push({ icon: "fuel", text: capitalizeFirst(listing.fuel) })
  if (listing.engine_cc) quickSpecs.push({ icon: "engine", text: formatNumber(listing.engine_cc) + " cm3" })
  if (listing.power_hp) quickSpecs.push({ icon: "power", text: listing.power_hp + " KM" })
  if (listing.transmission) quickSpecs.push({ icon: "gear", text: capitalizeFirst(listing.transmission) })

  const BACK_CATEGORIES: Record<string, string> = {
    osobowe_dostawcze: "Osobowe i dostawcze do 3,5 t",
    ciezki_transport: "Transport ci\u0119\u017cki",
    maszyna: "Maszyny budowlane",
    maszyna_przemyslowa: "Maszyny przemys\u0142owe",
  }
  const backCategory = listing.vehicle_type ? BACK_CATEGORIES[listing.vehicle_type] : undefined
  const backHref = backCategory ? categoryPath(listing.vehicle_type) : "/ogloszenia"

  const isMachine = listing.vehicle_type === "maszyna" || listing.vehicle_type === "maszyna_przemyslowa"

  const isMarza = listing.vat_type === "marza"

  const coverImage = images.find((i) => i.is_cover)?.url || images[0]?.url

  const offer = listing.price_pln
    ? {
        "@type": "Offer",
        price: listing.price_pln,
        priceCurrency: "PLN",
        availability: "https://schema.org/InStock",
        url: `https://fidens.pl/ogloszenia/${listing.slug}`,
      }
    : undefined

  const jsonLd = isMachine
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: listing.title,
        brand: listing.brand ? { "@type": "Brand", name: listing.brand } : undefined,
        model: listing.model || undefined,
        productionDate: listing.year ? String(listing.year) : undefined,
        color: listing.color || undefined,
        image: coverImage || undefined,
        offers: offer,
      }
    : {
        "@context": "https://schema.org",
        "@type": "Vehicle",
        name: listing.title,
        brand: listing.brand || undefined,
        model: listing.model || undefined,
        vehicleModelDate: listing.year || undefined,
        fuelType: listing.fuel || undefined,
        vehicleTransmission: listing.transmission || undefined,
        color: listing.color || undefined,
        image: coverImage || undefined,
        mileageFromOdometer: listing.mileage_km
          ? { "@type": "QuantitativeValue", value: listing.mileage_km, unitCode: "KMT" }
          : undefined,
        offers: offer,
      }

  return (
    <main className="min-h-screen flex flex-col" style={{ backgroundColor: "#f8f9fb", backgroundImage: "linear-gradient(180deg, #e9eef6 0px, #f8f9fb 520px)" }}>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="px-4 sm:px-6 pt-5 pb-3" style={{ backgroundColor: "#ffffff", borderBottom: "1px solid #e8eaed" }}>
        <div role="navigation" aria-label="Ścieżka" className="max-w-[1100px] mx-auto flex items-center flex-wrap gap-2 text-sm">
          <Link href="/" className="inline-block py-1 transition-colors hover:text-[#F0A500]" style={{ color: "#5f6b7a" }}>Strona główna</Link>
          <span aria-hidden="true" style={{ color: "#6b7280" }}>&rsaquo;</span>
          <Link href="/ogloszenia" className="inline-block py-1 transition-colors hover:text-[#F0A500]" style={{ color: "#5f6b7a" }}>Ogłoszenia</Link>
          <span aria-hidden="true" style={{ color: "#6b7280" }}>&rsaquo;</span>
          <span className="font-semibold truncate" style={{ color: "#1B2A4A" }}>{listing.title}</span>
          <BackLink fallbackHref={backHref} />
        </div>
      </div>

      <section className="px-4 sm:px-6 py-8 sm:py-10 flex-1">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">

          <div className="min-w-0">
            <div className="w-14 h-1 rounded-full mb-3" style={{ backgroundColor: "#F0A500" }} />
            <div className="flex items-start gap-3 mb-3 flex-wrap">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: "#1B2A4A" }}>{listing.title}</h1>
              {listing.badge && (<span className="text-[11px] font-bold py-[3px] px-[10px] rounded-full mt-3" style={{ backgroundColor: listing.badge === "Promocja" ? "#fff3e0" : "#e8f4e8", color: listing.badge === "Promocja" ? "#b34700" : "#2a7a2a" }}>{listing.badge}</span>)}
            </div>
            {quickSpecs.length > 0 && (
              <ul className="flex flex-wrap gap-2 mb-5">
                {quickSpecs.map((q) => (
                  <li key={q.icon} className="inline-flex items-center gap-1.5 text-[13px] font-medium py-1 pl-2.5 pr-3 rounded-full" style={{ backgroundColor: "#ffffff", border: "1px solid #dfe4ec", color: "#1B2A4A" }}>
                    <SpecIcon name={q.icon} />
                    {q.text}
                  </li>
                ))}
              </ul>
            )}

            <div className="mb-6"><Carousel images={images} alt={listing.title} /></div>

            {params_list.length > 0 && (
              <div className="rounded-2xl p-6 mb-6 shadow-sm" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
                <h2 className="text-xl font-bold mb-4" style={{ color: "#1B2A4A" }}>{isMachine ? "Dane maszyny" : "Dane pojazdu"}</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {params_list.map((p) => (
                    <div key={p.label} className="flex justify-between border-b pb-2" style={{ borderColor: "#f0f0f0" }}>
                      <dt className="text-sm" style={{ color: "#5f6b7a" }}>{p.label}</dt>
                      <dd className="text-sm font-semibold" style={{ color: "#1B2A4A" }}>{p.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <FinancingBlock listing={listing} isMachine={isMachine} isMarza={isMarza} />

            {listing.description && (
              <div className="mt-6 rounded-2xl p-6 shadow-sm" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
                <h2 className="text-xl font-bold mb-3" style={{ color: "#1B2A4A" }}>Opis</h2>
                {renderDescription(listing.description)}
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-2xl p-6 shadow-sm" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
              {listing.price_pln && (
                <LeasingCalculator price={listing.price_pln} isMarza={isMarza} slug={listing.slug} brand={listing.brand} model={listing.model} ctaLabel={isMachine ? "Zapytaj o ofert\u0119" : undefined} />
              )}
            </div>
          {CONTACT_PHONE && (
              <a
                href={phoneHref()}
                className="mt-4 flex items-center justify-center rounded-xl border-2 border-[#1B2A4A] py-3 text-[15px] font-bold text-[#1B2A4A] transition-colors hover:bg-[#1B2A4A] hover:text-white"
              >
                Zadzwo&#324;: {CONTACT_PHONE}
              </a>
            )}
            <ContactLine lead="Wolisz napisać?" only="email" center className="mt-3" />
            <ul className="mt-4 space-y-2 text-[13px]" style={{ color: "#555" }}>
              {["Bezpłatna kalkulacja leasingu", "Leasing dla firmy", "Zajmujemy się całym procesem"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="inline-flex w-4 h-4 rounded-full items-center justify-center text-[10px] font-bold" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>&#10003;</span>
                  {t}
                </li>
              ))}
            </ul>
          </aside>

        </div>
      </section>

      <footer className="px-4 sm:px-6 py-8 sm:py-10" style={{ backgroundColor: "#1B2A4A" }}>
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <a href="/o-nas" className="inline-block py-1.5 text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>O nas</a>
            <a href="/leasing" className="inline-block py-1.5 text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Leasing</a>
            <a href="/kontakt" className="inline-block py-1.5 text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Kontakt</a>
            <a href="/regulamin" className="inline-block py-1.5 text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Regulamin</a>
            <a href="/polityka" className="inline-block py-1.5 text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Polityka prywatności</a>
          </div>
          <div className="text-xs text-center" style={{ color: "rgba(255,255,255,0.65)" }}>
            (c) 2026 Fidens. Wszelkie prawa zastrzeżone.
          </div>
        </div>
      </footer>
    </main>
  )
}

function capitalizeFirst(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}


function SpecIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    stan: (<><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.2" /></>),
    year: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
    km: (<><path d="M4 18a8 8 0 1 1 16 0" /><path d="M12 18l4-6" /></>),
    hours: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
    fuel: (<><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3M7 8h6" /></>),
    engine: (<><path d="M7 8h2l1-2h4l1 2h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" /><path d="M5 11H3v4h2M19 12h2M9 12h6" /></>),
    power: (<><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></>),
    gear: (<><circle cx="6" cy="6" r="2" /><circle cx="12" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M6 8v3h12V8M12 11v5" /></>),
  }
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      {paths[name]}
    </svg>
  )
}
