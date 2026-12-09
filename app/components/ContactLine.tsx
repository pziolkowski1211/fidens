import { CONTACT_PHONE, phoneHref } from "@/lib/config/contact"
import { COMPANY } from "@/lib/config/company"

type Props = {
  lead?: string
  onDark?: boolean
  center?: boolean
  className?: string
  only?: "email" | "phone"
}

// Jedna linia z telefonem i e-mailem. Gdy brak obu danych - nic nie pokazuje.
export default function ContactLine({ lead = "Wolisz porozmawiać?", onDark, center, className = "", only }: Props) {
  const phone = only === "email" ? "" : CONTACT_PHONE
  const email = only === "phone" ? "" : COMPANY.email
  if (!phone && !email) return null
  const muted = onDark ? "rgba(255,255,255,0.75)" : "#5f6b7a"
  const strong = onDark ? "#ffffff" : "#1B2A4A"
  return (
    <p className={"text-sm " + (center ? "text-center " : "") + className} style={{ color: muted }}>
      {lead}{" "}
      {phone && (
        <a href={phoneHref()} className="font-bold whitespace-nowrap hover:underline" style={{ color: strong }}>
          {CONTACT_PHONE}
        </a>
      )}
      {phone && email && <span aria-hidden="true"> · </span>}
      {email && (
        <a href={"mailto:" + email} className="font-bold hover:underline" style={{ color: strong }}>
          {COMPANY.email}
        </a>
      )}
    </p>
  )
}
