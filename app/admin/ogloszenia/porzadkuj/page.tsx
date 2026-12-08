import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { computeChange, type NameChange } from "./normalize"
import { applyNormalization } from "./actions"

const dash = "—"

function Cell({ from, to }: { from: string | null; to: string | null }) {
  if ((from ?? "") === (to ?? "")) {
    return <span className="text-gray-500">{to || dash}</span>
  }
  return (
    <span>
      <span className="text-gray-400 line-through">{from || dash}</span>
      <span className="mx-1 text-gray-400">&rarr;</span>
      <span className="font-semibold" style={{ color: "#1B2A4A" }}>{to || dash}</span>
    </span>
  )
}

export default async function PorzadkujNazwyPage({
  searchParams,
}: {
  searchParams: Promise<{ zapisano?: string }>
}) {
  const params = await searchParams
  const saved = params.zapisano !== undefined ? Number(params.zapisano) : null

  const supabase = await createClient()
  const { data, error } = await supabase
    .from("listings")
    .select("id, title, brand, model, variant")
    .order("created_at", { ascending: false })

  const changes: NameChange[] = ((data ?? []) as { id: string; title: string; brand: string | null; model: string | null; variant: string | null }[])
    .map(computeChange)
    .filter((c): c is NameChange => c !== null)

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold" style={{ color: "#1B2A4A" }}>
          Uporz&#261;dkuj nazwy
        </h1>
        <Link href="/admin/ogloszenia" className="text-sm text-gray-600 hover:underline">
          &larr; Wr&oacute;&#263; do og&#322;osze&#324;
        </Link>
      </div>

      <p className="mb-4 max-w-2xl text-sm text-gray-600">
        Ujednolica mark&#281;, model i wariant w ogłoszeniach (np. &bdquo;5 Series 530d xDrive&rdquo; &rarr; model &bdquo;Seria 5&rdquo;, wariant &bdquo;530d xDrive&rdquo;).
        Tytu&#322;y og&#322;osze&#324; zostaj&#261; bez zmian. Odznacz pozycje, kt&oacute;rych nie chcesz zmienia&#263;.
      </p>

      {saved !== null && (
        <div className="mb-4 rounded-md px-4 py-3 text-sm" style={{ backgroundColor: "#ecfdf3", color: "#166534", border: "1px solid #bbf7d0" }}>
          Zapisano zmiany w {saved} {saved === 1 ? "ogłoszeniu" : "ogłoszeniach"}.
        </div>
      )}

      {error && <p className="text-sm text-red-600">Nie uda&#322;o si&#281; pobra&#263; og&#322;osze&#324;.</p>}

      {!error && changes.length === 0 && (
        <p className="rounded-md bg-white px-4 py-6 text-center text-sm text-gray-600" style={{ border: "1px solid #e5e7eb" }}>
          Wszystko ju&#380; jest uporz&#261;dkowane &mdash; nie ma nic do zmiany.
        </p>
      )}

      {changes.length > 0 && (
        <form action={applyNormalization}>
          <div className="overflow-x-auto rounded-lg bg-white" style={{ border: "1px solid #e5e7eb" }}>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-gray-500" style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <th className="w-10 px-3 py-2"></th>
                  <th className="px-3 py-2">Tytu&#322;</th>
                  <th className="px-3 py-2">Marka</th>
                  <th className="px-3 py-2">Model</th>
                  <th className="px-3 py-2">Wariant</th>
                </tr>
              </thead>
              <tbody>
                {changes.map((c) => (
                  <tr key={c.id} style={{ borderBottom: "1px solid #f1f2f4" }}>
                    <td className="px-3 py-2">
                      <input type="checkbox" name="ids" value={c.id} defaultChecked aria-label={"Zmień: " + c.title} />
                    </td>
                    <td className="max-w-[260px] truncate px-3 py-2 text-gray-700" title={c.title}>{c.title}</td>
                    <td className="px-3 py-2"><Cell from={c.from.brand} to={c.to.brand} /></td>
                    <td className="px-3 py-2"><Cell from={c.from.model} to={c.to.model} /></td>
                    <td className="px-3 py-2"><Cell from={c.from.variant} to={c.to.variant} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button
              type="submit"
              className="rounded-md px-4 py-2 text-sm font-medium text-white"
              style={{ backgroundColor: "#F0A500" }}
            >
              Zastosuj zaznaczone ({changes.length})
            </button>
            <span className="text-xs text-gray-500">Zmiany dotycz&#261; tylko marki, modelu i wariantu.</span>
          </div>
        </form>
      )}
    </div>
  )
}
