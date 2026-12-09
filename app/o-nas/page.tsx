import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import Navbar from "../components/Navbar"
import SiteFooter from "../components/SiteFooter"
import CtaBand from "../components/CtaBand"
import FaqItemView from "../components/FaqItemView"
import Reveal from "../components/Reveal"
import { FAQ_ALL } from "@/lib/content/faq"
import SectionHeading from "../components/SectionHeading"

// TRESC ROBOCZA - do akceptacji prawnika przed startem produkcyjnym
// (rola Fidens wobec instytucji finansujacych, opis procesu, zakres finansowania).
export const metadata: Metadata = {
  title: "Leasing dla firm – poznaj Fidens | Fidens.pl",
  description:
    "Leasing i finansowanie dla firm: pojazdy, maszyny, pawilony, sprzęt i wyposażenie. Poznaj Fidens, sprawdź, jak pracujemy i co możesz sfinansować.",
  alternates: { canonical: "/o-nas" },
  openGraph: {
    title: "Leasing dla firm – poznaj Fidens",
    description:
      "Leasing i finansowanie dla firm: pojazdy, maszyny, pawilony, sprzęt i wyposażenie.",
    url: "https://fidens.pl/o-nas",
    siteName: "Fidens",
    locale: "pl_PL",
    type: "website",
  },
}

const NAVY = "#1B2A4A"
const GOLD = "#F0A500"

const HIGHLIGHTS = [
  {
    title: "Leasing i pożyczka",
    text: "Forma finansowania dobrana do potrzeb Twojej firmy.",
    icon: "M12 2v20M17 6.5C17 4.6 14.8 3 12 3S7 4.6 7 6.5 9.2 10 12 10s5 1.6 5 3.5S14.8 17 12 17s-5-1.6-5-3.5",
  },
  {
    title: "Szeroki zakres sprzętu",
    text: "Pojazdy, maszyny, pawilony, sprzęt i wyposażenie.",
    icon: "M3 7l9-4 9 4-9 4-9-4zM3 12l9 4 9-4M3 17l9 4 9-4",
  },
  {
    title: "Także dla nowych firm",
    text: "Każde zapytanie analizujemy indywidualnie.",
    icon: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  },
]

const WHAT = [
  { name: "Osobowe i dostawcze", href: "/ogloszenia/osobowe-i-dostawcze", image: "/kategorie/osobowe.jpg" },
  { name: "Transport ciężki", href: "/ogloszenia/transport-ciezki", image: "/kategorie/transport-ciezki.jpg" },
  { name: "Maszyny budowlane", href: "/ogloszenia/maszyny-budowlane", image: "/kategorie/maszyny-budowlane.jpg" },
  { name: "Maszyny przemysłowe", href: "/ogloszenia/maszyny-przemyslowe", image: "/kategorie/maszyny-przemyslowe.jpg" },
  { name: "Domy i pawilony", href: "/pawilony", image: "/pawilony/pawilon-biurowy-24m2-8x3m/1.jpg" },
]

const WHO = [
  "Jednoosobowe działalności gospodarcze (JDG)",
  "Spółki i inne podmioty prowadzące firmę",
  "Przedsiębiorcy, którzy dopiero zaczynają działalność",
]

const STEPS = [
  {
    title: "Opisujesz, czego potrzebujesz",
    text: "Wybierasz ofertę z katalogu albo opisujesz sprzęt, który chcesz sfinansować, także taki, którego nie ma na naszej stronie.",
  },
  {
    title: "Przygotowujemy propozycję finansowania",
    text: "Sprawdzamy możliwości i dobieramy formę finansowania (leasing lub pożyczka) do potrzeb Twojej firmy.",
  },
  {
    title: "Prowadzimy Cię przez formalności",
    text: "Podpowiadamy, jakie dokumenty przygotować, i pomagamy przejść kolejne etapy aż do podpisania umowy.",
  },
  {
    title: "Odbierasz sprzęt i działasz",
    text: "Po spełnieniu warunków instytucji finansującej odbierasz sprzęt i zaczynasz go używać w firmie.",
  },
]

