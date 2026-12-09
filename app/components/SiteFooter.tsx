import { COMPANY, hasCompanyData } from "@/lib/config/company"
import NotifyForm from "@/app/components/NotifyForm"
import { CONTACT_PHONE, phoneHref } from "@/lib/config/contact"

const LINKS = [
  { href: "/o-nas", label: "Poznaj Fidens" },
  { href: "/leasing", label: "Leasing" },
  { href: "/pomoc", label: "Pomoc" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/regulamin", label: "Regulamin" },
  { href: "/polityka", label: "Polityka prywatności" },
]

const MUTED = "rgba(255,255,255,0.75)"

export default function SiteFooter() {
  const showContact = Boolean(CONTACT_PHONE || COMPANY.email)
  const legalParts = [COMPANY.legalName, COMPANY.nip ? "NIP " + COMPANY.nip : "", COMPANY.registry].filter(Boolean)

  return (
    <footer className="px-4 sm:px-6 pt-10 pb-6 sm:pt-12" style={{ backgroundColor: "#1B2A4A" }}>
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-10 max-w-[560px]">
          <NotifyForm source="stopka" />
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
            <p className="mt-3 text-[13px] leading-relaxed max-w-[320px]" style={{ color: MUTED }}>
              Leasing i finansowanie dla firm: pojazdy, maszyny, pawilony, sprzęt i wyposażenie.
            </p>
          </div>

          <nav aria-label="Stopka" className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] py-1 hover:text-white transition-colors" style={{ color: MUTED }}>
                {l.label}
              </a>
            ))}
          </nav>

          {showContact && (
            <address className="not-italic flex flex-col gap-1 text-[13px]" style={{ color: MUTED }}>
              <div className="font-bold text-white mb-1">Kontakt</div>
              {CONTACT_PHONE && (
                <a href={phoneHref()} className="py-1 hover:text-white transition-colors">{CONTACT_PHONE}</a>
              )}
              {COMPANY.email && (
                <a href={"mailto:" + COMPANY.email} className="py-1 hover:text-white transition-colors">{COMPANY.email}</a>
              )}
            </address>
          )}
        </div>

        <div
          className="mt-8 pt-5 flex flex-col sm:flex-row justify-between gap-2 text-xs"
          style={{ borderTop: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}
        >
          <span>
            {COMPANY.legalName ? "© 2026 Fidens, marka " + COMPANY.legalName + ". Wszelkie prawa zastrzeżone." : "© 2026 Fidens. Wszelkie prawa zastrzeżone."}
          </span>
          {hasCompanyData() && legalParts.length > 0 && <span>{legalParts.join(" · ")}</span>}
        </div>
      </div>
    </footer>
  )
}
