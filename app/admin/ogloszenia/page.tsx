import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { confirmListing } from "./confirm-actions";

const statusLabels: Record<string, string> = {
  active: "Aktywne",
  inactive: "Nieaktywne",
  sold: "Sprzedane",
};
const statusColors: Record<string, string> = {
  active: "#16a34a",
  inactive: "#9ca3af",
  sold: "#dc2626",
};

const CATEGORY_TABS = [
  { key: "", label: "Wszystkie" },
  { key: "osobowe_dostawcze", label: "Osobowe i dostawcze" },
  { key: "ciezki_transport", label: "Transport ciężki" },
  { key: "maszyna", label: "Maszyny budowlane" },
  { key: "maszyna_przemyslowa", label: "Maszyny przemysłowe" },
];

const SORTS = [
  { key: "najnowsze", label: "Najnowsze" },
  { key: "najdluzej", label: "Najdłużej w ofercie" },
  { key: "cena_asc", label: "Cena rosnąco" },
  { key: "cena_desc", label: "Cena malejąco" },
  { key: "nazwa", label: "Nazwa A–Z" },
];

// Progi koloru licznika "W ofercie" (dni)
const WARN_DAYS = 25;
const ALERT_DAYS = 30;

function getNow(): number {
  return new Date().getTime();
}

// Ogloszenia z OtoMoto licza dni od dodania; reczne - od ostatniego potwierdzenia (albo od dodania)
function daysInOffer(
  l: { created_at: string; last_confirmed_at: string | null; otomoto_url: string | null },
  now: number
): number {
  const since = l.otomoto_url ? l.created_at : l.last_confirmed_at ?? l.created_at;
  return Math.max(0, Math.floor((now - new Date(since).getTime()) / 86400000));
}

function daysLabel(n: number): string {
  return n === 1 ? "1 dzień" : n + " dni";
}

function buildHref(kategoria: string, sort: string): string {
  const p = new URLSearchParams();
  if (kategoria) p.set("kategoria", kategoria);
  if (sort && sort !== "najnowsze") p.set("sort", sort);
  const qs = p.toString();
  return "/admin/ogloszenia" + (qs ? "?" + qs : "");
}

export default async function AdminOgloszeniaPage({
  searchParams,
}: {
  searchParams: Promise<{ kategoria?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const kategoria = CATEGORY_TABS.some((t) => t.key === params.kategoria) ? params.kategoria ?? "" : "";
  const sort = SORTS.some((s) => s.key === params.sort) ? params.sort ?? "najnowsze" : "najnowsze";

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });

  const all = data ?? [];
  const now = getNow();
  const counts: Record<string, number> = { "": all.length };
  for (const l of all) counts[l.vehicle_type] = (counts[l.vehicle_type] ?? 0) + 1;

  const withDays = all
    .filter((l) => !kategoria || l.vehicle_type === kategoria)
    .map((l) => ({ ...l, days: daysInOffer(l, now) }));

  const listings = [...withDays].sort((a, b) => {
    switch (sort) {
      case "najdluzej":
        return b.days - a.days;
      case "cena_asc":
        return (a.price_pln ?? Infinity) - (b.price_pln ?? Infinity);
      case "cena_desc":
        return (b.price_pln ?? -Infinity) - (a.price_pln ?? -Infinity);
      case "nazwa":
        return a.title.localeCompare(b.title, "pl");
      default:
        return 0; // kolejnosc z bazy: najnowsze pierwsze
    }
  });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold" style={{ color: "#1B2A4A" }}>
          Ogłoszenia
        </h1>
        <div className="flex items-center gap-4">
          <Link href="/admin/ogloszenia/porzadkuj" className="text-sm text-gray-600 hover:underline">
            Uporządkuj nazwy
          </Link>
          <Link
            href="/admin/ogloszenia/nowe"
            className="rounded-md px-4 py-2 text-sm font-medium text-white"
            style={{ backgroundColor: "#F0A500" }}
          >
            + Dodaj nowe
          </Link>
        </div>
      </div>

      {!error && all.length > 0 && (
        <div className="mb-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.filter((t) => t.key === "" || (counts[t.key] ?? 0) > 0).map((t) => {
              const active = t.key === kategoria;
              return (
                <Link
                  key={t.key || "all"}
                  href={buildHref(t.key, sort)}
                  className="rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors"
                  style={
                    active
                      ? { backgroundColor: "#1B2A4A", color: "#ffffff", borderColor: "#1B2A4A" }
                      : { backgroundColor: "#ffffff", color: "#1B2A4A", borderColor: "#e5e7eb" }
                  }
                >
                  {t.label} <span style={{ opacity: 0.65 }}>({counts[t.key] ?? 0})</span>
                </Link>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
            <span>Sortuj:</span>
            {SORTS.map((s) => (
              <Link
                key={s.key}
                href={buildHref(kategoria, s.key)}
                className={s.key === sort ? "font-semibold underline" : "hover:underline"}
                style={{ color: s.key === sort ? "#1B2A4A" : undefined }}
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600">
          Błąd wczytywania ogłoszeń: {error.message}
        </p>
      )}
      {!error && all.length === 0 && (
        <p className="text-sm text-gray-500">Brak ogłoszeń.</p>
      )}
      {!error && all.length > 0 && listings.length === 0 && (
        <p className="text-sm text-gray-500">Brak ogłoszeń w tej kategorii.</p>
      )}
      {!error && listings.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3">Tytuł</th>
                <th className="px-4 py-3">Marka / Model</th>
                <th className="px-4 py-3">Cena</th>
                <th className="px-4 py-3">W ofercie</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => {
                const manual = !listing.otomoto_url;
                const color = listing.days >= ALERT_DAYS ? "#dc2626" : listing.days >= WARN_DAYS ? "#d97706" : "#16a34a";
                return (
                  <tr key={listing.id} className="relative cursor-pointer border-t border-gray-100 transition-colors hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {/* Link rozciagniety na caly wiersz: klik gdziekolwiek w wiersz otwiera edycje */}
                      <Link
                        href={`/admin/ogloszenia/${listing.id}`}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {listing.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {listing.brand} {listing.model}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {listing.price_pln
                        ? `${listing.price_pln.toLocaleString("pl-PL")} zł`
                        : "-"}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-medium" style={{ color }}>
                        {daysLabel(listing.days)}
                      </span>
                      {!manual && <span className="block text-xs text-gray-400">z OtoMoto</span>}
                      {manual && listing.last_confirmed_at && (
                        <span className="block text-xs text-gray-400">od potwierdzenia</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="rounded-full px-2 py-1 text-xs font-medium text-white"
                        style={{
                          backgroundColor: statusColors[listing.status],
                        }}
                      >
                        {statusLabels[listing.status]}
                      </span>
                    </td>
                    <td className="relative z-10 px-4 py-3 text-right whitespace-nowrap">
                      {manual && listing.status === "active" && (
                        <form action={confirmListing} className="mr-4 inline">
                          <input type="hidden" name="id" value={listing.id} />
                          <button
                            type="submit"
                            title="Potwierdziłem dostępność u sprzedawcy - zeruje licznik dni"
                            className="cursor-pointer text-sm font-medium hover:underline"
                            style={{ color: "#16a34a" }}
                          >
                            Potwierdź
                          </button>
                        </form>
                      )}
                      <Link
                        href={`/admin/ogloszenia/${listing.id}`}
                        className="text-sm font-medium"
                        style={{ color: "#1B2A4A" }}
                      >
                        Edytuj
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
