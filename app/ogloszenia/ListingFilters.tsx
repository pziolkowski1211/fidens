"use client"

import { useEffect, useState, useTransition } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import HeroSelect, { type HeroSelectOption } from "../components/HeroSelect"

export interface FilterOption {
  value: string
  label: string
  count?: number
}

interface Props {
  brands: FilterOption[]
  modelsByBrand: Record<string, FilterOption[]> // klucz: marka malymi literami
  fuels: FilterOption[]
  transmissions: FilterOption[]
  years: number[] // malejaco
  total: number // liczba wynikow po filtrach
}

const SORT_OPTIONS: HeroSelectOption[] = [
  { value: "rata_asc", label: "Rata: od najniższej" },
  { value: "rata_desc", label: "Rata: od najwyższej" },
  { value: "rok_desc", label: "Rok: od najnowszego" },
  { value: "przebieg_asc", label: "Przebieg: od najmniejszego" },
]

const RATA_OPTIONS: HeroSelectOption[] = [1500, 2000, 3000, 4000, 5000, 7500, 10000].map((v) => ({
  value: String(v),
  label: "do " + v.toLocaleString("pl-PL").replace(/\s/g, " ") + " zł/msc",
}))

const FILTER_KEYS = ["marka", "model", "paliwo", "skrzynia", "rata_max", "rok_od", "rok_do"]
const NAVY = "#1B2A4A"
const GOLD = "#F0A500"

function toSelect(opts: FilterOption[]): HeroSelectOption[] {
  return opts.map((o) => ({ value: o.value, label: o.label, hint: o.count !== undefined ? String(o.count) : undefined }))
}