const FAQ_IDS = [
  "czym-zajmuje-sie-fidens",
  "finansowanie-dla-nowej-firmy",
  "sprzet-spoza-ogloszen",
  "jak-wyglada-proces",
]
const FAQ_ITEMS = FAQ_ALL.filter((i) => FAQ_IDS.includes(i.id))

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://fidens.pl/o-nas#about",
  url: "https://fidens.pl/o-nas",
  name: "Leasing dla firm – poznaj Fidens",
  inLanguage: "pl-PL",
  isPartOf: { "@id": "https://fidens.pl/#website" },
  about: { "@id": "https://fidens.pl/#organization" },
}

function Icon({ d, color = NAVY, size = 22 }: { d: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export default function ONasPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ backgroundColor: NAVY }}>
        <Image
          src="/hero/maszyny.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(100deg, rgba(27,42,74,0.96) 0%, rgba(27,42,74,0.88) 45%, rgba(27,42,74,0.55) 100%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-28 sm:pb-32">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[3px] w-10 rounded-full" style={{ backgroundColor: GOLD }} aria-hidden="true" />
              <span className="text-[12px] font-bold uppercase tracking-widest" style={{ color: GOLD }}>O Fidens</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white max-w-[720px] leading-tight">
              Leasing dla firm – poznaj Fidens
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-[620px]" style={{ color: "rgba(255,255,255,0.85)" }}>
              Pomagamy firmom sfinansować pojazdy, maszyny, pawilony, sprzęt i wyposażenie. Dobieramy
              formę finansowania do potrzeb Twojej działalności i prowadzimy Cię przez cały proces.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/kontakt"
                className="rounded-lg px-6 py-3 text-[15px] font-bold transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: GOLD, color: NAVY }}
              >
                Zapytaj o finansowanie
              </Link>
              <Link
                href="/ogloszenia"
                className="rounded-lg px-6 py-3 text-[15px] font-bold transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#ffffff", color: NAVY }}
              >
                Zobacz oferty
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trzy atuty - nachodza na hero */}
      <section aria-label="Najważniejsze informacje" className="px-4 sm:px-6 -mt-16 sm:-mt-20 relative z-10">
        <div className="max-w-[1100px] mx-auto grid gap-4 md:grid-cols-3">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.title} delay={i * 90}>
              <div
                className="h-full rounded-2xl bg-white p-6 shadow-lg"
                style={{ border: "1px solid #e8eaed" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: GOLD }}>
                  <Icon d={h.icon} />
                </div>
                <h2 className="text-[17px] font-bold mb-1" style={{ color: NAVY }}>{h.title}</h2>
                <p className="text-[14px] leading-relaxed" style={{ color: "#5f6b7a" }}>{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Czym sie zajmujemy + dla kogo */}
      <section aria-labelledby="czym-h" className="max-w-[1100px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12 items-start">
          <Reveal className="lg:col-span-3">
            <SectionHeading id="czym-h" eyebrow="O Fidens" title="Czym zajmuje się Fidens" className="mb-4" />
            <p className="text-[15px] sm:text-base leading-relaxed mb-3" style={{ color: "#444" }}>
              Pomagamy przedsiębiorcom uzyskać leasing lub pożyczkę na sprzęt potrzebny w firmie.
              Nie jesteśmy bankiem ani firmą leasingową: umowę finansowania zawierasz z instytucją
              finansującą, a my pomagamy wybrać odpowiednie rozwiązanie i załatwić formalności.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed mb-5" style={{ color: "#444" }}>
              Możesz wybrać sprzęt z naszego katalogu albo przyjść z własnym wyborem. Jeśli czegoś
              nie ma w ofercie, napisz, czego szukasz, a pomożemy to znaleźć i sfinansować.
            </p>
            <Link href="/leasing" className="text-[15px] font-bold hover:text-[#F0A500] transition-colors" style={{ color: NAVY }}>
              Jak działa leasing &rarr;
            </Link>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="rounded-2xl p-6 sm:p-7" style={{ backgroundColor: NAVY }}>
              <h3 className="text-lg font-bold text-white mb-4">Dla kogo jest finansowanie z Fidens</h3>
              <ul className="list-none m-0 p-0 flex flex-col gap-3">
                {WHO.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-[15px]" style={{ color: "rgba(255,255,255,0.9)" }}>
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: GOLD }}>
                      <Icon d="M5 12l5 5L20 7" size={12} />
                    </span>
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[12px] leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                Dostępność i warunki finansowania zależą od indywidualnej oceny instytucji finansującej.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Co mozna sfinansowac */}
      <section
        aria-labelledby="co-h"
        className="relative overflow-hidden px-4 sm:px-6 py-14 sm:py-20"
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #f3f6fb 100%)",
          borderTop: "1px solid #e8eaed",
          borderBottom: "1px solid #e8eaed",
        }}
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(240,165,0,0.18) 0%, rgba(240,165,0,0) 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(27,42,74,0.08) 0%, rgba(27,42,74,0) 70%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-[1100px] mx-auto">
          <Reveal>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10 rounded-full" style={{ backgroundColor: GOLD }} aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "#8a6a00" }}>
                Zakres finansowania
              </span>
            </div>
            <h2 id="co-h" className="text-3xl sm:text-4xl font-extrabold mb-2 tracking-tight" style={{ color: NAVY }}>
              Co możesz sfinansować
            </h2>
            <p className="text-sm sm:text-base mb-10 max-w-[560px]" style={{ color: "#5f6b7a" }}>
              Zakres jest szeroki. Poniżej najczęstsze kategorie, a jeśli Twojej tu nie ma, napisz do nas.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {WHAT.map((item, i) => (
              <Reveal key={item.href} delay={i * 70}>
                <Link
                  href={item.href}
                  className="group relative block overflow-hidden rounded-xl aspect-[4/3] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{ backgroundColor: NAVY }}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 350px, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(27,42,74,0.92) 0%, rgba(27,42,74,0.3) 50%, transparent 100%)" }}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <div className="font-bold text-[15px] sm:text-lg leading-snug text-white">{item.name}</div>
                    <div className="mt-1 text-[13px] font-semibold" style={{ color: GOLD }}>
                      Zobacz oferty{" "}
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={WHAT.length * 70}>
              <Link
                href="/kontakt"
                className="group relative flex h-full min-h-[140px] aspect-[4/3] flex-col justify-end overflow-hidden rounded-xl p-3 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ background: "radial-gradient(circle at 70% 25%, #2d4373 0%, #1B2A4A 65%)" }}
              >
                <div
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: GOLD }}
                  aria-hidden="true"
                >
                  <Icon d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" size={30} />
                </div>
                <div className="relative font-bold text-[15px] sm:text-lg leading-snug text-white">
                  Inny sprzęt i wyposażenie
                </div>
                <div className="relative mt-1 text-[13px] font-semibold" style={{ color: GOLD }}>
                  Napisz, czego potrzebujesz{" "}
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Jak pracujemy */}
      <section aria-labelledby="jak-h" className="max-w-[1100px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <Reveal>
          <SectionHeading id="jak-h" eyebrow="Proces" title="Jak pracujemy" className="mb-8" />
        </Reveal>
        <ol className="list-none m-0 p-0 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 100} className="h-full">
                <div className="relative h-full rounded-2xl bg-white p-6 overflow-hidden" style={{ border: "1px solid #e8eaed" }}>
                  <span className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: GOLD }} aria-hidden="true" />
                  <div
                    className="relative w-9 h-9 rounded-full flex items-center justify-center font-bold mb-3"
                    style={{ backgroundColor: GOLD, color: NAVY }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </div>
                  <h3 className="relative font-bold text-[16px] mb-2" style={{ color: NAVY }}>{s.title}</h3>
                  <p className="relative text-[14px] leading-relaxed" style={{ color: "#5f6b7a" }}>{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="text-xs mt-4" style={{ color: "#6b7280" }}>
          Przebieg i czas trwania procesu zależą od przedmiotu finansowania oraz wymagań instytucji finansującej.
        </p>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="max-w-[800px] mx-auto px-4 sm:px-6 pb-14">
        <Reveal>
          <SectionHeading id="faq-h" eyebrow="Pytania i odpowiedzi" title="Najczęstsze pytania" className="mb-5" />
          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => (
              <FaqItemView key={item.id} item={item} />
            ))}
          </div>
          <p className="mt-5 text-sm">
            <Link href="/pomoc" className="font-bold hover:text-[#F0A500] transition-colors" style={{ color: NAVY }}>
              Zobacz wszystkie pytania &rarr;
            </Link>
          </p>
        </Reveal>
      </section>

      <CtaBand />
      <SiteFooter />
    </main>
  )
}
