"use client"
import { useState, useRef } from "react"
import { useSearchParams } from "next/navigation"
import Navbar from "../components/Navbar"
import { submitContactForm } from "./actions"
import ContactLine from "../components/ContactLine"
import { HEARD_FROM_OPTIONS } from "@/lib/config/heard-from"

type FormField = "name" | "phone" | "email" | "nip" | "message"

export default function KontaktForm() {
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const [errorField, setErrorField] = useState<FormField | null>(null)
  const isSubmittingRef = useRef(false)

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [nip, setNip] = useState("")
  const [message, setMessage] = useState("")
  const [marketingConsent, setMarketingConsent] = useState(false)

  const utm = ["utm_source", "utm_medium", "utm_campaign"]
    .map((k) => searchParams.get(k) || "")
    .filter(Boolean)
    .join(" / ")
  const marka = searchParams.get("marka")
  const model = searchParams.get("model")
  const typ = searchParams.get("typ")
  const rata = searchParams.get("rata")
  const slug = searchParams.get("slug") || ""
  const nipRequired = Boolean(slug)
  const wstepna = searchParams.get("wstepna") || ""
  const msc = searchParams.get("msc") || ""
  const wykup = searchParams.get("wykup") || ""

  async function onFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    await handleSubmit(formData)
  }

  async function handleSubmit(formData: FormData) {
    if (isSubmittingRef.current) return
    isSubmittingRef.current = true
    setStatus("sending")
    setErrorField(null)
    try {
      const result = await submitContactForm(formData)
      if (result.success) {
        setStatus("sent")
      } else {
        setStatus("error")
        setErrorMsg(result.error || "Coś poszło nie tak")
        setErrorField((result.field as FormField) || null)
      }
    } finally {
      isSubmittingRef.current = false
    }
  }

  const inputClass = "w-full rounded-lg border px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2"
  const labelClass = "block text-sm font-semibold mb-1.5"

  function borderStyle(field: FormField) {
    return errorField === field
      ? { borderColor: "#dc2626", outlineColor: "#dc2626" }
      : { borderColor: "#e8eaed", outlineColor: "#F0A500" }
  }

  if (status === "sent") {
    return (
      <main className="min-h-screen flex flex-col" style={{ backgroundColor: "#f8f9fb" }}>
        <Navbar />
        <section className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full rounded-xl p-8 sm:p-10 text-center" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
            <div className="mb-5 flex justify-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: "#22c55e" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1B2A4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
            </div>
            <h1 className="text-2xl font-bold mb-3" style={{ color: "#1B2A4A" }}>Dziękujemy!</h1>
            <p className="text-sm" style={{ color: "#666" }}>Skontaktujemy się z Tobą wkrótce.</p>
            <ContactLine lead="Pilna sprawa? Zadzwoń:" center className="mt-4" />
          </div>
        </section>
        <footer className="px-4 sm:px-6 py-8 sm:py-10" style={{ backgroundColor: "#1B2A4A" }}>
          <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              <a href="/o-nas" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>O nas</a>
              <a href="/leasing" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Leasing</a>
              <a href="/kontakt" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Kontakt</a>
              <a href="/regulamin" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Regulamin</a>
              <a href="/polityka" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Polityka prywatności</a>
            </div>
            <div className="text-xs text-center" style={{ color: "rgba(255,255,255,0.65)" }}>
              (c) 2026 Fidens. Wszelkie prawa zastrzeżone.
            </div>
          </div>
        </footer>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />

      <section className="flex-1 px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-xl mx-auto rounded-xl p-6 sm:p-8" style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}>
          <h1 className="text-2xl font-bold mb-2" style={{ color: "#1B2A4A" }}>
            Zapytanie ofertowe
          </h1>
          <p className="text-sm mb-6" style={{ color: "#888" }}>
            Wypełnij poniższy formularz, a nasz doradca skontaktuje się z Tobą tak szybko, jak to możliwe.
          </p>

          <div className="rounded-lg px-4 py-3 mb-6" style={{ backgroundColor: "#f8f9fb", border: "1px solid #e8eaed" }}>
            <ContactLine lead="Wolisz kontakt bezpośredni?" />
          </div>

          {(marka || model) && (
            <div className="rounded-lg px-4 py-3 mb-6 text-sm" style={{ backgroundColor: "#f8f9fb", border: "1px solid #e8eaed", color: "#1B2A4A" }}>
              Zapytanie o: <strong>{[marka, model].filter(Boolean).join(" ")}</strong>
              {typ && <> ({typ})</>}
              {rata && <> &middot; rata od {rata} zł/msc</>}
            </div>
          )}

          <form onSubmit={onFormSubmit} className="space-y-4">
            <div style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
              <label htmlFor="website">Strona WWW</label>
              <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <input type="hidden" name="slug" value={slug} />
            <input type="hidden" name="search" value={slug ? "" : [marka, model].filter(Boolean).join(" ")} />
            <input type="hidden" name="typ" value={typ || ""} />
            <input type="hidden" name="rata" value={rata || ""} />
            <input type="hidden" name="wstepna" value={wstepna} />
            <input type="hidden" name="msc" value={msc} />
            <input type="hidden" name="wykup" value={wykup} />

            <div>
              <label className={labelClass} style={{ color: "#1B2A4A" }}>Imię i nazwisko *</label>
              <input type="text" name="name" required autoComplete="name" placeholder="np. Anna Nowak lub Nowak Transport" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} style={borderStyle("name")} />
            </div>

            <div>
              <label className={labelClass} style={{ color: "#1B2A4A" }}>Telefon *</label>
              <input type="tel" name="phone" required autoComplete="tel" inputMode="tel" placeholder="np. 600 100 200" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} style={borderStyle("phone")} />
            </div>

            <div>
              <label className={labelClass} style={{ color: "#1B2A4A" }}>Email *</label>
              <input type="email" name="email" required autoComplete="email" placeholder="np. biuro@twojafirma.pl" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} style={borderStyle("email")} />
            </div>

            <div>
              <label className={labelClass} style={{ color: "#1B2A4A" }}>NIP{nipRequired ? " *" : " (opcjonalnie)"}</label>
              <input type="text" name="nip" required={nipRequired} inputMode="numeric" placeholder="10 cyfr, np. 5252001234" value={nip} onChange={(e) => setNip(e.target.value)} className={inputClass} style={borderStyle("nip")} />
            </div>

            <div>
              <label className={labelClass} style={{ color: "#1B2A4A" }}>Wiadomość (opcjonalnie)</label>
              <textarea name="message" rows={4} placeholder="Napisz, co chcesz sfinansować, w jakim budżecie i na jaki okres. Możesz wkleić link do ogłoszenia lub podać model." value={message} onChange={(e) => setMessage(e.target.value)} className={inputClass} style={borderStyle("message")} />
              <p className="text-xs mt-1.5" style={{ color: "#aaa" }}>
                Nie wpisuj tu numeru PESEL ani danych z dowodu osobistego.
              </p>
            </div>

            <div>
              <label htmlFor="heardFrom" className={labelClass} style={{ color: "#1B2A4A" }}>Skąd wiesz o Fidens? (opcjonalnie)</label>
              <select id="heardFrom" name="heardFrom" defaultValue="" className={inputClass} style={borderStyle("message")}>
                <option value="">Wybierz</option>
                {HEARD_FROM_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <input type="hidden" name="utm" value={utm} />

            <label
              className="flex items-start gap-3 p-3 rounded-lg cursor-pointer"
              style={{ backgroundColor: "#FFF8E8", border: "1px solid #F0A500" }}
            >
              <input
                type="checkbox"
                name="marketingConsent"
                checked={marketingConsent}
                onChange={(e) => setMarketingConsent(e.target.checked)}
                className="mt-0.5 w-5 h-5 cursor-pointer shrink-0"
                style={{ accentColor: "#F0A500" }}
              />
              <span className="text-sm" style={{ color: "#1B2A4A" }}>
                <strong>Chcę otrzymywać informacje o promocjach i nowych ofertach Fidens.</strong>
              </span>
            </label>

            {status === "error" && (
              <p className="text-sm" style={{ color: "#dc2626" }}>{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-3 rounded-lg font-semibold transition disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}
            >
              {status === "sending" ? "Wysyłanie..." : "Wyślij zapytanie"}
            </button>

            <p className="text-xs text-center" style={{ color: "#aaa" }}>
              Wysyłając formularz akceptujesz przetwarzanie danych w celu przygotowania oferty.
            </p>
          </form>
        </div>
      </section>

      <footer className="px-4 sm:px-6 py-8 sm:py-10" style={{ backgroundColor: "#1B2A4A" }}>
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <a href="/o-nas" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>O nas</a>
            <a href="/leasing" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Leasing</a>
            <a href="/kontakt" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Kontakt</a>
            <a href="/regulamin" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Regulamin</a>
            <a href="/polityka" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Polityka prywatności</a>
          </div>
          <div className="text-xs text-center" style={{ color: "rgba(255,255,255,0.65)" }}>
            (c) 2026 Fidens. Wszelkie prawa zastrzeżone.
          </div>
        </div>
      </footer>
    </main>
  )
}