export default function ListingFilters({ brands, modelsByBrand, fuels, transmissions, years, total }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [pending, startTransition] = useTransition()
  const [navH, setNavH] = useState(64)
  const [compact, setCompact] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  const get = (k: string) => params.get(k) || ""
  const activeCount = FILTER_KEYS.filter((k) => get(k)).length

  // sticky tuz pod nawigacja (jej wysokosc zmienia sie po przewinieciu) + tryb kompaktowy
  useEffect(() => {
    const nav = document.querySelector("nav")
    const measure = () => setNavH(nav ? Math.round(nav.getBoundingClientRect().height) : 64)
    const onScroll = () => {
      setCompact(window.scrollY > 180)
      measure()
    }
    measure()
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", measure)
    const ro = nav && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
    if (nav && ro) ro.observe(nav)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", measure)
      ro?.disconnect()
    }
  }, [])

  // blokada przewijania tla, gdy otwarty panel filtrow na telefonie
  useEffect(() => {
    if (!sheetOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [sheetOpen])

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(params.toString())
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v)
      else next.delete(k)
    }
    startTransition(() => {
      router.push(pathname + "?" + next.toString(), { scroll: false })
    })
  }

  function clearAll() {
    const changes: Record<string, string> = { sort: "" }
    for (const k of FILTER_KEYS) changes[k] = ""
    update(changes)
  }

  const marka = get("marka")
  const brandMatch = brands.find((b) => b.value.toLowerCase() === marka.toLowerCase())
  const brandValue = brandMatch ? brandMatch.value : ""
  const brandOptions = brandMatch || !marka ? brands : [{ value: marka, label: marka }, ...brands]
  const models = brandMatch ? modelsByBrand[brandMatch.value.toLowerCase()] || [] : []
  const modelParam = get("model")
  const modelMatch = models.find((m) => m.value.toLowerCase() === modelParam.toLowerCase())
  const yearOpts: HeroSelectOption[] = years.map((y) => ({ value: String(y), label: String(y) }))
  const rataParam = get("rata_max")
  const rataOpts = !rataParam || RATA_OPTIONS.some((o) => o.value === rataParam) ? RATA_OPTIONS : [{ value: rataParam, label: "do " + rataParam + " zł/msc" }, ...RATA_OPTIONS]

  function fields(prefix: string, only: "primary" | "secondary" | "all", alignLast: "left" | "right" = "left") {
    const showPrimary = only !== "secondary"
    const showSecondary = only !== "primary"
    return (
      <>
        {showPrimary && (
          <>
            <HeroSelect
              id={prefix + "-marka"}
              variant="filter"
              label="Marka"
              placeholder="Wszystkie marki"
              value={brandValue || marka}
              options={toSelect(brandOptions)}
              onChange={(v) => update({ marka: v, model: "" })}
            />
            <HeroSelect
              id={prefix + "-model"}
              variant="filter"
              label="Model"
              placeholder={brandMatch ? "Wszystkie modele" : "Najpierw wybierz markę"}
              disabled={!brandMatch || models.length === 0}
              value={modelMatch ? modelMatch.value : ""}
              options={toSelect(models)}
              onChange={(v) => update({ model: v })}
            />
            <HeroSelect
              id={prefix + "-rata"}
              variant="filter"
              label="Rata miesięczna"
              placeholder="Dowolna"
              value={rataParam}
              options={rataOpts}
              onChange={(v) => update({ rata_max: v })}
            />
          </>
        )}
        {only === "all" || only === "primary" ? (
          <HeroSelect
            id={prefix + "-sort"}
            variant="filter"
            label="Sortuj"
            placeholder="Najnowsze"
            value={get("sort")}
            options={SORT_OPTIONS}
            align={alignLast}
            onChange={(v) => update({ sort: v })}
          />
        ) : null}
        {showSecondary && (
          <>
            <HeroSelect
              id={prefix + "-rok-od"}
              variant="filter"
              label="Rok od"
              placeholder="Dowolny"
              value={get("rok_od")}
              options={yearOpts}
              onChange={(v) => update({ rok_od: v })}
            />
            <HeroSelect
              id={prefix + "-rok-do"}
              variant="filter"
              label="Rok do"
              placeholder="Dowolny"
              value={get("rok_do")}
              options={yearOpts}
              onChange={(v) => update({ rok_do: v })}
            />
            {fuels.length > 0 && (
              <HeroSelect
                id={prefix + "-paliwo"}
                variant="filter"
                label="Rodzaj paliwa"
                placeholder="Dowolne"
                value={get("paliwo")}
                options={toSelect(fuels)}
                onChange={(v) => update({ paliwo: v })}
              />
            )}
            {transmissions.length > 0 && (
              <HeroSelect
                id={prefix + "-skrzynia"}
                variant="filter"
                label="Skrzynia biegów"
                placeholder="Dowolna"
                value={get("skrzynia")}
                options={toSelect(transmissions)}
                align={alignLast}
                onChange={(v) => update({ skrzynia: v })}
              />
            )}
          </>
        )}
      </>
    )
  }

  const clearBtn = activeCount > 0 && (
    <button
      type="button"
      onClick={clearAll}
      className="text-[13px] font-semibold underline underline-offset-2 hover:text-[#C98A00]"
      style={{ color: NAVY }}
    >
      Wyczy&#347;&#263; filtry ({activeCount})
    </button>
  )

  return (
    <div
      className={"sticky lg:static z-40 mb-6 transition-opacity " + (pending ? "opacity-70" : "")}
      style={{ top: navH + 8 }}
      role="search"
      aria-label="Filtry ofert"
    >
      {/* Komputer */}
      <div
        className="hidden lg:block rounded-2xl p-4"
        style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed", boxShadow: "0 1px 3px rgba(27,42,74,0.06)" }}
      >
        <div className="grid grid-cols-4 gap-3">{fields("d", "primary", "right")}</div>
        <div className="grid grid-cols-4 gap-3 mt-3">{fields("d", "secondary", "right")}</div>
        {activeCount > 0 && <div className="mt-3 flex justify-end">{clearBtn}</div>}
      </div>

      {/* Telefon: pasek + panel pelnoekranowy */}
      <div
        className="lg:hidden flex items-stretch gap-2 rounded-2xl p-2.5"
        style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed", boxShadow: compact ? "0 8px 24px rgba(27,42,74,0.12)" : "0 1px 3px rgba(27,42,74,0.06)" }}
      >
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="shrink-0 inline-flex items-center gap-2 rounded-xl px-4 text-[14px] font-semibold"
          style={{ backgroundColor: NAVY, color: "#ffffff" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
          Filtry
          {activeCount > 0 && (
            <span className="rounded-full px-1.5 text-[12px] font-bold leading-5 min-w-5 text-center" style={{ backgroundColor: GOLD, color: NAVY }}>
              {activeCount}
            </span>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <HeroSelect
            id="m-sort"
            variant="filter"
            label="Sortuj"
            placeholder="Najnowsze"
            value={get("sort")}
            options={SORT_OPTIONS}
            align="right"
            onChange={(v) => update({ sort: v })}
          />
        </div>
      </div>

      {sheetOpen && (
        <div className="lg:hidden fixed inset-0 z-[70] flex flex-col bg-white" role="dialog" aria-modal="true" aria-label="Filtry">
          <div className="flex items-center justify-between px-4 py-4" style={{ borderBottom: "1px solid #e8eaed" }}>
            <h2 className="text-lg font-bold" style={{ color: NAVY }}>Filtry</h2>
            <button type="button" onClick={() => setSheetOpen(false)} aria-label="Zamknij filtry" className="p-2 -mr-2">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <HeroSelect id="m-marka" variant="filter" label="Marka" placeholder="Wszystkie marki" value={brandValue || marka} options={toSelect(brandOptions)} onChange={(v) => update({ marka: v, model: "" })} />
              </div>
              <div className="col-span-2">
                <HeroSelect
                  id="m-model"
                  variant="filter"
                  label="Model"
                  placeholder={brandMatch ? "Wszystkie modele" : "Najpierw wybierz markę"}
                  disabled={!brandMatch || models.length === 0}
                  value={modelMatch ? modelMatch.value : ""}
                  options={toSelect(models)}
                  onChange={(v) => update({ model: v })}
                />
              </div>
              <HeroSelect id="m-rok-od" variant="filter" label="Rok od" placeholder="Dowolny" value={get("rok_od")} options={yearOpts} onChange={(v) => update({ rok_od: v })} />
              <HeroSelect id="m-rok-do" variant="filter" label="Rok do" placeholder="Dowolny" value={get("rok_do")} options={yearOpts} align="right" onChange={(v) => update({ rok_do: v })} />
              {fuels.length > 0 && (
                <div className="col-span-2">
                  <HeroSelect id="m-paliwo" variant="filter" label="Rodzaj paliwa" placeholder="Dowolne" value={get("paliwo")} options={toSelect(fuels)} onChange={(v) => update({ paliwo: v })} />
                </div>
              )}
              {transmissions.length > 0 && (
                <div className="col-span-2">
                  <HeroSelect id="m-skrzynia" variant="filter" label="Skrzynia bieg&oacute;w" placeholder="Dowolna" value={get("skrzynia")} options={toSelect(transmissions)} onChange={(v) => update({ skrzynia: v })} />
                </div>
              )}
              <div className="col-span-2">
                <HeroSelect id="m-rata" variant="filter" label="Rata miesi&#281;czna" placeholder="Dowolna" value={rataParam} options={rataOpts} onChange={(v) => update({ rata_max: v })} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-3" style={{ borderTop: "1px solid #e8eaed" }}>
            {activeCount > 0 && (
              <button type="button" onClick={clearAll} className="text-[14px] font-semibold underline underline-offset-2" style={{ color: NAVY }}>
                Wyczy&#347;&#263;
              </button>
            )}
            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              className="flex-1 rounded-xl py-3 text-[15px] font-bold"
              style={{ backgroundColor: GOLD, color: NAVY }}
            >
              Poka&#380; {total} {total === 1 ? "ofertę" : total >= 2 && total <= 4 ? "oferty" : "ofert"}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
