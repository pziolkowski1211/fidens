"use server"
import { createClient } from "@/lib/supabase/server"
import { createServiceClient } from "@/lib/supabase/service"
import { Resend } from "resend"
import { validateContactForm } from "@/lib/kontakt/validate"
import { getNettoPrice } from "@/lib/leasing/calculator"
import { PAWILONY } from "@/lib/pawilony/catalog"
import { headers } from "next/headers"
import { isHeardFrom } from "@/lib/config/heard-from"

const resend = new Resend(process.env.RESEND_API_KEY)

const RATE_LIMIT_MAX_REQUESTS = 3
const RATE_LIMIT_WINDOW_MINUTES = 10

async function getClientIp(): Promise<string | null> {
  const headersList = await headers()
  const forwardedFor = headersList.get("x-forwarded-for")
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim()
  }
  return headersList.get("x-real-ip")
}

export async function submitContactForm(formData: FormData) {
  const honeypot = formData.get("website") as string
  if (honeypot) {
    return { success: true }
  }
  const supabase = await createClient()
  // Zapis i licznik limitu idą przez klienta serwerowego (omija RLS), dzięki czemu anonim nie może pisać do bazy bezpośrednio
  const admin = createServiceClient()

  const name = formData.get("name") as string
  const phone = formData.get("phone") as string
  const email = formData.get("email") as string
  const nip = formData.get("nip") as string
  const message = formData.get("message") as string
  const slug = String(formData.get("slug") ?? "").slice(0, 120)
  const short = (v: FormDataEntryValue | null) => String(v ?? "").slice(0, 30)
  const wstepna = short(formData.get("wstepna"))
  const msc = short(formData.get("msc"))
  const wykup = short(formData.get("wykup"))
  const search = ((formData.get("search") as string) || "").trim().slice(0, 120)
  const typ = short(formData.get("typ"))
  const rata = short(formData.get("rata"))
  const marketingConsent = formData.get("marketingConsent") === "on"
  const heardRaw = String(formData.get("heardFrom") || "")
  const heardFrom = isHeardFrom(heardRaw) ? heardRaw : null
  // UTM tylko z adresu /kontakt (bez zapisu w przegladarce); czyscimy do prostych znakow
  const utm = String(formData.get("utm") || "").replace(/[^\w\s./:+-]/g, "").trim().slice(0, 150) || null

  const nipRequired = Boolean(slug)
  const validation = validateContactForm({ name, phone, email, nip, message, nipRequired })
  if (!validation.valid) {
    return { success: false, error: validation.error, field: validation.field }
  }

  const ipAddress = await getClientIp()

  // Limit dziala tylko na produkcji, zeby testy automatyczne (kilka zapytan z jednego IP) go nie blokowaly
  if (ipAddress && process.env.NODE_ENV === "production") {
    const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000).toISOString()
    const { count } = await admin
      .from("contact_requests")
      .select("id", { count: "exact", head: true })
      .eq("ip_address", ipAddress)
      .gte("created_at", windowStart)

    if (count !== null && count >= RATE_LIMIT_MAX_REQUESTS) {
      return {
        success: false,
        error: "Zbyt wiele zapytan w krotkim czasie. Sprobuj ponownie za kilka minut.",
      }
    }
  }

  let listingId: string | null = null
  let listingTitle: string | null = null
  let listingPrice: number | null = null
  let listingVat: string | null = null

  if (slug) {
    // Cena i typ VAT pochodza z bazy (nie z formularza), wiec nie da sie ich podmienic po stronie klienta.
    const { data: listing } = await supabase
      .from("listings")
      .select("id, title, price_pln, vat_type")
      .eq("slug", slug)
      .single()

    if (listing) {
      listingId = listing.id
      listingTitle = listing.title
      listingPrice = listing.price_pln
      listingVat = listing.vat_type
    }
  }

  const { error } = await admin.from("contact_requests").insert({
    name,
    phone,
    email,
    nip: nip || null,
    message: message || null,
    listing_id: listingId,
    leasing_initial_pct: wstepna && Number.isFinite(Number(wstepna)) ? Number(wstepna) : null,
    leasing_months: msc && Number.isFinite(Number(msc)) ? Number(msc) : null,
    leasing_residual_pct: wykup && Number.isFinite(Number(wykup)) ? Number(wykup) : null,
    marketing_consent: marketingConsent,
    ip_address: ipAddress,
    heard_from: heardFrom,
    utm,
  })

  if (error) {
    console.error("Blad zapisu zapytania:", error)
    return { success: false, error: "Nie udalo sie wyslac zapytania. Sprobuj ponownie lub zadzwon." }
  }

  if (marketingConsent && email) {
    try {
      const nameParts = name.trim().split(/\s+/)
      const firstName = nameParts[0] || ""
      const lastName = nameParts.slice(1).join(" ") || ""
      await resend.contacts.create({
        email,
        firstName,
        lastName,
        unsubscribed: false,
        audienceId: "36608761-95f3-431e-bb2c-000684e745b4",
      })
    } catch (contactError) {
      console.error("Blad dodawania kontaktu do segmentu Resend:", contactError)
    }
  }
  const formatPln = (n: number) => Math.round(n).toLocaleString("pl-PL").replace(/[\u00a0\u202f]/g, " ") + " zl"
  let listingInfo = search ? `Szukany pojazd (brak w ofercie): ${search}` : "Ogloszenie: brak (zapytanie ogolne)"
  const pawilon = slug ? PAWILONY[slug] : undefined
  if (pawilon) {
    const lines = [
      `Produkt: ${pawilon.nazwa} (pawilon / dom modulowy)`,
      `Link: https://fidens.pl/pawilony/${slug}`,
      `Cena brutto: ${formatPln(pawilon.cena)} (faktura VAT 23%)`,
      `Cena netto: ${formatPln(getNettoPrice(pawilon.cena))}`,
    ]
    if (typ) lines.push(`Forma finansowania wybrana w kalkulatorze: ${typ}`)
    if (rata) lines.push(`Rata orientacyjna z kalkulatora: ${rata} zl/msc`)
    listingInfo = lines.join("\n")
  } else if (slug) {
    const isMarza = listingVat === "marza"
    const priceLines: string[] = []
    if (listingPrice) {
      priceLines.push(
        isMarza
          ? `Cena: ${formatPln(listingPrice)} (VAT-marza, bez odliczenia VAT)`
          : `Cena brutto: ${formatPln(listingPrice)} (faktura VAT 23%)`
      )
      if (!isMarza) {
        priceLines.push(`Cena netto: ${formatPln(getNettoPrice(listingPrice))}`)
      }
    } else {
      priceLines.push("Cena: brak w ogloszeniu")
    }
    listingInfo = [
      `Ogloszenie: ${listingTitle || slug}`,
      `Link: https://fidens.pl/ogloszenia/${slug}`,
      ...priceLines,
    ].join("\n")
  }

  try {
    await resend.emails.send({
      from: "Fidens <kontakt@fidens.pl>",
      to: "biuro@fidens.pl",
      // Odpowiedz na te wiadomosc trafia od razu do klienta (a nie do kontakt@fidens.pl)
      replyTo: email,
      subject: `Nowe zapytanie: ${name}`,
      text: `Nowe zapytanie ofertowe.

Imie: ${name}
Telefon: ${phone}
Email: ${email}
NIP: ${nip || "brak"}
Wiadomosc: ${message || "brak"}
Skad wie o Fidens: ${heardFrom || "brak odpowiedzi"}
Zrodlo kampanii (UTM): ${utm || "brak"}

${listingInfo}

Parametry leasingu:
Wplata wstepna: ${wstepna || "brak"}%
Okres: ${msc || "brak"} msc
Wykup: ${wykup || "brak"}%`,
    })
  } catch (emailError) {
    console.error("Blad wysylki maila:", emailError)
  }

  return { success: true }
}