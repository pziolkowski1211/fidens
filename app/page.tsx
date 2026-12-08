import Link from "next/link";
import Image from "next/image";
import Navbar from "./components/Navbar";
import { createClient } from "@/lib/supabase/server";
import { calculateShowcaseRate } from "@/lib/leasing/calculator";
import { visibleBadge } from "@/lib/listings/badge";
import HeroSearch, { type HeroListing } from "./components/HeroSearch";
import CategoryStrip from "./components/CategoryStrip";
import FaqSection from "./components/FaqSection";
import Reveal from "./components/Reveal";
import { PAWILONY } from "@/lib/pawilony/catalog";
import { getActiveSlides } from "@/lib/config/hero-slides";

interface FeaturedListing {
  id: string;
  slug: string;
  title: string;
  year: number | null;
  mileage_km: number | null;
  fuel: string | null;
  transmission: string | null;
  rate: number | null;
  badge: string | null;
  cover_url: string | null;
  is_marza: boolean;
}

interface LatestListing {
  id: string;
  slug: string;
  title: string;
  year: number | null;
  mileage_km: number | null;
  vehicle_type: string | null;
  fuel: string | null;
  power_hp: number | null;
  engine_cc: number | null;
  transmission: string | null;
  rate: number | null;
  badge: string | null;
  cover_url: string | null;
  is_marza: boolean;
}

