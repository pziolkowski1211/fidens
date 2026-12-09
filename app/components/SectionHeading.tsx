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

// Wspolny naglowek sekcji: zlota kreska (+ maly napis), naglowek i opis.
export default function SectionHeading({ title, eyebrow, subtitle, id, center, onDark, size = "lg", right, className = "" }: Props) {
  const titleColor = onDark ? "#ffffff" : NAVY
  const eyebrowColor = onDark ? GOLD : "#8a6a00"
  const subColor = onDark ? "rgba(255,255,255,0.75)" : "#5f6b7a"
  const titleSize = size === "lg" ? "text-2xl sm:text-3xl font-extrabold tracking-tight" : "text-2xl font-bold"

  const head = (
    <div className={center ? "text-center" : ""}>
      <div className={"flex items-center gap-3 " + (eyebrow ? "mb-3" : "mb-2") + (center ? " justify-center" : "")}>
        <span className="h-[3px] w-10 rounded-full" style={{ backgroundColor: GOLD }} aria-hidden="true" />
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: eyebrowColor }}>
            {eyebrow}
          </span>
        )}
      </div>
      <h2 id={id} className={titleSize} style={{ color: titleColor }}>{title}</h2>
      {subtitle && (
        <p className={"mt-2 text-sm sm:text-base " + (center ? "mx-auto " : "") + "max-w-[600px]"} style={{ color: subColor }}>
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
