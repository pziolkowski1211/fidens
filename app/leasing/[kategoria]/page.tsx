import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Navbar from "../../components/Navbar"
import SiteFooter from "../../components/SiteFooter"
import CtaBand from "../../components/CtaBand"
import FaqItemView from "../../components/FaqItemView"
import { FAQ_ALL, faqJsonLd } from "@/lib/content/faq"
import { GUIDES } from "@/lib/content/guides"
import { LEASING_PAGES, LEASING_LINK_LABELS, getLeasingPage } from "@/lib/content/leasing-pages"
import SectionHeading from "../../components/SectionHeading"

const NAVY = "#1B2A4A"
const GOLD = "#F0A500"
const BASE = "https://fidens.pl"

export const dynamicParams = false

export function generateStaticParams() {
  return LEASING_PAGES.map((p) => ({ kategoria: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ kategoria: string }> }): Promise<Metadata> {
  const { kategoria } = await params
  const page = getLeasingPage(kategoria)
  if (!page) return {}
  const title = `${page.metaTitle} | Fidens`
  const url = `${BASE}/leasing/${page.slug}`
  return {
    title,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: page.metaDescription,
      url,
      siteName: "Fidens",
      locale: "pl_PL",
      type: "website",
      images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: page.metaDescription, images: [`${BASE}/og-image.png`] },
  }
}

export default async function LeasingKategoriaPage({ params }: { params: Promise<{ kategoria: string }> }) {
  const { kategoria } = await params
  const page = getLeasingPage(kategoria)
  if (!page) notFound()

  const url = `${BASE}/leasing/${page.slug}`
  const faqItems = FAQ_ALL.filter((i) => page.faqIds.includes(i.id))

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.h1,
    description: page.metaDescription,
    url,
    inLanguage: "pl-PL",
    areaServed: { "@type": "Country", name: "Polska" },
    provider: { "@id": `${BASE}/#organization` },
  }
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Fidens", item: BASE },
      { "@type": "ListItem", position: 2, name: "Leasing", item: `${BASE}/leasing` },
      { "@type": "ListItem", position: 3, name: page.eyebrow, item: url },
    ],
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {faqItems.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqItems)) }} />
      )}

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: NAVY }}>
        <Image src={page.image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(100deg, rgba(27,42,74,0.96) 0%, rgba(27,42,74,0.88) 50%, rgba(27,42,74,0.6) 100%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-14 sm:pb-20">
          <nav aria-label="Okruszki" className="text-[13px] mb-5" style={{ color: "rgba(255,255,255,0.7)" }}>
            <Link href="/" className="hover:underline">Fidens</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/leasing" className="hover:underline">Leasing</Link>
            <span aria-hidden="true"> / </span>
            <span style={{ color: "#ffffff" }}>{page.eyebrow}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[3px] w-10 rounded-full" style={{ backgroundColor: GOLD }} aria-hidden="true" />
            <span className="text-[12px] font-bold uppercase tracking-widest" style={{ color: GOLD }}>{page.eyebrow}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white max-w-[760px] leading-tight">{page.h1}</h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-[640px]" style={{ color: "rgba(255,255,255,0.85)" }}>
            {page.lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/kontakt"
              className="rounded-lg px-6 py-3 text-[15px] font-bold transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: GOLD, color: NAVY }}
            >
              {page.cta}
            </Link>
            {page.catalog && (
              <Link
                href={page.catalog.href}
                className="rounded-lg px-6 py-3 text-[15px] font-bold transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#ffffff", color: NAVY }}
              >
                {page.catalog.label}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Tresc */}
      <section className="px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-[800px] mx-auto flex flex-col gap-10">
          {page.sections.map((s) => (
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
          <p className="text-[13px] leading-relaxed" style={{ color: "#5f6b7a" }}>
            Informacje na stronie mają charakter ogólny i nie stanowią oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego
            ani porady prawnej, podatkowej lub księgowej. Dostępność finansowania i jego warunki zależą od indywidualnej
            oceny i decyzji instytucji finansującej.
          </p>
        </div>
      </section>

      {/* FAQ */}
      {faqItems.length > 0 && (
        <section aria-label="Najczęstsze pytania" className="px-4 sm:px-6 pb-12 sm:pb-16">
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

      {/* Zobacz tez */}
      <section aria-label="Zobacz także" className="px-4 sm:px-6 pb-12">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-xl font-bold mb-4" style={{ color: NAVY }}>Zobacz także</h2>
          <div className="flex flex-wrap gap-2">
            {page.related.map((slug) => (
              <Link
                key={slug}
                href={`/leasing/${slug}`}
                className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:border-[#F0A500]"
                style={{ backgroundColor: "#ffffff", color: NAVY, border: "1px solid #e8eaed" }}
              >
                {LEASING_LINK_LABELS[slug]}
              </Link>
            ))}
            {GUIDES.filter((g) => g.leasingSlug === page.slug).map((g) => (
              <Link
                key={g.slug}
                href={`/poradniki/${g.slug}`}
                className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:border-[#F0A500]"
                style={{ backgroundColor: "#ffffff", color: NAVY, border: "1px solid #e8eaed" }}
              >
                Poradnik: {g.title}
              </Link>
            ))}
            <Link
              href="/leasing"
              className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors hover:border-[#F0A500]"
              style={{ backgroundColor: "#ffffff", color: NAVY, border: "1px solid #e8eaed" }}
            >
              Jak działa leasing
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  )
}