export default async function Home() {
  const supabase = await createClient();

  const { data: featuredData } = await supabase
    .from("listings")
    .select("id, slug, title, year, mileage_km, fuel, transmission, price_pln, vat_type, badge, listing_images(url, is_cover)")
    .eq("status", "active")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const featuredRaw = featuredData as { id: string; slug: string; title: string; year: number | null; mileage_km: number | null; fuel: string | null; transmission: string | null; price_pln: number | null; vat_type: string | null; badge: string | null; listing_images: { url: string; is_cover: boolean }[] | null } | null;
  const featured: FeaturedListing | null = featuredRaw
    ? {
        id: featuredRaw.id,
        slug: featuredRaw.slug,
        title: featuredRaw.title,
        year: featuredRaw.year,
        mileage_km: featuredRaw.mileage_km,
        fuel: featuredRaw.fuel,
        transmission: featuredRaw.transmission,
        rate: featuredRaw.price_pln ? calculateShowcaseRate(featuredRaw.price_pln, featuredRaw.vat_type === "marza") : null,
        badge: featuredRaw.badge,
        cover_url: extractCoverUrl(featuredRaw.listing_images),
        is_marza: featuredRaw.vat_type === "marza",
      }
    : null;

  let latestQuery = supabase
    .from("listings")
    .select("id, slug, title, year, mileage_km, fuel, engine_cc, power_hp, transmission, vehicle_type, price_pln, vat_type, badge, created_at, listing_images(url, is_cover)")
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(3);

  if (featured) {
    latestQuery = latestQuery.neq("id", featured.id);
  }

  const { data: latestData } = await latestQuery;
  const latest: LatestListing[] = (latestData || []).map((row: { id: string; slug: string; title: string; year: number | null; mileage_km: number | null; fuel: string | null; engine_cc: number | null; power_hp: number | null; transmission: string | null; vehicle_type: string | null; price_pln: number | null; vat_type: string | null; badge: string | null; created_at: string; listing_images: { url: string; is_cover: boolean }[] | null }) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    year: row.year,
    mileage_km: row.mileage_km,
    vehicle_type: row.vehicle_type,
    fuel: row.fuel,
    power_hp: row.power_hp,
    engine_cc: row.engine_cc,
    transmission: row.transmission,
    rate: row.price_pln ? calculateShowcaseRate(row.price_pln, row.vat_type === "marza") : null,
    badge: visibleBadge(row.badge, row.created_at),
    cover_url: extractCoverUrl(row.listing_images),
    is_marza: row.vat_type === "marza",
  }));

  const { data: heroData } = await supabase
    .from("listings")
    .select("brand, model, price_pln, vat_type")
    .eq("status", "active")
    .eq("vehicle_type", "osobowe_dostawcze");
  const heroListings: HeroListing[] = (
    (heroData || []) as { brand: string | null; model: string | null; price_pln: number | null; vat_type: string | null }[]
  )
    .filter((row) => row.brand && row.model && row.price_pln)
    .map((row) => ({
      b: row.brand as string,
      m: row.model as string,
      p: row.price_pln as number,
      v: row.vat_type === "marza",
    }));
  const heroSlides = getActiveSlides();

  // Liczba aktywnych ofert w kazdej kategorii (prawdziwe dane, pokazywane na kafelkach)
  const { data: countData } = await supabase.from("listings").select("vehicle_type").eq("status", "active");
  const categoryCounts: Record<string, number> = { "/pawilony": Object.keys(PAWILONY).length };
  for (const row of (countData || []) as { vehicle_type: string }[]) {
    const key = "/ogloszenia?kategoria=" + row.vehicle_type;
    categoryCounts[key] = (categoryCounts[key] || 0) + 1;
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>

      <Navbar />

      {/* HERO */}
      <HeroSearch slides={heroSlides} listings={heroListings} />

      {/* KATEGORIE */}
      <ul
        className="px-4 py-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 text-[13px] list-none m-0"
        style={{ backgroundColor: "#ffffff", color: "#5b6475", borderBottom: "1px solid #e8eaed" }}
      >
        {["Bezpłatna kalkulacja leasingu", "Leasing dla firmy", "Zajmujemy się całym procesem"].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5L20 7" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
      <CategoryStrip counts={categoryCounts} />

      {/* OGŁOSZENIE TYGODNIA */}
      {featured && (
        <section className="px-4 sm:px-6 py-10 sm:py-12" style={{ backgroundColor: "#ffffff" }}>
          <Reveal>
<div className="max-w-[1100px] mx-auto">
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "#1B2A4A" }}>Ogłoszenie tygodnia</h2>
              <span className="text-[11px] font-bold py-[3px] px-[10px] rounded-full" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
                Wyróżnione
              </span>
            </div>

            <Link
              href={"/ogloszenia/" + featured.slug}
              className="group rounded-xl overflow-hidden flex flex-col lg:flex-row transition-all duration-300 hover:-translate-y-1 hover:shadow-lg block"
              style={{ backgroundColor: "#f8f9fb", border: "1px solid #e8eaed" }}
            >
              <div className="relative w-full lg:w-[400px] h-48 sm:h-64 lg:h-auto flex-shrink-0 flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#e8eaed" }}>
                {featured.cover_url ? (
                  <Image src={featured.cover_url} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 400px" className="object-cover transition-transform duration-500 group-hover:scale-110" priority />
                ) : (
                  <span className="text-sm" style={{ color: "#aaa" }}>Brak zdjęcia</span>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col">
                <div className="text-[11px] font-bold py-[3px] px-[10px] rounded-[3px] inline-block mb-3 self-start" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
                  Ogłoszenie tygodnia
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold mb-2 [overflow-wrap:anywhere]" style={{ color: "#1B2A4A" }}>
                  {featured.title}
                </h3>
                <p className="text-sm mb-5" style={{ color: "#5f6b7a" }}>
                  {[
                    featured.year,
                    featured.mileage_km ? formatNumber(featured.mileage_km) + " km" : null,
                    featured.fuel ? capitalize(featured.fuel) : null,
                    featured.transmission ? capitalize(featured.transmission) : null,
                  ].filter(Boolean).join(" \u00B7 ")}
                </p>
                {featured.rate && (
                  <div className="text-[28px] sm:text-3xl lg:text-[36px] font-bold mb-5" style={{ color: "#1B2A4A" }}>
                    od {formatNumber(Math.round(featured.rate))} zł <span className="text-base font-normal" style={{ color: "#5f6b7a" }}>/miesiąc{!featured.is_marza && " netto"}</span>
                  </div>
                )}
                <span className="font-bold rounded-lg py-3.5 px-6 sm:px-8 text-sm sm:text-[15px] self-start" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
                  Sprawdź ofertę &rarr;
                </span>
              </div>
            </Link>
          </div>
</Reveal>
        </section>
      )}

      {/* NAJNOWSZE OFERTY */}
      {latest.length > 0 && (
        <section className="px-4 sm:px-6 py-10 sm:py-12">
          <Reveal>
<div className="max-w-[1100px] mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl sm:text-2xl font-bold" style={{ color: "#1B2A4A" }}>Najnowsze oferty</h2>
              <Link href="/ogloszenia" className="text-sm font-semibold hover:underline" style={{ color: "#8F5F00" }}>
                Zobacz wszystkie &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {latest.map((auto) => (
                <Link
                  key={auto.id}
                  href={"/ogloszenia/" + auto.slug}
                  className="group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
                  style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}
                >
                  <div className="relative h-44 sm:h-48 flex items-center justify-center overflow-hidden" style={{ backgroundColor:"#e8eaed" }}>
                    {auto.cover_url ? (
                      <Image src={auto.cover_url} alt={auto.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                      <span className="text-sm" style={{ color: "#aaa" }}>Brak zdjęcia</span>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    {auto.badge && (
                      <div className="text-[10px] py-0.5 px-2 rounded-[3px] inline-block self-start mb-2"
                        style={{
                          backgroundColor: auto.badge === "Promocja" ? "#fff3e0" : "#e8f4e8",
                          color: auto.badge === "Promocja" ? "#b34700" : "#2a7a2a"
                        }}>
                        {auto.badge}
                      </div>
                    )}
                    <div className="text-base font-bold mb-1 line-clamp-2 [overflow-wrap:anywhere]" style={{ color: "#1B2A4A" }} title={auto.title}>{auto.title}</div>
                    <div className="flex items-center gap-3 text-[13px] mb-3" style={{ color: "#5f6b7a" }}>
                      {auto.year && (
                        <span className="flex items-center gap-1">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                            <path d="M16 2v4M8 2v4M3 10h18"></path>
                          </svg>
                          {auto.year}
                        </span>
                      )}
                      {auto.mileage_km ? (
                        <span className="flex items-center gap-1">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 18a8 8 0 1 1 16 0"></path>
                            <path d="M12 18l4-6"></path>
                          </svg>
                          {formatNumber(auto.mileage_km)} km
                        </span>
                      ) : null}
                    </div>
                    {specLine(auto.fuel, auto.engine_cc, auto.power_hp, auto.transmission) ? <div className="text-[13px] mb-3" style={{ color: "#555" }}>{specLine(auto.fuel, auto.engine_cc, auto.power_hp, auto.transmission)}</div> : null}
                    <div className="mt-auto pt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-2" style={{ borderTop: "1px solid #eef0f3" }}>
                      <div className="min-w-0">
                        {auto.rate ? (
                          <>
                          <div className="text-[12px] leading-none mb-1.5" style={{ color: "#5f6b7a" }}>Rata od</div>
                      <div className="text-[30px] font-bold leading-none" style={{ color: "#1B2A4A" }}>
                            {formatNumber(Math.round(auto.rate))} zł <span className="text-[12px] font-normal" style={{ color: "#5f6b7a" }}>/msc{!auto.is_marza && " netto"}</span>
                          </div>
                          </>
                        ) : (
                          <div className="text-[13px]" style={{ color: "#5f6b7a" }}>Cena na zapytanie</div>
                        )}
                      </div>
                      <span className="shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 group-hover:bg-[#1B2A4A] group-hover:text-white" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>Zobacz ofert&#281;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
</Reveal>
        </section>
      )}

      {/* JAK TO DZIALA */}
      <section className="px-4 sm:px-6 py-12 sm:py-16" style={{ backgroundColor: "#1B2A4A" }}>
        <Reveal>
<div className="max-w-[1100px] mx-auto">
          <h2 className="text-white text-2xl sm:text-3xl font-bold text-center mb-10 sm:mb-12">
            Jak to działa?
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-4">
            {[
              { nr: "1", tekst: "Złóż zapytanie online" },
              { nr: "2", tekst: "Decyzja w 60 minut" },
              { nr: "3", tekst: "Podpisz umowę" },
              { nr: "4", tekst: "Wpłać opłatę wstępną" },
              { nr: "5", tekst: "Rejestrujemy i ubezpieczamy" },
              { nr: "6", tekst: "Pojazd gotowy do drogi" },
            ].map((krok) => (
              <div key={krok.nr} className="text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold"
                  style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
                  {krok.nr}
                </div>
                <div className="text-[13px] leading-snug" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {krok.tekst}
                </div>
              </div>
            ))}
          </div>
        </div>
</Reveal>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* STOPKA */}
      <footer className="px-4 sm:px-6 py-8 sm:py-10" style={{ backgroundColor: "#1B2A4A" }}>
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <a href="/o-nas" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Poznaj Fidens</a>
            <a href="/leasing" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Leasing</a>
            <a href="/pomoc" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Pomoc</a>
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
  );
}

function specLine(fuel: string | null, cc: number | null, power: number | null, transmission: string | null): string {
  return [
    fuel ? fuel.charAt(0).toUpperCase() + fuel.slice(1) : null,
    cc ? (cc / 1000).toFixed(1).replace(".", ",") + " l" : null,
    power ? power + " KM" : null,
    transmission ? transmission.charAt(0).toUpperCase() + transmission.slice(1) : null,
  ].filter(Boolean).join(" \u00B7 ")
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatNumber(n: number): string {
  return n.toLocaleString("pl-PL").replace(/,/g, " ");
}

function extractCoverUrl(images: { url: string; is_cover: boolean }[] | null | undefined): string | null {
  if (!images || images.length === 0) return null;
  const cover = images.find((img) => img.is_cover === true);
  return cover ? cover.url : images[0].url;
}

