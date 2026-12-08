"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"

export interface HeroSelectOption {
  value: string
  label: string
  muted?: boolean // pozycja "na zamowienie" (brak w ofercie)
}

interface HeroSelectProps {
  id: string
  value: string
  onChange: (value: string) => void
  options: HeroSelectOption[]
  placeholder: string // etykieta dla wartosci pustej ("Wszystkie marki")
  disabled?: boolean
}

const NAVY = "#1B2A4A"
const GOLD = "#F0A500"

// Wlasna lista rozwijana z zaokraglonym panelem (natywny <select> nie pozwala stylowac listy)
export default function HeroSelect({ id, value, onChange, options, placeholder, disabled }: HeroSelectProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()

  const all: HeroSelectOption[] = [{ value: "", label: placeholder }, ...options]
  const selectedIdx = Math.max(0, all.findIndex((o) => o.value === value))
  const currentLabel = all[selectedIdx]?.label ?? placeholder

  useEffect(() => {
    if (!open) return
    function onDown(e: MouseEvent | TouchEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("touchstart", onDown)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("touchstart", onDown)
    }
  }, [open])

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" })
  }, [open, active])

  function openList() {
    if (disabled) return
    setActive(selectedIdx)
    setOpen(true)
  }

  function choose(idx: number) {
    onChange(all[idx].value)
    setOpen(false)
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        openList()
      }
      return
    }
    if (e.key === "Escape") {
      e.preventDefault()
      setOpen(false)
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, all.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === "Home") {
      e.preventDefault()
      setActive(0)
    } else if (e.key === "End") {
      e.preventDefault()
      setActive(all.length - 1)
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      choose(active)
    } else if (e.key === "Tab") {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={
          "w-full text-left rounded-xl border bg-gray-50 pl-4 pr-10 py-3 text-[15px] font-medium font-[inherit] outline-none transition-colors hover:border-[#F0A500] focus:border-[#F0A500] focus:bg-white disabled:cursor-not-allowed disabled:opacity-60 " +
          (open ? "border-[#F0A500] bg-white" : "")
        }
        style={{ borderColor: open ? GOLD : "#e5e7eb", color: NAVY }}
      >
        <span className="block truncate">{currentLabel}</span>
      </button>
      <svg
        className={"pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 transition-transform " + (open ? "rotate-180" : "")}
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke={NAVY}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl border bg-white p-1.5 shadow-xl"
          style={{ borderColor: "#e5e7eb" }}
        >
          {all.map((o, i) => {
            const selected = i === selectedIdx
            return (
              <li
                key={o.value || "__all"}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(i)}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-[15px]"
                style={{
                  color: NAVY,
                  fontWeight: selected ? 700 : 500,
                  backgroundColor: i === active ? "rgba(240,165,0,0.14)" : "transparent",
                }}
              >
                <span className="truncate" style={{ opacity: o.muted ? 0.6 : 1 }}>{o.label}</span>
                {o.muted && (
                  <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-500">na zamówienie</span>
                )}
                {selected && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
