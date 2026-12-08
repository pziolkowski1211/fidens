import Reveal from "./Reveal"
import { REVIEWS } from "@/lib/config/reviews"

// Sekcja opinii - ukryta, dopóki lib/config/reviews.ts jest pusty.
export default function Reviews() {
  if (REVIEWS.length === 0) return null
  return (
    <section aria-label="Opinie klientów" className="px-4 sm:px-6 py-12 sm:py-16" style={{ backgroundColor: "#f5f6f8" }}>
      <div className="max-w-[1100px] mx-auto">
        <Reveal>
          <h2 className="text-xl sm:text-2xl font-bold mb-8" style={{ color: "#1B2A4A" }}>Opinie klientów</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.author + i} delay={i * 90}>
              <figure className="h-full rounded-2xl p-5" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
                {r.rating && (
                  <div className="mb-2 text-lg" style={{ color: "#F0A500" }} aria-label={"Ocena " + r.rating + " na 5"}>
                    {"★".repeat(r.rating) + "☆".repeat(5 - r.rating)}
                  </div>
                )}
                <blockquote className="text-[14px] leading-relaxed" style={{ color: "#1B2A4A" }}>{r.text}</blockquote>
                <figcaption className="mt-3 text-[13px] font-bold" style={{ color: "#5f6b7a" }}>
                  {r.author}
                  {r.source ? " · " + r.source : ""}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
