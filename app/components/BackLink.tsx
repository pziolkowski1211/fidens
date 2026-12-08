"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

// "Wroc do listy": jesli klient przyszedl z listy ogloszen, wraca dokladnie tam (z filtrami i pozycja przewiniecia),
// w przeciwnym razie otwiera liste kategorii ogloszenia (fallbackHref).
export default function BackLink({ fallbackHref, label = "Wróć do listy" }: { fallbackHref: string; label?: string }) {
  const router = useRouter()
  return (
    <Link
      href={fallbackHref}
      onClick={(e) => {
        try {
          const ref = document.referrer
          if (ref && new URL(ref).origin === window.location.origin && new URL(ref).pathname.startsWith("/ogloszenia") && window.history.length > 1) {
            e.preventDefault()
            router.back()
          }
        } catch {
          /* zostaje zwykly link */
        }
      }}
      className="ml-auto hidden sm:inline-flex items-center gap-1.5 rounded-full border py-1.5 pl-2.5 pr-4 text-[13px] font-semibold transition-colors hover:bg-[#1B2A4A] hover:text-white hover:border-[#1B2A4A]"
      style={{ color: "#1B2A4A", borderColor: "#dfe4ec", backgroundColor: "#ffffff" }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
      {label}
    </Link>
  )
}
