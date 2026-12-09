"use server"
import { headers } from "next/headers"
import { Resend } from "resend"
import { createServiceClient } from "@/lib/supabase/service"
import { CATEGORY_SLUGS } from "@/lib/config/categories"
import { CONSENT_TEXT, CONSENT_VERSION, RESEND_SEGMENT_ID } from "@/lib/config/newsletter"

const resend = new Resend(process.env.RESEND_API_KEY)

const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MINUTES = 10
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

async function getClientIp(): Promise<string | null> {
  const h = await headers()
  const forwarded = h.get("x-forwarded-for")
  if (forwarded) return forwarded.split(",")[0].trim()
  return h.get("x-real-ip")
}

export async function subscribeNotifications(formData: FormData): Promise<{ success: boolean; error?: string }> {
  // Honeypot - boty wypelniaja ukryte pole. Udajemy sukces.
  if (formData.get("website")) return { success: true }

  const email = String(formData.get("email") || "").trim().toLowerCase().slice(0, 200)
  const source = String(formData.get("source") || "unknown").slice(0, 40)
  const rawCategory = String(formData.get("category") || "")
  const category = Object.prototype.hasOwnProperty.call(CATEGORY_SLUGS, rawCategory) ? rawCategory : null
  const consent = formData.get("consent") === "on"

  if (!EMAIL_RE.test(email)) return { success: false, error: "Podaj poprawny adres e-mail." }
  if (!consent) return { success: false, error: "Zaznacz zgodę, aby dołączyć do listy." }

  const supabase = createServiceClient()
  const ip = await getClientIp()
  const userAgent = ((await headers()).get("user-agent") || "").slice(0, 300)

  if (ip) {
    const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000).toISOString()
    const { count } = await supabase
      .from("marketing_consents")
      .select("id", { count: "exact", head: true })
      .eq("ip_address", ip)
      .gte("created_at", windowStart)
    if (count !== null && count >= RATE_LIMIT_MAX) {
      return { success: false, error: "Zbyt wiele prób. Spróbuj ponownie za kilka minut." }
    }
  }

  const { error } = await supabase.from("marketing_consents").insert({
    email,
    source,
    category,
    consent_text: CONSENT_TEXT,
    consent_version: CONSENT_VERSION,
    ip_address: ip,
    user_agent: userAgent || null,
  })

  // 23505 = adres juz zapisany. Dla uzytkownika to nadal sukces (nie ujawniamy, kto jest na liscie).
  if (error && error.code !== "23505") {
    console.error("Blad zapisu zgody marketingowej:", error.message)
    return { success: false, error: "Nie udało się zapisać. Spróbuj ponownie za chwilę." }
  }

  if (!error) {
    try {
      await resend.contacts.create({
        email,
        unsubscribed: false,
        audienceId: RESEND_SEGMENT_ID,
      })
    } catch (e) {
      console.error("Blad dodawania kontaktu do segmentu Resend:", e)
    }
  }

  return { success: true }
}
