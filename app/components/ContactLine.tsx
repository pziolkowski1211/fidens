import { CONTACT_PHONE, phoneHref } from "@/lib/config/contact"
import { COMPANY } from "@/lib/config/company"

type Props = {
  lead?: string
  onDark?: boolean
  center?: boolean
  className?: string
}

// Jedna linia z telefonem i e-mailem. Gdy brak obu danych - nic nie pokazuje.
export default function ContactLine({ lead = "Wolisz porozmawiać?", onDark, center, className = "" }: Props) {
  if (!CONTACT_PHONE && !COMPANY.email) return null
  const muted = onDark ? "rgba(255,255,255,0.75)" : "#5f6b7a"
  const strong = onDark ? "#ffffff" : "#1B2A4A"
  return (
    <p className={"text-sm " + (center ? "text-center " : "") + className} style={{ color: muted }}>
      {lead}{" "}
      {CONTACT_PHONE && (
        <a href={phoneHref()} className="font-bold whitespace-nowrap hover:underline" style={{ color: strong }}>
          {CONTACT_PHONE}
        </a>
      )}
      {CONTACT_PHONE && COMPANY.email && <span aria-hidden="true"> · </span>}
      {COMPANY.email && (
        <a href={"mailto:" + COMPANY.email} className="font-bold hover:underline" style={{ color: strong }}>
          {COMPANY.email}
        </a>
      )}
    </p>
  )
}
