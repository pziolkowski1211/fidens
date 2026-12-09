"use client"

import { useState } from "react"
import { subscribeNotifications } from "@/app/powiadomienia/actions"
import { CONSENT_TEXT } from "@/lib/config/newsletter"

type Props = {
  source: string
  variant?: "dark" | "light" | "strip"
  category?: string
  categoryLabel?: string
}

const NAVY = "#1B2A4A"
const GOLD = "#F0A500"

export default function NotifyForm({ source, variant = "dark", category, categoryLabel }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")
  const dark = variant === "dark"
  const strip = variant === "strip"
  const textColor = dark ? "#ffffff" : NAVY
  const mutedColor = dark ? "rgba(255,255,255,0.75)" : "#5b6477"

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")
    setErrorMsg("")
    const res = await subscribeNotifications(new FormData(e.currentTarget))
    if (res.success) {
      setStatus("done")
    } else {
      setStatus("error")
      setErrorMsg(res.error || "Coś poszło nie tak.")
    }
  }

  if (status === "done") {
    return (
      <div
        className="rounded-xl p-5"
        style={{ backgroundColor: dark ? "rgba(255,255,255,0.08)" : "#ffffff", border: dark ? "none" : "1px solid #e8eaed" }}
        role="status"
      >
        <p className="font-bold" style={{ color: dark ? GOLD : NAVY }}>Dziękujemy, zapisane!</p>
        <p className="mt-1 text-sm" style={{ color: mutedColor }}>
          Damy Ci znać o nowych ofertach, promocjach i rabatach. Z wiadomości możesz zrezygnować w każdej chwili.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl p-5"
      style={{ backgroundColor: dark ? "rgba(255,255,255,0.08)" : "#ffffff", border: dark ? "none" : "1px solid #e8eaed" }}
    >
      <h3 className="text-lg font-bold" style={{ color: dark ? GOLD : NAVY }}>
        {strip ? "Nie ma tu tego, czego szukasz?" : "Nowe oferty i promocje na Twój e-mail"}
      </h3>
      <p className="mt-1 text-sm" style={{ color: mutedColor }}>
        {strip
          ? "Napiszemy, gdy pojawi się nowa oferta" + (categoryLabel ? " z kategorii: " + categoryLabel : "") + " albo promocja. Tylko konkrety, bez spamu."
          : "Napiszemy, gdy pojawią się nowe pojazdy i maszyny oraz specjalne promocje i rabaty. Tylko konkrety, bez spamu."}
      </p>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <input type="hidden" name="source" value={source} />
      {category && <input type="hidden" name="category" value={category} />}

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          name="email"
          required
          placeholder="Twój adres e-mail"
          autoComplete="email"
          aria-label="Adres e-mail"
          className="w-full rounded-lg px-3 py-2.5 text-sm"
          style={{ backgroundColor: "#ffffff", color: NAVY, border: "1px solid #e8eaed" }}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 rounded-lg px-5 py-2.5 text-sm font-bold cursor-pointer disabled:opacity-60"
          style={{ backgroundColor: GOLD, color: NAVY }}
        >
          {status === "sending" ? "Zapisuję..." : "Chcę być na bieżąco"}
        </button>
      </div>

      <label className="mt-3 flex items-start gap-2 cursor-pointer">
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer" style={{ accentColor: GOLD }} />
        <span className="text-xs leading-relaxed" style={{ color: mutedColor }}>
          {CONSENT_TEXT}{" "}
          <a href="/polityka" className="underline" style={{ color: textColor }}>Polityka prywatności</a>
        </span>
      </label>

      {status === "error" && (
        <p className="mt-2 text-sm" style={{ color: dark ? "#fca5a5" : "#dc2626" }} role="alert">{errorMsg}</p>
      )}
    </form>
  )
}
