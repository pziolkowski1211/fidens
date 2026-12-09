import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Navbar from "../../components/Navbar"
import SiteFooter from "../../components/SiteFooter"
import CtaBand from "../../components/CtaBand"
import FaqItemView from "../../components/FaqItemView"
import { FAQ_ALL, faqJsonLd } from "@/lib/content/faq"
import { GUIDES, getGuide } from "@/lib/content/guides"
import { LEASING_LINK_LABELS } from "@/lib/content/leasing-pages"
import SectionHeading from "../../components/SectionHeading"

const NAVY = "#1B2A4A"
const GOLD = "#F0A500"
const BASE = "https://fidens.pl"

export const dynamicParams = false

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) return {}
  const title = `${g.metaTitle} | Fidens`
  const url = `${BASE}/poradniki/${g.slug}`
  return {
    title,
    description: g.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: g.metaDescription,
      url,
      siteName: "Fidens",
      locale: "pl_PL",
      type: "article",
      images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: g.metaDescription, images: [`${BASE}/og-image.png`] },
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const g = getGuide(slug)
  if (!g) notFound()

  const url = `${BASE}/poradniki/${g.slug}`
  const faqItems = FAQ_ALL.filter((i) => g.faqIds.includes(i.id))
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.metaDescription,
    inLanguage: "pl-PL",
    mainEntityOfPage: url,
    dateModified: g.updated,
    datePublished: g.updated,
    author: { "@id": `${BASE}/#organization` },
    publisher: { "@id": `${BASE}/#organization` },
  }
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Fidens", item: BASE },
      { "@type": "ListItem", position: 2, name: "Poradniki", item: `${BASE}/poradniki` },
      { "@type": "ListItem", position: 3, name: g.title, item: url },
    ],
  }
  const dateLabel = new Date(g.updated).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqItems.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }} />
      )}

      <section className="px-4 sm:px-6 pt-12 sm:pt-16 pb-10" style={{ backgroundColor: NAVY }}>
        <div className="max-w-[800px] mx-auto">
          <nav aria-label="Okruszki" className="text-[13px] mb-5" style={{ color: "rgba(255,255,255,0.7)" }}>
            <Link href="/" className="hover:underline">Fidens</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/poradniki" className="hover:underline">Poradniki</Link>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[3px] w-10 rounded-full" style={{ backgroundColor: GOLD }} aria-hidden="true" />
            <span className="text-[12px] font-bold uppercase tracking-widest" style={{ color: GOLD }}>Poradnik</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">{g.title}</h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>{g.lead}</p>
          <p className="mt-4 text-[13px]" style={{ color: "rgba(255,255,255,0.6)" }}>Ostatnia aktualizacja: {dateLabel}</p>
        </div>
      </section>

      <article className="px-4 sm:px-6 py-12">
        <div className="max-w-[800px] mx-auto flex flex-col gap-10">
          {g.sections.map((s) => (
            <div key={s.h2}>
              <SectionHeading size="md" title={s.h2} className="mb-3" />
              {s.p?.map((t) => (
                <p key={t} className="text-[16px] leading-relaxed mb-3" style={{ color: "#3a4556" }}>{t}</p>
              ))}
              {s.ul && (
                <ul className="mt-2 flex flex-col gap-2">
                  {s.ul.map((li) => (
                    <li key={li} className="flex gap-3 text-[16px] leading-relaxed" style={{ color: "#3a4556" }}>
                      <span className="mt-[9px] h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: GOLD }} aria-hidden="true" />
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="rounded-2xl p-6" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
            <p className="font-bold mb-3" style={{ color: NAVY }}>Powiązane strony</p>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/leasing/${g.leasingSlug}`}
                className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:border-[#F0A500]"
                style={{ backgroundColor: "#ffffff", color: NAVY, border: "1px solid #e8eaed" }}
              >
                {LEASING_LINK_LABELS[g.leasingSlug]}
              </Link>
              <Link
                href="/kontakt"
                className="rounded-full px-4 py-2 text-[13px] font-bold"
                style={{ backgroundColor: GOLD, color: NAVY }}
              >
                Zapytaj o finansowanie
              </Link>
            </div>
          </div>

          <p className="text-[13px] leading-relaxed" style={{ color: "#5f6b7a" }}>
            Treść ma charakter ogólny i informacyjny. Nie stanowi oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego ani porady prawnej,
            podatkowej lub księgowej. Dostępność finansowania i jego warunki zależą od indywidualnej oceny i decyzji instytucji finansującej.
          </p>
        </div>
      </article>

      {faqItems.length > 0 && (
        <section aria-label="Najczęstsze pytania" className="px-4 sm:px-6 pb-12">
          <div className="max-w-[800px] mx-auto">
            <SectionHeading size="md" title="Najczęstsze pytania" className="mb-5" />
            <div className="flex flex-col gap-3">
              {faqItems.map((item) => (
                <FaqItemView key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
      <SiteFooter />
    </main>
  )
}
