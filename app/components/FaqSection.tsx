import Link from "next/link"
import { FAQ_HOME, faqJsonLd } from "@/lib/content/faq"
import FaqItemView from "./FaqItemView"

// TRESC ROBOCZA - patrz lib/content/faq.ts (konsultacja z prawnikiem przed startem).
export default function FaqSection() {
  return (
    <section
      aria-label="Najczęstsze pytania"
      className="px-4 sm:px-6 py-12 sm:py-16"
      style={{ backgroundColor: "#f8f9fb" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ_HOME)) }}
      />
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2" style={{ color: "#1B2A4A" }}>
          Najczęstsze pytania
        </h2>
        <p className="text-center text-[15px] mb-8 sm:mb-10" style={{ color: "#666" }}>
          Krótkie odpowiedzi na to, o co pytają nas klienci.
        </p>

        <div className="flex flex-col gap-3">
          {FAQ_HOME.map((item) => (
            <FaqItemView key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center mt-8 flex flex-col items-center gap-3">
          <Link
            href="/pomoc"
            className="inline-block rounded-lg px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "#1B2A4A", color: "#ffffff" }}
          >
            Zobacz wszystkie pytania
          </Link>
          <p className="text-sm" style={{ color: "#666" }}>
            Nie znalazłeś odpowiedzi?{" "}
            <Link href="/kontakt" className="font-bold underline" style={{ color: "#1B2A4A" }}>
              Napisz do nas
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
