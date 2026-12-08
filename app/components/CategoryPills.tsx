import Link from "next/link"

// Wspolny pasek przelaczania kategorii (uzywany na /pawilony, ktore jest osobna strona poza /ogloszenia).
const ITEMS = [
  { key: "osobowe_dostawcze", name: "Osobowe i dostawcze do 3,5 t", href: "/ogloszenia?kategoria=osobowe_dostawcze" },
  { key: "ciezki_transport", name: "Transport ciężki", href: "/ogloszenia?kategoria=ciezki_transport" },
  { key: "maszyna", name: "Maszyny budowlane", href: "/ogloszenia?kategoria=maszyna" },
  { key: "maszyna_przemyslowa", name: "Maszyny przemysłowe", href: "/ogloszenia?kategoria=maszyna_przemyslowa" },
  { key: "pawilony", name: "Pawilony", href: "/pawilony" },
]

export default function CategoryPills({ active, onDark = false }: { active?: string; onDark?: boolean }) {
  return (
    <nav aria-label="Kategorie ofert" className="flex flex-wrap justify-center gap-2">
      {ITEMS.map((c) => {
        const isActive = c.key === active
        return (
          <Link
            key={c.key}
            href={c.href}
            aria-current={isActive ? "page" : undefined}
            className={
              "inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors" +
              (isActive ? "" : " hover:border-[#F0A500]")
            }
            style={{
              backgroundColor: isActive ? (onDark ? "#F0A500" : "#1B2A4A") : "#ffffff",
              color: isActive ? (onDark ? "#1B2A4A" : "#ffffff") : "#1B2A4A",
              border: "1px solid " + (isActive ? (onDark ? "#F0A500" : "#1B2A4A") : "#e8eaed"),
            }}
          >
            {c.name}
          </Link>
        )
      })}
    </nav>
  )
}
