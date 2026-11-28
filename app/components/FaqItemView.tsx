import Link from "next/link"
import type { FaqItem } from "@/lib/content/faq"

export default function FaqItemView({ item }: { item: FaqItem }) {
  return (
    <details
      id={item.id}
      className="group rounded-xl overflow-hidden transition-shadow hover:shadow-md scroll-mt-24"
      style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}
    >
      <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 sm:px-6 [&::-webkit-details-marker]:hidden">
        <h3 className="font-bold text-[15px] sm:text-base" style={{ color: "#1B2A4A" }}>
          {item.q}
        </h3>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-lg font-bold leading-none transition-transform duration-300 group-open:rotate-45"
          style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      <div className="px-5 pb-5 sm:px-6 text-[15px] leading-relaxed flex flex-col gap-3" style={{ color: "#555" }}>
        {item.blocks.map((b, i) =>
          "p" in b ? (
            <p key={i}>{b.p}</p>
          ) : (
            <ul key={i} className="list-disc pl-5 flex flex-col gap-1">
              {b.ul.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )
        )}
        {item.links && item.links.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
            {item.links.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                className="font-bold underline hover:text-[#F0A500] transition-colors"
                style={{ color: "#1B2A4A" }}
              >
                {l.label} &rarr;
              </Link>
            ))}
          </div>
        )}
      </div>
    </details>
  )
}
