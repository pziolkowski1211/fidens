"use client"

import { Analytics } from "@vercel/analytics/next"

// Pomiar ruchu bez plikow cookies (Vercel Web Analytics). Panelu admina nie mierzymy.
export default function AnalyticsClient() {
  return (
    <Analytics
      beforeSend={(event) => {
        try {
          if (new URL(event.url).pathname.startsWith("/admin")) return null
        } catch {
          // zly adres - mierzymy normalnie
        }
        return event
      }}
    />
  )
}
