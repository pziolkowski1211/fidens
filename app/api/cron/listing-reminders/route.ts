import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { createServiceClient } from "@/lib/supabase/service"

// Endpoint wywolywany przez Vercel Cron (patrz vercel.json) raz w tygodniu, w poniedzialek.
// Wysyla JEDEN zbiorczy mail o recznie dodanych, aktywnych ogloszeniach, ktore wisza dluzej
// niz REMINDER_DAYS od ostatniego potwierdzenia dostepnosci (albo od dodania). Nic nie wygasza.
// Ogloszenia z OtoMoto (otomoto_url) pomijamy - synchronizacja sama je wylacza.

export const maxDuration = 30

const REMINDER_DAYS = 30
const SITE_URL = "https://fidens.pl"
const MAIL_TO = "p.ziolkowski1211@gmail.com"

const resend = new Resend(process.env.RESEND_API_KEY)

function formatPln(n: number): string {
  return Math.round(n).toLocaleString("pl-PL").replace(/[\u00a0\u202f]/g, " ") + " zł"
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization")
  if (!process.env.CRON_SECRET || authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const supabase = createServiceClient()
  const { data: listings, error } = await supabase
    .from("listings")
    .select("id, title, price_pln, created_at, last_confirmed_at")
    .eq("status", "active")
    .is("otomoto_url", null)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const now = Date.now()
  const overdue = (listings ?? [])
    .map((l) => {
      const since = new Date(l.last_confirmed_at ?? l.created_at).getTime()
      return { ...l, days: Math.floor((now - since) / 86400000) }
    })
    .filter((l) => l.days >= REMINDER_DAYS)
    .sort((a, b) => b.days - a.days)

  if (overdue.length === 0) {
    return NextResponse.json({ sent: false, count: 0 })
  }

  const lines = overdue.map(
    (l, i) =>
      `${i + 1}. ${l.title} - ${l.days} dni - ${l.price_pln ? formatPln(l.price_pln) : "brak ceny"}\n   ${SITE_URL}/admin/ogloszenia/${l.id}`
  )

  const text = `Cześć,

${overdue.length} ${overdue.length === 1 ? "ogłoszenie dodane ręcznie wisi" : "ogłoszeń dodanych ręcznie wisi"} już co najmniej ${REMINDER_DAYS} dni bez potwierdzenia dostępności. Warto zadzwonić do sprzedawców i sprawdzić, czy te pojazdy są nadal do kupienia.

${lines.join("\n\n")}

Panel ogłoszeń: ${SITE_URL}/admin/ogloszenia

Po rozmowie ze sprzedawcą kliknij w panelu "Potwierdź" przy ogłoszeniu - licznik dni zacznie liczyć od nowa. Jeśli pojazd jest już sprzedany, zmień jego status.`

  try {
    await resend.emails.send({
      from: "Fidens <kontakt@fidens.pl>",
      to: MAIL_TO,
      subject: `Fidens: ${overdue.length} ogłoszeń do sprawdzenia (${REMINDER_DAYS}+ dni)`,
      text,
    })
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Błąd wysyłki maila" }, { status: 500 })
  }

  return NextResponse.json({ sent: true, count: overdue.length })
}
