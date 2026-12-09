import type { ReactNode } from "react"

const NAVY = "#1B2A4A"
const GOLD = "#F0A500"

type Props = {
  title: string
  eyebrow?: string
  subtitle?: ReactNode
  id?: string
  center?: boolean
  onDark?: boolean
  size?: "lg" | "md"
  right?: ReactNode
  className?: string
}

// Wspolny naglowek sekcji.
// Do lewej: zlota pionowa belka z lewej strony (maly opis, naglowek, opis).
// Wysrodkowany: maly opis w zlotej "tabletce" nad naglowkiem.
export default function SectionHeading({ title, eyebrow, subtitle, id, center, onDark, size = "lg", right, className = "" }: Props) {
  const titleColor = onDark ? "#ffffff" : NAVY
  const subColor = onDark ? "rgba(255,255,255,0.75)" : "#5f6b7a"
  const eyebrowColor = onDark ? GOLD : "#8a6a00"
  const titleSize = size === "lg" ? "text-2xl sm:text-3xl font-bold" : "text-2xl font-bold"

  const eyebrowEl = eyebrow ? (
    center ? (
      <span
        className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold"
        style={{
          color: eyebrowColor,
          backgroundColor: onDark ? "rgba(240,165,0,0.14)" : "rgba(240,165,0,0.16)",
          border: "1px solid rgba(240,165,0,0.45)",
        }}
      >
        {eyebrow}
      </span>
    ) : (
      <div className="mb-1 text-sm font-semibold" style={{ color: eyebrowColor }}>{eyebrow}</div>
    )
  ) : null

  const head = (
    <div className={center ? "text-center" : "border-l-4 pl-4"} style={center ? undefined : { borderColor: GOLD }}>
      {eyebrowEl}
      <h2 id={id} className={titleSize} style={{ color: titleColor }}>{title}</h2>
      {subtitle && (
        <p className={"mt-2 text-sm sm:text-base max-w-[600px] " + (center ? "mx-auto" : "")} style={{ color: subColor }}>
          {subtitle}
        </p>
      )}
    </div>
  )

  if (!right) return <div className={className}>{head}</div>
  return (
    <div className={"flex items-end justify-between gap-4 flex-wrap " + className}>
      {head}
      {right}
    </div>
  )
}
