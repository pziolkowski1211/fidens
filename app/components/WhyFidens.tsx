import Reveal from "./Reveal"

// TRESC DO AKCEPTACJI PRAWNIKA (zob. lista kontrolna przed startem w PROJEKT.md).
// Bez obietnic terminow decyzji i bez limitow instytucji finansujacych.
const POINTS = [
  {
    title: "Cały proces w jednym miejscu",
    text: "Od wyboru formy finansowania po rejestrację pojazdu - koordynujemy formalności i prowadzimy Cię krok po kroku.",
    icon: "M5 13l4 4L19 7",
  },
  {
    title: "Oferty różnych finansujących",
    text: "Jedno zapytanie zamiast wielu rozmów. Szukamy rozwiązania dopasowanego do Twojej firmy i sprzętu.",
    icon: "M4 6h16M4 12h10M4 18h16",
  },
  {
    title: "Także dla nowych firm",
    text: "Finansujemy również firmy na starcie. Opowiedz nam o swojej sytuacji, a sprawdzimy możliwości.",
    icon: "M12 3v18M5 10l7-7 7 7",
  },
  {
    title: "Szeroki zakres sprzętu",
    text: "Pojazdy, maszyny, pawilony, sprzęt i wyposażenie - finansowanie obejmuje znacznie więcej niż auta.",
    icon: "M3 7h18v10H3zM8 7V5h8v2",
  },
]

export default function WhyFidens() {
  return (
    <section aria-label="Dlaczego Fidens" className="px-4 sm:px-6 py-12 sm:py-16" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-[1100px] mx-auto">
        <Reveal>
          <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "#1B2A4A" }}>Dlaczego Fidens?</h2>
          <p className="text-sm mt-1 mb-8" style={{ color: "#5f6b7a" }}>
            Finansowanie dla firm bez zbędnej biurokracji po Twojej stronie.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div
                className="h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ border: "1px solid #e8eaed", backgroundColor: "#ffffff" }}
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: "#F0A500" }}
                  aria-hidden="true"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B2A4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={p.icon} />
                  </svg>
                </div>
                <h3 className="font-bold text-[15px] mb-1.5" style={{ color: "#1B2A4A" }}>{p.title}</h3>
                <p className="text-[13px] leading-relaxed" style={{ color: "#5f6b7a" }}>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
