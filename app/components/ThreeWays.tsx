import Link from "next/link"
import Reveal from "./Reveal"

// TRESC DO AKCEPTACJI PRAWNIKA (zob. lista kontrolna przed startem w PROJEKT.md).
const WAYS = [
  {
    tag: "Katalog",
    title: "Wybierz z naszych ofert",
    text: "Przeglądaj sprzęt, który możesz sfinansować, i od razu zobacz orientacyjną ratę leasingu.",
    href: "/ogloszenia",
    cta: "Zobacz oferty",
    icon: "M21 21l-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z",
  },
  {
    tag: "Zapytanie",
    title: "Masz już wybrany sprzęt?",
    text: "Pojazdy, maszyny, pawilony, sprzęt i wyposażenie. Opisz, co chcesz kupić, a przygotujemy propozycję finansowania.",
    href: "/kontakt",
    cta: "Zapytaj o finansowanie",
    icon: "M4 6h16M4 12h10M4 18h16",
  },
  {
    tag: "Na zamówienie",
    title: "Nie ma w ofercie? Pomożemy znaleźć",
    text: "Powiedz, czego szukasz. Pomożemy znaleźć odpowiedni sprzęt i sfinansować jego zakup.",
    href: "/kontakt",
    cta: "Napisz, czego szukasz",
    icon: "M3 12h13M12 5l7 7-7 7",
  },
]

export default function ThreeWays() {
  return (
    <section aria-label="Trzy drogi do finansowania" className="px-4 sm:px-6 py-12 sm:py-16" style={{ backgroundColor: "#f5f6f8" }}>
      <div className="max-w-[1100px] mx-auto">
        <Reveal>
          <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "#1B2A4A" }}>Trzy drogi do finansowania</h2>
          <p className="text-sm mt-1 mb-8" style={{ color: "#5f6b7a" }}>
            Niezależnie od tego, czy masz już sprzęt na oku, czy dopiero go szukasz, zaczynasz w jednym miejscu.
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {WAYS.map((w, i) => (
            <Reveal key={w.title} delay={i * 90}>
              <Link
                href={w.href}
                className="group h-full flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ border: "1px solid #e8eaed", backgroundColor: "#ffffff" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: "#F0A500" }} aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1B2A4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={w.icon} />
                  </svg>
                </div>
                <div className="text-[12px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "#5f6b7a" }}>{w.tag}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: "#1B2A4A" }}>{w.title}</h3>
                <p className="text-[14px] leading-relaxed mb-4" style={{ color: "#5f6b7a" }}>{w.text}</p>
                <span className="mt-auto text-[14px] font-bold" style={{ color: "#1B2A4A" }}>
                  {w.cta} <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
