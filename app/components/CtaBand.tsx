import Link from "next/link"

export default function CtaBand() {
  return (
    <section aria-label="Kontakt" className="px-4 sm:px-6 py-10 sm:py-12" style={{ backgroundColor: "#f5f6f8" }}>
      <div
        className="max-w-[1100px] mx-auto rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        style={{ backgroundColor: "#1B2A4A" }}
      >
        <div className="text-center md:text-left">
          <div className="text-xl sm:text-2xl font-bold text-white">Nie widzisz tego, czego szukasz?</div>
          <p className="mt-2 text-[15px]" style={{ color: "rgba(255,255,255,0.8)" }}>
            Opisz sprzęt, a pomożemy go znaleźć i sfinansować.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/kontakt" className="rounded-lg px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
            Napisz do nas
          </Link>
          <Link href="/pomoc" className="rounded-lg px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10" style={{ border: "2px solid rgba(255,255,255,0.55)" }}>
            Najczęstsze pytania
          </Link>
        </div>
      </div>
    </section>
  )
}
