import Link from "next/link"
import type { Metadata } from "next"
import Navbar from "../components/Navbar"
import SiteFooter from "../components/SiteFooter"
import CtaBand from "../components/CtaBand"
import { GUIDES } from "@/lib/content/guides"

const NAVY = "#1B2A4A"
const GOLD = "#F0A500"

export const metadata: Metadata = {
  title: "Poradniki o leasingu dla firm | Fidens",
  description: "Praktyczne poradniki o leasingu i finansowaniu dla firm: wymagania, dokumenty, rata i przygotowanie zapytania.",
  alternates: { canonical: "https://fidens.pl/poradniki" },
}

export default function PoradnikiPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />
      <section className="px-4 sm:px-6 pt-14 sm:pt-20 pb-8" style={{ backgroundColor: NAVY }}>
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[3px] w-10 rounded-full" style={{ backgroundColor: GOLD }} aria-hidden="true" />
            <span className="text-[12px] font-bold uppercase tracking-widest" style={{ color: GOLD }}>Poradniki</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">Poradniki o leasingu dla firm</h1>
          <p className="mt-4 mb-6 text-base sm:text-lg max-w-[640px]" style={{ color: "rgba(255,255,255,0.85)" }}>
            Krótkie, praktyczne wyjaśnienia: jak przygotować zapytanie, co wpływa na decyzję i jakie dokumenty mieć pod ręką.
          </p>
        </div>
      </section>
      <section className="px-4 sm:px-6 py-12">
        <div className="max-w-[1100px] mx-auto grid gap-5 md:grid-cols-2">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={"/poradniki/" + g.slug}
              className="rounded-2xl bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              style={{ border: "1px solid #e8eaed" }}
            >
              <h2 className="text-xl font-bold mb-2" style={{ color: NAVY }}>{g.title}</h2>
              <p className="text-[15px] leading-relaxed" style={{ color: "#555" }}>{g.metaDescription}</p>
              <span className="mt-4 inline-block text-sm font-bold" style={{ color: NAVY }}>Czytaj poradnik →</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
      <SiteFooter />
    </main>
  )
}
