import Link from "next/link"
import type { Metadata } from "next"
import Navbar from "../components/Navbar"
import FaqItemView from "../components/FaqItemView"
import { FAQ_ALL, FAQ_DISCLAIMER, FAQ_GROUPS, FAQ_INTRO, faqJsonLd } from "@/lib/content/faq"

export const metadata: Metadata = {
  title: "Najczęstsze pytania (FAQ) – leasing i finansowanie dla firm | Fidens",
  description:
    "Jak działa leasing i finansowanie dla firm z Fidens: pojazdy, maszyny, pawilony i sprzęt. Rata, wpłata, wykup, dokumenty i przebieg procesu.",
  alternates: { canonical: "/pomoc" },
}

export default function PomocPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ_ALL)) }}
      />

      <section className="max-w-[800px] mx-auto px-4 sm:px-6 pt-14 sm:pt-16 pb-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1B2A4A" }}>
          Najczęstsze pytania (FAQ) – leasing i finansowanie dla firm
        </h1>
        <p className="text-base md:text-[17px] leading-relaxed" style={{ color: "#555" }}>
          {FAQ_INTRO}
        </p>
      </section>

      <nav aria-label="Tematy pytań" className="max-w-[800px] mx-auto px-4 sm:px-6 pb-8">
        <ul className="flex flex-wrap justify-center gap-2">
          {FAQ_GROUPS.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="inline-block rounded-full px-4 py-2 text-[13px] font-bold transition-colors hover:bg-[#F0A500]"
                style={{ backgroundColor: "#ffffff", color: "#1B2A4A", border: "1px solid #e8eaed" }}
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-[800px] mx-auto px-4 sm:px-6 pb-12 flex flex-col gap-10">
        {FAQ_GROUPS.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-24">
            <h2 id={`${g.id}-h`} className="text-xl sm:text-2xl font-bold mb-4" style={{ color: "#1B2A4A" }}>
              {g.title}
            </h2>
            <div className="flex flex-col gap-3">
              {g.items.map((item) => (
                <FaqItemView key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="max-w-[800px] mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-2xl p-6 sm:p-8 text-center" style={{ backgroundColor: "#1B2A4A" }}>
          <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Masz dodatkowe pytania?</h2>
          <p className="text-[15px] mb-5" style={{ color: "rgba(255,255,255,0.75)" }}>
            Skontaktuj się z Fidens. Pomożemy sprawdzić możliwości, przygotować kalkulację i przejść formalności.
          </p>
          <Link
            href="/kontakt"
            className="inline-block rounded-lg px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}
          >
            Skontaktuj się z nami
          </Link>
        </div>
        <p className="text-xs leading-relaxed mt-6" style={{ color: "#888" }}>
          {FAQ_DISCLAIMER}
        </p>
      </section>

      <footer className="px-4 sm:px-6 py-8 sm:py-10" style={{ backgroundColor: "#1B2A4A" }}>
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <Link href="/o-nas" className="text-[13px]" style={{ color: "rgba(255,255,255,0.5)" }}>Poznaj Fidens</Link>
            <Link href="/leasing" className="text-[13px]" style={{ color: "rgba(255,255,255,0.5)" }}>Leasing</Link>
            <Link href="/pomoc" className="text-[13px]" style={{ color: "rgba(255,255,255,0.5)" }}>Pomoc</Link>
            <Link href="/kontakt" className="text-[13px]" style={{ color: "rgba(255,255,255,0.5)" }}>Kontakt</Link>
            <Link href="/regulamin" className="text-[13px]" style={{ color: "rgba(255,255,255,0.5)" }}>Regulamin</Link>
            <Link href="/polityka" className="text-[13px]" style={{ color: "rgba(255,255,255,0.5)" }}>Polityka prywatności</Link>
          </div>
          <div className="text-xs text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
            (c) 2026 Fidens. Wszelkie prawa zastrzeżone.
          </div>
        </div>
      </footer>
    </main>
  )
}
